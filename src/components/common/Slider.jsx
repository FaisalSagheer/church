'use client'
import React from 'react'
import {Swiper, SwiperSlide } from 'swiper/react'
import {Pagination} from 'swiper/modules'
function Slider() {
  return (
    <div>
      <Swiper modules={Pagination}>
        <SwiperSlide>

        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default Slider
