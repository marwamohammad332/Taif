import { Box, Container, Button, InputAdornment, InputLabel, FormControl, TextField, Typography, Link, Alert, Paper, Divider } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router';
import { useState } from 'react';
import LanguageIcon from '@mui/icons-material/Language';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import CircleIcon from '@mui/icons-material/Circle';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { sendCodeSchema } from "../../Validation/authSchemas";
import axios from 'axios';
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
  '& input:-webkit-autofill, & input:-webkit-autofill:hover, & input:-webkit-autofill:focus, & input:-webkit-autofill:active': {
    WebkitBoxShadow: (theme) => `0 0 0 100px ${theme.palette.background.paper} inset`,
    WebkitTextFillColor: (theme) => theme.palette.text.dark,
    caretColor: (theme) => theme.palette.text.dark,
    transition: 'background-color 9999s ease-in-out 0s',
  },
  '& .MuiFormHelperText-root': {
    mx: 0.5,
    mt: 0.75,
    lineHeight: 1.5,
    fontSize: '0.75rem',
  },
};

const sectionCardSx = {
  width: '100%',
  borderRadius: 3,
  bgcolor: 'secondary.main',
  p: { xs: 1.75, sm: 2.5 },
  boxSizing: 'border-box',
};

export default function SendCode() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(sendCodeSchema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    console.log(data);
    setServerError(null);
    try {
      await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/SendCode', data);
      setSuccess(true);
      navigate('/ResetPassword', { state: { email: data.email } });
    } catch (err) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      console.log(err.response);
      setServerError(t('sendCode.failed'));
    }
  };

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
              sx={{
                mt: { xs: 0.5, sm: 2 },
                mb: 0.75,
                color: 'primary.main',
                fontSize: { xs: '1.35rem', sm: '1.5rem', md: '1.75rem' },
                lineHeight: 1.35,
              }}
            >
              {t('sendCode.brand')}
            </Typography>
            <Typography variant='body2' sx={{ color: 'text.primary', lineHeight: 1.55 }}>
              {t('sendCode.tagline')}
            </Typography>
          </Box>

          <Box sx={{ textAlign: 'center', mb: { xs: 2, sm: 2.5 }, width: '100%' }}>
            <Typography
              variant='h4'
              sx={{
                mb: 0.75,
                color: 'text.dark',
                fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.65rem' },
                lineHeight: 1.35,
              }}
            >
              {t('sendCode.title')}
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
              {t('sendCode.subtitle')}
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
                  <span>{t('sendCode.stepIdentification')}</span>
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
                  <span>{t('sendCode.encrypted')}</span>
                </Typography>
              </Box>

              <FormControl fullWidth sx={{ mt: 1 }}>
                <InputLabel shrink htmlFor="email">
                  {t('sendCode.emailLabel')}
                </InputLabel>
                <TextField
                  id="email"
                  fullWidth
                  placeholder={t('sendCode.emailPlaceholder')}
                  type="email"
                  autoComplete="email"
                  variant='outlined'
                  size='small'
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position='start'>
                          <MailOutlinedIcon sx={{ fontSize: '0.875rem', color: 'tertiary.light' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={fieldInputSx}
                  {...register('email')}
                  error={!!errors.email}
                  helperText={errors.email?.message ? t(errors.email.message) : ''}
                />
              </FormControl>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    bgcolor: 'success.light',
                    color: 'success.main',
                    px: { xs: 2.5, sm: 3 },
                    py: { xs: 1, sm: 1.25 },
                    fontSize: { xs: '0.8125rem', sm: '0.875rem' },
                    fontWeight: 500,
                    letterSpacing: '0.02rem',
                    lineHeight: 1.4,
                    textTransform: 'none',
                    '&:hover': {
                      bgcolor: 'success.dark',
                    },
                  }}
                  startIcon={
                    !isSubmitting && (
                      <SendOutlinedIcon
                        sx={{
                          fontSize: '0.875rem',
                          transform: language === 'ar' ? 'scaleX(-1)' : 'none',
                        }}
                      />
                    )
                  }
                  disabled={isSubmitting}
                >
                  {isSubmitting ? t('sendCode.loading') : t('sendCode.sendCodeButton')}
                </Button>
              </Box>
            </Box>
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
              mt: { xs: 1.5, sm: 3 },
            }}
          >
            {t('sendCode.backToSignIn')}
          </Link>

          <Divider sx={{ my: 2, alignSelf: 'stretch' }} />

          <Button
            title={language === 'ar' ? t('sendCode.switchToEnglish') : t('sendCode.switchToArabic')}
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