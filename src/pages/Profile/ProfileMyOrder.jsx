import React from 'react'
import useProfile from '../../hooks/useProfile'
import { Alert, CircularProgress } from '@mui/material';

export default function () {
  const { data, isPending, isError } = useProfile();
 
   if (isPending) return <CircularProgress />;
   if (isError) return <Alert> Faild to load orders</Alert>;
  return (
    <div>ProfileMyOrder</div>
  )
}
