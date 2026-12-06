
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { Container} from '@mui/material';
import SwiperHero from './SwiperHero';
import HeroBar from './HeroBar';

export default function Hero() {
    return (
        <>
        <Container>
           <SwiperHero />
        </Container>
        <HeroBar />
       
           
        </>
    )
}
