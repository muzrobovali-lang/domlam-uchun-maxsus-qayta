import Slider from "../components/Slider";
import Search from "../components/ui/Search";
import Ornament from "../assets/ornament.svg";
import Kategoriya from "../assets/Kategoriyalar.svg";
import { useState } from "react";
import Cards from "../components/ui/Cards";
import Avloniy from "../assets/avloniy.svg";
import Avloniy2 from "../assets/avloniy2.svg";
import Rahmonberdi from "../assets/rahmonberdi.svg";
import Hamza from "../assets/hamza.svg";
import Abdulhamid from "../assets/abdulhamid.svg";
import Abdurauf from "../assets/abdurauf.svg";
import Abdulmajid from "../assets/abdulmajid.svg";
import Munavvarqori from "../assets/munavvarqori.svg";
import Qodiriy from "../assets/qodiriy.svg";
import Mahmudhoja from "../assets/mahmudhoja.svg";
import Hoji from "../assets/hoji.svg";

const categori = [
  "Temuriylar davri",
  "Jadid adabiyoti",
  "Sovet davri",
  "Mustaqillik davri",
];
const HomePage = () => {
  const [activeCategory, setActiveCategory] = useState(categori.title);
  const active = false;
  return (
    <section className="relative z-0">
      <img
        src={Ornament}
        alt=""
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      <div className="relative z-10 mb-28">
        <Slider />
        <Search />
      </div>

      <div className="relative z-10 mt-42.5">
        <img className="m-auto" src={Kategoriya} alt="" />
        <div className="flex gap-15 justify-center font-normal mt-6.25">
          {categori.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveCategory(item)}
              className={`text-[20px] transition-colors cursor-pointer ${activeCategory === item ? "text-[#C9AC8C]" : "text-white/60"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-9.25 ">
          <Cards
            img={Avloniy}
            name={"Abdulla Avloniy"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
          <Cards
            img={Avloniy2}
            name={"Nusrat Rahmat"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
          <Cards
            img={Rahmonberdi}
            name={"Rahmonberdi Madazimov"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
          <Cards
            img={Hamza}
            name={"Hamza Hakimzoda Niyoziy"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
          <Cards
            img={Abdulhamid}
            name={"Abdulhamid Cho'lpon"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
          <Cards
            img={Abdurauf}
            name={"Abdurauf Fitrat"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
        </div>
        <div className="flex justify-center items-center gap-x-10">
          <Cards
            img={Abdulmajid}
            name={"Abdulmajid Qodiriy"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
          <Cards
            img={Munavvarqori}
            name={"Munavvarqori Abdurashidxonov"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
          <Cards
            img={Qodiriy}
            name={"Abdulla Qodiriy"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
          <Cards
            img={Mahmudhoja}
            name={"Mahmuxoja Behbudiy"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
          <Cards
            img={Hoji}
            name={"Hoji Muin"}
            year={"1878-1934"}
            soni={34}
            daqiqa={13}
          />
        </div>
      </div>
    </section>
  );
};

export default HomePage;
