import { Box, Grid, Typography } from '@mui/material'
import useGetHomeTracks from '../../../hooks/useGetHomeTracks'
import LoadingSpinner from '../../../common/components/LoadingSpinner';
import ErrorMessage from '../../../common/components/ErrorMessage';
import Card from '../../../common/components/Card';

const Tracks = () => {
  const {data, error, isLoading} = useGetHomeTracks();
  if(isLoading){
    return <LoadingSpinner/>
  }
  if(error){
    return <ErrorMessage error={error} />
  }
  const tracks = (data?.tracks?.items || []).filter((track): track is NonNullable<typeof track> => track !== null && track !== undefined)
  
  return (
    <>
      {tracks.length > 0 && (
        <div>
          <Typography variant='h1' padding="8px">
            Tracks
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
              {tracks.map((track) => (
                <Grid 
                  size={{ 
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 2
                  }} 
                  key={track.id}
                >
                  <Card 
                    image={track.album?.images?.[0]?.url || ''} 
                    name={track.name || ''} 
                    artistName={track.artists?.[0]?.name} 
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </div>
      )}
    </>
  )
}

export default Tracks