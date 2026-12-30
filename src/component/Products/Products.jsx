import React, { useRef, useState } from 'react'
import { Alert, Box, Pagination } from '@mui/material';
import ProductCard from './ProductCard';
import useProductsByCategory from '../../hooks/useProductsByCategory'
import { useTranslation } from 'react-i18next';

export default function Products({ categoryId, limit = 4, columns, arrows }) {
    const { t } = useTranslation();
    const [page, setPage] = useState(1);
    const { data, isPending, isError, error } = useProductsByCategory(categoryId);
    const topRef = useRef(null);

    const handlePageChange = (event, value) => {
        setPage(value);
        topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (isError) {
        console.log(error);
        return <Alert severity='error'>{t('products.loadError')}</Alert>
    }

    const list = Array.isArray(data) ? data : [];
    const totalPages = Math.ceil(list.length / limit);
    const visible = isPending
        ? Array.from({ length: limit })
        : arrows
            ? list.slice((page - 1) * limit, page * limit)
            : list.slice(0, limit);

    return (
        <Box ref={topRef} sx={{ scrollMarginTop: 80 }}>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: columns ?? {
                        xs: 'repeat(2,1fr)',
                        sm: 'repeat(3,1fr)',
                        md: 'repeat(4,1fr)',
                    },
                    gap: { xs: 1, sm: 2, md: 3 },
                }}
            >
                {visible.map((product, index) => (
                    <ProductCard key={isPending ? `skeleton-${index}` : product.id ?? index} product={product} />))}
            </Box>

            {!isPending && arrows && totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={handlePageChange}
                        color="primary"
                    />
                </Box>
            )}
        </Box>
    )
}