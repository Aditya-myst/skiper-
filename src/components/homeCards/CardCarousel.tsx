import React from 'react'
import { CardCarousel } from '../ui/card-carousel'

const CardCarouselParent = () => {

    const images = [
        {src:'/images/img1.webp',alt:"Image 1"},
        {src:'/images/img2.webp',alt:"Image 2"},
        {src:'/images/img3.webp',alt:"Image 3"},
    ]

  return (
    <div>
        <CardCarousel images={images} showPagination={false} />
    </div>
  )
}

export default CardCarouselParent