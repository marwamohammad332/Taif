
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

function handleClick(event) {
  event.preventDefault();
}
export default function Nav() {
  const breadcrumbs = [
    <Link underline="hover" key="1" color="inherit" href="/" onClick={handleClick} style={{
      fontSize: '0.75rem',
      fontWeight: '500',
      lineHeight: '1rem',
      letterSpacing: '0.023rem',
      color: 'text.primary'
    }}>
      Home
    </Link>,

    <Typography key="3" sx={{ color: 'text.primary' }} style={{
      fontSize: '0.75rem',
      fontWeight: '700',
      lineHeight: '1rem',
      letterSpacing: '0.023rem',
      color: 'primary.main'
    }}>
      Shopping Cart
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
      Delivery & Details
    </Link>,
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
        color:'text.primary'
      }}
    >
      Payment
    </Link>
  ];
  return (
    <>

      <Stack spacing={2} >
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          aria-label="breadcrumb"
        >
          {breadcrumbs}
        </Breadcrumbs>
      </Stack>


    </>
  )
}