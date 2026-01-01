import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";

import StoryCard from "./StoryCard";

export default function StoryCarousel({ stories }) {
  return (
    <Swiper
      spaceBetween={20}
      loop={true}
      pagination={{ clickable: true }}
      navigation={true}
      modules={[Pagination, Navigation]}
      breakpoints={{
        320: { slidesPerView: 1 },   // mobile
        640: { slidesPerView: 2 },   // tablets
        1024: { slidesPerView: 3 },  // desktops
      }}
    >
      {stories.map((story, index) => (
        <SwiperSlide key={index}>
          <StoryCard {...story} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}