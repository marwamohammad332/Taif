import { Breadcrumbs, Link, Skeleton, Stack } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router';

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

export default function ProductsBreadcrumbs({ currentCategory }) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  const breadcrumbs = [
    <Link
      component={RouterLink}
      to="/"
      underline="hover"
      key="1"
      sx={breadcrumbLinkSx}
    >
      {t('profile.nav.home')}
    </Link>,
    <Link
      component={RouterLink}
      to="/CategoriesPage"
      underline="hover"
      key="2"
      sx={breadcrumbLinkSx}
    >
      {t('navbar.links.categories')}
    </Link>,
    currentCategory ? (
      <Typography key="3" sx={activeBreadcrumbSx}>
        {currentCategory.name}
      </Typography>
    ) : (
      <Skeleton
        key="3"
        variant="text"
        animation="wave"
        width={80}
        sx={{ fontSize: '0.75rem', lineHeight: '1rem' }}
      />
    ),
  ];

  return (
    <Stack sx={{ mb: 2 }} spacing={2}>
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
  );
}