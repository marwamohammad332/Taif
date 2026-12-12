import { Box, Button, Container, Typography } from '@mui/material'
import Products from '../Products/Products';
import { useTranslation } from 'react-i18next';
import PhoneIphoneOutlinedIcon from '@mui/icons-material/PhoneIphoneOutlined';
import { Link } from 'react-router';

export default function ProductSection() {
    const { t, i18n } = useTranslation();
    return (
        <>
            <Container sx={{
                py: { xs: 3, sm: 4 },
                px: { xs: 2, sm: 3 },
            }}>
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    gap: { xs: 1, sm: 2 },
                    mb: { xs: 2, md: 3 },
                }}>
                    <Box sx={{
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <PhoneIphoneOutlinedIcon sx={{ fontSize: { xs: '0.75rem' } }} />
                            <Typography variant='body2'>
                                {t('products.mobilePicks')}
                            </Typography>
                        </Box>
                        <Typography variant='h3' sx={{
                            fontSize: { xs: '1.3rem', sm: '1.5rem', md: '2rem' },
                            color: 'primary.main'
                        }}>
                            {t('products.mobileFavorites')}
                        </Typography>
                    </Box>
                    <Typography variant='body2' component={Link} to={'Category/5'}
                        sx={{
                            textDecoration: 'none', px: 1.5, py: 0.5, bgcolor: 'secondary.main',textAlign:'center', color: 'primary.main', borderRadius: 9,
                            '&:hover': { transform: 'scale(1.05)' },
                            transition: 'transform 0.3s'
                        }}>
                        {t('products.ShopALLPhones')}
                    </Typography>
                </Box>
                <Products categoryId={5} limit={4} />
            </Container >
        </>
    )
}
