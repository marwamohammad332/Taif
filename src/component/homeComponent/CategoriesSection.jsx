import { Box, Container, Typography } from '@mui/material';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import React, { useRef } from 'react';
import CategoryCard from '../CategoryCard';
import Categories from '../Categories';
import { useTranslation } from 'react-i18next';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';

const transparent = '#0000';
const opaque = '#000';

function useScrollOverflowMask(scrollXProgress, isRtl) {
  const dir = isRtl ? '270deg' : '90deg';
  const maskImage = useMotionValue(
    `linear-gradient(${dir}, ${opaque} 0%, ${opaque} 88%, ${transparent} 100%)`
  );

  useMotionValueEvent(scrollXProgress, 'change', (value) => {
    const progress = Math.abs(value);

    if (progress <= 0.01) {
      animate(
        maskImage,
        `linear-gradient(${dir}, ${opaque} 0%, ${opaque} 88%, ${transparent} 100%)`
      );
    } else if (progress >= 0.99) {
      animate(
        maskImage,
        `linear-gradient(${dir}, ${transparent} 0%, ${opaque} 12%, ${opaque} 100%)`
      );
    } else {
      animate(
        maskImage,
        `linear-gradient(${dir}, ${transparent} 0%, ${opaque} 12%, ${opaque} 88%, ${transparent} 100%)`
      );
    }
  });

  return maskImage;
}

export default function CategoriesSection() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';
  const scrollRef = useRef(null);
  const { scrollXProgress } = useScroll({ container: scrollRef });
  const maskImage = useScrollOverflowMask(scrollXProgress, isRtl);

  return (
    <Container
      sx={{
        py: { xs: 3, sm: 4 },
        px: { xs: 2, sm: 3 },
      }}
    >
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
            <Typography variant="body2">
              {t('home.categories.badge')}
            </Typography>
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
          <Typography variant="body2">
            {t('home.categories.description')}
          </Typography>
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
        <Categories layout="flex">
          {(category) => (
            <Box
              key={category.id}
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