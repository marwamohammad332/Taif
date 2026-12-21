import { Alert, Container } from '@mui/material';
import React, { useState } from 'react';
import Hero from '../../component/homeComponent/Hero';
import ProductSection from '../../component/homeComponent/ProductSection';
import Categories from '../../component/Categories';
import CategoriesSection from '../../component/homeComponent/CategoriesSection';
import { useAuthStore } from '../../store/useAuthStore';
import CuratedCollections from '../../component/homeComponent/CuratedCollections';
import AllProducts from '../../component/homeComponent/AllProducts';
import OurStory from '../../component/homeComponent/OurStory';
import GetInTouch from '../../component/homeComponent/getInTouch/GetInTouch';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { useLanguageStore } from '../../store/languageStore';

function ScrollSection({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export default function Home() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const token = useAuthStore((state) => state.token);

  return (
    <>
      <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {token ? <Alert severity="success">{t('home.welcomeBack')}</Alert> : ''}

      <Hero />

      <ScrollSection><CategoriesSection /></ScrollSection>
      <ScrollSection><AllProducts /></ScrollSection>
      <ScrollSection><ProductSection /></ScrollSection>
      <ScrollSection><CuratedCollections /></ScrollSection>
      <ScrollSection><OurStory /></ScrollSection>
      <ScrollSection><GetInTouch /></ScrollSection>
    </div>
    </>
  );
}