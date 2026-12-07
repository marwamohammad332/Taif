import { Box, Breadcrumbs } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useLanguageStore } from '../../store/languageStore';

const itemSx = {
    fontSize: { xs: '0.6875rem', sm: '0.75rem' },
    lineHeight: '1rem',
    letterSpacing: '0.023rem',
    whiteSpace: 'nowrap',
};

export default function Breadcrumb() {
    const { t } = useTranslation();
    const language = useLanguageStore((state) => state.language);
    const isRtl = language === 'ar';

    return (
        <Box
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: { xs: 1.5, sm: 2 },
            }}
        >
            <Breadcrumbs
                aria-label="breadcrumb"
                sx={{
                    '& .MuiBreadcrumbs-separator': { mx: { xs: 0.5, sm: 1 } },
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
                    to="/cart"
                    underline="hover"
                    color="text.primary"
                    sx={{ ...itemSx, fontWeight: 500 }}
                >
                    {t('checkout.breadcrumb.cart')}
                </Link>

                <Typography sx={{ ...itemSx, fontWeight: 700, color: 'primary.main' }}>
                    {t('checkout.breadcrumb.checkout')}
                </Typography>

                <Typography sx={{ ...itemSx, fontWeight: 500, color: 'text.secondary' }}>
                    {t('checkout.breadcrumb.confirmation')}
                </Typography>
            </Breadcrumbs>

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
                    maxWidth: '100%',
                }}
            >
                <VerifiedUserOutlinedIcon sx={{ fontSize: '0.85rem' }} />
                <Typography
                    variant="body2"
                    sx={{
                        letterSpacing: '0.023rem',
                        fontWeight: 500,
                        fontSize: { xs: '0.6875rem', sm: '0.875rem' },
                    }}
                >
                    {t('checkout.breadcrumb.secure')}
                </Typography>
            </Box>
        </Box>
    );
}