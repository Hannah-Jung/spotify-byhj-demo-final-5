import { Box, styled, Typography } from '@mui/material'
import { NavLink, Outlet, useLocation } from 'react-router'
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import LibraryHead from './components/LibraryHead';
import Library from './components/Library';
import Navbar from './components/Navbar';
import useGetCurrentUserPlaylists from '../hooks/useGetCurrentUserPlaylists';
import useGetCurrentUserProfile from '../hooks/useGetCurrentUserProfile';
import ErrorMessage from '../common/components/ErrorMessage';
import { useEffect } from 'react';

const Layout = styled("div")({
  display: "flex",
  height: "100vh",
  padding: "8px",
  gap: "8px",
  backgroundColor: "#000",
})

const Sidebar = styled("div")(({theme})=>({
  width: "300px !important",
  maxWidth: "300px !important",
  minWidth: "300px !important",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  flexShrink: 0, 
  [theme.breakpoints.down("sm")]: {
    display: "none",
  }
}))

const ContentBox = styled(Box)(({theme})=>({
  borderRadius: "8px",
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  width: "100%",
  minWidth: 0,
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  position: "relative",
}))

const NavList = styled("ul")({
  listStyle: "none",
  padding: "11px",
  margin: 0,
  gap: "8px",
  display: "flex",
  flexDirection: "column",
})

const StyledNavLink = styled(NavLink)(({theme})=>({
  textDecoration: "none",
  display: "flex",
  alignItems: "center",
  gap: "20px",
  color: theme.palette.text.secondary,
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    color: theme.palette.text.primary,
  },
  "&.active": {
    color: theme.palette.text.primary,
  },
}))

const AppLayout = () => {
  const location = useLocation()
  const { error: playlistsError } = useGetCurrentUserPlaylists({limit:10, offset:0})
  const { data: userProfile, error: userProfileError } = useGetCurrentUserProfile()
  
  const libraryError = userProfile ? (playlistsError || userProfileError) : null
  
  useEffect(() => {
    if (libraryError) {
      const currentUrl = location.pathname + location.search
      localStorage.setItem('error_return_url', currentUrl)
    }
  }, [libraryError, location])

  return (
    <Layout>
      <Sidebar>
        <ContentBox>
          <NavList>
            <StyledNavLink to='/'>
              <HomeIcon/>
              <Typography variant='h2' fontWeight={700}>Home</Typography> 
            </StyledNavLink>
            <StyledNavLink to='/search'>
              <SearchIcon/>
              <Typography variant='h2' fontWeight={700}>Search</Typography>
            </StyledNavLink>
          </NavList>
        </ContentBox>
        <ContentBox height="100%">
          <LibraryHead/>
          <Library/>
        </ContentBox> 
      </Sidebar>
      <ContentBox>
        <Navbar hasError={!!libraryError}/>
        {libraryError ? (
          <ErrorMessage error={libraryError} userProfile={userProfile} />
        ) : (
          <Outlet/>
        )}
      </ContentBox>     
    </Layout>
  )
}

export default AppLayout