import { Avatar, Badge, Box, CircularProgress, Container, Divider, List, ListItemButton, ListItemText, Paper, Typography } from '@mui/material'
import React from 'react'
import { Link, Navigate, NavLink, Outlet, useNavigate } from 'react-router'
import { useAuthStore } from '../../store/useAuthStore'
import useProfile from '../../hooks/useProfile'
import ProfileNav from '../../component/ProfileComponent/ProfileNav'
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import styled from '@emotion/styled'

function getInitials(name = '') {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ProfileLayout() {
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
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();
    const token = useAuthStore((state) => state.token);
    const { data, isPending } = useProfile();
    const handleLogout = () => {
        logout()
        navigate('/')
    }

    if (!token) return <Navigate to="/" replace />
    if (isPending) return <CircularProgress />
    console.log(data);


    return (
        <Container sx={{ pb: 10 }}>
            <ProfileNav />
            <Box
                sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' }, gap: 3, alignItems: 'start' }}>
                <Box sx={{
                    display: 'flex', flexDirection: 'column', gap: 2, position: { xs: 'static', md: 'sticky' },
                    top: 150
                }}>
                    <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                        <StyledBadge
                            overlap="circular"
                            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                            variant="dot"
                        > <Avatar
                            sx={{
                                width: 64,
                                height: 64,
                                bgcolor: 'primary.main',
                                color: '#fff',
                                fontSize: '1.5rem',
                                fontWeight: 600,
                                flexShrink: 0,
                            }}
                        >
                                {getInitials(data?.fullName)}
                            </Avatar>
                        </StyledBadge>

                        <Box>
                            <Typography sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }} variant='h5' sx={{ fontSize: '1.375rem' }}>
                                {data.fullName}  <VerifiedOutlinedIcon sx={{color:'success.main'}} fontSize='small' />
                            </Typography>

                            <Typography variant='body2'>
                                {data.email}
                            </Typography>
                            <Typography sx={{ mt: 0.5 }} variant='body2'>
                                Verified Member
                            </Typography>
                        </Box>

                    </Paper>
                    <Paper sx={{ p: 1 }}>
                        <List sx={{ p: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <ListItemButton sx={{
                                display: 'flex', alignItems: 'center', gap: 2, borderRadius: 2,
                                '&:hover': {
                                    bgcolor: 'secondary.main',
                                    color: 'primary.dark',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.dark',
                                    },
                                },
                                '&.active': {
                                    bgcolor: 'secondary.dark',
                                    color: 'primary.main',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.main',
                                    },
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        insetInlineStart: 0,
                                        top: '20%',
                                        bottom: '20%',
                                        width: 5,
                                        borderRadius: 99,
                                        bgcolor: 'primary.main',
                                    },
                                },
                            }} component={NavLink} to='/Profile' end >
                                <BadgeOutlinedIcon fontSize='small' />
                                <ListItemText primary="Account Info" slotProps={{
                                    primary: {
                                        sx: { fontSize: '0.875rem' },
                                    },
                                }} />
                            </ListItemButton>
                            <ListItemButton sx={{
                                display: 'flex', alignItems: 'center', gap: 2, borderRadius: 2,
                                '&:hover': {
                                    bgcolor: 'secondary.main',
                                    color: 'primary.dark',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.dark',
                                    },
                                }, '&.active': {
                                    bgcolor: 'secondary.dark',
                                    color: 'primary.main',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.main',
                                    },
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        insetInlineStart: 0,
                                        top: '20%',
                                        bottom: '20%',
                                        width: 5,
                                        borderRadius: 99,
                                        bgcolor: 'primary.main',
                                    },
                                },
                            }} component={NavLink} to='/Profile/Orders'>
                                <LocalShippingOutlinedIcon fontSize='small' />
                                <ListItemText primary="My Orders" slotProps={{
                                    primary: {
                                        sx: { fontSize: '0.875rem' },
                                    },
                                }} />
                                <Typography variant='body2' sx={{px:1,py:0.2,bgcolor:'secondary.darker',color:'primary',borderRadius:90,
                                    letterSpacing:'0.021rem',fontWeight:'500'
                                }}>
                                    {data.orders.length} active
                                </Typography>
                            </ListItemButton>
                            <ListItemButton sx={{
                                display: 'flex', alignItems: 'center', gap: 2, borderRadius: 2,
                                '&:hover': {
                                    bgcolor: 'secondary.main',
                                    color: 'primary.dark',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.dark',
                                    },
                                }, '&.active': {
                                    bgcolor: 'secondary.dark',
                                    color: 'primary.main',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.main',
                                    },
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        insetInlineStart: 0,
                                        top: '20%',
                                        bottom: '20%',
                                        width: 5,
                                        borderRadius: 99,
                                        bgcolor: 'primary.main',
                                    },
                                },
                            }} component={NavLink} to='/Profile/WishList'>
                                <FavoriteBorderOutlinedIcon fontSize='small' />
                                <ListItemText primary="Wishlist" slotProps={{
                                    primary: {
                                        sx: { fontSize: '0.875rem' },
                                    },
                                }} />
                            </ListItemButton>
                            <Divider sx={{ my: 2 }} />
                            <ListItemButton sx={{
                                display: 'flex', alignItems: 'center', gap: 2, borderRadius: 2, '&:hover': {
                                    bgcolor: 'secondary.light',
                                    color: 'primary.dark',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.dark',
                                    },
                                }
                            }} onClick={handleLogout}>
                                <LogoutOutlinedIcon fontSize='small' />
                                <ListItemText primary="Logout" slotProps={{
                                    primary: {
                                        sx: { fontSize: '0.875rem' },
                                    },
                                }} />
                            </ListItemButton>
                        </List>
                    </Paper>
                </Box>


                <Outlet />

            </Box>
        </Container>

    )
}
