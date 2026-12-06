import { Box, Button, FormControl, InputAdornment, InputLabel, Paper, TextField, Typography } from '@mui/material'
import React from 'react'
import LockResetOutlinedIcon from '@mui/icons-material/LockResetOutlined';
import KeyOutlinedIcon from '@mui/icons-material/KeyOutlined';
import HttpsOutlinedIcon from '@mui/icons-material/HttpsOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import { useNavigate } from 'react-router';

export default function ProfileChangePassword({ form }) {
    const { register, formState: { errors } } = form;
    const navigate = useNavigate();
    return (
        <>
            <Paper sx={{ p: { xs: 2, md: 4 }, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{
                        bgcolor: 'warning.light', color: 'warning.clear', px: 1.2, py: 1.2, borderRadius: 1000,
                        display: 'flex', alignItems: 'center'
                    }}>
                        <LockResetOutlinedIcon />
                    </Box>
                    <Box>
                        <Typography variant='h5'>
                            Security & Password
                        </Typography>
                        <Typography sx={{ mt: 0.5 }} variant='body2'>
                            Keep your domestic account secure with regular credential refreshes.
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{
                    width: '100%', mt: 1, display: 'grid', gridTemplateColumns: {
                        xs: 'minmax(0, 1fr)',
                        md: 'repeat(3, minmax(0, 1fr))'
                    }
                    , gap: 2, alignItems: 'flex-start'
                }}>
                    <FormControl sx={{ mt: 3, flex: 1 }}>
                        <InputLabel shrink htmlFor="currentPassword">
                            Current Password
                        </InputLabel>
                        <TextField
                            id="currentPassword"
                            type='password'
                            fullWidth
                            placeholder='••••••••••••'
                            variant='outlined'
                            size='small'
                            {...register('currentPassword')}
                            error={!!errors.currentPassword}
                            helperText={errors.currentPassword?.message}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <KeyOutlinedIcon sx={{ fontSize: '0.875rem' }} />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: 'secondary.main', borderRadius: 2, p: '0.6rem', fontSize: '0.75rem',
                                    '& fieldset': { border: 'none' },
                                },
                            }}
                        />
                    </FormControl>
                    <FormControl sx={{ mt: 3, flex: 1 }}>
                        <InputLabel shrink htmlFor="newPassword">
                            New Password
                        </InputLabel>
                        <TextField
                            id="newPassword"
                            type='password'
                            fullWidth
                            placeholder='At least 8 chars'
                            variant='outlined'
                            size='small'
                            {...register('newPassword')}
                            error={!!errors.newPassword}
                            helperText={errors.newPassword?.message}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <HttpsOutlinedIcon sx={{ fontSize: '0.875rem' }} />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: 'secondary.main', borderRadius: 2, p: '0.6rem', fontSize: '0.75rem',
                                    '& fieldset': { border: 'none' },
                                },
                            }}
                        />
                    </FormControl>
                    <FormControl sx={{ mt: 3, flex: 1 }}>
                        <InputLabel shrink htmlFor="confirmNewPassword">
                            Confirm New Password
                        </InputLabel>
                        <TextField
                            id="confirmNewPassword"
                            type='password'
                            fullWidth
                            placeholder='Re-type new password'
                            variant='outlined'
                            size='small'
                            {...register('confirmNewPassword')}
                            error={!!errors.confirmNewPassword}
                            helperText={errors.confirmNewPassword?.message}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <VerifiedUserOutlinedIcon sx={{ fontSize: '0.875rem' }} />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: 'secondary.main', borderRadius: 2, p: '0.6rem', fontSize: '0.75rem',
                                    '& fieldset': { border: 'none' },
                                },
                            }}
                        />
                    </FormControl>
                </Box>
                <Box sx={{
                    bgcolor: 'secondary.main', p: 2, borderRadius: 3, display: 'flex',
                    justifyContent: 'flex-end',
                }}>
                    <Button
                        type="button"
                        onClick={() => navigate('/ResetPassword')} variant="text" size="small"
                        sx={{ textTransform: 'none' }}
                    >
                        Forgot Password?
                    </Button>
                </Box>
            </Paper>
        </>
    )
}
