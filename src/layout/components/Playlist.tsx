import { MusicNoteOutlined, PlayArrow } from '@mui/icons-material';
import type { SimplifiedPlaylist } from '../../models/playlist';
import styles from './Playlist.module.css'
import { Tooltip } from '@mui/material';
import { useEffect, useRef, useState } from 'react';

interface PlaylistProps {
  playlists: SimplifiedPlaylist[]
  onPlaylistClick?: (playlist: SimplifiedPlaylist) => void
  selectedPlaylistId?: string | null
}

const Playlist = ({ playlists, onPlaylistClick, selectedPlaylistId }: PlaylistProps) => {
  return (
    <div className={styles.playlistGrid}>
      {playlists.map((playlist) => {
        const hasImage = Boolean(playlist.images && playlist.images.length > 0);
        const isSelected = selectedPlaylistId === playlist.id;
        
        return (
          <PlaylistCard
            key={playlist.id}
            playlist={playlist}
            hasImage={hasImage}
            isSelected={isSelected}
            onPlaylistClick={onPlaylistClick}
          />
        );
      })}
    </div>
  );
};

const PlaylistCard = ({ 
  playlist, 
  hasImage, 
  isSelected, 
  onPlaylistClick 
}: { 
  playlist: SimplifiedPlaylist;
  hasImage: boolean;
  isSelected: boolean;
  onPlaylistClick?: (playlist: SimplifiedPlaylist) => void;
}) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ownerRef = useRef<HTMLParagraphElement>(null);
  const [showTitleTooltip, setShowTitleTooltip] = useState(false);
  const [showOwnerTooltip, setShowOwnerTooltip] = useState(false);

  useEffect(() => {
    const checkOverflow = () => {
      if (titleRef.current) {
        setShowTitleTooltip(titleRef.current.scrollHeight > titleRef.current.clientHeight);
      }
      if (ownerRef.current) {
        setShowOwnerTooltip(ownerRef.current.scrollHeight > ownerRef.current.clientHeight);
      }
    };
    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [playlist.name, playlist.owner?.display_name]);

  return (
    <div 
      className={`${styles.playlistCard} ${isSelected ? styles.selected : ''}`} 
      onClick={() => onPlaylistClick?.(playlist)} 
      data-playlist-id={playlist.id}
    >
      <div className={styles.playlistImage}>
        {hasImage ? (
          <img src={playlist.images?.[0]?.url} alt={playlist.name} />
        ) : (
          <MusicNoteOutlined sx={{ width: 32, height: 32, color: '#1ed760' }} />
        )}
        <PlayArrow className={styles.playlistPlayIcon} />
      </div>
      <div className={styles.playlistInfo}>
        <Tooltip 
          title={showTitleTooltip ? playlist.name : ''} 
          placement="bottom"
          arrow
          disableHoverListener={!showTitleTooltip}
        >
          <h3 ref={titleRef} className={styles.playlistTitle}>
            {playlist.name}
          </h3>
        </Tooltip>
        <Tooltip 
          title={showOwnerTooltip ? playlist.owner?.display_name || 'Unknown' : ''} 
          placement="bottom"
          arrow
          disableHoverListener={!showOwnerTooltip}
        >
          <p ref={ownerRef} className={styles.playlistOwner}>
            {playlist.tracks?.total || 0}<b> · </b>{playlist.owner?.display_name || 'Unknown'}
          </p>
        </Tooltip>
      </div>
    </div>
  );
};

export default Playlist;