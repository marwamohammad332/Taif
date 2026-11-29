import React from 'react'
import { Box, Button, Container, Typography } from '@mui/material';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import SwapHorizOutlinedIcon from '@mui/icons-material/SwapHorizOutlined';
import { useTranslation } from 'react-i18next';
export default function HeroBar() {
     const { t } = useTranslation();
    return (
        <>
            <Box sx={{
                backgroundColor: "secondary.main",
                py: '16px',
                my: '32px'
            }}>
                < Container sx={{

                    display: 'grid',
                    gridTemplateColumns: {

                        xs: 'repeat(2,1fr)',
                        md: 'repeat(4,1fr)'
                    },
                    alignItems: 'center',
                    gap: '24px'
                }}>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        <Box sx={{
                            width: 40,
                            height: 40,
                            backgroundColor: 'success.light',
                            borderRadius: '9999px',
                            display:'flex',
                            alignItems:'center',
                            justifyContent:'center'
                        }}>
                            <VerifiedUserOutlinedIcon sx={{
                                color: 'success.main'
                            }} />
                        </Box>

                        <Box>
                            <Typography variant='body1' sx={{
                                fontWeight: '600',
                                letterSpacing: '0.14px',
                                color: 'primary.darker'
                            }}>
                                {t("heroBar.guaranteed.title")}
                            </Typography>
                            <Typography variant='body2' sx={{
                            
                                letterSpacing: '0.24px',
                                color: 'tertiary.main'
                            }}>
                                {t("heroBar.guaranteed.subtitle")}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                         <Box sx={{
                            width: 40,
                            height: 40,
                            backgroundColor: 'secondary.darker',
                            borderRadius: '9999px',
                            display:'flex',
                            alignItems:'center',
                            justifyContent:'center'
                        }}>
                            <LocalShippingOutlinedIcon sx={{
                                color: 'primary.darker'
                            }} />
                        </Box>
                       
                        <Box>
                            <Typography variant='body1' sx={{
                                fontWeight: '600',
                                letterSpacing: '0.14px',
                                color: 'primary.darker'
                            }}>
                                {t("heroBar.delivery.title")}
                            </Typography>
                            <Typography variant='body2' sx={{
                                letterSpacing: '0.24px',
                                color: 'tertiary.main'
                            }}>
                               {t("heroBar.delivery.subtitle")}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        <Box sx={{
                            width: 40,
                            height: 40,
                            backgroundColor: 'success.light',
                            borderRadius: '9999px',
                            display:'flex',
                            alignItems:'center',
                            justifyContent:'center'
                        }}>
                            <PaymentsOutlinedIcon sx={{
                                color: 'tertiary.dark'
                            }} />
                        </Box>
                       
                        <Box>
                            <Typography variant='body1' sx={{
                                fontWeight: '600',
                                letterSpacing: '0.14px',
                                color: 'primary.darker'
                            }}>
                               {t("heroBar.cash.title")}
                            </Typography>
                            <Typography variant='body2' sx={{
                                letterSpacing: '0.24px',
                                color: 'tertiary.main'
                            }}>
                                {t("heroBar.cash.subtitle")}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                         <Box sx={{
                            width: 40,
                            height: 40,
                            backgroundColor: 'warning.light',
                            borderRadius: '9999px',
                            display:'flex',
                            alignItems:'center',
                            justifyContent:'center'
                        }}>
                            <SwapHorizOutlinedIcon sx={{
                                color: 'warning.dark'
                            }} />
                        </Box>
                        <Box>
                            <Typography variant='body1' sx={{
                                fontWeight: '600',
                                letterSpacing: '0.14px',
                                color: 'primary.darker'
                            }}>
                               {t("heroBar.returns.title")}
                            </Typography>
                            <Typography variant='body2' sx={{
                                letterSpacing: '0.24px',
                                color: 'tertiary.main'
                            }}>
                                {t("heroBar.returns.subtitle")}
                            </Typography>
                        </Box>
                    </Box>

                </Container>
            </Box>
        </>
    )
}
