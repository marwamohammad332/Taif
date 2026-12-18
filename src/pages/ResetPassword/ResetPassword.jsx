import { Box, Container, Button, InputAdornment, InputLabel, FormControl, TextField, Typography, Link, Alert, Paper, Divider, IconButton } from '@mui/material';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router';
import { useState } from 'react';
import LanguageIcon from '@mui/icons-material/Language';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LockResetIcon from '@mui/icons-material/LockReset';
import CheckIcon from '@mui/icons-material/Check';
import CircleIcon from '@mui/icons-material/Circle';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { resetPasswordSchema } from "../../Validation/authSchemas";
import axios from 'axios';
import { MuiOtpInput } from 'mui-one-time-password-input';
import AuthNavBar from '../../component/AuthNavBar';
import { useLanguageStore } from '../../store/languageStore';
import { useTranslation } from 'react-i18next';

const fieldInputSx = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'background.paper',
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

const labelSx = {
  fontSize: '0.875rem',
  lineHeight: 1.4,
};

const sectionCardSx = {
  width: '100%',
  borderRadius: 3,
  bgcolor: 'secondary.main',
  p: { xs: 1.5, sm: 2.5 },
  boxSizing: 'border-box',
};

const primaryButtonSx = {
  mb: { xs: 1.75, sm: 2.5 },
  mt: { xs: 2, sm: 3 },
  py: { xs: 1.35, md: 1.75 },
  fontSize: { xs: '0.8125rem', md: '0.875rem' },
  fontWeight: 500,
  letterSpacing: '0.02rem',
  lineHeight: 1.4,
  textTransform: 'none',
};

export default function ResetPassword() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  const { state } = useLocation();
  const email = state?.email;
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);
  const [code, setCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    setServerError(null);
    try {
      await axios.patch('https://knowledgeshop.runasp.net/api/auth/Account/ResetPassword', {
        email,
        code,
        newPassword: data.password,
      });
      navigate('/login', { replace: true });
    } catch (err) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      console.log(err.response);
      setServerError(err.response?.data?.message || t('resetPassword.invalidCode'));
    }
  };

  const password = watch('password', '');
  const confirmPassword = watch('confirmPassword', '');
  const match = Boolean(confirmPassword && confirmPassword === password);

  const strength = [
    password.length >= 8,
    /[A-Z]/.test(password) && /[a-z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const strengthLabels = [
    '',
    t('resetPassword.strength.weak'),
    t('resetPassword.strength.fair'),
    t('resetPassword.strength.good'),
    t('resetPassword.strength.strong'),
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
              component='h1'
              sx={{
                mt: { xs: 0.5, sm: 2 },
                mb: 0.75,
                color: 'primary.main',
                fontSize: { xs: '1.35rem', sm: '1.5rem', md: '1.75rem' },
                lineHeight: 1.35,
              }}
            >
              {t('resetPassword.brand')}
            </Typography>
            <Typography variant='body2' sx={{ color: 'text.primary', lineHeight: 1.55 }}>
              {t('resetPassword.tagline')}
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
              {t('resetPassword.title')}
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
              {t('resetPassword.subtitle')}
            </Typography>
          </Box>

          {serverError ? <Alert severity="error" sx={{ mb: 2, width: '100%' }}>{serverError}</Alert> : null}

          <Box
            component={'form'}
            onSubmit={handleSubmit(onSubmit)}
            sx={{ width: '100%', mx: 'auto', mb: 2, textAlign: 'start' }}
          >
            <Box sx={sectionCardSx}>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 1,
                  mb: 1.5,
                }}
              >
                <Typography
                  variant='body2'
                  sx={{
                    color: 'success.main',
                    display: 'flex',
                    alignItems: 'center',
                    gap: { xs: 0.5, md: 0.75 },
                    fontWeight: 700,
                    lineHeight: 1.4,
                  }}
                >
                  <CircleIcon sx={{ fontSize: '0.65rem' }} />
                  <span>{t('resetPassword.stepVerification')}</span>
                </Typography>
                <Typography
                  variant='body2'
                  sx={{
                    color: 'success.main',
                    display: 'flex',
                    alignItems: 'center',
                    gap: { xs: 0.5, md: 0.75 },
                    fontWeight: 500,
                    lineHeight: 1.4,
                  }}
                >
                  <VerifiedUserOutlinedIcon sx={{ fontSize: '0.875rem' }} />
                  <span>{t('resetPassword.encrypted')}</span>
                </Typography>
              </Box>

              <FormControl fullWidth sx={{ mt: 0.5 }}>
                <InputLabel shrink htmlFor="otp-code" sx={labelSx}>
                  {t('resetPassword.codeLabel')}
                </InputLabel>
                <Box
                  id="otp-code"
                  dir="ltr"
                  sx={{
                    mt: 2,
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    '& .MuiOtpInput-root': {
                      width: '100%',
                      maxWidth: 260,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: { xs: 0.75, sm: 1.25 },
                    },
                  }}
                >
                  <MuiOtpInput
                    value={code}
                    onChange={setCode}
                    length={4}
                    TextFieldsProps={{
                      error: !!serverError,
                      size: 'small',
                      slotProps: { htmlInput: { inputMode: 'numeric' } },
                      sx: {
                        flex: '1 1 0',
                        minWidth: 0,
                        maxWidth: 58,
                        '& .MuiOutlinedInput-root': {
                          width: '100%',
                          height: { xs: 44, sm: 54 },
                          borderRadius: 3,
                          bgcolor: 'background.paper',
                          p: 0,
                          fontSize: { xs: '1.05rem', sm: '1.25rem' },
                          fontWeight: 700,
                          color: 'text.dark',
                          '& fieldset': { borderColor: 'secondary.darker' },
                          '&.Mui-focused fieldset': { borderColor: 'primary.main' },
                        },
                        '& input': {
                          textAlign: 'center',
                          p: 0,
                        },
                      },
                    }}
                  />
                </Box>
              </FormControl>
            </Box>

            <Box sx={{ ...sectionCardSx, mt: 2.5 }}>
              <FormControl fullWidth sx={{ mt: 1, mb: 2 }}>
                <InputLabel shrink htmlFor="newPassword" sx={labelSx}>
                  {t('resetPassword.newPasswordLabel')}
                </InputLabel>
                <TextField
                  id="newPassword"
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
                    },
                  }}
                  sx={fieldInputSx}
                  {...register('password')}
                  error={!!errors.password}
                  helperText={errors.password?.message ? t(errors.password.message) : ''}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mt: 1 }}>
                  <Typography variant='body2' sx={{ lineHeight: 1.45, color: 'success.main' }}>
                    {t('resetPassword.securityStrength')}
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

              <Box sx={{ mt: 1, p: { xs: '0.5rem', sm: '0.875rem' }, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 0.5 }}>
                <InputLabel shrink htmlFor="confirmPassword" sx={labelSx}>
                  {t('resetPassword.confirmPasswordLabel')}
                </InputLabel>
                {match && (
                  <Typography
                    variant='body2'
                    sx={{
                      color: 'success.main',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      lineHeight: 1.4,
                    }}
                  >
                    {t('resetPassword.passwordsMatch')}
                    <CheckIcon sx={{ fontSize: '0.875rem' }} />
                  </Typography>
                )}
              </Box>
              <FormControl fullWidth>
                <TextField
                  id="confirmPassword"
                  fullWidth
                  type={showConfirmPassword ? 'text' : 'password'}
                  size='small'
                  placeholder={'\u2022'.repeat(8)}
                  variant='outlined'
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position='start'>
                          <LockResetIcon sx={{ fontSize: '0.875rem', color: 'tertiary.light' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position='end'>
                          <IconButton
                            size='small'
                            edge='end'
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                            aria-label="toggle confirm password visibility"
                          >
                            {showConfirmPassword ? <VisibilityOff fontSize='small' /> : <Visibility fontSize='small' />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={{ ...fieldInputSx, mt: 0 }}
                  {...register('confirmPassword')}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message ? t(errors.confirmPassword.message) : ''}
                />
              </FormControl>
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
              {isSubmitting ? t('resetPassword.loading') : t('resetPassword.updatePassword')}
            </Button>
          </Box>

          <Link
            component={RouterLink}
            to='/Login'
            sx={{
              textDecoration: 'none',
              fontWeight: 500,
              cursor: 'pointer',
              color: 'primary.main',
              fontSize: { xs: '0.8125rem', sm: '0.875rem' },
              lineHeight: 1.5,
              mt: { xs: 1, sm: 2 },
            }}
          >
            {t('resetPassword.backToSignIn')}
          </Link>

          <Divider sx={{ my: 2, alignSelf: 'stretch' }} />

          <Button
            title={language === 'ar' ? t('resetPassword.switchToEnglish') : t('resetPassword.switchToArabic')}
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