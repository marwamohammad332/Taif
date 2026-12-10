import { Box, Container, Typography } from '@mui/material';
import React from 'react'
import { useTranslation } from 'react-i18next';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import Collections from './Collections'

export default function CuratedCollections() {

    const { t } = useTranslation();
    return (
        <>
            <Container sx={{
                py: { xs: 3, sm: 4 },
                px: { xs: 2, sm: 3 }
            }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    justifyContent: 'space-between',
                    alignItems: { xs: 'flex-start', md: 'flex-end' },
                    gap: { xs: 1.5, md: 2 },
                    mb: 5,
                }}>
                    <Box sx={{}}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <AutoAwesomeOutlinedIcon sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }} />
                            <Typography variant='body2'>
                                {t('home.categories.editorialHighlights')}                            </Typography>
                        </Box>
                        <Typography variant='h3' sx={{
                            color: 'primary.main', fontSize: { xs: '1.3rem', sm: '1.5rem', md: '2rem' }
                        }}>
                            {t('home.categories.curatedCollections')}
                        </Typography>
                    </Box>
                    <Box sx={{
                        justifyContent: 'end', width: { xs: '100%', md: '40%' }
                    }}>
                        <Typography variant='body2' sx={{}}>
                            {t('home.categories.curatedDescription')}
                        </Typography>
                    </Box>
                </Box>
                <Collections />
            </Container >
        </>
    )
}

