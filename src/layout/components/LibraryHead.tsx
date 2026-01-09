import { Box, Button, Tooltip, Typography, styled } from '@mui/material'
import BookmarkIcon from '@mui/icons-material/Bookmark'
import AddIcon from '@mui/icons-material/Add'
import { useState, useRef } from 'react'
import useCreatePlaylist from '../../hooks/useCreatePlaylist'
import useGetCurrentUserPlaylists from '../../hooks/useGetCurrentUserPlaylists'
import useGetCurrentUserProfile from '../../hooks/useGetCurrentUserProfile'
import { getSpotifyAuthUrl } from '../../utils/auth'
import CreatePlaylistModal from '../../common/components/CreatePlaylistModal'

const Head = styled("div")({
  display: "flex",
  alignItems: "center",
  padding: "8px",
  justifyContent: "space-between",
})

const AddButton = styled(Button)({
  minWidth: 'auto',
  width: '35px',
  height: '35px',
  padding: '4px',
  borderRadius: '50%',
})

const LibraryHead = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const {mutate: createPlaylist} = useCreatePlaylist()
  const {data: playlistsData, error: playlistsError} = useGetCurrentUserPlaylists({limit:10, offset:0})
  const {data: userProfile, error: userProfileError} = useGetCurrentUserProfile()
  const totalPlaylists = playlistsData?.pages[0]?.total || 0
  const showCount = userProfile && !userProfileError && !playlistsError

  const handleCreatePlaylist = () => {
    if (userProfile){
      buttonRef.current?.blur()
      setIsModalOpen(true)
    }else {
      getSpotifyAuthUrl()
    }
  }

  const handleClose = () => {
    setIsModalOpen(false)
    setTimeout(() => {
      buttonRef.current?.blur()
    }, 0)
  }

  const handleCreate = (name: string) => {
    createPlaylist({name})
  }

  const addButton = (
    <AddButton ref={buttonRef} onClick={handleCreatePlaylist}>
      <AddIcon/>
    </AddButton>
  )

  return (
    <>
      <Head>
        <Box display={"flex"} alignItems={"center"}>
          <BookmarkIcon sx={{ marginRight: "20px"}}/>
          <Typography variant='h2' fontWeight={700}>
            Your Library{showCount ? ` (${totalPlaylists})` : ''}
          </Typography>
        </Box>
        {userProfile ? (
          addButton
        ) : (
          <Tooltip title="Log in to create playlists." placement="top">
            {addButton}
          </Tooltip>
        )}
      </Head>
      <CreatePlaylistModal
        open={isModalOpen}
        onClose={handleClose}
        onCreate={handleCreate}
        defaultName={`[${totalPlaylists + 1}] My Playlist`}
      />
    </>
  )
}

export default LibraryHead