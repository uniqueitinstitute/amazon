"use client"

import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    slidesToScroll: 2,
    align: 'start'
  })

  return (
    <div className="min-h-screen">

      <div className='relative'>
        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex">
            <div className="embla__slide flex-[0_0_50%]">
              <img className='h-96 w-full object-cover' src="/carousel/carousel-1.jpg" alt="Carousel 1" />
            </div>
            <div className="embla__slide flex-[0_0_50%]">
              <img className='h-96 w-full object-cover' src="/carousel/carousel-2.jpg" alt="Carousel 1" />
            </div>
            <div className="embla__slide flex-[0_0_50%]">
              <img className='h-96 w-full object-cover' src="/carousel/carousel-3.jpg" alt="Carousel 1" />
            </div>
            <div className="embla__slide flex-[0_0_50%]">
              <img className='h-96 w-full object-cover' src="/carousel/carousel-2.jpg" alt="Carousel 1" />
            </div>
            <div className="embla__slide flex-[0_0_50%]">
              <img className='h-96 w-full object-cover' src="/carousel/carousel-1.jpg" alt="Carousel 1" />
            </div>
          </div>
        </div>

        <ChevronLeft onClick={() => {
          emblaApi?.scrollPrev()
        }} size={36} className='absolute top-1/2 transform -translate-y-1/2' />
        <ChevronRight onClick={() => {
          emblaApi?.scrollNext()
        }} size={36} className='absolute right-0 top-1/2 transform -translate-y-1/2' />
      </div>

    </div>
  );
}
