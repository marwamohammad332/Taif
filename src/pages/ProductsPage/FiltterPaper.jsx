import React, { useEffect, useState } from 'react';
import TuneIcon from '@mui/icons-material/Tune';
import { Alert, Box, Button, Chip, CircularProgress, Divider, Paper, Tab, Tabs, TextField, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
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
export default function FiltterPaper({ categoryId, onRateApply, onCategoryChange, onApply }) {
  const { t } = useTranslation();
  const { data, isPending, isError } = useCategories();

  const [minInput, setMinInput] = useState('');
  const [maxInput, setMaxInput] = useState('');
  const [minRateInput, setMinRateInput] = useState('');
  const [maxRateInput, setMaxRateInput] = useState('');


  useEffect(() => {
    if (minInput === '' && maxInput === '') return;

    const timer = setTimeout(() => {
      const Min = minInput === '' ? '' : Math.max(0, Number(minInput));
      const Max = maxInput === '' ? '' : Math.max(0, Number(maxInput));

      if (Min !== '' && Max !== '' && Min > Max) {
        onApply({ minPrice: Max, maxPrice: Min });
        return;
      }
      onApply({
        minPrice: Min,
        maxPrice: Max,
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [minInput, maxInput, onApply]);


  useEffect(() => {
    if (minRateInput === '' && maxRateInput === '') return;

    const timer = setTimeout(() => {
      const MinRate = minRateInput === '' ? '' : Math.min(5, Math.max(0, Number(minRateInput)));
      const MaxRate = maxRateInput === '' ? '' : Math.min(5, Math.max(0, Number(maxRateInput)));

      onRateApply?.({
        minRate: MinRate,
        maxRate: MaxRate,
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [minRateInput, maxRateInput, onRateApply]);

  const handleChipClick = (id) => {
    const nextId = categoryId === id ? '' : id;
    onCategoryChange(nextId);
  };

  const handleReset = () => {
    setMinInput('');
    setMaxInput('');
    onCategoryChange('');
    setMinRateInput('');
    setMaxRateInput('');
    onRateApply?.({ minRate: '', maxRate: '' });
  };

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
          <TextField sx={filterFieldSx}
            size="small"
            type="number"
            label={t('productsPage.filter.min')}
            value={minInput}
            onChange={(e) => setMinInput(e.target.value)}
            inputProps={{ min: 0 }}
          />
          <TextField sx={filterFieldSx}
            size="small"
            type="number"
            label={t('productsPage.filter.max')}
            value={maxInput}
            onChange={(e) => setMaxInput(e.target.value)}
            inputProps={{ min: 0 }}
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
              const isSelected = categoryId === category.id;
              return (
                <Chip
                  key={category.id}
                  label={category.name}
                  clickable
                  color={isSelected ? 'primary' : 'default'}
                  variant={isSelected ? 'filled' : 'outlined'}
                  onClick={() => handleChipClick(category.id)}
                  sx={{
                    borderRadius: 2,
                    fontSize: '0.8rem',
                  }}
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
            value={minRateInput}
            onChange={(e) => setMinRateInput(e.target.value)}
            inputProps={{ min: 0, max: 5, step: 0.5 }}
          />
          <TextField
            sx={filterFieldSx}
            size="small"
            type="number"
            label={t('productsPage.filter.max')}
            value={maxRateInput}
            onChange={(e) => setMaxRateInput(e.target.value)}
            inputProps={{ min: 0, max: 5, step: 0.5 }}
          />
        </Box>
      </Box>


    </Paper>
  );
}