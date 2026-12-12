import useCategories from '../hooks/useCategories'
import { Alert, Box, CircularProgress } from '@mui/material';
import React from 'react'
import { useTranslation } from 'react-i18next';


export default function Categories({ children, layout = 'grid' }) {
    const { isPending, isError, data } = useCategories();
    const { t } = useTranslation();
    console.log(data);

    if (isPending) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
        <CircularProgress />
    </Box>
    if (isError) return <Alert severity='error' >{t('Home.Categories.FailedtoloadCategories')}</Alert>

    const isFlex = layout === 'flex';
    return (
        <>
            <Box sx={
                isFlex
                    ? {
                        display: 'flex',
                        flexWrap: 'nowrap',
                        overflowX: 'auto',
                        gap: { xs: 1.5, sm: 2, md: 2.5 },
                        pb: 1,
                        scrollbarColor: 'rgba(150, 150, 150, 0.35) transparent',
                    }
                    : {
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: 'repeat(2, minmax(0, 1fr))',
                            sm: 'repeat(3, minmax(0, 1fr))',
                            md: 'repeat(4, minmax(0, 1fr))',
                        },
                        gap: { xs: 1.5, sm: 2.5, md: 3 },
                    }}>
                {data.map((category) => children(category))}
            </Box>
        </>
    )
}
