import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useLanguageStore } from '../../store/languageStore';

const itemSx = {
  fontSize: { xs: '0.6875rem', sm: '0.75rem' },
  lineHeight: '1rem',
  letterSpacing: '0.023rem',
  whiteSpace: 'nowrap',
};

export default function Nav() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const isRtl = language === 'ar';

  return (
    <Breadcrumbs
      aria-label="breadcrumb"
      sx={{
        '& .MuiBreadcrumbs-separator': {
          mx: { xs: 0.5, sm: 1 },
        },
      }}
      separator={
        <NavigateNextIcon
          sx={{
            fontSize: { xs: '1rem', sm: '1.25rem' },
            transform: isRtl ? 'scaleX(-1)' : 'none',
          }}
        />
      }
    >
      <Link
        component={RouterLink}
        to="/"
        underline="hover"
        color="text.primary"
        sx={{ ...itemSx, fontWeight: 500 }}
      >
        {t('cart.nav.home')}
      </Link>

      <Typography sx={{ ...itemSx, fontWeight: 700, color: 'primary.main' }}>
        {t('cart.nav.shoppingCart')}
      </Typography>

      <Typography sx={{ ...itemSx, fontWeight: 500, color: 'text.secondary' }}>
        {t('cart.nav.payment')}
      </Typography>
    </Breadcrumbs>
  );
}