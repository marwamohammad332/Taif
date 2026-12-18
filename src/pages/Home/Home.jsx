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
import { useLanguageStore } from '../../store/languageStore';

export default function Home() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const token = useAuthStore((state) => state.token);

  return (
    <>
      {token ? <Alert severity='success'>{t('home.welcomeBack')}</Alert> : ''}
      <Hero />
      <CategoriesSection />
      <AllProducts />
      <ProductSection />
      <CuratedCollections />
      <OurStory />
      <GetInTouch />
    </>
  );
}