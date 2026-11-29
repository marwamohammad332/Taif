import React from 'react'
import Familypc from '../../imges/Familypc.webp'
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Button, Typography } from '@mui/material';
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';


export default function SlideOne() {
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
                color: 'white.main',
                borderRadius: '24px',
                backgroundImage: `linear-gradient(${angle}deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 80%), url(${Familypc})`,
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
                        display: 'flex',
                        gap: '6px',
                        alignItems: 'center',
                        px: '12px',
                        py: '4px',
                        borderRadius: '9999px',
                        border: '1px solid #ffffff33',
                        backgroundColor: "white.dark"
                    }}>
                        <LocalOfferOutlinedIcon sx={{
                            fontSize: '0.75rem'
                        }} />
                        <Typography variant='body2' sx={{
                            letterSpacing: '0.075rem'
                        }}>
                            {t("slideOne.badge")}
                        </Typography>
                    </Box>
                    <Typography variant="h2" sx={{
                        maxWidth: '360px',
                        letterSpacing: '-1.2px',
                        fontWeight: '700'
                    }}>
                        {t("slideOne.title")}
                    </Typography>
                    <Typography variant='body1' sx={{
                        maxWidth: '385px',
                        letterSpacing: '0.21px',
                        color: 'white.light',
                    }}>
                        {t("slideOne.description")}
                    </Typography>
                    <Button variant="contained" sx={{
                        mt: 3,
                        width: 'fit-content',
                        backgroundColor: 'white.main',
                        color: 'primary.darker',
                        py: '12px',
                        px: '24px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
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
