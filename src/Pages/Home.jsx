import quiz from "../assets/quiz.avif"
import rewards from "../assets/rewards.avif"
import audio from '../assets/audio.png'
import story from "../assets/story.webp"
import progress from "../assets/progress.jpg"
import cloud from '../assets/cloud.png'

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Home(){
    const onboardingScreens = [
      // { id: 1, title: "Audio Narrations", desc: "Consciously curated audio stories filled with wholesome values, and help them understand the world", img: audio },
      { id: 2, title: "Create new stories", desc: "Every storytelling moment becomes an enriching learning adventure.", img: story },
      { id: 3, title: "Keep track of progress", desc: "Keep an eye on your kid's progress on our easy to use parent dashboard", img: progress},
      { id: 4, title: "Fun quizzes ", desc: "Unlock quizzes after listening to test what you've learned - smart and exciting", img: quiz },
      { id: 5, title: "Grow with rewards", desc: "Earn points, unlock badges, and see your learning journey come to life", img: rewards }
    ];

    const onboardingSettings = {
        slidesToShow: 1,
        slidesToScroll:1, 
        autoplay: true,
        // dots: true,
        arrows: true, 
        responsive: [
        { breakpoint: 1024, settings: { slidesToShow: 1 } },
        { breakpoint: 640, settings: { slidesToShow: 1 } },
        ],
    };

  return (
      <div className="w-full py-6 flex flex-col lg:flex-row xl:flex-row justify-evenly items-center gap-8 bg-gradient-to-b from-[#654ea3] to-[#eaafc8]">
        <div className="relative z-10 gap-6 px-10 max-w-md w-full flex flex-col hover:scale-105">
          <h1 className="text-5xl text-white font-bold ">Stories come alive, one playful page at a time !</h1>
          <h3 className="text-white">Their words. Their worlds. Their wonder. Guided by creativity, nurtured by imagination. </h3>
          <div className="flex justify-center items-center gap-4">
            <button className="hover:opacity-80 hover:animate-in px-4 py-2 font-bold rounded-lg bg-gradient-to-r from-violet-500 to-pink-500 p-1 text-white">Get Started</button>
          </div>
        </div>
        
        <section className="relative z-10 w-full max-w-lg p-2 hover:scale-105 mx-auto">
          <Slider {...onboardingSettings}>
            {onboardingScreens.map(screen => (
              <div key={screen.id} className="">
                <div className="bg-white rounded-[5px] p-2 flex flex-col items-center justify-center text-center">
                  <img 
                    src={screen.img} 
                    alt={screen.title} 
                    className="w-80 h-80 object-center object-contain mx-auto" 
                  />
                  <h3 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-b from-[#C33764] to-[#1D2671] mb-2">
                    {screen.title}
                  </h3>
                  <p className="text-gray-600 p-4">{screen.desc}</p>
                </div>
              </div>
            ))}
          </Slider>
        </section>
      </div>
  );
}