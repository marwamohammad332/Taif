import { Box, Checkbox, FormControl, FormControlLabel, FormGroup, InputAdornment, InputLabel, Paper, TextField, Typography } from '@mui/material'
import React from 'react'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import PhoneIphoneOutlinedIcon from '@mui/icons-material/PhoneIphoneOutlined';
import useProfile from '../../hooks/useProfile';

export default function ProfileForm() {
    const { data } = useProfile();
    return (
        <Paper sx={{ p: 4 ,display:'flex',flexDirection:'column',gap:3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: "center", gap: 1 }}>
                    <Box sx={{ bgcolor: 'secondary.dark', px: 1.2, py: 0.8, borderRadius: 1000 }} >
                        <PersonOutlineOutlinedIcon sx={{ bgcolor: 'secondary.dark' }} />

                    </Box>
                    <Box>
                        <Typography variant='h5'>
                            Personal Information
                        </Typography>
                        <Typography variant='body2'>
                            Your identification details used for family billing & notifications.
                        </Typography>
                    </Box>
                </Box>
                <Typography variant='body2' sx={{ py: 0.5, px: 1, bgcolor: 'success.light', color: 'success.main', borderRadius: 90 }}>
                    Step 1 of 3
                </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <FormControl sx={{ mt: 3 }}>
                    <InputLabel shrink htmlFor={`Name`}>
                        Full Name
                    </InputLabel>
                    <TextField id={`Name`} fullWidth defaultValue={data.fullName} variant='outlined' size='small'
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                backgroundColor: '#EDF4FF', borderRadius: '8px', p: '12px', fontSize: '14px',
                                '& fieldset': {
                                    border: 'none',
                                }
                            }
                        }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position='start'>
                                        <PersonOutlinedIcon sx={{ fontSize: '14px' }} />
                                    </InputAdornment>
                                ),
                            }
                        }} />
                </FormControl>
                <Box sx={{ display: 'flex', gap: 3 }}>
                    <FormControl fullWidth sx={{ mt: 3 }}>
                        <InputLabel shrink htmlFor={`email`}>
                            Email Address
                        </InputLabel>
                        <TextField id={`email`} fullWidth defaultValue={data.email} variant='outlined' size='small'
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: '#EDF4FF', borderRadius: '8px', p: '12px', fontSize: '14px',
                                    '& fieldset': {
                                        border: 'none',
                                    }
                                }
                            }}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <MailOutlinedIcon sx={{ fontSize: '14px' }} />
                                        </InputAdornment>
                                    ),
                                }
                            }} />
                    </FormControl>
                    <FormControl fullWidth sx={{ mt: 3 }}>
                        <InputLabel shrink htmlFor={`email`}>
                            Mobile Phone Number
                        </InputLabel>
                        <TextField id={`email`} fullWidth defaultValue={data.phoneNumber} variant='outlined' size='small'
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: '#EDF4FF', borderRadius: '8px', p: '12px', fontSize: '14px',
                                    '& fieldset': {
                                        border: 'none',
                                    }
                                }
                            }}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <PhoneIphoneOutlinedIcon sx={{ fontSize: '14px' }} />
                                        </InputAdornment>
                                    ),
                                }
                            }} />
                    </FormControl>
                </Box>
            </Box>
            <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
                <Typography variant='h7'>
                    Preferred Order Communication Channels
                </Typography>
                <Typography variant='body2'>
                    Select how dispatchers and courier drivers should contact you regarding packages.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <FormControlLabel sx={{ alignItems: 'flex-start', p: 2, bgcolor: 'secondary.main', borderRadius: 3 }} control={<Checkbox defaultChecked />}
                        label={
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1 }}>
                                <Typography variant='h7'>
                                    WhatsApp Updates
                                </Typography>
                                <Typography sx={{  }} variant='body2'>
                                    Fast dispatch alerts & driver location pin
                                </Typography>
                            </Box>
                        } />
                    <FormControlLabel sx={{ alignItems: 'flex-start', p: 2, bgcolor: 'secondary.main', borderRadius: 3 }} control={<Checkbox  />}
                        label={
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1 }}>
                                <Typography variant='h7'>
                                    Email Receipts
                                </Typography>
                                <Typography sx={{  }} variant='body2'>
                                    Tax invoices, order summary, tracking PDF
                                </Typography>
                            </Box>
                        } />
                    <FormControlLabel sx={{ alignItems: 'flex-start', p: 2, bgcolor: 'secondary.main', borderRadius: 3 }} control={<Checkbox  />}
                        label={
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1 }}>
                                <Typography variant='h7'>
                                    SMS Text
                                </Typography>
                                <Typography sx={{ }} variant='body2'>
                                    Standard text message delivery arrival pings
                                </Typography>
                            </Box>
                        } 
                    />
                </Box>
            </Box>
        </Paper>
    )
}
