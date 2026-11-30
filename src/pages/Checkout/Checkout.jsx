import React from 'react'
import Breadcrumb from '../../component/checkoutComponent/Breadcrumb '
import { Container } from '@mui/material'
import CheckoutLayout from '../../component/checkoutComponent/CheckoutLayout'

export default function Checkout() {
  
  return (
    <>
    <Container sx={{
      py:4,
      display:'flex',
      flexDirection:'column',
      gap:4
    }}> 
    <Breadcrumb />
    <CheckoutLayout />
    </Container>
    </>
  )
}
