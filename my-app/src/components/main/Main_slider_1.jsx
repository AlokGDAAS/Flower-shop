// App.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Import required modules
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { assets } from "../../assets/assets";

export default function Main_slider_1() {
  return (
    <div className="flex justify-center mt-10 p-8"> {/* centers the whole swiper */}
  
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          centeredSlides={true}   // ✅ center the active slide
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 },
            1280: { slidesPerView: 1 }
          }}
        >
          <SwiperSlide>
            <img src={assets.image_37} alt="image_37" className="rounded-[3rem] mx-auto md:w-245 w-200 shadow-lg border border-[var(--ternary)] md:aspect-[450/139] aspect-[450/160]" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={assets.image_38} alt="image_38" className="rounded-[3rem] mx-auto md:w-245 w-200 shadow-lg border border-[var(--ternary)] md:aspect-[450/139] aspect-[450/160]" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={assets.image_39} alt="image_39" className="rounded-[3rem] mx-auto md:w-245 w-200 shadow-lg border border-[var(--ternary)] md:aspect-[450/139] aspect-[450/160]" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={assets.image_40} alt="image_40" className="rounded-[3rem] mx-auto md:w-245 w-200 shadow-lg border border-[var(--ternary)] md:aspect-[450/139] aspect-[450/160]" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={assets.image_37} alt="image_37" className="rounded-[3rem] mx-auto md:w-245 w-200 shadow-lg border border-[var(--ternary)] md:aspect-[450/139] aspect-[450/160]" />
          </SwiperSlide>
        </Swiper>
    </div>
  );
}

