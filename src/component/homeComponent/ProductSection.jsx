import { Box, Button, Container, Typography } from '@mui/material'
import Products from '../Products/Products';
import StarsOutlinedIcon from '@mui/icons-material/StarsOutlined';
import { useTranslation } from 'react-i18next';

export default function ProductSection() {
    const { t, i18n } = useTranslation();
    return (
        <>
            <Box sx={{
                backgroundColor: 'secondary.main'
            }}>
                <Container sx={{
                    py: { xs: 3, sm: 4 },
                    px: { xs: 2, sm: 3 },
                }}>
                    <Box sx={{
                        display:'flex',
                        justifyContent:'space-between',
                        alignItems:'flex-end',
                        gap: { xs: 1, sm: 2 },
                        mb: { xs: 2, md: 3 },
                    }}>
                        <Box sx={{
                            color:'primary.main'
                        }}>
                            <Box sx={{display:'flex',alignItems:'center',gap:0.5}}>
                                <StarsOutlinedIcon sx={{fontSize: { xs: '0.75rem' }}} />
                                <Typography variant='body2'>
                                    {t('products.mobilePicks')}
                                </Typography>
                            </Box>
                            <Typography variant='h3' sx={{fontSize: { xs: '1.3rem', sm: '1.5rem', md: '2rem' }}}>
                                {t('products.mobileFavorites')}
                            </Typography>
                        </Box>
                    </Box>
                    <Products categoryId={5} limit={4} />
                </Container>
            </Box>
        </>
    )
}
