import React from 'react'
import women from '../../imges/women.webp'
import { Box, Button, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';

export default function SlideFour() {

    const language = useLanguageStore((state) => state.language);
    const { t } = useTranslation();
    const isRtl = language === 'ar';
    const angle = isRtl ? 270 : 90;

    return (
        <>
            <Box sx={{
                height: 500,
                display: 'flex',
                alignItems: 'center',
                px: 8,
                color: 'white',
                borderRadius: '24px',
                backgroundImage: `linear-gradient(${angle}deg, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0) 80%), url(${women})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                py: '24px'
            }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                }}>
                    <Box sx={{
                        width: 'fit-content',
                        color: 'primary.light'
                    }}>

                        <Typography variant='body2'>
                            {t("slideFour.badge")}
                        </Typography>
                    </Box>
                    <Typography variant="h2" sx={{
                        maxWidth: '360px',
                        letterSpacing: '-1.2px',
                        fontWeight: '700',
                        color: 'primary.lighter'
                    }}>
                        {t("slideFour.title")}

                    </Typography>
                    <Typography variant='body1' sx={{
                        maxWidth: '385px',
                        letterSpacing: '0.21px',
                        color: 'primary.lighter',
                    }}>
                       {t("slideFour.description")}
                    </Typography>
                    <Button variant="contained" sx={{
                        mt: 3,
                        width: 'fit-content',
                        backgroundColor: 'primary.darker',
                        color: 'white',
                        py: '12px',
                        px: '24px',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        '&:hover': { backgroundColor: 'primary.dark' },
                        transition: 'transform 0.5s',
                    }}>
                        {t("slideFour.button")}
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
