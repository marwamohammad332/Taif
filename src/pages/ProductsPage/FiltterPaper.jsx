import TuneIcon from '@mui/icons-material/Tune';
import { Alert, Box, Button, Chip, CircularProgress, Divider, Paper, TextField, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router';
import useCategories from '../../hooks/useCategories';

const filterFieldSx = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'background.default',
    borderRadius: 3,
    '& fieldset': { border: 'none' },
  },
  '& .MuiOutlinedInput-input': {
    fontSize: '0.75rem',
    '&::-webkit-outer-spin-button, &::-webkit-inner-spin-button': {
      WebkitAppearance: 'none',
      margin: 0,
    },
    MozAppearance: 'textfield',
  },
  '& .MuiInputLabel-root': {
    fontSize: '0.75rem',
  },
};

export default function FiltterPaper() {
  const { t } = useTranslation();
  const { data, isPending, isError } = useCategories();
  const [searchParams, setSearchParams] = useSearchParams();

  const updateParams = (updates) => {
    const next = Object.fromEntries(
      Object.entries({ ...Object.fromEntries(searchParams), page: '', ...updates }).filter(([, v]) => v !== '' && v != null)
    );
    setSearchParams(next, { replace: true });
  };

  const handleReset = () => {
    updateParams({
      categoryId: '',
      minPrice: '',
      maxPrice: '',
      minRate: '',
      maxRate: '',
    });
  };

  const categoryId = searchParams.get('categoryId') ?? '';

  return (
    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2, bgcolor: 'secondary.main' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <TuneIcon />
          <Typography sx={{ color: 'text.dark' }} variant="h6">
            {t('productsPage.filter.title')}
          </Typography>
        </Box>
        <Button onClick={handleReset} sx={{ mt: 0.5, fontSize: '0.75rem', color: 'warning.clear' }}>
          {t('productsPage.filter.reset')}
        </Button>
      </Box>

      <Divider />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Typography variant="h7">
          {t('productsPage.filter.priceRange')}
        </Typography>
        <Divider sx={{ borderBottomWidth: 5, borderColor: 'secondary.dark', borderRadius: 90 }} />

        <Box sx={{ display: 'flex', gap: 1 }}>
          <TextField
            sx={filterFieldSx}
            size="small"
            type="number"
            label={t('productsPage.filter.min')}
            value={searchParams.get('minPrice') ?? ''}
            onChange={(e) => updateParams({ minPrice: e.target.value })}
            slotProps={{ htmlInput: { min: 0 } }}
          />
          <TextField
            sx={filterFieldSx}
            size="small"
            type="number"
            label={t('productsPage.filter.max')}
            value={searchParams.get('maxPrice') ?? ''}
            onChange={(e) => updateParams({ maxPrice: e.target.value })}
            slotProps={{ htmlInput: { min: 0 } }}
          />
        </Box>
      </Box>

      <Divider />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Typography variant="h7">
          {t('productsPage.filter.category')}
        </Typography>

        {isPending ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
            <CircularProgress size={24} />
          </Box>
        ) : isError ? (
          <Alert severity="error">{t('ProductsbyCategory.FailedtoloadCategories')}</Alert>
        ) : (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {data?.map((category) => {
              const id = String(category.id);
              const isSelected = categoryId === id;
              return (
                <Chip
                  key={category.id}
                  label={category.name}
                  clickable
                  color={isSelected ? 'primary' : 'default'}
                  variant={isSelected ? 'filled' : 'outlined'}
                  onClick={() => updateParams({ categoryId: isSelected ? '' : id })}
                  sx={{ borderRadius: 2, fontSize: '0.8rem' }}
                />
              );
            })}
          </Box>
        )}
      </Box>

      <Divider />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Typography variant="subtitle2">
          {t('productsPage.filter.rating')}
        </Typography>
        <Divider sx={{ borderBottomWidth: 5, borderColor: 'secondary.dark', borderRadius: 90 }} />

        <Box sx={{ display: 'flex', gap: 1 }}>
          <TextField
            sx={filterFieldSx}
            size="small"
            type="number"
            label={t('productsPage.filter.min')}
            value={searchParams.get('minRate') ?? ''}
            onChange={(e) => updateParams({ minRate: e.target.value })}
            slotProps={{ htmlInput: { min: 0, max: 5, step: 0.5 } }}
          />
          <TextField
            sx={filterFieldSx}
            size="small"
            type="number"
            label={t('productsPage.filter.max')}
            value={searchParams.get('maxRate') ?? ''}
            onChange={(e) => updateParams({ maxRate: e.target.value })}
            slotProps={{ htmlInput: { min: 0, max: 5, step: 0.5 } }}
          />
        </Box>
      </Box>
    </Paper>
  );
}