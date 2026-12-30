import { Alert, Box, Container, InputBase, Paper, Typography, Pagination, Select, MenuItem, IconButton, Button } from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router';
import useProducts from '../../hooks/useProducts';
import ProductCard from '../../component/Products/ProductCard';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import CloseIcon from '@mui/icons-material/Close';
import FiltterPaper from './FiltterPaper';

const LIMIT = 9;

export default function ProductsPage() {
  const { t } = useTranslation();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const params = Object.fromEntries(searchParams);
  const page = Number(params.page) || 1;
  const searchInput = params.search ?? '';
  const sort = params.sortBy ? `${params.sortBy},${params.ascending}` : '';

  const { data, isPending, isError } = useProducts({
    ...params,
    page,
    limit: LIMIT,
    sortBy: params.sortBy || undefined,
    ascending: params.sortBy ? params.ascending === 'true' : undefined,
  });
  const totalPages = Math.ceil((data?.totalCount ?? 0) / LIMIT);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries({ page: '', ...updates }).forEach(([key, value]) => {
      if (value === '' || value == null) next.delete(key);
      else next.set(key, String(value));
    });
    setSearchParams(next, { replace: true });
  };

  const handleSearchChange = (e) => updateParams({ search: e.target.value });

  const handleSortChange = (e) => {
    const [sortBy, ascending] = e.target.value.split(',');
    updateParams({ sortBy, ascending });
  };

  const handlePageChange = (e, value) => {
    updateParams({ page: value });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Container sx={{ py: { xs: 2.5, sm: 3, md: 5 }, px: { xs: 1.5, sm: 3 }, display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box sx={{ mb: { xs: 3, md: 6 }, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="h4" sx={{ color: 'primary.main', fontSize: { xs: '1.65rem', sm: '2.25rem', md: '3rem' } }}>
          {t('productsPage.title')}
        </Typography>
        <Paper sx={{ display: 'flex', alignItems: 'center', px: 1.5, mt: { xs: 2, sm: 0 }, width: { xs: '100%', sm: 320 } }}>
          <SearchIcon color="action" />
          <InputBase
            sx={{ ms: 1, flex: 1 }}
            placeholder={t('productsPage.searchPlaceholder')}
            value={searchInput}
            onChange={handleSearchChange}
            inputProps={{ 'aria-label': 'search' }}
          />
        </Paper>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 260px) minmax(0, 1fr)' }, gap: { xs: 2, md: 3 }, alignItems: 'start' }}>
        <Box sx={{
          display: { xs: filtersOpen ? 'block' : 'none', md: 'block' },
          position: { xs: 'fixed', md: 'static' },
          top: 50, left: 0, right: 0, bottom: 0,
          zIndex: { xs: 1000, md: 'auto' },
          bgcolor: { xs: 'rgba(0,0,0,0.5)', md: 'transparent' },
          p: { xs: 2, md: 0 },
          overflowY: { xs: 'auto', md: 'visible' },
        }}>
          <Box sx={{ display: { xs: 'flex', md: 'none' }, justifyContent: 'flex-end', mb: 1 }}>
            <IconButton onClick={() => setFiltersOpen(false)} sx={{ color: 'common.white' }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <FiltterPaper />
        </Box>

        <Box>
          <Box sx={{ display: 'flex', justifyContent: { xs: 'space-between', md: 'flex-end' }, mb: 2 }}>
            <Button
              variant="outlined"
              startIcon={<TuneIcon />}
              onClick={() => setFiltersOpen(true)}
              sx={{ display: { xs: 'inline-flex', md: 'none' }, borderRadius: 90 }}
            >
              {t('productsPage.filter.title')}
            </Button>

            <Select size="small" displayEmpty value={sort} onChange={handleSortChange} sx={{ borderRadius: 90 }}>
              <MenuItem value="" disabled>{t('productsPage.sortPlaceholder')}</MenuItem>
              <MenuItem value="price,true">{t('productsPage.sort.priceAsc')}</MenuItem>
              <MenuItem value="price,false">{t('productsPage.sort.priceDesc')}</MenuItem>
              <MenuItem value="name,true">{t('productsPage.sort.nameAsc')}</MenuItem>
              <MenuItem value="name,false">{t('productsPage.sort.nameDesc')}</MenuItem>
              <MenuItem value="rate,false">{t('productsPage.sort.rateDesc')}</MenuItem>
              <MenuItem value="rate,true">{t('productsPage.sort.rateAsc')}</MenuItem>
            </Select>
          </Box>

          <Box>
            {isError ? (
              <Alert severity="error">{t('products.loadError')}</Alert>
            ) : !isPending && data?.data?.length === 0 ? (
              <Typography>{t('productsPage.noProducts')}</Typography>
            ) : (
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,1fr)', sm: 'repeat(3,1fr)' }, gap: { xs: 1, sm: 2, md: 3 } }}>
                {(isPending ? Array.from({ length: LIMIT }) : data?.data ?? []).map((product, index) => (
                  <ProductCard key={index} product={product} />
                ))}
              </Box>
            )}

            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination count={totalPages} page={page} onChange={handlePageChange} color="primary" />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </Container>
  );
}