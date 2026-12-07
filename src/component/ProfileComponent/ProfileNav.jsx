import { Box, Breadcrumbs, Stack } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import { useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

function handleClick(event) {
  event.preventDefault();
}

const breadcrumbLinkSx = {
  fontSize: '0.75rem',
  fontWeight: 500,
  lineHeight: '1rem',
  letterSpacing: '0.0225rem',
  color: 'text.primary',
};

const activeBreadcrumbSx = {
  fontSize: '0.75rem',
  fontWeight: 700,
  lineHeight: '1rem',
  letterSpacing: '0.0225rem',
  color: 'primary.main',
};

export default function ProfileNav() {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  const currentPageLabel = pathname.includes('/Orders')
    ? t('profile.nav.pages.myOrders')
    : pathname.includes('/WishList')
      ? t('profile.nav.pages.wishlist')
      : t('profile.nav.pages.accountInfo');

  const breadcrumbs = [
    <Link
      underline="hover"
      key="1"
      color="inherit"
      href="/"
      onClick={handleClick}
      sx={breadcrumbLinkSx}
    >
      {t('profile.nav.home')}
    </Link>,
    <Link
      underline="hover"
      key="2"
      color="inherit"
      href="/Profile"
      onClick={handleClick}
      sx={breadcrumbLinkSx}
    >
      {t('profile.nav.myAccount')}
    </Link>,
    <Typography
      key="3"
      sx={activeBreadcrumbSx}
    >
      {currentPageLabel}
    </Typography>,
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 2,
        alignItems: 'center',
        justifyContent: 'space-between',
        py: 3,
      }}
    >
      <Stack spacing={2}>
        <Breadcrumbs
          separator={
            isRtl ? (
              <NavigateBeforeIcon fontSize="small" />
            ) : (
              <NavigateNextIcon fontSize="small" />
            )
          }
          aria-label="breadcrumb"
        >
          {breadcrumbs}
        </Breadcrumbs>
      </Stack>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          py: 0.8,
          px: 2,
          backgroundColor: 'secondary.main',
          color: 'success.main',
          borderRadius: 90,
        }}
      >
        <FiberManualRecordIcon sx={{ fontSize: '0.85rem' }} />
        <Typography
          variant="body2"
          sx={{
            letterSpacing: '0.023rem',
            fontWeight: 500,
          }}
        >
          {t('profile.nav.familyTier')}
        </Typography>
      </Box>
    </Box>
  );
}