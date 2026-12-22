import { Box, Container, Typography } from '@mui/material';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import React, { useEffect, useRef } from 'react';
import CategoryCard from '../CategoryCard';
import Categories from '../Categories';
import { useTranslation } from 'react-i18next';
import { useLanguageStore } from '../../store/languageStore';
import { animate, motion, useMotionValue } from 'motion/react';

const transparent = '#0000';
const opaque = '#000';

function getMask(isRtl, state) {
  const leftFade = `linear-gradient(90deg, ${transparent}, ${opaque} 20%, ${opaque} 100%)`;
  const rightFade = `linear-gradient(90deg, ${opaque}, ${opaque} 80%, ${transparent})`;
  const bothFade = `linear-gradient(90deg, ${transparent}, ${opaque} 20%, ${opaque} 80%, ${transparent})`;

  if (state === 'start') return isRtl ? leftFade : rightFade;
  if (state === 'end') return isRtl ? rightFade : leftFade;
  return bothFade;
}

export default function CategoriesSection() {
  const language = useLanguageStore((state) => state.language);
  const { t } = useTranslation();
  const isRtl = language === 'ar';

  const scrollRef = useRef(null);
  const maskImage = useMotionValue(getMask(isRtl, 'start'));

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const target =
      container.scrollWidth > container.clientWidth + 2
        ? container
        : container.firstElementChild || container;

    let prev = '';

    const update = () => {
      const max = target.scrollWidth - target.clientWidth;
      if (max <= 2) {
        if (prev !== 'start') {
          prev = 'start';
          maskImage.set(getMask(isRtl, 'start'));
        }
        return;
      }

      const raw = isRtl ? -target.scrollLeft : target.scrollLeft;
      const current = Math.max(0, raw);
      const progress = Math.min(1, current / max);

      const next =
        progress <= 0.03 ? 'start' : progress >= 0.97 ? 'end' : 'middle';

      if (next !== prev) {
        prev = next;
        animate(maskImage, getMask(isRtl, next), { duration: 0.18 });
      }
    };

    update();
    target.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      target.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [isRtl, maskImage]);

  return (
    <Container sx={{ py: { xs: 3, sm: 4 }, px: { xs: 2, sm: 3 } }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', md: 'flex-end' },
          gap: { xs: 1.5, md: 2 },
          mb: 3,
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <CategoryOutlinedIcon sx={{ fontSize: { xs: '0.75rem' } }} />
            <Typography variant="body2">{t('home.categories.badge')}</Typography>
          </Box>
          <Typography
            variant="h3"
            sx={{
              color: 'primary.main',
              fontSize: { xs: '1.3rem', sm: '1.5rem', md: '2rem' },
            }}
          >
            {t('home.categories.title')}
          </Typography>
        </Box>

        <Box sx={{ width: { xs: '100%', md: '40%' } }}>
          <Typography variant="body2">{t('home.categories.description')}</Typography>
        </Box>
      </Box>

      <motion.div
        ref={scrollRef}
        style={{
          maskImage,
          WebkitMaskImage: maskImage,
          overflowX: 'auto',
          paddingBottom: 8,
        }}
      >
        <Categories layout="flex" skeletonCount={14}>
          {(category, index) => (
            <Box
              key={index }
              sx={{
                flexShrink: 0,
                width: { xs: 170, sm: 210, md: 240 },
                overflow: 'hidden',
                borderRadius: 3,
              }}
            >
              <CategoryCard category={category} />
            </Box>
          )}
        </Categories>
      </motion.div>
    </Container>
  );
}