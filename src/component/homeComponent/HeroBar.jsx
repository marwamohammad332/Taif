import React from 'react'
import { Box, Button, Container, Typography } from '@mui/material';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import SwapHorizOutlinedIcon from '@mui/icons-material/SwapHorizOutlined';
import { useTranslation } from 'react-i18next';

const iconSX = {
    width: { xs: 30, md: 40 },
    height: { xs: 30, md: 40 },
    borderRadius: 90,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
}
const cards = [
    { key: 'guaranteed', Icon: VerifiedUserOutlinedIcon, bg: 'success.light', color: 'success.main' },
    { key: 'delivery', Icon: LocalShippingOutlinedIcon, bg: 'secondary.darker', color: 'primary.darker' },
    { key: 'cash', Icon: PaymentsOutlinedIcon, bg: 'success.light', color: 'success.main' },
    { key: 'returns', Icon: SwapHorizOutlinedIcon, bg: 'warning.light', color: 'warning.dark' },
];
export default function HeroBar() {
    const { t } = useTranslation();
    return (
        <>
            <Box sx={{
                backgroundColor: "secondary.main",
                py: 2,
                my: 4
            }}>
                <Container sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(2, minmax(0, 1fr))',
                        md: 'repeat(4, minmax(0, 1fr))'
                    },
                    alignItems: 'start',
                    gap: { xs: 2, md: 3 },
                
                }}>
                    {cards.map(({ key, Icon, bg, color }) => (
                        <Box key={key} sx={{
                            display: 'flex',
                            flexDirection: { sm: 'row' },
                            alignItems: { xs: 'flex-start', sm: 'center' },
                            gap: 1,
                            minWidth: 0,
                        }}>
                            <Box sx={{ ...iconSX, backgroundColor: bg }}>
                                <Icon sx={{ color }} fontSize='small'/>
                            </Box>
                            <Box sx={{ minWidth: 0 }}>
                                <Typography sx={{
                                    fontWeight: '600',
                                    letterSpacing: '0.14px',
                                    color: 'primary.darker',
                                    fontSize: { xs: '0.75rem',sm:'0.875rem', md: '1rem' },
                                    lineHeight: 1.3,
                                }}>
                                    {t(`heroBar.${key}.title`)}
                                </Typography>
                                <Typography  sx={{
                                    letterSpacing: '0.24px',
                                    color: 'tertiary.main',
                                    fontSize: { xs: '0.6875rem',sm:'0.75rem', md: '0.875rem' },
                                     lineHeight: 1.3
                                }}>
                                    {t(`heroBar.${key}.subtitle`)}
                                </Typography>
                            </Box>
                        </Box>
                    ))}
                </Container>
            </Box>
        </>
    )
}
