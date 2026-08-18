import React, {useEffect, useState} from "react";
import banner1 from '/images/banners/1.jpg';
import banner2 from '/images/banners/2.jpg';
import banner3 from '/images/banners/3.jpg';
import banner4 from '/images/banners/4.jpg';

export default function HeaderCarousel() {
const CarouselContent = [{
    id: 1,
    src: banner1,
    alt: "image 1"
  },{
    id: 2,
    src: banner2,
    alt: "image 2"
  },{
    id: 3,
    src: banner3,
    alt: "image 3"
  },{
    id: 4,
    src: banner4,
    alt: "image 4"
  }]

  const [currIndex, setCurrIndex] = useState(0);
  const dots = new Array(CarouselContent.length).fill(10);

  useEffect(() => {
    setTimeout(() => {
      setCurrIndex((currIndex+1)%CarouselContent.length)
      // console.l9*]=-[p0o9iujhgv og(currIndex)
    }, 3000)
    
  }, [currIndex]);


  
  
 return (
  <div className="relative overflow-hidden">

    <img
      id={CarouselContent[currIndex].id}
      src={CarouselContent[currIndex].src}
      alt={CarouselContent[currIndex].alt}
      className="h-[55vh] lg:h-[85vh] w-full object-cover transition duration-700 ease-in-out"
    />

    {/* Dark overlay */}
    <div className="absolute inset-0 bg-black/35"></div>

    {/* Hero content */}
    <div className="absolute inset-0 flex items-center justify-center text-center">
      <div className="text-white px-6">

        <p className="text-sm md:text-base tracking-[0.4em] uppercase mb-4">
          Discover Your Style
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-wide mb-5">
          LUXORA
        </h1>

        <p className="text-lg md:text-xl mb-8 max-w-xl mx-auto">
          Timeless fashion. Modern elegance.
        </p>

        <button
          onClick={() =>
            window.scrollTo({
              top: window.innerHeight,
              behavior: "smooth",
            })
          }
          className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition duration-300"
        >
          Shop Now
        </button>

      </div>
    </div>

    {/* Carousel dots */}
    <div className="absolute bottom-5 left-0 right-0 flex justify-center">
      {dots.map((curr, index) => (
        <p
          className={`w-2 h-2 lg:w-3 lg:h-3 ${
            index === currIndex ? "bg-white" : "bg-gray-400"
          } border border-white rounded-full mx-2 transition`}
          key={index}
        ></p>
      ))}
    </div>

  </div>
);
}