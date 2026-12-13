import React from 'react'
import babyoverall from '../../assets/imges/babyoverall.webp'
import bodyWash from '../../assets/imges/bodyWash.webp'
import manshirt from '../../assets/imges/manshirt.webp'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Button, Typography } from '@mui/material';
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

const cardImageBaseSx = {
    position: 'absolute',
    borderRadius: 3,
    border: '2px solid #ffffff',
    objectFit: 'cover',
    boxShadow: '0 10px 24px rgba(15, 23, 42, 0.08)',
    transition: 'transform 0.3s ease',
    width: { xs: 92, sm: 120, md: 150 },
    height: { xs: 118, sm: 152, md: 190 },
};
export default function SlideTwo() {
    const language = useLanguageStore((state) => state.language);
    const { t } = useTranslation();
    const isRtl = language === 'ar';

    return (
        <>
            <Box dir={isRtl ? 'rtl' : 'ltr'} sx={{
                minHeight: { xs: 380, sm: 440, md: 500 },
                display: 'grid',
                gridTemplateColumns: {
                    xs: '1fr',
                    md: 'repeat(2,1fr)'
                },
                alignItems: 'center',
                gap: { xs: 3, md: 4 },
                px: { xs: 3, sm: 5, md: 8 },
                pt: 3,
                pb: { xs: 7, md: 3 },
                color: 'white.main',
                borderRadius: 3,
                bgcolor: 'secondary.main',
                backgroundSize: 'cover',
                overflow: 'hidden',
                backgroundPosition: 'center',
                position: 'relative',

            }}>
                <Box sx={{
                    position: 'relative',
                    width: '100%',
                    minHeight: { xs: 170, sm: 220, md: 320 },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: 0,
                }}>
                    <Box sx={{
                        position: 'relative',
                        width: { xs: 210, sm: 270, md: 330 },
                        height: { xs: 165, sm: 210, md: 290 },
                    }}>
                        <Box component={'img'} src={manshirt} alt={t("slideTwo.manShirtAlt")}
                            sx={{
                                ...cardImageBaseSx,
                                zIndex: 1,
                                insetInlineEnd: { xs: 4, sm: 8, md: 12 },//ركزي عليها
                                top: { xs: 4, sm: 6, md: 10 },
                                transform: 'rotate(6deg)',
                                '&:hover': { transform: 'rotate(0deg) scale(1.05)' },
                            }}></Box>
                        <Box component={'img'} src={babyoverall} alt={t("slideTwo.babyOverallAlt")} sx={{
                            ...cardImageBaseSx,
                            zIndex: 2,
                            insetInlineStart: { xs: 4, sm: 8, md: 12 },
                            bottom: { xs: 4, sm: 6, md: 10 },
                            transform: 'rotate(-6deg)',
                            '&:hover': { transform: 'rotate(0deg) scale(1.05)' },
                        }}></Box>
                        <Box component={'img'} src={bodyWash} alt={t("slideTwo.bodyWashAlt")} sx={{
                            ...cardImageBaseSx,
                            zIndex: 2,
                            insetInlineStart: '50%',
                            top: '50%',
                            transform: 'translate(-50%, -50%)',
                            '&:hover': { transform: 'translate(-50%, -50%) scale(1.05)' },
                        }}></Box>
                    </Box>
                </Box>
                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: { xs: 1, md: 1.5 },
                    alignItems: { xs: 'center', md: 'flex-start' },
                    textAlign: { xs: 'center', md: isRtl ? 'right' : 'left' },
                    minWidth: 0,
                    justifyContent: 'center'
                }}>
                    <Typography variant='body2' sx={{
                        width: 'fit-content',
                        letterSpacing: '0.075rem',
                        color: 'warning.main',

                    }}>
                        {t("slideTwo.badge")}
                    </Typography>

                    <Typography variant="h2" sx={{
                        maxWidth: { xs: '100%', md: '360px' },
                        fontSize: { xs: '1.75rem', sm: '2.25rem', md: '3.75rem' },
                        lineHeight: 1.15,
                        letterSpacing: '-1.2px',
                        fontWeight: '700',
                        color: 'primary.darker'
                    }}>
                        {t("slideTwo.title")}

                    </Typography>
                    <Typography variant='body1' sx={{
                        maxWidth: { xs: '100%', md: '385px' },
                        fontSize: { xs: '0.875rem', md: '1rem' },
                        lineHeight: 1.15,
                        letterSpacing: '0.21px',
                        color: 'tertiary.main',
                    }}>
                        {t("slideTwo.description")}
                    </Typography>
                    <Button variant="contained" component={Link}
                        to={'/Deals'} sx={{
                            mt: { xs: 1.5, md: 3 },
                            fontSize: { xs: '0.75rem', md: '0.875rem' },
                            width: 'fit-content',
                            backgroundColor: 'warning.main',
                            color: 'white',
                            py: { xs: 1, md: 1.5 },
                            px: { xs: 2, md: 3 },
                            borderRadius: 3,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            '&:hover': { backgroundColor: 'warning.hover' },
                            transition: 'transform 0.5s',
                        }}>
                        {t("slideTwo.button")}
                        <ArrowForwardIcon fontSize="small" sx={{ transform: isRtl ? 'scaleX(-1)' : 'none' }} />
                    </Button>
                </Box>

            </Box>
        </>
    )
}
