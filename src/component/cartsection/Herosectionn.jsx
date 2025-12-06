// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Pagination, Navigation } from 'swiper/modules';

export default function App() {
  return (
    <div id='herosection'>
      <Swiper
        pagination={{
          type: 'fraction',
        }}
        navigation={true}
        modules={[Pagination, Navigation]}
        classNameName="mySwiper"
      >
        <SwiperSlide><img src="https://images.pexels.com/photos/9219006/pexels-photo-9219006.jpeg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://images.pexels.com/photos/2536009/pexels-photo-2536009.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://images.pexels.com/photos/7290089/pexels-photo-7290089.jpeg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://images.pexels.com/photos/2586073/pexels-photo-2586073.jpeg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://images.pexels.com/photos/4620843/pexels-photo-4620843.jpeg" alt="" /></SwiperSlide>
      </Swiper>
    </div>
  );
}
