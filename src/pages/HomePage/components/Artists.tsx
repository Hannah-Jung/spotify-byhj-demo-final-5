import { Box, Grid, Typography } from '@mui/material'
import useGetHomeArtists from '../../../hooks/useGetHomeArtists'
import LoadingSpinner from '../../../common/components/LoadingSpinner';
import ErrorMessage from '../../../common/components/ErrorMessage';
import Card from '../../../common/components/Card';

const Artists = () => {
  const {data, error, isLoading} = useGetHomeArtists();
  if(isLoading){
    return <LoadingSpinner/>
  }
  if(error){
    return <ErrorMessage error={error} />
  }
  const artists = (data?.artists?.items || []).filter((artist): artist is NonNullable<typeof artist> => artist !== null && artist !== undefined)
  
  return (
    <>
      {artists.length > 0 && (
        <div>
          <Typography variant='h1' padding="8px">
            Artists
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
              {artists.map((artist) => (
                <Grid 
                  size={{ 
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 2
                  }} 
                  key={artist.id}
                >
                  <Card 
                    image={artist.images?.[0]?.url || ''} 
                    name={artist.name || ''} 
                    isArtist={true}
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

export default Artists