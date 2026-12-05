import { Box, Breadcrumbs, Stack } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import { useLocation } from 'react-router';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

function handleClick(event) {
    event.preventDefault();
}
export default function ProfileNav() {
    const { pathname } = useLocation();
    const currentPageLabel = pathname.includes('/Orders')
    ? 'My Orders'
    : pathname.includes('/WishList')
      ? 'Wishlist'
      : 'Account Info';
    const breadcrumbs = [
        <Link underline="hover" key="1" color="inherit" href="/" onClick={handleClick} style={{
            fontSize: '12px',
            fontWeight: '500',
            lineHeight: '16px',
            letterSpacing: '0.36px',
            color: '#42474D'
        }}>
            Home
        </Link>,
        <Link
            underline="hover"
            key="2"
            color="inherit"
            href="/material-ui/getting-started/installation/"
            onClick={handleClick} style={{
                fontSize: '12px',
                fontWeight: '500',
                lineHeight: '16px',
                letterSpacing: '0.36px',
                color: '#42474D'
            }}
        >
            My Account
        </Link>,
        <Typography key="3" sx={{ color: 'text.primary' }} style={{
            fontSize: '12px',
            fontWeight: '700',
            lineHeight: '16px',
            letterSpacing: '0.36px',
            color: '#264764'
        }}>
           {currentPageLabel}
        </Typography>,
        
    ];
    return (
        <>
            <Box sx={{ display: 'flex',flexWrap:'wrap',gap:2, alignItems: 'center', justifyContent: 'space-between', py:3 }}>
                <Stack spacing={2} >
                    <Breadcrumbs
                        separator={<NavigateNextIcon fontSize="small" />}
                        aria-label="breadcrumb"
                    >
                        {breadcrumbs}
                    </Breadcrumbs>
                </Stack>
                <Box sx={{display:'flex',alignItems:'center',gap:1,
                    py:0.8, px:2,backgroundColor:'secondary.main',color:'success.main',
                    borderRadius:'9999px'
                }}>
                    <FiberManualRecordIcon fontSize='0.85rem' />
                    <Typography variant='body2' sx={{
                        letterSpacing:'0.023rem', fontWeight:'500'
                    }}>
                        Active Family Tier: Silver Household
                    </Typography>
                </Box>
            </Box>

        </>
    )
}
