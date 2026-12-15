import React from 'react'
import { useLanguageStore } from '../../store/languageStore';
import { Fab, Tooltip } from '@mui/material';
import LanguageIcon from '@mui/icons-material/Language';

export default function FloatingLanguageButton() {
    const language = useLanguageStore((state) => state.language);
    const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);

    return (
      <Tooltip title={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}>
        <Fab
          color="primary"
          variant="extended"
          onClick={toggleLanguage}
          aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          sx={{
            position: 'fixed',
            bottom: { xs: 14, sm: 20, md: 24 },
            insetInlineEnd: { xs: 14, sm: 20, md: 24 },
            zIndex: (theme) => theme.zIndex.tooltip + 1,
            height: { xs: 42, sm: 48 },
            px: { xs: 1.5, sm: 2 },
            gap: 0.75,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            fontWeight: 600,
            fontSize: { xs: '0.75rem', sm: '0.85rem' },
            transition: 'transform 0.2s ease, background-color 0.2s ease',
            '&:hover': {
              bgcolor: 'primary.dark',
              transform: 'translateY(-2px)',
            },
          }}
        >
          <LanguageIcon sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }} />
          <span>{language === 'ar' ? 'EN' : 'AR'}</span>
        </Fab>
      </Tooltip>
    )
}