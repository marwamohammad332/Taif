import { Box, Breadcrumbs, Stack } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';

function handleClick(event) {
    event.preventDefault();
}
export default function Breadcrumb() {
    const breadcrumbs = [
        <Link underline="hover" key="1" color="inherit" href="/" onClick={handleClick} style={{
            fontSize: '0.75rem',
            fontWeight: '500',
            lineHeight: '1rem',
            letterSpacing: '0.023rem',
            color: 'text.primary'
        }}>
            Shopping Cart
        </Link>,

        <Typography key="3" sx={{ color: 'text.primary' }} style={{
            fontSize: '0.75rem',
            fontWeight: '700',
            lineHeight: '1rem',
            letterSpacing: '0.023rem',
            color: 'primary.main'
        }}>
            Checkout
        </Typography>,
        <Link
            underline="hover"
            key="2"
            color="inherit"
            href="/material-ui/getting-started/installation/"
            onClick={handleClick} style={{
                fontSize: '0.75rem',
                fontWeight: '500',
                lineHeight: '1rem',
                letterSpacing: '0.023rem',
                color: 'text.primary'
            }}
        >
            Order Confirmation
        </Link>,
    ];
    return (
        <>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Stack spacing={2} >
                    <Breadcrumbs
                        separator={<NavigateNextIcon fontSize="small" />}
                        aria-label="breadcrumb"
                    >
                        {breadcrumbs}
                    </Breadcrumbs>
                </Stack>
                <Box sx={{
                    display: 'flex', alignItems: 'center', gap: 1,
                    py: 0.8, px: 2, backgroundColor: 'secondary.main', color: 'success.main',
                    borderRadius: 90
                }}>
                    <VerifiedUserOutlinedIcon fontSize='0.85rem' />
                    <Typography variant='body2' sx={{
                        letterSpacing: '0.023rem', fontWeight: '500'
                    }}>
                        Bilingual Support · Encrypted Checkout
                    </Typography>
                </Box>
            </Box>

        </>
    )
}
