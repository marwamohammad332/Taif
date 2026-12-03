import { Avatar, Box, CircularProgress, Container, Divider, List, ListItemButton, ListItemText, Paper, Typography } from '@mui/material'
import React from 'react'
import { Link, Navigate, NavLink, Outlet, useNavigate } from 'react-router'
import { useAuthStore } from '../../store/useAuthStore'
import useProfile from '../../hooks/useProfile'
import ProfileNav from '../../component/ProfileComponent/ProfileNav'
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';

function getInitials(name = '') {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ProfileLayout() {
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
                        <Avatar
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
                        <Box>
                            <Typography variant='h5' sx={{ fontSize: '1.375rem' }}>
                                {data.fullName}
                            </Typography>
                            <Typography variant='body2'>
                                {data.email}
                            </Typography>
                        </Box>

                    </Paper>
                    <Paper sx={{ p: 1 }}>
                        <List sx={{ p: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <ListItemButton sx={{
                                display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: 2,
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
                                display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: 2,
                                '&:hover': {
                                    bgcolor: 'secondary.main',
                                    color: 'primary.dark',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.dark',
                                    },
                                },'&.active': {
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
                            </ListItemButton>
                            <ListItemButton sx={{
                                display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: 2,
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
                                display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: 2, '&:hover': {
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
