import { Box, Checkbox, FormControl, FormControlLabel, FormGroup, InputAdornment, InputLabel, Paper, TextField, Typography } from '@mui/material'
import React from 'react'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import PhoneIphoneOutlinedIcon from '@mui/icons-material/PhoneIphoneOutlined';


export default function ProfileForm({data }) {

    return (
         <Paper sx={{ p:  { xs: 2, md: 4 }, display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ bgcolor: 'secondary.dark', px: 1.2, py: 1.2, borderRadius: 1000, display: 'flex', alignItems: 'center' }}>
                        <PersonOutlineOutlinedIcon />
                    </Box>
                    <Box>
                        <Typography variant='h5'>
                            Personal Information
                        </Typography>
                        <Typography sx={{mt:0.5}} variant='body2'>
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
                    <InputLabel shrink htmlFor="Name">
                        Full Name
                    </InputLabel>
                    <TextField
                        id="Name"
                        fullWidth
                        value={data?.fullName || ''}
                        variant='outlined'
                        size='small'
                        slotProps={{
                            input: {
                                readOnly: true,
                                startAdornment: (
                                    <InputAdornment position='start'>
                                        <PersonOutlinedIcon sx={{ fontSize: '0.875rem' }} />
                                    </InputAdornment>
                                ),
                            },
                        }}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                backgroundColor: 'secondary.main', borderRadius: 2, p: '0.875rem', fontSize: '0.75rem',
                                '& fieldset': { border: 'none' },
                            },
                        }}
                    />
                </FormControl>

                <Box sx={{ display: 'grid',gridTemplateColumns:{
                    xs:'1fr',sm:'1fr 1fr'
                } ,gap:2}}>
                    <FormControl fullWidth sx={{ mt: 3, flex: 1, minWidth: 220 }}>
                        <InputLabel shrink htmlFor="email">
                            Email Address
                        </InputLabel>
                        <TextField
                            id="email"
                            fullWidth
                            value={data?.email || ''}
                            variant='outlined'
                            size='small'
                            slotProps={{
                                input: {
                                    readOnly: true,
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <MailOutlinedIcon sx={{ fontSize: '0.875rem' }} />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: 'secondary.main', borderRadius: 2, p: '0.875rem', fontSize: '0.75rem',
                                    '& fieldset': { border: 'none' },
                                },
                            }}
                        />
                    </FormControl>

                    <FormControl fullWidth sx={{ mt: 3, flex: 1, minWidth: 220 }}>
                        <InputLabel shrink htmlFor="Phone">
                            Mobile Phone Number
                        </InputLabel>
                        <TextField
                            id="Phone"
                            fullWidth
                            value={data?.phoneNumber || ''}
                            variant='outlined'
                            size='small'
                            slotProps={{
                                input: {
                                    readOnly: true,
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <PhoneIphoneOutlinedIcon sx={{ fontSize: '0.875rem' }} />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: 'secondary.main', borderRadius: 2, p: '0.875rem', fontSize: '0.75rem',
                                    '& fieldset': { border: 'none' },
                                },
                            }}
                        />
                    </FormControl>
                </Box>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant='h7'>
                    Preferred Order Communication Channels
                </Typography>
                <Typography variant='body2'>
                    Select how dispatchers and courier drivers should contact you regarding packages.
                </Typography>
                <Box sx={{ display: 'grid',gridTemplateColumns:{
                    xs:'minmax(0,1fr)'
                    , md:'repeat(3, 1fr)'
                }, gap: 2 }}>
                    <FormControlLabel
                        sx={{ alignItems: 'flex-start', p:{xs:1,lg:2}, bgcolor: 'secondary.main', borderRadius: 3 }}
                        control={<Checkbox defaultChecked />}
                        label={
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1 }}>
                                <Typography variant='h7'>WhatsApp Updates</Typography>
                                <Typography variant='body2'>Fast dispatch alerts & driver location pin</Typography>
                            </Box>
                        }
                    />
                    <FormControlLabel
                        sx={{ alignItems: 'flex-start', p:{xs:1,lg:2}, bgcolor: 'secondary.main', borderRadius: 3 }}
                        control={<Checkbox />}
                        label={
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1 }}>
                                <Typography variant='h7'>Email Receipts</Typography>
                                <Typography variant='body2'>Tax invoices, order summary, tracking PDF</Typography>
                            </Box>
                        }
                    />
                    <FormControlLabel
                        sx={{ alignItems: 'flex-start', p:{xs:1,lg:2}, bgcolor: 'secondary.main', borderRadius: 3 }}
                        control={<Checkbox />}
                        label={
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1 }}>
                                <Typography variant='h7'>SMS Text</Typography>
                                <Typography variant='body2'>Standard text message delivery arrival pings</Typography>
                            </Box>
                        }
                    />
                </Box>
            </Box>
        </Paper>
    )
}
