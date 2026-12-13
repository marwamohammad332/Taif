import React from 'react';
import women from '../../assets/imges/women.webp';
import { Box, Button, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

export default function SlideFour() {
  const language = useLanguageStore((state) => state.language);
  const { t } = useTranslation();
  const isRtl = language === 'ar';
  const angle = isRtl ? 270 : 90;

  return (
    <Box
      sx={{
        minHeight: { xs: 380, sm: 440, md: 500 },
        display: 'flex',
        alignItems: 'center',
        px: { xs: 3, sm: 5, md: 8 },
        pt: 3,
        pb: { xs: 7, md: 3 },
        color: 'white',
        borderRadius: 3,
        backgroundImage: {
          xs: `linear-gradient(${angle}deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 100%), url(${women})`,
          md: `linear-gradient(${angle}deg, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0) 80%), url(${women})`,
        },
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: { xs: 1, md: 1.5 },
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            width: 'fit-content',
            color: 'primary.light',
          }}
        >
          <Typography
            variant="body2"
            sx={{
              letterSpacing: '0.075rem',
            }}
          >
            {t('slideFour.badge')}
          </Typography>
        </Box>

        <Typography
          variant="h2"
          sx={{
            maxWidth: { xs: '100%', md: '360px' },
            fontSize: { xs: '1.75rem', sm: '2.25rem', md: '3.75rem' },
            lineHeight: 1.15,
            letterSpacing: '-1.2px',
            fontWeight: '700',
            color: 'primary.lighter',
          }}
        >
          {t('slideFour.title')}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            maxWidth: { xs: '100%', md: '385px' },
            fontSize: { xs: '0.875rem', md: '1rem' },
            letterSpacing: '0.21px',
            lineHeight: 1.15,
            color: 'primary.lighter',
          }}
        >
          {t('slideFour.description')}
        </Typography>

        <Button
          variant="contained" component={Link}
          to={'Category/6'}
          sx={{
            mt: { xs: 1.5, md: 3 },
            fontSize: { xs: '0.75rem', md: '0.875rem' },
            width: 'fit-content',
            backgroundColor: 'primary.darker',
            color: 'white',
            py: { xs: 1, md: 1.5 },
            px: { xs: 2, md: 3 },
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            '&:hover': { backgroundColor: 'primary.dark' },
            transition: 'transform 0.5s',
          }}
        >
          {t('slideFour.button')}
          <ArrowForwardIcon
            fontSize="small"
            sx={{ transform: isRtl ? 'scaleX(-1)' : 'none' }}
          />
        </Button>
      </Box>
    </Box>
  );
}