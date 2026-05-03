import { useEffect, useState } from "react";
import bratanImg from "../assets/Bratan.svg";

const slides = [
  {
    title: "TEMURIYLAR\nDAVRI\nADABIYOTI",
  },
  {
    title: "BUYUK\nO'ZBEK\nSHOIRLARI",
  },
  {
    title: "KLASSIK\nADABIYOT\nDURDONALARI",
  },
];

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-80 w-full max-w-317.5 overflow-hidden rounded-[28px] mt-12.5">
      {slides.map((_, index) => (
        <img
          key={index}
          src={bratanImg}
          alt="slider"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
          style={{
            transform: `translateX(${(index - currentIndex) * 100}%)`,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-black/30" />

      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 flex h-full items-center px-17.5">
        <div className="max-w-95">
          <h1
            key={currentIndex}
            className="text-[58px] leading-[0.9] font-light text-[#d7b08a] transition-all duration-500"
          >
            {slides[currentIndex].title.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
          </h1>

          <div className="mt-5 flex gap-3">
            {slides.map((_, index) => (
              <span
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-0.75 w-11 rounded-full cursor-pointer transition-all duration-300 ${
                  currentIndex === index ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slider;
