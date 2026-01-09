import { useEffect, useState, useRef } from 'react'
import type { PlaylistTrack } from '../../../models/playlist'
import { TableCell, TableRow, Box, IconButton, Tooltip } from '@mui/material'
import type { Episode, Track } from '../../../models/track'
import styles from "../PlaylistDetailPage.module.css"
import { PlayArrow } from '@mui/icons-material'

interface DesktopPlaylistItemProps {
  index: number,
  item: PlaylistTrack,
}

const DesktopPlaylistItem = ({ item, index }: DesktopPlaylistItemProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const trackTitleRef = useRef<HTMLSpanElement>(null)
  const trackArtistRef = useRef<HTMLSpanElement>(null)
  const trackAlbumRef = useRef<HTMLSpanElement>(null)
  const [showTitleTooltip, setShowTitleTooltip] = useState(false)
  const [showArtistTooltip, setShowArtistTooltip] = useState(false)
  const [showAlbumTooltip, setShowAlbumTooltip] = useState(false)
  const isEpisode = (track: Track | Episode): track is Episode => {
    return "description" in track;
  };

  const track = item.track;
  if (!track) {
    return (
      <TableRow>
        <TableCell>{index}</TableCell>
        <TableCell colSpan={5}>No track data</TableCell>
      </TableRow>
    );
  }

  const isEp = isEpisode(track);
  const trackName = track.name || 'Unknown';
  const artistNames = !isEp 
    ? track.artists?.map((a) => a.name).join(', ') || 'Unknown'
    : 'N/A';
  const albumName = isEp ? "N/A" : track.album?.name || 'Unknown';

  const formatRelativeTime = (dateString: string): string => {
  const now = new Date();
  const addedDate = new Date(dateString);
  const diffMs = now.getTime() - addedDate.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);

  if (diffSeconds < 60) return `${diffSeconds} seconds ago`;
  if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)} minutes ago`;
  if (diffSeconds < 86400) return `${Math.floor(diffSeconds / 3600)} hours ago`;
  if (diffSeconds < 2592000) return `${Math.floor(diffSeconds / 86400)} days ago`;
  
  return addedDate.toLocaleDateString();
  };

  const formatDuration = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

  const [_refreshTime, setRefreshTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshTime(prev => prev + 1);
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const checkOverflow = () => {
      if (trackTitleRef.current) {
        setShowTitleTooltip(
          trackTitleRef.current.scrollHeight > trackTitleRef.current.clientHeight
        )
      }
      if (trackArtistRef.current) {
        setShowArtistTooltip(
          trackArtistRef.current.scrollHeight > trackArtistRef.current.clientHeight
        )
      }
      if (trackAlbumRef.current) {
        setShowAlbumTooltip(
          trackAlbumRef.current.scrollHeight > trackAlbumRef.current.clientHeight
        )
      }
    }

    checkOverflow()
    window.addEventListener('resize', checkOverflow)
    return () => window.removeEventListener('resize', checkOverflow)
  }, [trackName, artistNames, albumName])

  return (
    <TableRow onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} hover sx={{'& > *': { borderBottom: 'none !important' }}}>
      <TableCell className={styles.colIndex} sx={{ width: 50, padding: '2px 16px' }}>
        <Box className={styles.indexCell}>
          <span 
            className={styles.indexNumber}
            style={{ opacity: isHovered ? 0 : 1 }}
          >
            {index}
          </span>
          <IconButton
            className={styles.playButton}
            sx={{
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'scale(1)' : 'scale(0.8)',
              transition: 'opacity 0.2s ease, transform 0.2s ease',
              color: 'white',
              padding: '4px',
              '&:hover': {
                backgroundColor: 'transparent',
              }
            }}
          >
            <PlayArrow sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </TableCell>
      <TableCell className={styles.colTitleThumb} sx={{ width: 60, padding: '2px 16px' }}>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        width: '100%',
        height: 64 
      }}>
        <img
          src={(track as Track).album?.images?.[2]?.url || '/placeholder.png'}
          alt={albumName}
          style={{
            width: 40,
            height: 40,
            borderRadius: 4,
            objectFit: 'cover'
          }}
        />
      </Box>
    </TableCell>
      
      <TableCell className={styles.colTitle} sx={{ width: 350, padding: '2px 16px' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0, width: '100%' }}>
          <Tooltip 
            title={showTitleTooltip ? trackName : ''} 
            placement="top" 
            arrow
            disableHoverListener={!showTitleTooltip}
          >
            <span ref={trackTitleRef} className={styles.trackTitle}>
              {trackName}
            </span>
          </Tooltip>
          <Tooltip 
            title={showArtistTooltip ? artistNames : ''} 
            placement="top" 
            arrow
            disableHoverListener={!showArtistTooltip}
          >
            <span ref={trackArtistRef} className={styles.trackArtist}>
              {artistNames}
            </span>
          </Tooltip>
        </Box>
      </TableCell>
      
      <TableCell className={styles.colAlbum} sx={{ width: 250, padding: '2px 16px' }}>
        <Tooltip 
          title={showAlbumTooltip ? albumName : ''} 
          placement="top" 
          arrow
          disableHoverListener={!showAlbumTooltip}
        >
          <span ref={trackAlbumRef} className={styles.trackAlbum}>
            {albumName}
          </span>
        </Tooltip>
      </TableCell>
      
      <TableCell className={styles.colDate} sx={{ width: 150, padding: '2px 16px' }}>
        {item.added_at ? formatRelativeTime(item.added_at) : 'Unknown'}
      </TableCell>
      
      <TableCell className={styles.colDuration} sx={{ width: 80, padding: '2px 16px', textAlign: 'right' }}>
        {track.duration_ms ? formatDuration(track.duration_ms) : '0:00'}
      </TableCell>
    </TableRow>
  );
};

export default DesktopPlaylistItem;