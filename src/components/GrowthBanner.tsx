"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const GrowthBanner = () => {
  const banners = [
    {
      id: 1,
      title: "Boost Your Sales with AI",
      desc: "Integrate smart AI tools to recommend products and increase conversion rates.",
      color: "bg-blue-50"
    },
    {
      id: 2,
      title: "Automate with ERP Systems",
      desc: "Streamline your operations and manage resources efficiently with our custom ERPs.",
      color: "bg-green-50"
    },
    {
      id: 3,
      title: "Expand to Mobile",
      desc: "Reach more customers with a dedicated mobile app for your business.",
      color: "bg-purple-50"
    },
    {
      id: 4,
      title: "Dominate Social Media",
      desc: "Connect your website directly to social platforms for seamless marketing.",
      color: "bg-orange-50"
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Why Choose KinectoTech?</h2>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper rounded-xl shadow-lg h-[300px]"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id} className={`${banner.color} flex flex-col items-center justify-center text-center p-10`}>
            <div className="flex flex-col items-center justify-center h-full">
              <h3 className="text-3xl font-bold text-brand-dark mb-4">{banner.title}</h3>
              <p className="text-xl text-gray-700 max-w-2xl">{banner.desc}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default GrowthBanner;