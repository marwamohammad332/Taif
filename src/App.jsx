
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';
import { prefixer } from 'stylis'; import React, { useEffect } from 'react'
import { RouterProvider } from 'react-router/dom'
import router from './router'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { ToastContainer } from 'react-toastify'
import { getTheme } from './theme.js'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { useThemeStore } from './store/themeStore.js'
import { useLanguageStore } from './store/languageStore.js'
import i18n from './i18n.js'
import { Toaster, toast } from 'sonner';



const queryClient = new QueryClient()
const cacheRtl = createCache({ key: 'muirtl', stylisPlugins: [prefixer, rtlPlugin] });
const cacheLtr = createCache({ key: 'muiltr' });

export default function App() {
  const mode = useThemeStore((state) => state.mode);
  const language = useLanguageStore((state) => state.language);

  const direction = language === "ar" ? "rtl" : "ltr";
  const theme = getTheme(mode, direction);
  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.dir = language == "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language,direction])

  return (
    <>
      <CacheProvider value={direction === 'rtl' ? cacheRtl : cacheLtr}>
        <ThemeProvider theme={theme}>
          <QueryClientProvider client={queryClient}>
            <CssBaseline />
            <RouterProvider router={router} />
            <ToastContainer />
            <Toaster position="bottom-right" richColors />
          </QueryClientProvider>
        </ThemeProvider>
      </CacheProvider>
    </>
  )
}
