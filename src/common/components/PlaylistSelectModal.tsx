import { Dialog, DialogContent, DialogTitle, Box, Typography, Radio, Button, Slide, Snackbar, Tooltip } from '@mui/material'
import { MusicNoteOutlined } from '@mui/icons-material'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import useGetCurrentUserPlaylists from '../../hooks/useGetCurrentUserPlaylists'
import LoadingSpinner from './LoadingSpinner'
import type { SimplifiedPlaylist } from '../../models/playlist'
import styles from './PlaylistSelectModal.module.css'
import type { Track } from '../../models/track'
import { removeTracksFromPlaylist } from '../../apis/playlistApi'
import { useQueryClient } from '@tanstack/react-query'
import type { InfiniteData } from '@tanstack/react-query'
import type { GetCurrentUserPlaylistResponse } from '../../models/playlist'
import { getPlaylist } from '../../apis/playlistApi'
import { useRef } from 'react'
import type { GetPlaylistItemsResponse } from '../../models/playlist'

interface PlaylistSelectModalProps {
  open: boolean
  onClose: () => void
  onSelect: (playlistId: string) => void
  track?: Track
}

const PlaylistSelectModal = ({ open, onClose, onSelect, track }: PlaylistSelectModalProps) => {
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null)
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')
  const [snackbarPlaylistImage, setSnackbarPlaylistImage] = useState<string | null>(null)
  const [lastAddedPlaylistId, setLastAddedPlaylistId] = useState<string | null>(null)
  const [lastAddedTrackUri, setLastAddedTrackUri] = useState<string | null>(null)
  const [lastSnapshotId, setLastSnapshotId] = useState<string | null>(null)
  const queryClient = useQueryClient() 
  const { ref, inView } = useInView()
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetCurrentUserPlaylists({ limit: 10, offset: 0 })

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  useEffect(() => {
    if (!open) {
      setSelectedPlaylistId(null)
    }
  }, [open])

  const playlists = data?.pages.flatMap(page => page.items) || []

  const isTrackInPlaylist = (playlistId: string, trackUri: string | undefined): boolean => {
    if (!trackUri || !playlistId) return false
    const queries = queryClient.getQueriesData<InfiniteData<GetPlaylistItemsResponse>>({
      queryKey: ['playlist-items']
    })
    
    const playlistQuery = queries.find(([queryKey]) => {
      const key = queryKey as any[]
      return key[0] === 'playlist-items' && key[1]?.playlist_id === playlistId
    })
    
    if (playlistQuery && playlistQuery[1]) {
      const items = playlistQuery[1]
      const allTracks = items.pages.flatMap(page => page.items)
      return allTracks.some(item => {
        const trackItem = item.track as Track
        return trackItem.uri === trackUri
      })
    }
    
    return false
  }
  const handlePlaylistClick = (playlist: SimplifiedPlaylist) => {
    if (playlist.id) {
      if (selectedPlaylistId === playlist.id) {
        setSelectedPlaylistId(null)
      } else {
        setSelectedPlaylistId(playlist.id)
      }
    }
  }

  const doneButtonRef = useRef<HTMLButtonElement>(null)

  const handleConfirm = async () => {
    if (selectedPlaylistId && track?.uri) {
      const selectedPlaylist = playlists.find(p => p.id === selectedPlaylistId)
      const playlistName = selectedPlaylist?.name || 'Playlist'
      const playlistImage = selectedPlaylist?.images?.[0]?.url || null
        
      onSelect(selectedPlaylistId)
      
      setLastAddedPlaylistId(selectedPlaylistId)
      setLastAddedTrackUri(track.uri)
      setLastSnapshotId(null)
      
      setSnackbarMessage(playlistName)
      setSnackbarPlaylistImage(playlistImage)
      onClose()
      
      setTimeout(() => {
        setSnackbarOpen(true)
      }, 300)
    } else {
      onClose()
    }
  }

  const handleSnackbarClose = () => {
    setSnackbarOpen(false)
  }

  const handleUndo = async () => {
  if (lastAddedPlaylistId && lastAddedTrackUri) {
    try {
      await removeTracksFromPlaylist({
        playlist_id: lastAddedPlaylistId,
        tracks: [{ uri: lastAddedTrackUri }],
        snapshot_id: lastSnapshotId || undefined,
      })
      const playlistTotalsKey = 'playlist_tracks_totals'
      const storedTotals = JSON.parse(localStorage.getItem(playlistTotalsKey) || '{}')
      const currentTotal = queryClient.getQueriesData<InfiniteData<GetCurrentUserPlaylistResponse>>(
        { queryKey: ["current-user-playlists"] }
      )?.[0]?.[1]?.pages?.flatMap(page => page.items)
        .find(p => p.id === lastAddedPlaylistId)?.tracks?.total || 0
      
      const newTotal = Math.max(0, currentTotal - 1)
      storedTotals[lastAddedPlaylistId] = newTotal
      localStorage.setItem(playlistTotalsKey, JSON.stringify(storedTotals))
      
      queryClient.setQueriesData<InfiniteData<GetCurrentUserPlaylistResponse>>(
        { queryKey: ["current-user-playlists"] },
        (oldData) => {
          if (!oldData) return oldData

          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              items: page.items.map((playlist) => {
                if (playlist.id === lastAddedPlaylistId) {
                  return {
                    ...playlist,
                    tracks: {
                      ...playlist.tracks,
                      total: newTotal,
                    },
                  }
                }
                return playlist
              }),
            })),
          }
        }
      )
      
      queryClient.invalidateQueries({ 
        queryKey: ['playlist-detail', lastAddedPlaylistId] 
      })
      
      queryClient.invalidateQueries({ 
        queryKey: ['playlist-items'] 
      })
      
      try {
        const updatedPlaylist = await getPlaylist({ playlist_id: lastAddedPlaylistId })
        if (updatedPlaylist && updatedPlaylist.tracks?.total !== undefined) {
          const actualTotal = updatedPlaylist.tracks.total
          const storedTotals = JSON.parse(localStorage.getItem(playlistTotalsKey) || '{}')
          storedTotals[lastAddedPlaylistId] = actualTotal
          localStorage.setItem(playlistTotalsKey, JSON.stringify(storedTotals))
          
          queryClient.setQueriesData<InfiniteData<GetCurrentUserPlaylistResponse>>(
            { queryKey: ["current-user-playlists"] },
            (oldData) => {
              if (!oldData) return oldData

              return {
                ...oldData,
                pages: oldData.pages.map((page) => ({
                  ...page,
                  items: page.items.map((playlist) => {
                    if (playlist.id === lastAddedPlaylistId) {
                      return {
                        ...playlist,
                        tracks: {
                          ...playlist.tracks,
                          total: actualTotal,
                        },
                      }
                    }
                    return playlist
                  }),
                })),
              }
            }
          )
        }
      } catch (error) {
        console.error('Failed to fetch updated playlist:', error)
      }
      setSnackbarOpen(false)
      setLastAddedPlaylistId(null)
      setLastAddedTrackUri(null)
      setLastSnapshotId(null)
    } catch (error) {
      console.error('Failed to undo:', error)
    }
  }
}  

  return (
    <>
     <Dialog
      open={open}
      onClose={onClose}
      slots={{ transition: Slide }}
      slotProps={{ 
        transition: { direction: 'up' } as any,
      }}
      maxWidth={false}
      sx={{
        '& .MuiDialog-container': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
        '& .MuiDialog-paper': {
          backgroundColor: '#121212',
          color: 'white',
          borderRadius: '8px',
          width: '380px',
          maxWidth: '90vw',
          margin: 0,
        },
        '& .MuiDialogTitle-root': {
          padding: '16px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          backgroundColor: 'rgba(18, 18, 18, 0.7)',
        },
      }}
    >
      <DialogTitle>
        <Typography variant="h1"  className={styles.dialogTitleText}>
          Select a playlist
        </Typography>
        {track && (
          <Box className={styles.trackInfoContainer}>
            <Box className={styles.trackImageWrapper}>
              <Box className={styles.trackImageBox}>
                {track.album?.images?.[2]?.url || track.album?.images?.[0]?.url ? (
                  <img
                    src={track.album?.images?.[2]?.url || track.album?.images?.[0]?.url || ''}
                    alt={track.name || ''}
                    className={styles.trackImage}
                  />
                ) : (
                  <Box className={styles.trackImagePlaceholder}>
                    <MusicNoteOutlined sx={{ color: '#1ed760', fontSize: 32 }} />
                  </Box>
                )}
              </Box>
            </Box>

            <Box className={styles.trackInfo}>
              <Typography
                variant="body1"
                className={styles.trackName}
              >
                {track.name || 'Unknown'}
              </Typography>
              <Typography
                variant="body2"
                className={styles.trackArtists}
              >
                {track.artists?.map(a => a.name).join(', ') || 'Unknown'}
              </Typography>
            </Box>
            
          </Box>
        )}
      </DialogTitle>
      <DialogContent className={styles.dialogContent}>
        {isLoading ? (
          <Box className={styles.loadingContainer}>
            <LoadingSpinner />
          </Box>
        ) : playlists.length === 0 ? (
          <Box className={styles.emptyContainer}>
            <Typography variant="body1" className={styles.emptyText}>
              No playlists found
            </Typography>
          </Box>
        ) : (
          <Box className={styles.playlistList}>
            {playlists.map((playlist) => {
              const hasImage = playlist.images && playlist.images.length > 0
              const isSelected = selectedPlaylistId === playlist.id
              const isTrackAlreadyInPlaylist = track?.uri && playlist.id 
                ? isTrackInPlaylist(playlist.id, track.uri)
                : false

              const playlistItem = (
                <Box
                  key={playlist.id}
                  className={`${styles.playlistItem} ${isSelected ? styles.selected : ''}`}
                  onClick={() => {
                    if (!isTrackAlreadyInPlaylist) {
                      handlePlaylistClick(playlist)
                    }
                  }}
                  sx={{
                    opacity: isTrackAlreadyInPlaylist ? 0.5 : 1,
                    cursor: isTrackAlreadyInPlaylist ? 'not-allowed' : 'pointer',
                  }}
                >
                  <Box className={styles.playlistImage}>
                    {hasImage ? (
                      <img
                        src={playlist.images?.[0]?.url}
                        alt={playlist.name}
                      />
                    ) : (
                      <MusicNoteOutlined
                        sx={{
                          width: 32,
                          height: 32,
                          color: '#1ed760'
                        }}
                      />
                    )}
                  </Box>
                  <Box className={styles.playlistInfo}>
                    <Typography 
                      variant="body1" 
                      className={styles.playlistName}
                    >
                      {playlist.name}
                    </Typography>
                    <Typography variant="body2" className={styles.playlistMeta}>
                      {playlist.tracks?.total || 0}  · {playlist.owner?.display_name || 'Unknown'}
                    </Typography>
                  </Box>
                  <Radio
                    checked={isSelected}
                    disabled={isTrackAlreadyInPlaylist}
                    className={`${styles.radioButton} ${isSelected ? styles.checked : ''}`}
                  />
                </Box>
              )

              return isTrackAlreadyInPlaylist ? (
                <Tooltip 
                  key={playlist.id}
                  title="This song is already in this playlist."
                  arrow
                  placement="top"
                  slotProps={{
                    tooltip: {
                      sx: {
                        backgroundColor: '#121212',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: 400,
                        padding: '8px 12px',
                        borderRadius: '4px',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                        '& .MuiTooltip-arrow': {
                          color: '#121212',
                        },
                      },
                    },
                  }}
                >
                  {playlistItem}
                </Tooltip>
              ) : (
                playlistItem
              )
            })}
            <div ref={ref} className={styles.intersectionObserver}>
              {isFetchingNextPage && (
                <Box className={styles.loadingContainer}>
                  <LoadingSpinner />
                </Box>
              )}
            </div>
          </Box>
        )}
      </DialogContent>
      <Box className={styles.footerContainer}>
        <Button
          onClick={onClose}
          className={styles.cancelButton}
        >
          Cancel
        </Button>
        <Button
          ref={doneButtonRef}
          onClick={handleConfirm}
          variant="contained"
          className={styles.doneButton}
          disabled={!selectedPlaylistId}
        >
          Done
        </Button>
      </Box>
    </Dialog>
    <Snackbar
      open={snackbarOpen}
      autoHideDuration={5000}
      onClose={handleSnackbarClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
       className={styles.snackbar}
        sx={{
          top: '8px !important',
          margin: '8px',
          '& .MuiSnackbarContent-root': {
            display: 'flex',
            flexWrap: 'nowrap',
            alignItems: 'center',
            paddingLeft: '32px',
            paddingRight: '16px',
            paddingTop: '12px',
            paddingBottom: '12px',
            backgroundColor: '#121212',
            color: 'white',
            borderRadius: '500px',
            maxWidth: 'none !important',
             minWidth: 'auto !important',
            width: 'fit-content !important',
            '& .MuiSnackbarContent-message': {
              padding: '0 !important',
              marginRight: '16px',
              flex: '0 0 auto !important',
              minWidth: 0,
              width: 'auto !important',
              maxWidth: 'none !important',
            },
            '& .MuiSnackbarContent-action': {
              padding: 0,
              marginLeft: '16px',
              marginRight: 0,
              flex: '0 0 auto',
            },
            '@media (max-width: 300px)': { 
              paddingLeft: '32px',
              paddingRight: '16px',
              maxWidth: 'calc(100vw - 32px) !important',
            },
          },
        }}
      message={
        <Box className={styles.snackbarMessageContainer} sx={{
          flex: '0 0 auto !important', 
          width: 'auto !important',
        }}>
          {snackbarPlaylistImage ? (
            <Box
              component="img"
              src={snackbarPlaylistImage}
              alt={snackbarMessage}
              className={styles.snackbarImage}
            />
          ) : (
            <Box className={styles.snackbarImagePlaceholder}>
              <MusicNoteOutlined sx={{ color: '#1ed760', fontSize: 32 }} />
            </Box>
          )}
      <Box className={styles.snackbarTextContainer}>
        <Typography variant="body2" className={styles.snackbarLabel}>
          Added to
        </Typography>
        <Typography 
          variant="body1" 
          className={styles.snackbarPlaylistName}
          sx={{
            width: '100%',
            maxWidth: '100%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
            {snackbarMessage && snackbarMessage.length > 20 
            ? `${snackbarMessage.substring(0, 20)}...` 
            : snackbarMessage}
          </Typography>
        </Box>
      </Box>
      }
      action={
        <Button
          size="small"
          color="inherit"
          onClick={handleUndo}
          className={styles.undoButton}
        >
          UNDO
        </Button>
      }      
    />
    </>
  )
}

export default PlaylistSelectModal