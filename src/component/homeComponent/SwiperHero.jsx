import React from 'react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Navigation, Pagination, Scrollbar, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import women from '../../imges/women.webp'
import { Box, Button, Typography } from '@mui/material';
import SlideOne from "./SlideOne";
import SlideTwo from './SlideTwo';
import SlideThree from './SlideThree';
import SlideFour from './SlideFour';
import { useLanguageStore } from '../../store/languageStore';


export default function SwiperHero() {

    
    return (
        <>
            <Swiper
               
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000 }}
                loop

                style={{
                    '--swiper-navigation-size': '20px',
                    '--swiper-navigation-color': "tertiary.main",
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
        </>
    )
}
