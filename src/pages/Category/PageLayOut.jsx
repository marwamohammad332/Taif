import { Box, FormControl, MenuItem, Paper, Select, Typography } from '@mui/material'
import React, { useState } from 'react'
import Fillter from './Fillter';
import Products from '../../component/Products/Products'

export default function PageLayOut({ currentCategory, categoryId  }) {
  const [sort, setSort] = useState('');

  const handleChange = (event) => {
    setSort(event.target.value);
  };
  return (
    <Box sx={{
      display: 'grid',
      gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0,1fr) minmax(0, 3fr)' },
      gap: 3,
      alignItems: 'start',
    }}>
      <Fillter />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Paper sx={{ p: 3, display: 'flex', alignItems: 'center',gap:2, flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <Typography variant='h5' sx={{ color: 'primary.main' }}>
            {currentCategory.name} Collection
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'nowrap' }}>
            <Typography variant="body2" sx={{}}>
              Sort by:
            </Typography>
            <FormControl size="small" sx={{ minWidth: 80 }}>
              <Select
                value={sort}
                onChange={handleChange}
                displayEmpty
                sx={{
                  fontSize: '0.875rem',
                  backgroundColor: 'secondary.main',
                  borderRadius: 90,
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'primary.main' },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'primary.main' },
                }}
              >
                <MenuItem value="">Sort by</MenuItem>
                <MenuItem value="newest">Newest</MenuItem>
                <MenuItem value="price-asc">Price: Low to High</MenuItem>
                <MenuItem value="price-desc">Price: High to Low</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Paper>
        <Box >
          <Typography variant='body2' sx={{ color: 'tertiary.light' }}>
            Active filters:
          </Typography>
        </Box>
        <Products categoryId={categoryId} limit={ 6 } arrows columns={{
          xs: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
        }}
        />
      </Box>

    </Box>
  )
}
