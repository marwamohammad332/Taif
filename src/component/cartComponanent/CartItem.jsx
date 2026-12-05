import { Box, IconButton, Typography } from '@mui/material';
import React from 'react';
import useUpdateCartItem from '../../hooks/useUpdateCartItem';
import useRemoveCartItem from '../../hooks/useRemoveCartItem ';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { toast } from 'sonner';

export default function CartItem({ item }) {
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
        toast.success('Item removed from cart');
      },
      onError: () => {
        toast.error('Failed to remove item from cart');
      },
    });
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: { xs: 'stretch', md: 'center' },
        justifyContent: 'space-between',
        gap: { xs: 2, md: 1 },
      }}
    >
      <Box
        sx={{
          flex: { md: 3 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Box sx={{ flex: { md: 2 } }}>
          <Typography sx={{ fontWeight: 500 }}>
            {item.productName}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ display: { xs: 'block', md: 'none' }, mt: 0.5 }}
          >
            ${item.price} each
          </Typography>
        </Box>
        <Typography
          sx={{
            flex: 1,
            textAlign: 'center',
            display: { xs: 'none', md: 'block' },
          }}
        >
          ${item.price}
        </Typography>

        <IconButton
          onClick={handleRemove}
          sx={{ display: { xs: 'inline-flex', md: 'none' } }}
          aria-label="remove item"
        >
          <DeleteOutlinedIcon />
        </IconButton>
      </Box>

      <Box
        sx={{
          flex: { md: 2 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Box
          sx={{
            flex: { md: 1 },
            justifyContent: 'center',
            display: 'flex',
            gap: 1,
            alignItems: 'center',
            px: 1,
            py: '2px',
            bgcolor: 'secondary.main',
            borderRadius: '9999px',
          }}
        >
          <IconButton
            size="small"
            onClick={handleDecrease}
            disabled={isPending || item.count === 1}
          >
            -
          </IconButton>
          <Typography
            sx={{
              fontSize: '14px',
              lineHeight: '20px',
              fontWeight: '500',
              minWidth: '20px',
              textAlign: 'center',
            }}
          >
            {item.count}
          </Typography>
          <IconButton size="small" onClick={handleIncrease} disabled={isPending}>
            +
          </IconButton>
        </Box>

        <Typography
          sx={{
            flex: { md: 1 },
            textAlign: { xs: 'right', md: 'center' },
            fontWeight: { xs: 700, md: 400 },
          }}
        >
          ${item.totalPrice}
        </Typography>

        
        <IconButton
          onClick={handleRemove}
          sx={{ display: { xs: 'none', md: 'inline-flex' } }}
          aria-label="remove item"
        >
          <DeleteOutlinedIcon />
        </IconButton>
      </Box>
    </Box>
  );
}