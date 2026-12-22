import { Alert, Box, Skeleton } from '@mui/material';
import React from 'react';
import Hero from '../../component/homeComponent/Hero';
import ProductSection from '../../component/homeComponent/ProductSection';
import CategoriesSection from '../../component/homeComponent/CategoriesSection';
import { useAuthStore } from '../../store/useAuthStore';
import CuratedCollections from '../../component/homeComponent/CuratedCollections';
import OurStory from '../../component/homeComponent/OurStory';
import GetInTouch from '../../component/homeComponent/getInTouch/GetInTouch';
import AllProducts from '../../component/homeComponent/AllProducts';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { useLanguageStore } from '../../store/languageStore';

function ScrollSection({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home({ isLoading = false }) {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const token = useAuthStore((state) => state.token);

  return (
    <div dir={language === 'ar' ? 'rtl' : 'ltr'} style={{ overflowX: 'clip' }}>
      {token && <Alert severity="success">{t('home.welcomeBack')}</Alert>}

      <Hero />

      {isLoading ? (
        <Box
          sx={{
            maxWidth: 1200,
            mx: 'auto',
            px: { xs: 2, sm: 3 },
            py: 4,
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 2,
          }}
        >
          {Array.from({ length: 6 }).map(( i) => (
            <Skeleton key={i} variant="rounded" height={240} sx={{ borderRadius: 3 }} />
          ))}
        </Box>
      ) : (
        <>
          <ScrollSection><CategoriesSection /></ScrollSection>
          <ScrollSection><AllProducts /></ScrollSection>
          <ScrollSection><ProductSection /></ScrollSection>
          <ScrollSection><CuratedCollections /></ScrollSection>
          <ScrollSection><OurStory /></ScrollSection>
          <ScrollSection><GetInTouch /></ScrollSection>
        </>
      )}
    </div>
  );
}