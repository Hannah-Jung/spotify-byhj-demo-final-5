import { Dialog, DialogContent, DialogTitle, Box, Typography, Button, TextField, Slide } from '@mui/material'
import { useState, useEffect, useRef } from 'react'
import styles from './CreatePlaylistModal.module.css'

interface CreatePlaylistModalProps {
  open: boolean
  onClose: () => void
  onCreate: (name: string) => void
  defaultName: string
}

const CreatePlaylistModal = ({ open, onClose, onCreate, defaultName }: CreatePlaylistModalProps) => {
  const [playlistName, setPlaylistName] = useState(defaultName)
  const [error, setError] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setPlaylistName(defaultName)
      setError(false)
      setTimeout(() => {
        inputRef.current?.focus()
        inputRef.current?.select()
      }, 100)
    }
  }, [open, defaultName])

  const handleCreate = () => {
    const trimmedName = playlistName.trim()
    if (trimmedName) {
      onCreate(trimmedName)
      onClose()
      setError(false)
    } else {
      setError(true)
    }
  }

  const handleCancel = () => {
    setError(false)
    onClose()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleCreate()
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPlaylistName(e.target.value)
    if (error) {
      setError(false)
    }
  }

  const isDoneDisabled = !playlistName.trim()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      slots={{ transition: Slide }}
      slotProps={{ 
        transition: { direction: 'up' } as any,
      }}
      maxWidth={false}
      sx={{
        '& .MuiDialog-container': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
        '& .MuiDialog-paper': {
          backgroundColor: '#121212',
          color: 'white',
          borderRadius: '8px',
          width: '380px',
          maxWidth: '90vw',
          margin: 0,
        },
        '& .MuiDialogTitle-root': {
          padding: '16px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          backgroundColor: 'rgba(18, 18, 18, 0.7)',
        },
      }}
    >
      <DialogTitle>
        <Typography variant="h1" className={styles.dialogTitleText}>
          Create a playlist
        </Typography>
      </DialogTitle>
      <DialogContent className={styles.dialogContent}>
        <Box className={styles.inputContainer}>
          <TextField
            inputRef={inputRef}
            label="Playlist Name"
            value={playlistName}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            fullWidth
            autoFocus
            variant="outlined"
            error={error}
            helperText={error ? 'Please name your new playlist.' : ''}
            className={styles.textField}
            slotProps={{
              input: {
                className: styles.input,
              },
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                color: 'white',
                '& fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                },
                '&:hover fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                },
                '&.Mui-focused fieldset': {
                  borderColor: error ? '#d32f2f' : 'white',
                },
                '&.Mui-error fieldset': {
                  borderColor: '#d32f2f',
                },
              },
              '& .MuiInputLabel-root': {
                color: 'rgba(255, 255, 255, 0.7)',
                '&.Mui-focused': {
                  color: error ? '#d32f2f' : 'white',
                },
                '&.Mui-error': {
                  color: '#d32f2f',
                },
              },
              '& .MuiFormHelperText-root': {
                color: '#d32f2f',
                marginTop: '8px',
              },
            }}
          />
        </Box>
      </DialogContent>
      <Box className={styles.footerContainer}>
        <Button
          onClick={handleCancel}
          className={styles.cancelButton}
        >
          Cancel
        </Button>
        <Button
          onClick={handleCreate}
          variant="contained"
          className={styles.doneButton}
          disabled={isDoneDisabled}
        >
          Done
        </Button>
      </Box>
    </Dialog>
  )
}

export default CreatePlaylistModal