import { Box, Grid, Typography } from '@mui/material'
import useGetHomePlaylists from '../../../hooks/useGetHomePlaylists'
import LoadingSpinner from '../../../common/components/LoadingSpinner';
import ErrorMessage from '../../../common/components/ErrorMessage';
import Card from '../../../common/components/Card';

const Playlists = () => {
  const {data, error, isLoading} = useGetHomePlaylists();
  if(isLoading){
    return <LoadingSpinner/>
  }
  if(error){
    return <ErrorMessage error={error} />
  }
  
  const playlists = (data?.playlists?.items || []).filter((playlist): playlist is NonNullable<typeof playlist> => playlist !== null && playlist !== undefined)
  
  return (
    <>
      {playlists.length > 0 && (
        <div>
          <Typography variant='h1' padding="8px">
            Playlists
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
              {playlists.map((playlist) => (
                <Grid 
                  size={{ 
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 2
                  }} 
                  key={playlist.id}
                >
                  <Card 
                    image={playlist.images && playlist.images.length > 0 ? playlist.images[0]?.url || '' : ''} 
                    name={playlist.name || ''} 
                    artistName={playlist.owner?.display_name || undefined} 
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

export default Playlists