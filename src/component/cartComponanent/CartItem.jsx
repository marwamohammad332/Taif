import { Box, IconButton, Typography, TableCell, TableRow, } from '@mui/material';
import React from 'react';
import useUpdateCartItem from '../../hooks/useUpdateCartItem';
import useRemoveCartItem from '../../hooks/useRemoveCartItem ';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

export default function CartItem({ item }) {
  const { t } = useTranslation();
  const { mutate: removeCartItem } = useRemoveCartItem();
  const { mutate: updateCartItem, isPending } = useUpdateCartItem();

  const handleIncrease = () => {
    updateCartItem({ productId: item.productId, count: item.count + 1 });
  };

  const handleDecrease = () => {
    updateCartItem({ productId: item.productId, count: item.count - 1 });
  };

  const handleRemove = () => {
    removeCartItem(item.productId, {
      onSuccess: () => {
        toast.success(t('cart.item.removedSuccess'));
      },
      onError: () => {
        toast.error(t('cart.item.removedError'));
      },
    });
  };

  return (
    <TableRow component={Link} to={`/Products/${item.productId}`} hover sx={{ textDecoration: 'none' }} >
      <TableCell sx={{ py: { xs: 1.5, md: 3 } }}>
        <Box
          component="img"
          src={item.productImage}
          alt={item.productName}
          sx={{
            width: { xs: 56, md: 80 },
            height: { xs: 56, md: 80 },
            objectFit: 'cover',
            borderRadius: 2,
            display: 'block',
          }}
        />
      </TableCell>

      <TableCell sx={{ py: { xs: 1.5, md: 3 } }}>
        <Typography
          variant="body1"
          sx={{ fontWeight: 500, fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          {item.productName}
        </Typography>
      </TableCell>

      <TableCell align="center" sx={{ py: { xs: 1.5, md: 3 } }}>
        <Typography variant="body1">
          ₪{item.price}
        </Typography>
      </TableCell>

      <TableCell align="center" sx={{ py: { xs: 1.5, md: 3 } }}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 0.5, md: 0.75 },
            px: { xs: 0.75, md: 1 },
            py: 0.5,
            bgcolor: 'secondary.main',
            borderRadius: 999,
          }}
        >
          <IconButton
            size="small"
            onClick={handleDecrease}
            disabled={item.count <= 1}
            aria-label={t('cart.item.decreaseQuantity')}
            sx={{ width: 24, height: 24, fontSize: '0.875rem' }}
          >
            -
          </IconButton>

          <Typography
            variant="body1"
            component="span"
            sx={{
              fontWeight: 600,
              minWidth: 22,
              textAlign: 'center',
            }}
          >
            {item.count}
          </Typography>

          <IconButton
            size="small"
            onClick={handleIncrease}
            aria-label={t('cart.item.increaseQuantity')}
            sx={{ width: 24, height: 24, fontSize: '0.875rem' }}
          >
            +
          </IconButton>
        </Box>
      </TableCell>

      <TableCell align="center" sx={{ py: { xs: 1.5, md: 3 } }}>
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          ₪{item.totalPrice}
        </Typography>
      </TableCell>

      <TableCell align="center" sx={{ py: { xs: 1.5, md: 3 } }}>
        <IconButton
          onClick={handleRemove}
          aria-label={t('cart.item.removeItem')}
        >
          <DeleteOutlinedIcon />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}