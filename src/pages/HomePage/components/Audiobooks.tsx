import { Box, Grid, Typography } from '@mui/material'
import useGetHomeAudiobooks from '../../../hooks/useGetHomeAudiobooks'
import LoadingSpinner from '../../../common/components/LoadingSpinner';
import ErrorMessage from '../../../common/components/ErrorMessage';
import Card from '../../../common/components/Card';

const Audiobooks = () => {
  const {data, error, isLoading} = useGetHomeAudiobooks();
  if(isLoading){
    return <LoadingSpinner/>
  }
  if(error){
    return <ErrorMessage error={error} />
  }
  const audiobooks = (data?.audiobooks?.items || []).filter((audiobook): audiobook is NonNullable<typeof audiobook> => audiobook !== null && audiobook !== undefined)
  
  return (
    <>
      {audiobooks.length > 0 && (
        <div>
          <Typography variant='h1' padding="8px">
            Audiobooks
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
              {audiobooks.map((audiobook) => (
                <Grid 
                  size={{ 
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 2
                  }} 
                  key={audiobook.id}
                >
                  <Card 
                    image={audiobook.images?.[0]?.url || ''} 
                    name={audiobook.name} 
                    artistName={audiobook.author?.[0]?.name} 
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

export default Audiobooks