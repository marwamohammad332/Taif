import React from 'react';
import sofa from '../../assets/imges/collections/sofa.webp';
import Mother from '../../assets/imges/collections/Mother.webp';
import babyToy from '../../assets/imges/collections/babyToy.webp';
import { Link } from 'react-router';
import { Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import BedroomBabyOutlinedIcon from '@mui/icons-material/BedroomBabyOutlined';
import { useTranslation } from 'react-i18next';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function Collections() {
    const { t , i18n} = useTranslation();
    const isArabic = i18n.language?.startsWith('ar');
    const collections = [
        {
            id: 1,
            badgeIcon: <VerifiedOutlinedIcon />,
            badge: t('home.collections.sofas.badge'),
            image: sofa,
            title: t('home.collections.sofas.title'),
            description: t('home.collections.sofas.description'),
            tags: [
                t('home.collections.sofas.tags.durableFabric'),
                t('home.collections.sofas.tags.deepSeating'),
                t('home.collections.sofas.tags.customSizes'),
            ],
            tagBg: 'warning.light',
            tagColor: 'warning.clear',
            button: t('home.collections.sofas.button'),
            link: '/Category/22',
        }, {
            id: 2,
            badgeIcon: <SpaOutlinedIcon />,
            badge: t('home.collections.linen.badge'),
            image: Mother,
            title: t('home.collections.linen.title'),
            description: t('home.collections.linen.description'),
            tags: [
                t('home.collections.linen.tags.organicLinen'),
                t('home.collections.linen.tags.ecoFriendlyDyes'),
                t('home.collections.linen.tags.zeroPlastics'),
            ],
            tagBg: 'secondary.darker',
            tagColor: 'primary.main',
            button: t('home.collections.linen.button'),
            link: '/Category/6',
        }, {
            id: 3,
            badgeIcon: <BedroomBabyOutlinedIcon />,
            badge: t('home.collections.nursery.badge'),
            image: babyToy,
            title: t('home.collections.nursery.title'),
            description: t('home.collections.nursery.description'),
            tags: [
                t('home.collections.nursery.tags.pediatricianTested'),
                t('home.collections.nursery.tags.gotsCertified'),
                t('home.collections.nursery.tags.nonToxic'),
            ],
            tagBg: 'success.light',
            tagColor: 'success.main',
            button: t('home.collections.nursery.button'),
            link: '/Category/21',
        },
    ]
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "minmax(0, 1fr)",
                    md: "repeat(3, minmax(0, 1fr))",
                },
                gap: { xs: 2, sm: 2.5, md: 3 },
            }}
        >
            {collections.map((item) => (
                <Card key={item.id} sx={{
                    display: "flex", flexDirection: "column", minWidth: 0,
                    '&:hover': {
                        transform: 'translateY(-8px)', transition: 'transform 0.5s ',
                    }
                }}>
                    <Box sx={{ position: "relative" }}>
                        <CardMedia
                            component="img"
                            image={item.image}
                            alt={item.title}
                            sx={{ height: { xs: 200, sm: 220, md: 260 }, objectFit: 'cover' }}
                        />
                        <Chip
                            icon={item.badgeIcon}
                            label={item.badge}
                            size="small"
                            sx={{
                                position: "absolute",
                                top: { xs: 8, md: 12 },
                                left: { xs: 8, md: 12 },
                                bgcolor: 'background.default',
                                px: 1,
                                maxWidth: 'calc(100% - 16px)',
                            }}
                        />
                    </Box>

                    <Box sx={{ p: { xs: 2, sm: 2.5, md: 3 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1, flexGrow: 1, p: 0 }}>
                            <Typography variant="h5" sx={{ fontSize: { xs: '1.15rem', md: '1.5rem' } }}>
                                {item.title}
                            </Typography>
                            <Typography variant="body2" sx={{ flex: 1 }}>
                                {item.description}
                            </Typography>
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, pt: 1, minHeight: { xs: 'auto', md: 70 } }}>
                                {item.tags.map((tag) => (
                                    <Chip
                                        key={tag}
                                        label={tag}
                                        size="small"
                                        variant="outlined"
                                        sx={{ bgcolor: item.tagBg, color: item.tagColor, border: 'none' }}
                                    />
                                ))}
                            </Box>
                        </CardContent>

                        <CardActions sx={{ p: 0 }}>
                            <Button
                                fullWidth
                                component={Link}
                                to={item.link}
                                endIcon={isArabic ? <ArrowBackIcon /> : <ArrowForwardIcon />}
                                sx={{ bgcolor: 'secondary.main', borderRadius: 3, fontSize: '0.75rem', mt: 3 }}
                            >
                                {item.button}
                            </Button>
                        </CardActions>
                    </Box>
                </Card>
            ))}
        </Box>
    )
}
