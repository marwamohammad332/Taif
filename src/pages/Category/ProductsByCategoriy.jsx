import { Alert, Box, CircularProgress, Container } from '@mui/material';

import Products from '../../component/Products/Products';
import useProductsByCategory from '../../hooks/useProductsByCategory';
import { useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import ProductsBreadcrumbs from './ProductsBreadcrumbs';
import useCategories from '../../hooks/useCategories';
import PageLayOut from './PageLayOut';

export default function ProductsByCategoriy() {
  const { isPending, isError, data } = useCategories();
  const { t } = useTranslation();
  const { id } = useParams();
  
  if (isPending) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
    <CircularProgress />
  </Box>
  if (isError) return <Alert severity='error' >{t('Home.Categories.FailedtoloadCategories')}</Alert>
  const currentCategory = data.find((cat) => cat.id == id);
console.log(currentCategory)
  return (
    <>
      <Container sx={{ py: { xs: 2.5, sm: 3, md: 5 }, px: { xs: 1.5, sm: 3 } }}>
        <ProductsBreadcrumbs currentCategory={currentCategory} />
        <PageLayOut currentCategory={currentCategory} categoryId={id} limit={1000} />
      </Container>
    </>
  )
}
