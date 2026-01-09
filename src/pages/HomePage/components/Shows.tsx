import { Box, Grid, Typography } from '@mui/material'
import useGetHomeShows from '../../../hooks/useGetHomeShows'
import LoadingSpinner from '../../../common/components/LoadingSpinner';
import ErrorMessage from '../../../common/components/ErrorMessage';
import Card from '../../../common/components/Card';

const Shows = () => {
  const {data, error, isLoading} = useGetHomeShows();
  if(isLoading){
    return <LoadingSpinner/>
  }
  if(error){
    return <ErrorMessage error={error} />
  }
  const shows = (data?.shows?.items || []).filter((show): show is NonNullable<typeof show> => show !== null && show !== undefined)
  
  return (
    <>
      {shows.length > 0 && (
        <div>
          <Typography variant='h1' padding="8px">
            Podcasts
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
              {shows.map((show) => {
                const showImages = Array.isArray(show.images) ? show.images : (show.images ? [show.images] : [])
                return (
                  <Grid 
                    size={{ 
                      xs: 6,
                      sm: 4,
                      md: 3,
                      lg: 2
                    }} 
                    key={show.id}
                  >
                    <Card 
                      image={showImages[0]?.url || ''} 
                      name={show.name} 
                      artistName={show.publisher} 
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

export default Shows