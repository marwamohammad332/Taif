import { Box, Typography } from '@mui/material'
import { Link } from 'react-router'
import Clothes from '../assets/imges/Categories/Clothes.webp'
import accessories from '../assets/imges/Categories/accessories.webp'
import BeautyProducts from '../assets/imges/Categories/BeautyProducts.webp'
import Cat9 from '../assets/imges/Categories/Cat9.png'
import electronics from '../assets/imges/Categories/electronics.webp'
import HomeAppli from '../assets/imges/Categories/HomeAppli.webp'
import Mobiles from '../assets/imges/Categories/Mobiles.webp'
import Shoes from '../assets/imges/Categories/Shoes.webp'

const images = {
  6: Clothes,
  9: accessories,
  11: BeautyProducts,
  3: Cat9,
  7: electronics,
  10: HomeAppli,
  5: Mobiles,
  8: Shoes,
}

export default function CategoryCard({ category }) {
  return (
    <Box
      component={Link}
      to={`/Category/${category.id}`}
      sx={{
        textDecoration: 'none',
        mx:'auto',
        width: { xs: '50% ', md: '20%' },
        '&:hover': { transform: 'scale(1.05)' },
        transition: 'transform 0.3s',
         borderRadius: 3,
         p:2,
         boxShadow: 1,
         backgroundColor: 'navBackground.main',
      }}
    >

        <Box
          component="img"
          src={images[category.id]}
          alt={category.name}
          sx={{
            width: '100%',
            aspectRatio: '4 / 3',
            objectFit: 'cover',
            display: 'block',
            borderRadius: 3,
             '&:hover': { transform: 'scale(1.05)' },
          transition: 'transform 0.3s',
          }}
        />
        <Typography sx={{ mt: 1.5,
         fontWeight: 600, 
         fontSize: '16px',
         color:'primary.darker'
         }}>
        {category.name}
      </Typography>
      
      
    </Box>
  )
}