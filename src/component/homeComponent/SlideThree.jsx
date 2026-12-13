import React from 'react'
import man from '../../assets/imges/man.webp'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Button, Typography } from '@mui/material';
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

export default function SlideThree() {
    const language = useLanguageStore((state) => state.language);
    const { t } = useTranslation();
    const angle = language === 'ar' ? 270 : 90;
    return (
        <>
            <Box sx={{
                minHeight: { xs: 380, sm: 440, md: 500 },
                display: 'flex',
                alignItems: 'center',
                px: { xs: 3, sm: 5, md: 8 },
                color: "white.main",
                borderRadius: 3,
                backgroundImage: {
                    xs: `linear-gradient(${angle}deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 100%), url(${man})`, // ✅ [تم التعديل] إضافة تدرج مخصص للموبايل لتحسين قراءة النص
                    md: `linear-gradient(${angle}deg, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0) 80%), url(${man})`,
                },
                backgroundSize: 'cover',
                backgroundPosition: 'center',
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
                        color: 'primary.light'
                    }}>
                        <Typography sx={{ letterSpacing: '0.075rem' }} variant='body2'>
                            {t("slideThree.badge")}
                        </Typography>
                    </Box>
                    <Typography variant="h2" sx={{
                        maxWidth: { xs: '100%', md: '360px' },
                        fontSize: { xs: '1.75rem', sm: '2.25rem', md: '3.75rem' },
                        lineHeight: 1.15,
                        letterSpacing: '-1.2px',
                        fontWeight: '700'
                    }}>
                        {t("slideThree.title")}
                    </Typography>
                    <Typography variant='body1' sx={{
                        maxWidth: { xs: '100%', md: '385px' },
                        fontSize: { xs: '0.875rem', md: '1rem' },
                        lineHeight: 1.15,
                        letterSpacing: '0.21px',
                        color: 'white.light',
                    }}>
                        {t("slideThree.description")}
                    </Typography>
                    <Button variant="contained" component={Link}
                        to={'Category/6'} sx={{
                        mt: { xs: 1.5, md: 3 },
                        fontSize: { xs: '0.75rem', md: '0.875rem' },
                        width: 'fit-content',
                        backgroundColor: 'primary.lighter',
                        color: 'primary.darker',
                        py: { xs: 1, md: 1.5 },
                        px: { xs: 2, md: 3 },
                        borderRadius: 3,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        '&:hover': { backgroundColor: 'primary.hover' },
                        transition: 'transform 0.5s',
                    }}>
                        {t("slideThree.button")}
                        <ArrowForwardIcon fontSize="small" sx={{ transform: language === 'ar' ? 'scaleX(-1)' : 'none' }} />
                    </Button>
                </Box>

            </Box>
        </>
    )
}
