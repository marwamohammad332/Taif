import React, { useState } from 'react'
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import { Box, Button, Container, Paper, Typography } from '@mui/material';
import MessageOutlinedIcon from '@mui/icons-material/MessageOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import PinDropOutlinedIcon from '@mui/icons-material/PinDropOutlined';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import SendInquiry from './SendInquiry';
import { useTranslation } from 'react-i18next';

export default function GetInTouch() {
    const { t } = useTranslation();

    const cards = [
        {
            id: 1,
            icon: <MessageOutlinedIcon />,
            iconBg: 'success.light',
            iconColor: 'success.main',
            subTitle: t('home.getInTouch.whatsapp.subTitle'),
            title: t('home.getInTouch.whatsapp.title'),
            info: '+972 59-900-2424',
            descreption: t('home.getInTouch.whatsapp.description'),
            button: t('home.getInTouch.whatsapp.button'),
            buttonIcon: <ArrowForwardOutlinedIcon />
        }, {
            id: 2,
            icon: <PhoneOutlinedIcon />,
            iconBg: 'secondary.darker',
            iconColor: 'primary.main',
            subTitle: t('home.getInTouch.helpline.subTitle'),
            title: '+972 2-298-5500',
            info: 'info@taif-store.ps',
            descreption: t('home.getInTouch.helpline.description'),
            button: t('home.getInTouch.helpline.button'),
            buttonIcon: <PhoneOutlinedIcon />
        }, {
            id: 3,
            icon: <PinDropOutlinedIcon />,
            iconBg: 'warning.light',
            iconColor: 'warning.clear',
            subTitle: t('home.getInTouch.showroom.subTitle'),
            title: t('home.getInTouch.showroom.title'),
            info: '+972 59-900-2424',
            descreption: t('home.getInTouch.showroom.description'),
            button: t('home.getInTouch.showroom.button'),
            buttonIcon: <MapOutlinedIcon />
        }
    ]
    const [department, setDepartment] = useState('');
    return (
        <Container
            sx={{
                py: { xs: 3, sm: 4, md: 5 },
                px: { xs: 2, sm: 3 },
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2.5, sm: 3 },
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    justifyContent: 'space-between',
                    alignItems: { xs: 'flex-start', md: 'flex-end' },
                    gap: { xs: 1.5, sm: 2 },
                    mb: { xs: 2, sm: 2.5, md: 3 },
                }}
            >
                <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.25 }}>
                        <SupportAgentOutlinedIcon sx={{ fontSize: { xs: '0.85rem', sm: '1rem' } }} />
                        <Typography
                            variant="body2"
                            sx={{
                            }}>
                            {t('home.getInTouch.eyebrow')}
                        </Typography>
                    </Box>

                    <Typography
                        variant="h3"
                        sx={{
                            fontSize: { xs: '1.35rem', sm: '1.6rem', md: '2rem' },
                            fontWeight: 700,
                            lineHeight: 1.25,
                            color: 'primary.main'
                        }}>
                        {t('home.getInTouch.title')}
                    </Typography>
                </Box>
                <Typography variant='body2' sx={{ width: { xs: '100%', md: '40%' }, }}>
                    {t('home.getInTouch.subtitle')}
                </Typography>
            </Box>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'minmax(0, 1fr)',
                        md: 'minmax(0, 5fr) minmax(0, 6fr)',
                    },
                    gap: { xs: 2, md: 4 },
                    alignItems: 'start',
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {cards.map((item) => (
                        <Paper
                            key={item.id}
                            sx={{ p: { xs: 1.5, sm: 2 }, display: 'flex', flexDirection: 'column', gap: 1 }}
                        >
                            <Box sx={{ display: 'flex', gap: 2, minWidth: 0 }}>
                                <Box
                                    sx={{
                                        width: { xs: 40, sm: 48 },
                                        height: { xs: 40, sm: 48 },
                                        flexShrink: 0,
                                        borderRadius: 4,
                                        bgcolor: item.iconBg,
                                        color: item.iconColor,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    {item.icon}
                                </Box>
                                <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                                    <Typography variant="body2" sx={{ color: item.iconColor, fontWeight: 600 }}>
                                        {item.subTitle}
                                    </Typography>
                                    <Typography variant="h6" sx={{ my: 0.5, fontSize: { xs: '1rem', sm: '1.25rem' }, wordBreak: 'break-word' }}>
                                        {item.title}
                                    </Typography>
                                    <Typography variant="body2">{item.info}</Typography>
                                    <Typography variant="body2">{item.descreption}</Typography>
                                </Box>
                            </Box>
                            <Button
                                variant="contained"
                                endIcon={item.buttonIcon}
                                sx={{
                                    bgcolor: item.iconBg,
                                    color: item.iconColor,
                                    mt: 1,
                                    fontSize: '0.75rem',
                                    boxShadow: 0,
                                }}
                            >
                                {item.button}
                            </Button>
                        </Paper>
                    ))}
                </Box>
                <SendInquiry />
            </Box>
        </Container>
    )
}
