import { Box, Container, Button, InputAdornment, InputLabel, FormControl, TextField, Typography, Checkbox, Link, Alert, Paper, Divider, IconButton } from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';
import { Link as RouterLink, useNavigate } from 'react-router';
import { useState } from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LanguageIcon from '@mui/icons-material/Language';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';
import PhoneIphoneOutlinedIcon from '@mui/icons-material/PhoneIphoneOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../../Validation/authSchemas";
import axios from 'axios';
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

const getRegisterErrorKeys = (err) => {
  if (!err.response) return ['register.errors.network'];

  const messages = Object.values(err.response.data?.errors || {}).flat();

  const keys = messages.map((msg) => {
    const text = String(msg).toLowerCase();
    const taken = text.includes('taken') || text.includes('already');

    if (/user ?name/.test(text)) {
      return taken ? 'register.errors.userNameTaken' : 'register.errors.invalidUserName';
    }
    if (text.includes('email')) {
      return taken ? 'register.errors.emailTaken' : 'register.errors.invalidEmail';
    }
    if (text.includes('password')) return 'register.errors.invalidPassword';
    if (text.includes('phone')) return 'register.errors.invalidPhone';

    return 'register.registerFailed';
  });

  return keys.length ? [...new Set(keys)] : ['register.registerFailed'];
};
export default function Register() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  const navigate = useNavigate();
  const [serverError, setServerError] = useState([]);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: "onChange",
  });

  const helper = (name, hint, okMsg) => {
    if (errors[name]?.message) return t(errors[name].message);
    if (dirtyFields[name] && okMsg) return `✓ ${okMsg}`;
    return hint;
  };

  const onSubmit = async (data) => {
    console.log(data);
    setServerError([]);
    try {
      const response = await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/Register', data);
      navigate('/Login');
    } catch (error) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const err = error?.response?.data?.errors;
      console.log(err);
      setServerError(getRegisterErrorKeys(error));
    }
  };

  const password = watch('password', '');
  const strength = [
    password.length >= 8,
    /[A-Z]/.test(password) && /[a-z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const strengthLabels = [
    '',
    t('register.strength.weak'),
    t('register.strength.fair'),
    t('register.strength.good'),
    t('register.strength.strong'),
  ];
  const strengthColors = ['secondary.dark', 'success.main', 'success.main', 'success.main', 'success.main'];

  return (
    <Box
      component={'main'}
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
              component="h1"
              sx={{
                mt: { xs: 0.5, sm: 2 },
                mb: 0.75,
                color: 'primary.main',
                fontSize: { xs: '1.35rem', sm: '1.5rem', md: '1.75rem' },
                lineHeight: 1.35,
              }}
            >
              {t('register.brand')}
            </Typography>
            <Typography variant='body2' sx={{ color: 'text.primary', lineHeight: 1.55 }}>
              {t('register.tagline')}
            </Typography>
          </Box>

          <Box sx={{ textAlign: 'center', mb: { xs: 2, sm: 2.5 }, width: '100%' }}>
            <Typography
              variant='h4'
              component={'h2'}
              sx={{
                mb: 0.75,
                color: 'text.dark',
                fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.65rem' },
                lineHeight: 1.35,
              }}
            >
              {t('register.title')}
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
              {t('register.subtitle')}
            </Typography>
          </Box>
          {serverError.length > 0 && (
            <Alert severity="error" sx={{ mb: 2, width: '100%' }}>
              {serverError.map((key) => (
                <div key={key}>{t(key)}</div>
              ))}
            </Alert>
          )}
          <Box
            component={'form'}
            onSubmit={handleSubmit(onSubmit)}
            sx={{ width: '100%', textAlign: 'start' }}
          >
            <FormControl fullWidth sx={{ mt: 1.5, mb: 2 }}>
              <InputLabel shrink htmlFor="fullName">
                {t('register.fullNameLabel')}
              </InputLabel>
              <TextField
                id="fullName"
                fullWidth
                placeholder={t('register.fullNamePlaceholder')}
                variant='outlined'
                size='small'
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position='start'>
                        <PersonOutlinedIcon sx={{ fontSize: '0.875rem', color: 'tertiary.light' }} />
                      </InputAdornment>
                    ),
                    endAdornment: dirtyFields.fullName && !errors.fullName ? (
                      <InputAdornment position="end">
                        <CheckCircleOutlinedIcon sx={{ fontSize: '1rem', color: 'success.main' }} />
                      </InputAdornment>
                    ) : null,
                  }
                }}
                sx={fieldInputSx}
                {...register('fullName')}
                error={!!errors.fullName}
                helperText={helper('fullName', '', t('register.looksGood'))}
              />
            </FormControl>

            <FormControl fullWidth sx={{ mt: 2, mb: 2 }}>
              <InputLabel shrink htmlFor="userName">
                {t('register.userNameLabel')}
              </InputLabel>
              <TextField
                id="userName"
                fullWidth
                placeholder={t('register.userNamePlaceholder')}
                variant='outlined'
                size='small'
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position='start'>
                        <AlternateEmailIcon sx={{ fontSize: '0.875rem', color: 'tertiary.light' }} />
                      </InputAdornment>
                    ),
                    endAdornment: dirtyFields.userName && !errors.userName ? (
                      <InputAdornment position="end">
                        <CheckCircleOutlinedIcon sx={{ fontSize: '1rem', color: 'success.main' }} />
                      </InputAdornment>
                    ) : null,
                  }
                }}
                sx={fieldInputSx}
                {...register('userName')}
                error={!!errors.userName}
                helperText={helper('userName', '', t('register.looksGood'))}
              />
            </FormControl>

            <FormControl fullWidth sx={{ mt: 2, mb: 2 }}>
              <InputLabel shrink htmlFor="email">
                {t('register.emailLabel')}
              </InputLabel>
              <TextField
                id="email"
                fullWidth
                placeholder={t('register.emailPlaceholder')}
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
                helperText={helper('email', t('register.emailHint'))}
              />
            </FormControl>

            <FormControl fullWidth sx={{ mt: 2, mb: 2 }}>
              <InputLabel shrink htmlFor="phoneNumber">
                {t('register.mobileLabel')}
              </InputLabel>
              <TextField
                id="phoneNumber"
                fullWidth
                placeholder={t('register.mobilePlaceholder')}
                variant='outlined'
                size='small'
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position='start'>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1 } }}>
                          <Typography variant='body2' sx={{ color: 'text.primary' }}>
                            +972
                          </Typography>
                          <Divider orientation='vertical' sx={{ mx: 0.5, height: '1.25rem' }} />
                        </Box>
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <PhoneIphoneOutlinedIcon sx={{ fontSize: '1rem', color: 'tertiary.light' }} />
                      </InputAdornment>
                    ),
                  }
                }}
                sx={fieldInputSx}
                {...register('phoneNumber')}
                error={!!errors.phoneNumber}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 0.5, mt: 0.75 }}>
                <Typography
                  variant='body2'
                  sx={{
                    lineHeight: 1.5,
                    textAlign: 'start',
                    ms: 0.5,
                    color: errors.phoneNumber ? 'error.main' : 'text.primary',
                  }}
                >
                  {errors.phoneNumber?.message ? t(errors.phoneNumber.message) : t('register.phoneHint')}
                </Typography>
                <Typography variant='body2' sx={{ lineHeight: 1.5, color: 'text.primary' }}>
                  {t('register.smsHint')}
                </Typography>
              </Box>
            </FormControl>

            <FormControl fullWidth sx={{ mt: 2, mb: 2 }}>
              <InputLabel shrink htmlFor="password">
                {t('register.passwordLabel')}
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
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mt: 1 }}>
                <Typography variant='body2' sx={{ lineHeight: 1.45, color: 'success.main' }}>
                  {t('register.securityStrength')}
                </Typography>
                <Typography variant='body2' sx={{ lineHeight: 1.45, color: strengthColors[strength] }}>
                  {strengthLabels[strength]}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, mt: 0.75 }}>
                {[1, 2, 3, 4].map((i) => (
                  <Box
                    key={i}
                    sx={{
                      flex: 1,
                      height: 4,
                      borderRadius: 2,
                      bgcolor: i <= strength ? strengthColors[strength] : 'secondary.dark',
                    }}
                  />
                ))}
              </Box>
            </FormControl>

            <FormControlLabel
              sx={{ mt: 1, mb: 2.5, mx: 0, display: 'flex', gap: 1.25, alignItems: 'flex-start', justifyContent: 'flex-start', width: '100%' }}
              control={<Checkbox {...register("terms")} size='small' color='primary' sx={{ p: 0, mt: 0.25 }} />}
              label={
                <Typography variant='body2' sx={{ color: 'text.primary', lineHeight: 1.6, textAlign: 'start' }}>
                  {t('register.agreePrefix')}{' '}
                  <Link href='#' sx={{ color: 'primary.main', textDecoration: 'none' }}>
                    {t('register.termsOfService')}
                  </Link>{' '}
                  {t('register.and')}{' '}
                  <Link href='#' sx={{ color: 'primary.main', textDecoration: 'none' }}>
                    {t('register.privacyPolicy')}
                  </Link>
                  {t('register.agreeSuffix')}
                </Typography>
              }
            />
            {errors.terms?.message && (
              <Typography variant='body2' sx={{ lineHeight: 1.5, color: 'error.main', mb: 2, textAlign: 'start' }}>
                {t(errors.terms.message)}
              </Typography>
            )}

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
              {isSubmitting ? t('register.loading') : t('register.createAccount')}
            </Button>

            <Typography variant='body2' sx={{ lineHeight: 1.55, textAlign: 'center', color: 'text.primary' }}>
              {t('register.alreadyHaveAccount')}
              <Link
                component={RouterLink}
                to='/Login'
                sx={{
                  ms: 0.5,
                  textDecoration: 'none',
                  fontWeight: 500,
                  cursor: 'pointer',
                  color: 'primary.main',
                }}
              >
                {t('register.signIn')}
              </Link>
            </Typography>
          </Box>

          <Divider sx={{ my: 2, alignSelf: 'stretch' }} />

          <Button
            title={language === 'ar' ? t('register.switchToEnglish') : t('register.switchToArabic')}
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