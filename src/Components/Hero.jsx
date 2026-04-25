import { IoPlaySharp } from "react-icons/io5";
import { FaStar } from "react-icons/fa";
import Image from "next/image";

const foodItems = [
  {
    title: "Spicy noodles",
    price: "18.00",
    mobilePrice: "18",
    image: "/Images/Hero1.png",
    width: "w-[210px]",
  },
  {
    title: "Vegetarian salad",
    price: "23.00",
    mobilePrice: "23",
    image: "/Images/HeroFood.png",
    width: "w-[220px]",
  },
];

const Stars = () => (
  <div className="flex text-yellow-400 text-xs gap-0.5 mt-1">
    <FaStar />
    <FaStar />
    <FaStar />
    <FaStar />
    <FaStar className="text-gray-200" />
  </div>
);

function DesktopCard({ item }) {
  return (
    <div
      className={`bg-white rounded-3xl shadow-xl px-2 py-1 flex items-center gap-3 ${item.width}`}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-14 h-14 rounded-xl object-cover"
      />

      <div>
        <h4 className="font-bold text-gray-800 text-[17px]">{item.title}</h4>
        <Stars />
        <p className="font-bold text-lg mt-1">
          <span className="text-red-400">$</span>
          {item.price}
        </p>
      </div>
    </div>
  );
}

function MobileCard({ item }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg px-2 py-2 flex items-center gap-2 w-[155px]">
      <img
        src={item.image}
        alt={item.title}
        className="w-10 h-10 rounded-lg object-cover"
      />

      <div>
        <h4 className="font-bold text-[12px] text-gray-800">
          {item.title === "Vegetarian salad" ? "Veg salad" : item.title}
        </h4>

        <p className="font-bold text-sm">
          <span className="text-red-400">$</span>
          {item.mobilePrice}
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <div id="home" className="font-nunito bg-gray-100 overflow-hidden">
      <div className="flex flex-col md:flex-row items-center px-5 sm:px-6 lg:px-10 py-8 md:py-10 gap-10 container-max">
        <div className="flex-1 max-w-lg text-left md:text-left order-2 md:order-1">
          <h1 className="text-[34px] sm:text-[42px] md:text-5xl lg:text-[58px] font-black leading-tight text-gray-900">
            Dive into Delights <br />
            Of Delectable <span className="text-green-500">Food</span>
          </h1>

          <p className="text-gray-500 mt-5 mb-8 leading-relaxed text-sm sm:text-base">
            Where Each Plate Weaves a Story of Culinary
            <br className="hidden md:block" />
            Mastery and Passionate Craftsmanship
          </p>

          <div className="w-full flex items-center justify-start gap-4 whitespace-nowrap overflow-x-auto sm:overflow-visible">
            <button className="shrink-0 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-full shadow-lg shadow-green-200 transition">
              Order Now
            </button>

            <button className="shrink-0 flex items-center gap-3 font-bold text-gray-800">
              <span className="w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center">
                <IoPlaySharp className="text-sm ml-0.5" />
              </span>
              Watch Video
            </button>
          </div>
        </div>

        <div className="flex-1 relative flex justify-center items-center min-h-[320px] sm:min-h-[400px] md:min-h-[560px] w-full order-1 md:order-2">
          <div className="absolute w-[220px] h-[220px] sm:w-[300px] sm:h-[300px] md:w-[360px] md:h-[360px] bg-green-500 rounded-full top-8 sm:top-10 md:top-14 right-1/2 translate-x-1/2 md:right-16 md:translate-x-0 z-0"></div>

          <div className="absolute top-4 sm:top-8 md:top-16 left-2 sm:left-8 md:left-20 bg-white px-4 sm:px-5 py-2 sm:py-3 rounded-full shadow-xl z-20 text-xs sm:text-sm font-bold text-red-400 whitespace-nowrap">
            Hot spicy Food 🌶️
          </div>

          <Image
            src="/Images/Hero.png"
            alt="hero"
            width={500}
            height={500}
            priority
            className="relative z-10 w-[400px] sm:w-[330px] md:w-full max-w-sm md:max-w-full h-auto object-contain right-17 bottom-7 md:right-15 md:bottom-20"
          />

          <div className="hidden md:flex absolute bottom-30 left-30 gap-8 z-20">
            {foodItems.map((item, index) => (
              <DesktopCard key={index} item={item} />
            ))}
          </div>

          {/* Mobile Cards SAME DESIGN */}
          <div className="md:hidden absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20 w-full justify-center px-3">
            {foodItems.map((item, index) => (
              <MobileCard key={index} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
