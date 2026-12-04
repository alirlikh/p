'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import TechnologiesSliderCard from '../../card/technologiesSliderCard/TechnologiesSlider.card';
import type { ITechnology } from '@/data';
import { FC } from 'react';
import { Autoplay } from 'swiper/modules';

export interface TechnologiesSliderProps {
  technologies: ITechnology[];
}

const TechnologiesSlider: FC<TechnologiesSliderProps> = ({ technologies }) => {
  const slides = [...technologies, ...technologies];

  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      slidesPerView={1.15}
      breakpoints={{
        640: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 4,
        },
      }}
      freeMode={true}
      loop={true}
      speed={1200}

      className="w-full! pt-2! [&_.swiper-slide]:transition-all
        [&_.swiper-slide]:duration-700
        [&_.swiper-slide]:ease-out
        [&_.swiper-slide]:opacity-60
        [&_.swiper-slide]:scale-90
        [&_.swiper-slide-active]:opacity-100
        [&_.swiper-slide-active]:scale-100"
    >
      {slides.map((slide: ITechnology, index: number) => (
        <SwiperSlide
          key={`${slide.id}-${index}`}
          className="px-5! shadow-sm
            transition-all!
            duration-200!
            hover:-translate-y-2
            hover:shadow-xl"
        >
          <TechnologiesSliderCard slide={slide} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};
export default TechnologiesSlider;
