import { Container } from '@mui/material';
import React from 'react'
import { useParams } from 'react-router'
import Products from '../../component/Products/Products';

export default function ProductsByCategoriy() {
  const {id  } = useParams();
  return (
    <>
    <Container >
      <Products categoryId={ id } limit={100} />
    </Container>
    </>
  )
}
