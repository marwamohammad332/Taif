import { Box, Button, Container, Typography } from '@mui/material';
import React from 'react';
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined';
import { useTranslation } from 'react-i18next';
import HistoryEduOutlinedIcon from '@mui/icons-material/HistoryEduOutlined';
import VolunteerActivismOutlinedIcon from '@mui/icons-material/VolunteerActivismOutlined';
import FamilyRestroomOutlinedIcon from '@mui/icons-material/FamilyRestroomOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';

export default function OurStory() {
  const { t } = useTranslation();

  const story = [
    {
      id: 1,
      badgeIcon: <HistoryEduOutlinedIcon />,
      iconBg: 'success.light',
      iconColor: 'success.main',
      titleKey: 'home.ourStory.items.heritage.title',
      subTitleKey: 'home.ourStory.items.heritage.subTitle',
      descriptionKey: 'home.ourStory.items.heritage.description',
    },
    {
      id: 2,
      badgeIcon: <SpaOutlinedIcon />,
      iconBg: 'secondary.darker',
      iconColor: 'primary.main',
      titleKey: 'home.ourStory.items.organic.title',
      subTitleKey: 'home.ourStory.items.organic.subTitle',
      descriptionKey: 'home.ourStory.items.organic.description',
    },
    {
      id: 3,
      badgeIcon: <FamilyRestroomOutlinedIcon />,
      iconBg: 'success.light',
      iconColor: 'success.main',
      titleKey: 'home.ourStory.items.family.title',
      subTitleKey: 'home.ourStory.items.family.subTitle',
      descriptionKey: 'home.ourStory.items.family.description',
    },
    {
      id: 4,
      badgeIcon: <VolunteerActivismOutlinedIcon />,
      iconBg: 'warning.light',
      iconColor: 'warning.clear',
      titleKey: 'home.ourStory.items.conscious.title',
      subTitleKey: 'home.ourStory.items.conscious.subTitle',
      descriptionKey: 'home.ourStory.items.conscious.description',
    },
  ];

  const details = [
    {
      id: 1,
      valueKey: 'home.ourStory.stats.families.value',
      titleColor: 'primary.main',
      descriptionKey: 'home.ourStory.stats.families.description',
    },
    {
      id: 2,
      valueKey: 'home.ourStory.stats.artisans.value',
      titleColor: 'success.main',
      descriptionKey: 'home.ourStory.stats.artisans.description',
    },
    {
      id: 3,
      valueKey: 'home.ourStory.stats.quality.value',
      titleColor: 'primary.main',
      descriptionKey: 'home.ourStory.stats.quality.description',
    },
    {
      id: 4,
      valueKey: 'home.ourStory.stats.delivery.value',
      titleColor: 'warning.clear',
      descriptionKey: 'home.ourStory.stats.delivery.description',
    },
  ];

  return (
    <Box sx={{ bgcolor: 'secondary.main' }}>
      <Container
        sx={{
          py: { xs: 4, sm: 5, md: 6 },
          px: { xs: 2, sm: 3 },
          display: 'flex',
          flexDirection: 'column',
          gap: { xs: 2.5, sm: 3, md: 4 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            gap: { xs: 1.5, sm: 2, md: 4 },
          }}
        >
          <Box
            sx={{
              color: 'primary.main',
              width: { xs: '100%', md: '58%' },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
              <AutoStoriesOutlinedIcon sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }} />
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
              >
                {t('home.ourStory.badge')}
              </Typography>
            </Box>
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '1.4rem', sm: '1.75rem', md: '2.25rem' },
                lineHeight: 1.25,
                fontWeight: 700,
                width: { xs: '100%', md: '65%' },
              }}
            >
              {t('home.ourStory.title')}
            </Typography>
          </Box>

          <Typography
            variant="body2"
            sx={{
              width: { xs: '100%', md: '40%' },
              color: 'text.secondary',
              fontSize: { xs: '0.85rem', sm: '0.925rem' },
              lineHeight: 1.65,
            }}
          >
            {t('home.ourStory.description')}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(4, minmax(220px, 1fr))',
            },
            gap: { xs: 2, sm: 2.5, md: 3 },
          }}
        >
          {story.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 0.75,
                p: { xs: 2, sm: 2.5, md: 3 },
                bgcolor: 'background.default',
                borderRadius: 4,
              }}
            >
              <Box
                sx={{
                  borderRadius: 3,
                  bgcolor: item.iconBg,
                  color: item.iconColor,
                  width: { xs: 42, sm: 48 },
                  height: { xs: 42, sm: 48 },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 0.5,
                }}
              >
                {item.badgeIcon}
              </Box>
              <Typography
                variant="h6"
                sx={{ fontSize: { xs: '1rem', sm: '1.125rem' }, fontWeight: 700 }}
              >
                {t(item.titleKey)}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: item.iconColor, fontWeight: 600, fontSize: '0.8rem' }}
              >
                {t(item.subTitleKey)}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: { xs: '0.825rem', sm: '0.875rem' },
                  lineHeight: 1.6,
                }}
              >
                {t(item.descriptionKey)}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            p: { xs: 2.5, sm: 3, md: 4 },
            bgcolor: 'secondary.dark',
            borderRadius: 4,
            border: 1,
            borderColor: 'secondary.darker',
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            alignItems: { xs: 'stretch', lg: 'center' },
            justifyContent: 'space-between',
            gap: { xs: 3, lg: 4 },
          }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, minmax(0, 1fr))',
                sm: 'repeat(4, minmax(140px, 1fr))',
              },
              gap: { xs: 2, sm: 3 },
              flex: 1,
            }}
          >
            {details.map((item) => (
              <Box key={item.id}>
                <Typography
                  variant="h5"
                  sx={{
                    color: item.titleColor,
                    fontWeight: 700,
                    fontSize: { xs: '1.25rem', sm: '1.5rem' },
                  }}
                >
                  {t(item.valueKey)}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: { xs: '0.775rem', sm: '0.85rem' },
                    mt: 0.25,
                  }}
                >
                  {t(item.descriptionKey)}
                </Typography>
              </Box>
            ))}
          </Box>

          <Button
            variant="contained"
            startIcon={<MenuBookOutlinedIcon />}
            sx={{
              fontSize: { xs: '0.825rem', sm: '0.875rem' },
              borderRadius: 3,
              px: { xs: 2, sm: 2.5 },
              py: { xs: 1.25, sm: 1.5 },
              width: { xs: '100%', lg: 'auto' },
              flexShrink: 0,
              whiteSpace: { xs: 'normal', sm: 'nowrap' },
            }}
          >
            {t('home.ourStory.ctaButton')}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}