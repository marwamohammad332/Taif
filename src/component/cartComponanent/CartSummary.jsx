import { Box, Button, Divider, Paper, Typography } from '@mui/material'
import React from 'react'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Link } from 'react-router';

export default function CartSummary({total}) {
  return (
    <>
    <Paper sx={{
        p:3,
        display:'flex',
        flexDirection:'column',
        gap:3,
        borderRadius:3,
        position: { xs: 'static', md: 'sticky' },
        top: 150,
    }}>
        <Box sx={{
        display:'flex',
        alignItems:'center',
        justifyContent:'space-between'
    }}>
        <Typography variant='h5'>
            Order Summary
        </Typography>
        <Typography variant='body2'>
            TAIF Secured
        </Typography>
    </Box>
    <Box sx={{
        display:'flex',
        alignItems:'center',
        justifyContent:'space-between'
    }}>
        <Typography variant='body2'>
            Subtotal
        </Typography>
        <Typography variant='body2' sx={{
            fontWeight:'600',
            color:'text.dark'
        }}>
            ${total?.toFixed(2)}
        </Typography>

    </Box>
    <Divider /> 
    <Button component={Link} to='/Checkout' fullWidth sx={{
        display:'flex',
        alignItems:'center',
        gap:0.5,
        py:2,
        bgcolor:'primary.main',
        color:'primary.contrastText',
        borderRadius:90
        
    }}>
        <LockOutlinedIcon fontSize='small' />
        <span>
            Proceed to Checkout
        </span>
    </Button>
    </Paper>
    
    </>
  )
}
