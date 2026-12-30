import { Avatar, Badge, Box, Container, Divider, List, ListItemButton, ListItemText, Paper, Skeleton, Typography } from '@mui/material'; import React from 'react'; import { Navigate, NavLink, Outlet, useNavigate } from 'react-router'; import { useAuthStore } from '../../store/useAuthStore'; import useProfile from '../../hooks/useProfile'; import ProfileNav from '../../component/ProfileComponent/ProfileNav'; import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined'; import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'; import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined'; import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined'; import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'; import styled from '@emotion/styled'; import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#44b700',
    color: '#44b700',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: 'ripple 1.2s infinite ease-in-out',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

const navItemSx = {
  display: 'flex', alignItems: 'center', gap: { xs: 0.5, md: 2 }, borderRadius: { xs: 99, md: 2 },
  width: { xs: 'auto', md: '100%' },
  '& .MuiSvgIcon-root': { display: { xs: 'none', md: 'block' } },
  flexShrink: 0,
  flexGrow: { xs: 0, md: 1 },
  whiteSpace: 'nowrap',
  '&:hover': { bgcolor: 'secondary.main', color: 'primary.dark' },
  '&.active': {
    bgcolor: 'secondary.dark', color: 'primary.main',
    '&::before': {
      display: { xs: 'none', md: 'block' },
      content: '""', position: 'absolute', insetInlineStart: 0,
      top: '20%', bottom: '20%', width: 5, borderRadius: 99, bgcolor: 'primary.main',
    },
  },
};

export default function ProfileLayout() {
  const { t } = useTranslation();
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const token = useAuthStore((state) => state.token);
  const { data, isPending } = useProfile();
  const queryClient = useQueryClient();
  const handleLogout = () => {
    logout();
    queryClient.clear();
    navigate('/', { replace: true });
  };

  if (!token) return <Navigate to="/" replace />;

  if (isPending) {
    return (
      <Container sx={{ pb: 10 }}>
        <ProfileNav />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0,1fr) minmax(0, 2fr)' },
            gap: 3,
            alignItems: 'start',
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Paper sx={{ p: { xs: 2, md: 3 }, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Skeleton variant="circular" width={64} height={64} />
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="70%" height={28} />
                <Skeleton variant="text" width="90%" height={20} />
              </Box>
            </Paper>
            <Paper sx={{ p: 1.5, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Skeleton variant="rounded" height={40} />
              <Skeleton variant="rounded" height={40} />
              <Skeleton variant="rounded" height={40} />
            </Paper>
          </Box>
          <Paper sx={{ p: 3 }}>
            <Skeleton variant="rounded" height={260} />
          </Paper>
        </Box>
      </Container>
    );
  }

  return (
    <Container sx={{ pb: 10 }}>
      <ProfileNav />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0,1fr) minmax(0, 2fr)' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            position: { xs: 'static', md: 'sticky' },
            top: 150,
            minWidth: 0,
          }}
        >
          <Paper
            sx={{
              p: { xs: 2, md: 3 },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <StyledBadge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              variant="dot"
            >
              <Avatar
                alt={t('profile.layout.avatarAlt', { name: data?.fullName || '' })}
                sx={{
                  width: 64,
                  height: 64,
                  bgcolor: 'primary.main',
                  color: 'white.main',
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {getInitials(data?.fullName)}
              </Avatar>
            </StyledBadge>

            <Box>
              <Typography sx={{ fontSize: '1.375rem', fontWeight: '600', textAlign: 'center' }}>
                {data?.fullName} <VerifiedOutlinedIcon sx={{ color: 'success.main' }} fontSize="small" />
              </Typography>

              <Typography sx={{ textAlign: 'center' }} variant="body2">
                {data?.email}
              </Typography>
              <Typography sx={{ mt: 0.5, textAlign: 'center' }} variant="body2">
                {t('profile.layout.verifiedMember')}
              </Typography>
            </Box>
          </Paper>

          <Paper sx={{ p: 1, minWidth: 0 }}>
            <List
              sx={{
                p: 1,
                display: 'flex',
                gap: 1,
                flexDirection: { xs: 'row', md: 'column' },
                overflowX: { xs: 'auto', md: 'visible' },
              }}
            >
              <ListItemButton sx={navItemSx} component={NavLink} to="/Profile" end>
                <BadgeOutlinedIcon fontSize="small" />
                <ListItemText
                  primary={t('profile.layout.nav.accountInfo')}
                  sx={{ m: 0 }}
                  slotProps={{
                    primary: {
                      sx: { fontSize: '0.875rem' },
                    },
                  }}
                />
              </ListItemButton>

              <ListItemButton sx={navItemSx} component={NavLink} to="/Profile/Orders">
                <LocalShippingOutlinedIcon fontSize="small" />
                <ListItemText
                  primary={t('profile.layout.nav.myOrders')}
                  slotProps={{
                    primary: {
                      sx: { fontSize: '0.875rem' },
                    },
                  }}
                />
                <Typography
                  variant="body2"
                  sx={{
                    px: 1,
                    py: 0.2,
                    bgcolor: { xs: 'none', md: 'secondary.darker' },
                    color: 'primary',
                    borderRadius: 90,
                    letterSpacing: '0.021rem',
                    fontWeight: '500',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {data?.orders?.length}{' '}
                  <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
                    {t('profile.layout.ordersBadge.active')}
                  </Box>
                </Typography>
              </ListItemButton>

              <ListItemButton sx={navItemSx} component={NavLink} to="/Profile/WishList">
                <FavoriteBorderOutlinedIcon fontSize="small" />
                <ListItemText
                  primary={t('profile.layout.nav.wishlist')}
                  slotProps={{
                    primary: {
                      sx: { fontSize: '0.875rem' },
                    },
                  }}
                />
              </ListItemButton>

              <Divider sx={{ my: 2, display: { xs: 'none', md: 'block' } }} />

              <ListItemButton
                sx={{
                  ...navItemSx,
                  color: 'warning.main',
                  '&:hover': { bgcolor: 'warning.light' },
                }}
                onClick={handleLogout}
              >
                <LogoutOutlinedIcon fontSize="small" />
                <ListItemText
                  primary={t('profile.layout.nav.logout')}
                  slotProps={{
                    primary: {
                      sx: { fontSize: '0.875rem' },
                    },
                  }}
                />
              </ListItemButton>
            </List>
          </Paper>
        </Box>

        <Outlet />
      </Box>
    </Container>
  );
}