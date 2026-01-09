import NewReleases from './components/NewReleases'
import Tracks from './components/Tracks'
import Albums from './components/Albums'
import Artists from './components/Artists'
import Playlists from './components/Playlists'
import Shows from './components/Shows'
import Episodes from './components/Episodes'
import Audiobooks from './components/Audiobooks'
import styles from './HomePage.module.css'
import { Box } from '@mui/material'
import { useRef } from 'react'
import ScrollToTop from '../../common/components/ScrollToTop'

const HomePage = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef} className={styles.rootContainer}>
      <NewReleases/>
      <Tracks/>
      <Albums/>
      <Artists/>
      <Playlists/>
      <Shows/>
      <Episodes/>
      <Audiobooks/>
      <Box sx={{ height: '75px', flexShrink: 0 }} />
      <ScrollToTop containerRef={containerRef} />
    </div>
  )
}

export default HomePage