import { Box, CircularProgress, Container, Divider, List, ListItemButton, ListItemText, Paper, Typography } from '@mui/material'
import React from 'react'
import { Link, Navigate, NavLink, Outlet, useNavigate } from 'react-router'
import { useAuthStore } from '../../store/useAuthStore'
import useProfile from '../../hooks/useProfile'
import ProfileNav from '../../component/ProfileComponent/ProfileNav'

export default function ProfileLayout() {
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();
    const token = useAuthStore((state) => state.token);
    const { data, isPending } = useProfile();
    if (!token) return <Navigate to="/" replace />
    if (isPending) return <CircularProgress />
    console.log(data);

    const handleLogout = () => {
        logout()
        navigate('/')
    }
    return (
        <Container>
            <ProfileNav />
            <Box
                sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' }, gap: 3,alignItems: 'start' }}>
                <Box sx={{display: 'flex', flexDirection: 'column', gap: 2, position: { xs: 'static', md: 'sticky' },
                    top: 150}}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant='h4'>
                            {data.fullName}
                        </Typography>
                        <Typography variant='body2'>
                            {data.email}
                        </Typography>
                    </Paper>
                    <Paper sx={{ p: 1 }}>
                        <List sx={{ p: 1 }}>
                            <ListItemButton component={NavLink} to='/Profile' end>
                                <ListItemText primary="Account Info" />
                            </ListItemButton>
                            <ListItemButton component={NavLink} to='/Profile/Orders'>
                                <ListItemText primary="My Orders" />
                            </ListItemButton>
                            <ListItemButton component={NavLink} to='/Profile/WishList'>
                                <ListItemText primary="Wishlist" />
                            </ListItemButton>
                            <Divider />
                            <ListItemButton onClick={handleLogout}>
                                <ListItemText primary="Logout" />
                            </ListItemButton>
                        </List>
                    </Paper>
                </Box>


                <Outlet />

            </Box>
        </Container>

    )
}
