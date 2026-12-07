
import { Navigation, Pagination, Scrollbar, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import SlideOne from "./SlideOne";
import SlideTwo from './SlideTwo';
import SlideThree from './SlideThree';
import SlideFour from './SlideFour';
import { useLanguageStore } from '../../store/languageStore';
import { Box } from '@mui/material';


export default function SwiperHero() {
    const language = useLanguageStore((state) => state.language);
    const isRtl = language === 'ar';


    return (
        <>
            <Box sx={{ '--swiper-navigation-color': (theme) => theme.palette.tertiary.main }}>
                <Swiper
                    key={language}
                    dir={isRtl ? 'rtl' : 'ltr'}
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000 }}
                    loop

                    style={{
                        '--swiper-navigation-size': '20px',
                    }}
                >
                    <SwiperSlide>
                        <SlideOne />
                    </SwiperSlide>
                    <SwiperSlide>
                        <SlideTwo />
                    </SwiperSlide>
                    <SwiperSlide>
                        <SlideThree />
                    </SwiperSlide>
                    <SwiperSlide>
                        <SlideFour />
                    </SwiperSlide>

                </Swiper>
            </Box>

        </>
    )
}
