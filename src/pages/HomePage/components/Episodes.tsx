import { Box, Grid, Typography } from '@mui/material'
import useGetHomeEpisodes from '../../../hooks/useGetHomeEpisodes'
import LoadingSpinner from '../../../common/components/LoadingSpinner';
import ErrorMessage from '../../../common/components/ErrorMessage';
import Card from '../../../common/components/Card';

const Episodes = () => {
  const {data, error, isLoading} = useGetHomeEpisodes();
  if(isLoading){
    return <LoadingSpinner/>
  }
  if(error){
    return <ErrorMessage error={error} />
  }
  const episodes = (data?.episodes?.items || []).filter((episode): episode is NonNullable<typeof episode> => episode !== null && episode !== undefined)
  
  return (
    <>
      {episodes.length > 0 && (
        <div>
          <Typography variant='h1' padding="8px">
            Episodes
          </Typography>
          <Box sx={{ 
            display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '15px',
              maxWidth: '1400px',
              margin: '0 auto',
          }}>
            <Grid 
              container 
              spacing={2}
              columns={{ xs: 12, sm: 12, md: 12 }}
            >
              {episodes.map((episode) => {
                const episodeImages = Array.isArray(episode.images) ? episode.images : (episode.images ? [episode.images] : [])
                const showName = 'show' in episode ? (episode as any).show?.name : undefined
                return (
                  <Grid 
                    size={{ 
                      xs: 6,
                      sm: 4,
                      md: 3,
                      lg: 2
                    }} 
                    key={episode.id}
                  >
                    <Card 
                      image={episodeImages[0]?.url || ''} 
                      name={episode.name} 
                      artistName={showName} 
                    />
                  </Grid>
                )
              })}
            </Grid>
          </Box>
        </div>
      )}
    </>
  )
}

export default Episodes