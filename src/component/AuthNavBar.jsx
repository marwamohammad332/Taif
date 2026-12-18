import { Box, Button, IconButton } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import { useThemeStore } from '../store/themeStore';
import { useLanguageStore } from '../store/languageStore';
import { useTranslation } from 'react-i18next';

export default function AuthNavBar() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);
  const themeLabel = mode === 'light' ? t('navbar.actions.darkMode') : t('navbar.actions.lightMode');

  return (
    <Box
      sx={{
        mt: { xs: 1.5, sm: 3, md: 4 },
        px: { xs: 0.5, sm: 2, md: 4 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1,
      }}
    >
      <Button
        component={RouterLink}
        to="/"
        startIcon={
          <ArrowBackOutlinedIcon
            sx={{
              fontSize: { xs: '1rem', sm: '1.125rem' },
              transform: language === 'ar' ? 'scaleX(-1)' : 'none',
            }}
          />
        }
        sx={{
          fontSize: { xs: '0.75rem', sm: '0.875rem' },
          lineHeight: { xs: '1rem', sm: '1.25rem' },
          textTransform: 'none',
          px: { xs: 1, sm: 1.5 },
          py: { xs: 0.5, sm: 0.75 },
          whiteSpace: 'nowrap',
        }}
      >
        {t('authNavBar.backToStore')}
      </Button>

      <Box
        title={themeLabel}
        sx={{
          bgcolor: 'secondary.main',
          boxShadow: 1,
          borderRadius: 90,
          flexShrink: 0,
        }}
      >
        <IconButton
          onClick={toggleMode}
          size="small"
          sx={{
            p: { xs: 0.75, sm: 1 },
            color: 'primary.main',
          }}
          aria-label={themeLabel}
        >
          {mode === 'light' ? (
            <DarkModeOutlinedIcon sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }} />
          ) : (
            <LightModeOutlinedIcon sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }} />
          )}
        </IconButton>
      </Box>
    </Box>
  );
}