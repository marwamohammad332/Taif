import { Alert, Box, CircularProgress, Divider, List, ListItemButton, ListItemText, Typography } from '@mui/material'
import React from 'react'
import CategoryIcon from '@mui/icons-material/Category'
import useCategories from '../../hooks/useCategories'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router'

const navItemSx = {
  borderRadius: 2,
  width: { xs: 'auto', md: '100%' },
  '& .MuiSvgIcon-root': { display: { xs: 'none', md: 'block' } },
  flexShrink: 0,
  whiteSpace: 'nowrap',
  '&:hover': { bgcolor: 'secondary.darker', color: 'primary.dark' },
  '&.active': {
    bgcolor: 'secondary.dark',
    color: 'primary.main',
  },
}

export default function Fillter() {
  const { isPending, isError, data } = useCategories()
  const { t } = useTranslation()

  if (isPending) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (isError) {
    return <Alert severity="error">{t('ProductsbyCategory.FailedtoloadCategories')}</Alert>
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 1.5, md: 3 },
        p: { xs: 2, md: 3 },
        bgcolor: 'secondary.main',
        borderRadius: 3,
        position: { xs: 'static', md: 'sticky' },
        top: { md: 100 },
        minWidth: 0,
        width: '100%',
      }}
    >
      <Box sx={{ color: 'text.dark', display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <CategoryIcon fontSize="small" />
        <Typography variant="h6" sx={{ color: 'text.dark', fontSize: { xs: '1rem', md: '1.25rem' } }}>
          {t('ProductsbyCategory.Categories')}
        </Typography>
      </Box>

      <Divider />

      <List
        sx={{
          display: 'flex',
          flexDirection: { xs: 'row', md: 'column' },
          gap: 1,
          overflowX: { xs: 'auto', md: 'visible' },
          pb: { xs: 0.5, md: 0 },
          '&::-webkit-scrollbar': { height: 4 },
        }}
      >
        {data?.map((category) => (
          <ListItemButton
            key={category.id}
            component={NavLink}
            to={`/Category/${category.id}`}
            sx={navItemSx}
          >
            <ListItemText
              primary={category.name}
              primaryTypographyProps={{
                sx: { fontSize: { xs: '0.875rem', md: '1rem' }, whiteSpace: 'nowrap' },
              }}
            />
          </ListItemButton>
        ))}
      </List>
    </Box>
  )
}