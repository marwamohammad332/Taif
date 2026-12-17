import { Box, Button, CardMedia, Chip, Paper, Rating, Typography } from '@mui/material'
import React, { useState } from 'react'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import StarIcon from '@mui/icons-material/Star';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import ShoppingCartCheckoutOutlinedIcon from '@mui/icons-material/ShoppingCartCheckoutOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import { useTranslation } from 'react-i18next';

export default function ProductGrid({ data, reviewsCount, handeleAddToCart, inStock, addToCartPending }) {
    const [selected, setSelected] = useState(0);
    const { t } = useTranslation();
    const hasDiscount = Number(data.discount) > 0;
    const rate = data.rate ?? 0;
    const images = [data.image, ...(data.subImages ?? [])];
    const details = [
        {
            id: 1,
            icon: <LocalShippingOutlinedIcon />,
            title: t('productDetails.features.express.title'),
            subTitle: t('productDetails.features.express.subTitle'),
        },
        {
            id: 2,
            icon: <ShoppingCartCheckoutOutlinedIcon />,
            title: t('productDetails.features.returns.title'),
            subTitle: t('productDetails.features.returns.subTitle'),
        },
        {
            id: 3,
            icon: <VerifiedUserOutlinedIcon />,
            title: t('productDetails.features.genuine.title'),
            subTitle: t('productDetails.features.genuine.subTitle'),
        },
    ]

    return (
        <Box sx={{
            display: 'grid',
            gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: 'minmax(0, 1fr) minmax(0, 1fr)'
            },
            gap: { xs: 2, md: 4 }
        }}>
            <Box sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                gap: 2,
                alignItems: { xs: 'stretch', md: 'flex-start' },
            }}>
                <CardMedia
                    component="img"
                    image={images[selected]}
                    alt={data.name}
                    sx={{
                        flex: 1,
                        minWidth: 0,
                        borderRadius: 3,
                        objectFit: 'contain',
                    }}
                />

                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'row', md: 'column' },
                    gap: { xs: 1, md: 2 },
                    maxHeight: { md: 520 },
                    overflowX: { xs: 'auto', md: 'hidden' },
                    overflowY: { xs: 'hidden', md: 'auto' },
                    p: 1,
                }}>
                    {images.map((img, index) => (
                        <Box
                            key={index}
                            onClick={() => setSelected(index)}
                            sx={{
                                flexShrink: 0,
                                border: '3px solid',
                                borderColor: 'secondary.main',
                                borderRadius: 3,
                                cursor: 'pointer',
                                outline: '2px solid',
                                outlineColor: selected === index ? 'primary.main' : 'transparent',
                            }}
                        >
                            <CardMedia
                                component="img"
                                image={img}
                                alt={`${data.name} ${index + 1}`}
                                sx={{
                                    width: { xs: 56, md: 80 },
                                    height: { xs: 56, md: 80 },
                                    objectFit: 'cover',
                                    borderRadius: 3,
                                    display: 'block',
                                }}
                            />
                        </Box>
                    ))}
                </Box>
            </Box>

            <Paper sx={{ p: { xs: 2, md: 4 }, display: 'flex', flexDirection: 'column', gap: { xs: 1.5, md: 2 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                    <Typography variant='body2'>
                        {t('productDetails.brand')}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, p: 1, bgcolor: 'secondary.main', borderRadius: 9 }}>
                        <VerifiedOutlinedIcon fontSize='small' />
                        <Typography variant='body2' sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}>
                            {t('productDetails.authentic')}
                        </Typography>
                    </Box>
                </Box>

                <Typography variant='h4' sx={{ color: 'primary.main', fontSize: { xs: '1.5rem', md: '2.125rem' } }}>
                    {data.name}
                </Typography>

                <Chip sx={{ width: 'fit-content' }}
                    label={`● ${inStock ? t('productDetails.inStock') : t('productDetails.outOfStock')}`}
                    color={inStock ? 'success' : 'error'} />

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
                    <Rating
                        value={rate}
                        precision={0.5}
                        readOnly
                        size="small"
                        emptyIcon={<StarIcon style={{ opacity: 0.35 }} fontSize="inherit" />}
                    />
                    {reviewsCount > 0 ? (
                        <>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                {rate.toFixed(1)}
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.primary' }}>
                                {t('productDetails.reviews', { count: reviewsCount })}
                            </Typography>
                        </>
                    ) : (
                        <Typography variant="body2" sx={{ color: 'text.primary' }}>
                            {t('productDetails.noReviews')}
                        </Typography>
                    )}
                </Box>

                <Box sx={{
                    display: 'flex',
                    alignItems: 'end',
                    flexWrap: 'wrap',
                    minWidth: 0,
                    columnGap: 1,
                    bgcolor: 'secondary.main',
                    p: { xs: 1.5, md: 2 },
                    borderRadius: 2
                }}
                >
                    <Typography
                        variant="h2"
                        sx={{
                            color: 'primary.main',
                            fontWeight: 'bold',
                            fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                        }}
                    >
                        ₪{hasDiscount ? data.finalPrice : data.price}
                    </Typography>

                    {hasDiscount && (
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'end',
                            flexWrap: 'wrap',
                            minWidth: 0,
                            gap: 1,
                        }}>
                            <Typography
                                component="span"
                                sx={{
                                    color: 'text.secondary',
                                    fontSize: { xs: '1rem', sm: '1.3rem' },
                                    textDecoration: 'line-through',
                                }}
                            >
                                ₪{data.price}
                            </Typography>
                            <Typography variant='body2' sx={{
                                p: { xs: 0.5, md: 1 },
                                fontWeight: '600',
                                borderRadius: 2,
                                bgcolor: 'warning.light',
                                color: 'warning.clear',
                                fontSize: { xs: '0.5rem', md: '0.75rem' },
                            }}>
                                {t('productDetails.save', { discount: data.discount })}
                            </Typography>
                        </Box>
                    )}
                </Box>

                <Typography variant='h7' component="p" sx={{ fontWeight: '400', fontSize: { xs: '0.9rem', md: '1rem' }, m: 0 }}>
                    {data.description}
                </Typography>

                <Button startIcon={<ShoppingBagOutlinedIcon />} variant='contained' sx={{
                    borderRadius: 90,
                    textTransform: 'none',
                    py: { xs: 1.5, md: 2 },
                    mt:{ xs: 1.5, md: 3 },
                    fontSize: { xs: '0.9rem', md: '1rem' },
                }}
                    onClick={() => handeleAddToCart()}
                    disabled={!inStock || addToCartPending}>
                    {t('productDetails.addToCart')} ● ₪{hasDiscount ? data.finalPrice : data.price}
                </Button>

                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: 0.5,
                    p: 1,
                    bgcolor: 'secondary.main',
                    borderRadius: 3
                }}>
                    {details.map((item) => (
                        <Box key={item.id} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 0.5, p: 0.5 }}>
                            {item.icon}
                            <Typography variant="body2" sx={{ fontWeight: 600, fontSize: { xs: '0.5rem', md: '0.75rem' } }}>
                                {item.title}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: { xs: '0.5rem', md: '0.75rem' } }}>
                                {item.subTitle}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Paper>
        </Box>
    )
}