import { Fab, Typography, Box } from '@mui/material'
import { KeyboardArrowUp } from '@mui/icons-material'
import { useState, useEffect } from 'react'
import type { RefObject } from 'react'

interface ScrollToTopProps {
  containerRef: RefObject<HTMLDivElement | null>
  bottom?: string
  threshold?: number
}

const ScrollToTop = ({ 
  containerRef, 
  bottom = '24px',
  threshold = 50 
}: ScrollToTopProps) => {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollTop = container.scrollTop
      const scrollHeight = container.scrollHeight
      const clientHeight = container.clientHeight
      const isAtBottom = scrollHeight - scrollTop - clientHeight < threshold

      setShowScrollTop(isAtBottom)
    }

    container.addEventListener('scroll', handleScroll)
    return () => {
      container.removeEventListener('scroll', handleScroll)
    }
  }, [containerRef, threshold])

  const scrollToTop = () => {
    const container = containerRef.current
    if (container) {
      container.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }

  if (!showScrollTop) return null

  return (
      <Fab
        color="primary"
        onClick={scrollToTop}
        size="small"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        sx={{
          position: 'absolute',
          bottom,
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'action.active',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          '&:hover': {
            backgroundColor: 'white',
            color: 'black'
          },
          zIndex: 1000,
        }}
      >
        <Box sx={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Box
            sx={{
              position: 'absolute',
              opacity: isHovered ? 0 : 1,
              transform: isHovered ? 'scale(0.8)' : 'scale(1)',
              transition: 'opacity 0.3s ease-in-out, transform 0.3s ease-in-out',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '100%',
            }}
          >
            <KeyboardArrowUp sx={{ fontSize: '32px' }} />
          </Box>
          <Box
            sx={{
              position: 'absolute',
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'scale(1)' : 'scale(0.8)',
              transition: 'opacity 0.3s ease-in-out, transform 0.3s ease-in-out',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '100%',
            }}
          >
            <Typography 
              variant="body2" 
              sx={{ 
                fontWeight: 800,
                fontSize: '12px',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
            >
              TOP
            </Typography>
          </Box>
        </Box>
      </Fab>
  )
}

export default ScrollToTop