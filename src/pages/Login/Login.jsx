import { Box, Container, Button, InputAdornment, InputLabel, FormControl, TextField, Typography, Checkbox, Link, Alert, Paper, Divider, IconButton } from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';
import { Link as RouterLink, useNavigate } from 'react-router';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LanguageIcon from '@mui/icons-material/Language';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../../Validation/authSchemas";
import axios from 'axios';
import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import AuthNavBar from '../../component/AuthNavBar';
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';

const fieldInputSx = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'secondary.main',
    borderRadius: 2,
    p: { xs: '0.75rem', sm: '0.875rem' },
    fontSize: { xs: '0.8125rem', sm: '0.875rem' },
    '& fieldset': { border: 'none' },
  },
  '& .MuiFormHelperText-root': {
    mx: 0.5,
    mt: 0.75,
    lineHeight: 1.5,
    fontSize: '0.75rem',
  },
};

const primaryButtonSx = {
  mb: { xs: 1.75, sm: 2.5 },
  py: { xs: 1.35, md: 1.75 },
  fontSize: { xs: '0.8125rem', md: '0.875rem' },
  fontWeight: 500,
  letterSpacing: '0.02rem',
  lineHeight: 1.4,
  textTransform: 'none',
};

const getLoginErrorKey = (err) => {
  if (!err.response) return 'login.errors.network';

  const data = err.response.data;
  const details = Object.values(data?.errors || {}).flat();
  const text = [data?.message, ...details].join(' ').toLowerCase();
  if (text.includes('locked')) return 'login.errors.accountLocked';
  if (text.includes('confirm')) return 'login.errors.emailNotConfirmed';

  const hasEmail = text.includes('email');
  const hasPassword = text.includes('password');

  if (hasEmail && hasPassword) return 'login.errors.invalidCredentials';
  if (hasPassword) return 'login.errors.invalidPassword';
  if (hasEmail) return 'login.errors.invalidEmail';

  return 'login.loginFailed';
};
export default function Login() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    try {
      setServerError(null);
      const response = await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/Login', data);
      const token = response.data.accessToken;
      login(token);

      if (rememberMe) {
        localStorage.setItem('token', token);
      } else {
        sessionStorage.setItem('token', token);
      }
      navigate('/');
    } catch (err) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      console.log('SERVER ERROR:', err.response?.status, err.response?.data);
      setServerError(getLoginErrorKey(err));
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        overflowX: 'clip',
        bgcolor: 'background.default',
        py: { xs: 1.5, sm: 3, md: 4 },
        backgroundImage:
          'radial-gradient(circle at 20% 25%, rgba(104, 138, 168, 0.22), rgba(126, 144, 171, 0.45) 45%, transparent 75%)',
      }}
    >
      <Container maxWidth='sm' sx={{ textAlign: 'center', px: { xs: 1.5, sm: 3 } }}>
        <AuthNavBar />
        <Paper
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            maxWidth: 480,
            boxSizing: 'border-box',
            mx: 'auto',
            mt: { xs: 1.5, sm: 2.5 },
            p: { xs: 2, sm: 3.5, md: 4 },
            boxShadow: 1,
          }}
        >
          <Box sx={{ mb: { xs: 2, sm: 2.5 }, textAlign: 'center' }}>
            <Typography
              variant='h4'
              component='h1'
              sx={{
                mt: { xs: 0.5, sm: 2 },
                mb: 0.75,
                color: 'primary.main',
                fontSize: { xs: '1.35rem', sm: '1.5rem', md: '1.75rem' },
                lineHeight: 1.35,
              }}
            >
              {t('login.brand')}
            </Typography>
            <Typography variant='body2' sx={{ color: 'text.primary', lineHeight: 1.55 }}>
              {t('login.tagline')}
            </Typography>
          </Box>

          <Box sx={{ textAlign: 'center', mb: { xs: 2, sm: 2.5 }, width: '100%' }}>
            <Typography
              variant='h4'
              component='h2'
              sx={{
                mb: 0.75,
                color: 'text.dark',
                fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.65rem' },
                lineHeight: 1.35,
              }}
            >
              {t('login.welcomeBack')}
            </Typography>
            <Typography
              variant='body2'
              sx={{
                maxWidth: 360,
                mx: 'auto',
                px: { xs: 0.5, sm: 0 },
                textAlign: 'center',
                color: 'text.primary',
                lineHeight: 1.6,
              }}
            >
              {t('login.subtitle')}
            </Typography>
          </Box>

          {serverError && <Alert severity="error" sx={{ mb: 2, width: '100%' }}>{t(serverError)}</Alert>}
          <Box
            component={'form'}
            onSubmit={handleSubmit(onSubmit)}
            sx={{ width: '100%', textAlign: 'start' }}
          >
            <FormControl fullWidth sx={{ mt: 1.5, mb: 2 }}>
              <InputLabel shrink htmlFor="email">
                {t('login.emailLabel')}
              </InputLabel>
              <TextField
                id="email"
                fullWidth
                placeholder={t('login.emailPlaceholder')}
                variant='outlined'
                size='small'
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position='start'>
                        <MailOutlinedIcon sx={{ fontSize: '0.875rem', color: 'tertiary.light' }} />
                      </InputAdornment>
                    ),
                    endAdornment: dirtyFields.email && !errors.email ? (
                      <InputAdornment position="end">
                        <VerifiedOutlinedIcon sx={{ fontSize: '1rem', color: 'success.main' }} />
                      </InputAdornment>
                    ) : null,
                  }
                }}
                sx={fieldInputSx}
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message ? t(errors.email.message) : ''}
              />
            </FormControl>

            <FormControl fullWidth sx={{ mt: 2.5 }}>
              <InputLabel shrink htmlFor="password">
                {t('login.passwordLabel')}
              </InputLabel>
              <TextField
                id="password"
                fullWidth
                type={showPassword ? 'text' : 'password'}
                placeholder={'\u2022'.repeat(8)}
                variant='outlined'
                size='small'
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position='start'>
                        <LockOutlinedIcon sx={{ fontSize: '0.875rem', color: 'tertiary.light' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton
                          size='small'
                          edge='end'
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label="toggle password visibility"
                        >
                          {showPassword ? <VisibilityOff fontSize='small' /> : <Visibility fontSize='small' />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }
                }}
                sx={fieldInputSx}
                {...register('password')}
                error={!!errors.password}
                helperText={errors.password?.message ? t(errors.password.message) : ''}
              />
            </FormControl>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 1,
                my: 2,
              }}
            >
              <FormControlLabel
                sx={{ mx: 0, gap: 1 }}
                control={
                  <Checkbox
                    size='small'
                    color='primary'
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    sx={{ p: 0 }}
                  />
                }
                label={
                  <Typography variant='body2' sx={{ color: 'text.primary', lineHeight: 1.5 }}>
                    {t('login.rememberMe')}
                  </Typography>
                }
              />
              <Link
                component={RouterLink}
                to="/SendCode"
                sx={{
                  fontSize: '0.75rem',
                  lineHeight: 1.5,
                  textDecoration: 'none',
                  color: 'primary.main',
                }}
              >
                {t('login.forgotPassword')}
              </Link>
            </Box>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={primaryButtonSx}
              endIcon={
                !isSubmitting && (
                  <ArrowForwardIcon
                    sx={{
                      fontSize: '0.875rem',
                      ms: 1,
                      transform: language === 'ar' ? 'scaleX(-1)' : 'none',
                    }}
                  />
                )
              }
              disabled={isSubmitting}
            >
              {isSubmitting ? t('login.loading') : t('login.signIn')}
            </Button>

            <Button
              type="button"
              fullWidth
              onClick={() => navigate('/')}
              sx={{
                ...primaryButtonSx,
                mb: 2,
                bgcolor: 'success.light',
                color: 'success.main',
                '&:hover': {
                  bgcolor: 'success.dark',
                },
              }}
            >
              {t('login.continueAsGuest')}
            </Button>

            <Typography variant='body2' sx={{ lineHeight: 1.55, textAlign: 'center', color: 'text.primary' }}>
              {t('login.noAccount')}
              <Link
                component={RouterLink}
                to='/Register'
                sx={{
                  ms: 0.5,
                  textDecoration: 'none',
                  fontWeight: 500,
                  cursor: 'pointer',
                  color: 'primary.main',
                }}
              >
                {t('login.createOne')}
              </Link>
            </Typography>
          </Box>

          <Divider sx={{ my: 2, alignSelf: 'stretch' }} />

          <Button
            title={language === 'ar' ? t('login.switchToEnglish') : t('login.switchToArabic')}
            onClick={toggleLanguage}
            startIcon={<LanguageIcon sx={{ fontSize: '0.875rem' }} />}
            sx={{ mx: 'auto', textTransform: 'none', color: 'text.primary', fontSize: '0.75rem' }}
          >
            {language === 'ar' ? 'EN' : 'AR'}
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}