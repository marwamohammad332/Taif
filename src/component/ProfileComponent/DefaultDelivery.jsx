import { Box, Button, MenuItem, Paper, Select, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import ControlPointOutlinedIcon from '@mui/icons-material/ControlPointOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';

export default function DefaultDelivery() {
    const address = localStorage.getItem("default_address");
    const savedAddress = address ? JSON.parse(address) : null;


    const [openAdd, setOpenAdd] = useState(false);
    const [city, setCity] = useState("");
    const [neighborhood, setNeighborhood] = useState("");
    const [street, setStreet] = useState("");
    const [building, setBuilding] = useState("");
    const [zone, setZone] = useState("westbank");
    const [instructions, setInstructions] = useState("");


    const zoneInfo = {
        westbank: { label: 'West Bank', fee: '₪20' },
        jerusalem: { label: 'Jerusalem', fee: '₪30' },
        interior: { label: '48 Areas', fee: '₪40' },
    };
    const selectedZone = zoneInfo[savedAddress?.zone] || {
        label: 'West Bank',
        fee: '₪20',
    };
    const fullAddress = [
        savedAddress?.street,
        savedAddress?.neighborhood,
        savedAddress?.city,
        savedAddress?.zone,
    ]
        .filter(Boolean)
        .join(', ');
    if (!savedAddress) {
        return (
            <Paper sx={{ p: 3 }}>
                <Typography variant="body2" color="text.secondary">
                    No default delivery address saved yet.
                </Typography>
            </Paper>
        );
    }
    const handleAddSubmit = (e) => {
    e.preventDefault();
    const newAddress = {
      city,
      neighborhood,
      street,
      zone,
    };
    localStorage.setItem("default_address", JSON.stringify(newAddress));
    window.location.reload();
  };
    return (
        <>
            <Paper sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: "center", gap: 1 }}>
                        <Box sx={{ bgcolor: 'success.light', color: 'success.main', px: 1.2, py: 1.2, borderRadius: 1000, display: 'flex', alignItems: 'center' }} >
                            <PlaceOutlinedIcon />

                        </Box>
                        <Box>
                            <Typography variant='h5'>
                                Default Delivery Address
                            </Typography>
                            <Typography variant='body2'>
                                Managed shipping destination for one-click checkout across Palestinian zones.
                            </Typography>
                        </Box>
                    </Box>
                    <Button onClick={() => setOpenAdd(!openAdd)} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <ControlPointOutlinedIcon fontSize='small' />
                        <Typography variant='body2' sx={{ fontWeight: '500' }}>
                            Add New Address
                        </Typography>
                    </Button>
                </Box>
                {openAdd && (
                    <Box
                        component="form"
                        onSubmit={handleAddSubmit}
                        sx={{
                            p: 3,
                            bgcolor: 'secondary.main',
                            borderRadius: 3,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2,
                        }}
                    >
                        <TextField
                            label="City"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            size="small"
                            required
                        />
                        <TextField
                            label="Neighborhood"
                            value={neighborhood}
                            onChange={(e) => setNeighborhood(e.target.value)}
                            size="small"
                        />
                        <TextField
                            label="Street"
                            value={street}
                            onChange={(e) => setStreet(e.target.value)}
                            size="small"
                            required
                        />

                        <Select
                            value={zone}
                            onChange={(e) => setZone(e.target.value)}
                            size="small"
                        >
                            <MenuItem value="westbank">West Bank (₪20)</MenuItem>
                            <MenuItem value="jerusalem">Jerusalem (₪30)</MenuItem>
                            <MenuItem value="interior">48 Areas (₪40)</MenuItem>
                        </Select>
                       
                        <Button type="submit" variant="contained">
                            Save Address
                        </Button>
                    </Box>
                )}
                <Box sx={{
                    py: 4, px: 3, bgcolor: 'secondary.main', borderRadius: 3,
                    display: 'flex', flexDirection: 'column', gap: 2
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant='body2' sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 1, px: 1, py: 0.5 }}> PRIMARY HOME</Typography>
                        <Typography variant='body1' sx={{ fontWeight: '600' }}>
                            {`${savedAddress.city} Residence`}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                            <Typography variant='body2'>
                                STREET & BUILDING ADDRESS
                            </Typography>
                            <Typography variant='body1' sx={{ fontWeight: '500' }}>
                                {fullAddress}
                            </Typography>
                            <Typography variant='body2'>
                                Palestinian Postal Code: P60000
                            </Typography>
                        </Box>
                        <Box sx={{
                            width: { xs: '100%', md: '30%' }, display: 'flex', flexDirection: 'column', gap: 1,
                            bgcolor: 'background.default', p: 1, borderRadius: 2
                        }}>
                            <Typography variant='body2'>
                                Express Shipping Rate
                            </Typography>
                            <Typography variant='body1' sx={{ fontWeight: '600' }}>
                                {selectedZone.label} ({selectedZone.fee})
                            </Typography>
                            <Box sx={{ mt: 1, display: 'flex', alignItems: 'center' }}>
                                <AccessTimeOutlinedIcon fontSize='0.688rem' />
                                <Typography variant='body2'>
                                    Delivered in 24-48 hrs
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box>

            </Paper>
        </>
    )
}
