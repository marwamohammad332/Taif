import { Alert, Box, CircularProgress, Container, InputBase, Paper, Typography, Pagination, Select, MenuItem, IconButton, Button } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import useProducts from '../../hooks/useProducts'
import ProductCard from '../../component/Products/ProductCard';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import CloseIcon from '@mui/icons-material/Close'; 
import FiltterPaper from './FiltterPaper';


export default function ProductsPage() {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(6);
    const [sort, setSort] = useState('');
    const [sortBy, setSortBy] = useState(undefined);
    const [ascending, setAscending] = useState(undefined);
    const [categoryId, setCategoryId] = useState('');
    const [search, setSearch] = useState('');
    const [searchInput, setSearchInput] = useState('');
    const [minPrice, setMinPrice] = useState(undefined);
    const [maxPrice, setMaxPrice] = useState(undefined);
    const [minRate, setMinRate] = useState('');
    const [maxRate, setMaxRate] = useState('');
    const [filtersOpen, setFiltersOpen] = useState(false);
    const { data, isPending, isError } = useProducts({
        minRate,
        maxRate,
        minPrice, maxPrice,
        search: search, page, limit, sortBy,
        ascending, categoryId
    });
    const { t } = useTranslation()

    const totalPages = Math.ceil((data?.totalCount ?? 0) / limit);

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearch(searchInput.trim());

        }, 500);
        return () => clearTimeout(timer);
    }, [searchInput]);

    const handleSortChange = (e) => {
        const value = e.target.value;
        setSort(value);


        if (value === 'priceAsc') {
            setSortBy('price');
            setAscending(true);
        } else if (value === 'priceDesc') {
            setSortBy('price');
            setAscending(false);
        } else if (value === 'nameAsc') {
            setSortBy('name');
            setAscending(true);
        } else if (value === 'nameDesc') {
            setSortBy('name');
            setAscending(false);
        } else if (value === 'rateDesc') {
            setSortBy('rate');
            setAscending(false);
        } else if (value === 'rateAsc') {
            setSortBy('rate');
            setAscending(true);
        }
    };
    console.log('current', page);
    return (
        <Container sx={{ py: { xs: 2.5, sm: 3, md: 5 }, px: { xs: 1.5, sm: 3 }, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ mb: { xs: 3, md: 6 }, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
                <Typography variant='h4' sx={{
                    color: 'primary.main', fontSize: { xs: '1.65rem', sm: '2.25rem', md: '3rem' },
                }}>
                    {t('productsPage.title')}
                </Typography>
                <Paper
                   
                    sx={{ display: 'flex', alignItems: 'center', px: 1.5, mt: { xs: 2, sm: 0 }, mt: 2, width: { xs: '100%', sm: 320 } }}
                >
                    <SearchIcon color="action" />
                    <InputBase
                        sx={{ ms: 1, flex: 1 }}
                        placeholder={t('productsPage.searchPlaceholder')}
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        inputProps={{ 'aria-label': 'search' }}
                    />
                </Paper>
            </Box>
            <Box sx={{
                display: 'grid',
                gridTemplateColumns: {
                    xs: 'minmax(0, 1fr)',
                    md: 'minmax(0, 260px) minmax(0, 1fr)',
                },
                gap: { xs: 2, md: 3 },
                alignItems: 'start'
            }} >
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

                    <FiltterPaper
                        categoryId={categoryId}
                        onCategoryChange={(selectedId) => {
                            setCategoryId(selectedId);
                            setPage(1);
                        }}
                        onApply={({ minPrice: nextMin, maxPrice: nextMax }) => {
                            setMinPrice((prev) => {
                                if (prev !== nextMin) setPage(1);
                                return nextMin;
                            });
                            setMaxPrice((prev) => {
                                if (prev !== nextMax) setPage(1);
                                return nextMax;
                            });
                        }}
                        onRateApply={({ minRate: nextMin, maxRate: nextMax }) => {
                            setMinRate((prev) => {
                                if (prev !== nextMin) setPage(1);
                                return nextMin;
                            });
                            setMaxRate((prev) => {
                                if (prev !== nextMax) setPage(1);
                                return nextMax;
                            });
                        }}
                    />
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
                            <MenuItem value="priceAsc">{t('productsPage.sort.priceAsc')}</MenuItem>
                            <MenuItem value="priceDesc">{t('productsPage.sort.priceDesc')}</MenuItem>
                            <MenuItem value="nameAsc">{t('productsPage.sort.nameAsc')}</MenuItem>
                            <MenuItem value="nameDesc">{t('productsPage.sort.nameDesc')}</MenuItem>
                            <MenuItem value="rateDesc">{t('productsPage.sort.rateDesc')}</MenuItem>
                            <MenuItem value="rateAsc">{t('productsPage.sort.rateAsc')}</MenuItem>
                        </Select>
                    </Box>
                    <Box>
                        {isPending ? (
                            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                                <CircularProgress />
                            </Box>
                        ) : isError ? (
                            <Alert severity="error">{t('products.loadError')}</Alert>
                        ) : data.data.length === 0 ? (
                            <Typography>
                                {t('productsPage.noProducts')}
                            </Typography>
                        ) : (
                            <Box sx={{
                                display: 'grid',
                                gridTemplateColumns: { xs: 'repeat(2,1fr)', sm: 'repeat(3,1fr)' },
                                gap: { xs: 1, sm: 2, md: 3 },
                            }}>
                                {data.data.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </Box>
                        )}

                        {totalPages > 1 && (
                            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                                <Pagination
                                    count={totalPages}
                                    page={page}
                                    onChange={(e, value) => {
                                        setPage(value);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    color="primary"
                                />
                            </Box>
                        )}
                    </Box>
                </Box>

            </Box>


        </Container >
    )
}
