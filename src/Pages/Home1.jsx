import { Swiper, SwiperSlide } from "swiper/react";
import background from "../assets/background.avif";
console.log(background)

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Parallax, Pagination, Navigation } from "swiper/modules";

export default function App() {
  const onboardingScreens = [
    {
      id: 1,
      title: "Fun quizzes after every story",
      desc: "Unlock quizzes after listening to test what you've learned - smart and exciting",
    },
    {
      id: 2,
      title: "Grow with rewards",
      desc: "Earn points, unlock badges, and see your learning journey come to life",
    },
    {
      id: 3,
      title: "Audio Narrations",
      desc: "Consciously curated audio stories filled with wholesome values, help them understand the world, and how to navigate life.",
    },
    {
      id: 4,
      title: "Create new stories",
      desc: "Every storytelling moment becomes an enriching learning adventure.",
    },
    {
      id: 5,
      title: "Keep track of progress",
      desc: "Keep an eye on your kid's progress on our easy to use parent dashboard",
    },
  ];

  return (
    <>
    {/* <img src={background} width="500px" height="300px" /> */}
      <Swiper
        style={{
          "--swiper-navigation-color": "#000",
          "--swiper-pagination-color": "#000",
        }}
        autoplay
        speed={600}
        parallax={true}
        pagination={{
          clickable: true,
        }}
        navigation
        modules={[Parallax, Pagination, Navigation]}
        className="mySwiper"
      >
        {/* Background */}
        <div
          slot="container-start"
          className="parallax-bg absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${background})`,
          }}
          data-swiper-parallax="-23%"
        ></div>

        {onboardingScreens.map((ele) => (
          <SwiperSlide key={ele.id}>
            <img src={background} alt={ele.title} className=" object-cover mx-auto mb-4" />
            <div className="title" data-swiper-parallax="-300">
              {ele.title}
            </div>
            <div className="subtitle" data-swiper-parallax="-200">
              {ele.desc}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}