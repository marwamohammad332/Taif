import React from 'react'
import Categories from '../Categories'
import { AppBar, Box, Container, InputBase, Toolbar, Typography, styled, alpha, IconButton, Button, Chip, Tooltip, Alert, CircularProgress } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search';
import Badge from '@mui/material/Badge';
import AccountCircle from '@mui/icons-material/AccountCircle';
import { Link } from 'react-router';
import { useAuthStore } from '../../store/useAuthStore';
import { useThemeStore } from '../../store/themeStore';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import useCart from '../../hooks/useCart';

const Search = styled('div')(({ theme }) => ({

  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));
const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));


const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

export default function Navbar() {
  
  const {data,isPending,isError} = useCart();
  
const token =useAuthStore ((state)=>state.token);
const logout =useAuthStore ((state)=>state.logout);
const toggleMode = useThemeStore ((state)=>state.toggleMode);
const mode = useThemeStore((state)=>state.mode);
 if (isPending){
         return <CircularProgress />
      }
      if(isError){
          return<Alert severity='error'>Failed to load cart items</Alert>
      }
  return (
 
    <AppBar position="sticky" sx={{ width: '100%', 
    backgroundColor: "navBackground.main",
     color:'primary.main',
      boxShadow: 'none',
       py: 1 }}>
      <Container maxWidth='lg'>
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'nowrap',
          gap: 2,
          width: '100%'
        }}>
          <Toolbar disableGutters sx={{
            mb: 2
          }}>
            <Box component={Link} to={'/'} sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'start',
              textDecoration: 'none',
              color:'tertiary.main'
            }}>
              <Typography variant='h6' sx={{
                fontWeight: '500',
                fontSize: '28px',
                lineHeight: '36px',
                 color:'primary.main'
              }}>
                TAIF
              </Typography>

              <Typography style={{
                color: "tertiary.main",
                fontSize: '11px',
                fontWeight: '500',
                lineHeight: '14px',
                letterSpacing: '0.33px'
              }}>
                Everything for your family
              </Typography>
            </Box>
          </Toolbar>
          <Search sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flex: 1,
            maxWidth: '54%',
            boxShadow: 1,
            borderRadius: '9999px',
            px: 4,
            py: .5
          }}>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search for baby care, clothing, essentials..."
              inputProps={{ 'aria-label': 'search' }}
            />
            
          </Search>

          <Box>
            <Tooltip title={mode=="light"?"Dark mode":"Light mode"}>
              <IconButton onClick={toggleMode}  sx={{
              color:'primary.main'
            }}>
              {mode=="light"?<DarkModeOutlinedIcon/>:<LightModeOutlinedIcon />}
            </IconButton>
            </Tooltip>
            
            <IconButton
              size="large"
            >
              <Badge badgeContent={data.items.reduce((sum, item) => sum + item.count, 0)} color="error"  component={Link} to={'/Cart'}>
                <ShoppingBagOutlinedIcon sx={{
              color:'primary.main'
            }} />
              </Badge>
            </IconButton>
            <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-haspopup="true"
              component={Link}
              to={token? '/Profile' : '/Login'} sx={{
                color:"primary.main"
              }}
            >
              <AccountCircle />
            </IconButton>
          </Box>

        </Box>



        <Box sx={{ overflowX: 'auto' }}>
          <Categories wrap="nowrap">
            {(category) => (
              <Chip
                component={Link}
                to={`/Category/${category.id}`}
                label={category.name}
                clickable
                sx={{
                  fontSize: '14px',
                  fontWeight: '500',
                  lineHeight: '20px',
                  letterSpacing: '0.14px',
                  color: 'tertiary.main',
                  background: 'none',
                  p: 0,
                  '& .MuiChip-label': { px: 0 },
                  transition: 'color 0.2s',
                  '&:hover': { background: 'none', color: "tertiary.dark" },
                }}
              />
            )}
          </Categories>
        </Box>
      </Container>

    </AppBar>

  )
}
