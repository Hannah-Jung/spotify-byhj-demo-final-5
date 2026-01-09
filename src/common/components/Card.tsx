import { Typography, Tooltip } from '@mui/material'
import { MusicNoteOutlined } from '@mui/icons-material'
import styles from './Card.module.css'
import PlayButton from './PlayButton';
import { useRef, useState, useEffect } from 'react'

interface CardProps {
  name: string;
  image: string;
  artistName?: string;
  isArtist?: boolean;
}

const Card = ({image, name, artistName = 'Artist', isArtist = false}: CardProps) => {
  const hasImage = image && image.trim().length > 0;
  const titleRef = useRef<HTMLHeadingElement>(null)
  const artistRef = useRef<HTMLParagraphElement>(null)
  const [isTitleOverflowing, setIsTitleOverflowing] = useState(false)
  const [isArtistOverflowing, setIsArtistOverflowing] = useState(false)
  
  useEffect(() => {
    if (titleRef.current) {
      const isOverflowing = titleRef.current.scrollWidth > titleRef.current.clientWidth
      setIsTitleOverflowing(isOverflowing)
    }
  }, [name])

  useEffect(() => {
    if (artistRef.current) {
      const isOverflowing = artistRef.current.scrollWidth > artistRef.current.clientWidth
      setIsArtistOverflowing(isOverflowing)
    }
  }, [artistName])
  
  const titleElement = (
    <Typography 
      ref={titleRef}
      className={styles.cardTitle} 
      variant="h6" 
      paddingTop="12px"
    >
      {name}
    </Typography>
  )

  const artistElement = (
    <Typography 
      ref={artistRef}
      className={styles.cardArtist} 
      variant="body2" 
      color="text.secondary"
    >
      {artistName}
    </Typography>
  )
  
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        {hasImage ? (
          <img src={image} alt={name} className={`${styles.cardImage} ${isArtist ? styles.artistImage : ''}`}/>
        ) : (
          <div className={`${styles.defaultImage} ${isArtist ? styles.artistImage : ''}`}>
            <MusicNoteOutlined sx={{ width: 48, height: 48, color: '#1ed760' }} />
          </div>
        )}
        <PlayButton />
      </div>

      <div className={styles.cardContent}>
        {isTitleOverflowing ? (
          <Tooltip 
            title={name}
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
                  maxWidth: '300px',
                  '& .MuiTooltip-arrow': {
                    color: '#121212',
                  },
                },
              },
            }}
          >
            {titleElement}
          </Tooltip>
        ) : (
          titleElement
        )}
        {isArtistOverflowing ? (
          <Tooltip 
            title={artistName}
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
                  maxWidth: '300px',
                  '& .MuiTooltip-arrow': {
                    color: '#121212',
                  },
                },
              },
            }}
          >
            {artistElement}
          </Tooltip>
        ) : (
          artistElement
        )}
      </div>
    </div>
  )
}

export default Card