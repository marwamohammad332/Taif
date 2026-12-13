import React from 'react'
import Familypc from '../../assets/imges/Familypc.webp';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Button, Typography } from '@mui/material';
import { Link } from 'react-router';
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';


export default function SlideOne() {
    const language = useLanguageStore((state) => state.language);
    const { t } = useTranslation();
    const isRtl = language === 'ar';
    const angle = isRtl ? 270 : 90;
    return (
        <>
            <Box dir={isRtl ? 'rtl' : 'ltr'} sx={{
                minHeight: { xs: 380, sm: 440, md: 500 },
                display: 'flex',
                alignItems: 'center',
                color: 'white.main',
                borderRadius: 3,
                backgroundImage: {
                    xs: `linear-gradient(${angle}deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 100%), url(${Familypc})`,
                    md: `linear-gradient(${angle}deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 80%), url(${Familypc})`
                },
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                px: { xs: 3, sm: 5, md: 8 },
                pt: 3,
                pb: { xs: 7, md: 3 },
            }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: { xs: 1, md: 1.5 },
                    minWidth: 0,
                }}>
                    <Box sx={{
                        width: 'fit-content',
                        display: 'flex',
                        gap: 0.8,
                        alignItems: 'center',
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 90,
                        border: '1px solid #ffffff33',
                        backgroundColor: "white.dark"
                    }}>
                        <LocalOfferOutlinedIcon sx={{
                            fontSize: { xs: '0.6875rem', md: '0.875rem' }
                        }} />
                        <Typography variant='body2' sx={{
                            letterSpacing: '0.075rem'
                        }}>
                            {t("slideOne.badge")}
                        </Typography>
                    </Box>
                    <Typography variant="h2" sx={{
                        maxWidth: { xs: '100%', md: '360px' },
                        fontSize: { xs: '1.75rem', sm: '2.25rem', md: '3.75rem' },
                        lineHeight: 1.15,
                        letterSpacing: '-1.2px',
                        fontWeight: '700'
                    }}>
                        {t("slideOne.title")}
                    </Typography>
                    <Typography variant='body1' sx={{
                        maxWidth: { xs: '100%', md: '385px' },
                        fontSize: { xs: '0.875rem', md: '1rem' },
                        letterSpacing: '0.21px',
                        lineHeight: 1.15,
                        color: 'white.light',
                    }}>
                        {t("slideOne.description")}
                    </Typography>
                    <Button component={Link}
                        to={'/Deals'} variant="contained" sx={{
                            mt: { xs: 1.5, md: 3 },
                            fontSize: { xs: '0.75rem', md: '0.875rem' },
                            width: 'fit-content',
                            backgroundColor: 'white.main',
                            color: 'primary.darker',
                            py: { xs: 1, md: 1.5 },
                            px: { xs: 2, md: 3 },
                            borderRadius: 3,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            '&:hover': { backgroundColor: 'white.hover' },
                            transition: 'transform 0.5s',
                        }}>
                        {t("slideOne.button")}
                        <ArrowForwardIcon
                            fontSize="small"
                            sx={{ transform: isRtl ? 'scaleX(-1)' : 'none' }}
                        />
                    </Button>
                </Box>

            </Box>
        </>
    )
}
