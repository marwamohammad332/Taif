import React from 'react'
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';
import { Box, Button, Fab, Tooltip } from '@mui/material';
import LanguageIcon from '@mui/icons-material/Language';

export default function FloatingLanguageButton() {
    const language = useLanguageStore((state) => state.language);
    const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
    return (
    <Tooltip title={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}>
      <Fab
        color="primary"
        onClick={toggleLanguage}
        aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
        sx={{
          position: 'fixed',
          bottom: { xs: 14, sm: 20, md: 24 },
          insetInlineEnd: { xs: 14, sm: 20, md: 24 },
          zIndex: (theme) => theme.zIndex.tooltip + 1,
          width: { xs: 44, sm: 50 },
          height: { xs: 44, sm: 50 },
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          transition: 'transform 0.2s ease, background-color 0.2s ease',
          '&:hover': {
            bgcolor: 'primary.dark',
            transform: 'translateY(-2px)',
          },
        }}
      >
        <LanguageIcon sx={{ fontSize: { xs: '1.15rem', sm: '1.3rem' } }} />
      </Fab>
    </Tooltip>
 )
}
