import React, { useState } from 'react'
import {
  AppBar, Box, Button, Container, Divider, IconButton, ListItemIcon, Tooltip, Typography,
  Menu, MenuItem, Badge, useScrollTrigger,
} from '@mui/material'
import { Link, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import SearchIcon from '@mui/icons-material/Search'
import AccountCircle from '@mui/icons-material/AccountCircle'
import MenuIcon from '@mui/icons-material/Menu'
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import { useAuthStore } from '../../store/useAuthStore'
import { useThemeStore } from '../../store/themeStore'
import useCart from '../../hooks/useCart'

export default function Navbar() {
  const { t } = useTranslation()
  const { data } = useCart()
  const token = useAuthStore((state) => state.token)
  const toggleMode = useThemeStore((state) => state.toggleMode)
  const mode = useThemeStore((state) => state.mode)
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(null)

  const links = [
    { label: t('navbar.links.home'), path: '/' },
    { label: t('navbar.links.categories'), path: '/CategoriesPage' },
    { label: t('navbar.links.bestsellers'), path: '/BestSeller' },
    { label: t('navbar.links.newArrivals'), path: '/NewArrivals' },
    { label: t('navbar.links.sale'), path: '/Deals', isSale: true },
  ]

  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 20 })

  const cartCount = (data?.items ?? []).reduce((sum, item) => sum + item.count, 0)
  const isActive = (path) => pathname === path;

  const accountTo = token ? '/Profile' : '/Login'
  const accountLabel = token ? t('navbar.actions.profile') : t('navbar.actions.signIn')
  const themeLabel = mode === 'light' ? t('navbar.actions.darkMode') : t('navbar.actions.lightMode')
  const closeMenu = () => setMenu(null)

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ bgcolor: 'transparent', color: 'primary.main', boxShadow: 'none', pt: 1 }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            mx: 'auto',
            width: scrolled ? { xs: '100%', md: '82%' } : '100%',
            transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s ease',
            bgcolor: 'navBackground.main',
            borderRadius: 9999,
            boxShadow: 3,
            px: { xs: 2, md: 3 },
            py: { xs: 1, md: 2 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: { xs: 1, md: 3 },
          }}
        >
          <Box
            component={Link}
            to="/"
            sx={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', flexShrink: 0 }}
          >
            <Typography
              variant="h4"
              sx={{ fontWeight: 600, fontSize: { xs: '1.3rem', md: '1.75rem' }, lineHeight: 1.2, color: 'primary.main' }}
            >
              {t('navbar.brand.name')}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                display: scrolled ? 'none' : { xs: 'none', sm: 'block' },
                color: 'text.secondary',
                lineHeight: '0.875rem',
                letterSpacing: '0.021rem',
              }}
            >
              {t('navbar.brand.tagline')}
            </Typography>
          </Box>

          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 0.5,
              p: 0.5,
              borderRadius: 90,
              bgcolor: 'action.hover',
            }}
          >
            {links.map((link) => {
              const active = isActive(link.path)
              return (
                <Box
                  key={link.path}
                  component={Link}
                  to={link.path}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.5,
                    textDecoration: 'none',
                    px: 2,
                    py: 0.75,
                    borderRadius: 9999,
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    transition: 'all 0.3s',
                    bgcolor: active
                      ? link.isSale
                        ? 'warning.main'
                        : 'primary.main'
                      : 'transparent',
                    color: active
                      ? 'common.white'
                      : link.isSale
                        ? 'warning.main'
                        : 'text.primary',
                    '&:hover': {
                      bgcolor: active
                        ? link.isSale
                          ? 'warning.main'
                          : 'primary.main'
                        : link.isSale
                          ? 'action.hover'
                          : 'action.selected',
                    },
                  }}
                >
                  {link.isSale && <LocalFireDepartmentIcon sx={{ fontSize: 16, color: 'inherit' }} />}
                  <span>{link.label}</span>
                </Box>
              )
            })}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', flexShrink: 0, gap: { xs: 0.3, lg: 1 } }}>
            <IconButton
              sx={{ display: { xs: 'none', sm: 'inline-flex' }, color: 'primary.main' }}
              aria-label={t('navbar.actions.search')}
            >
              <SearchIcon />
            </IconButton>

            <Tooltip title={themeLabel}>
              <IconButton
                onClick={toggleMode}
                sx={{ display: { xs: 'none', sm: 'inline-flex' }, color: 'primary.main' }}
                aria-label="toggle theme"
              >
                {mode === 'light' ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
              </IconButton>
            </Tooltip>

            <IconButton
              component={Link}
              to="/Cart"
              sx={{ color: 'primary.main' }}
              aria-label={t('navbar.actions.cart')}
            >
              <Badge badgeContent={cartCount} color="warning">
                <ShoppingBagOutlinedIcon />
              </Badge>
            </IconButton>

            <Button
              component={Link}
              to={accountTo}
              startIcon={<AccountCircle />}
              sx={{
                display: { xs: 'none', md: 'inline-flex' },
                color: 'primary.main',
                textTransform: 'none',
                fontWeight: 400,
                borderRadius: 99,
                px: 1,
                ml: 0.5,
                whiteSpace: 'nowrap',
              }}
            >
              {accountLabel}
            </Button>

            <IconButton
              onClick={(e) => setMenu(e.currentTarget)}
              sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'primary.main' }}
              aria-label={t('navbar.actions.menu')}
            >
              <MenuIcon />
            </IconButton>

            <Menu anchorEl={menu} open={Boolean(menu)} onClose={closeMenu}>
              {links.map((link) => {
                const active = isActive(link.path)
                return (
                  <MenuItem
                    key={link.path}
                    component={Link}
                    to={link.path}
                    selected={active}
                    onClick={closeMenu}
                    sx={{
                      bgcolor: active && link.isSale ? 'warning.main' : 'inherit',
                      color: active && link.isSale ? 'common.white' : link.isSale ? 'warning.main' : 'inherit',
                      fontWeight: link.isSale ? 600 : 400,
                      '&.Mui-selected': {
                        bgcolor: link.isSale ? 'warning.main' : undefined,
                        color: link.isSale ? 'common.white' : undefined,
                        '&:hover': {
                          bgcolor: link.isSale ? 'warning.main' : undefined,
                        },
                      },
                    }}
                  >
                    {link.isSale && (
                      <ListItemIcon
                        sx={{
                          color: active ? 'common.white' : 'warning.main',
                          minWidth: 28,
                        }}
                      >
                        <LocalFireDepartmentIcon fontSize="small" />
                      </ListItemIcon>
                    )}
                    {link.label}
                  </MenuItem>
                )
              })}

              <Divider sx={{ display: { md: 'none' } }} />

              <MenuItem component={Link} to={accountTo} onClick={closeMenu} sx={{ display: { md: 'none' } }}>
                <ListItemIcon><AccountCircle fontSize="small" /></ListItemIcon>
                {accountLabel}
              </MenuItem>

              <MenuItem onClick={closeMenu} sx={{ display: { sm: 'none' } }}>
                <ListItemIcon><SearchIcon fontSize="small" /></ListItemIcon>
                {t('navbar.actions.search')}
              </MenuItem>

              <MenuItem
                onClick={() => { toggleMode(); closeMenu() }}
                sx={{ display: { sm: 'none' } }}
              >
                <ListItemIcon>
                  {mode === 'light' ? <DarkModeOutlinedIcon fontSize="small" /> : <LightModeOutlinedIcon fontSize="small" />}
                </ListItemIcon>
                {themeLabel}
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </Container>
    </AppBar>
  )
}