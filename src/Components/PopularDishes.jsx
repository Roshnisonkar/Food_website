import DishCard from "./DishCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function PopularDishes() {
  const dishes = [
    {
      name: "Fattoush salad",
      image: "/Images/dishes/dish.png",
      price: "$24.00",
      rating: "4.9",
    },
    {
      name: "Vegetable salad",
      image: "/Images/dishes/dish2.png",
      price: "$26.00",
      rating: "4.6",
    },
    {
      name: "Egg vegi salad",
      image: "/Images/dishes/dish3.png",
      price: "$23.00",
      rating: "4.5",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className =" flex flex-col gap-4">
            <p className="text-[#FF6868] text-[14px] font-semibold tracking-[5px] uppercase">
              SPECIAL DISHES
            </p>

            <h2 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[60px] font-bold text-[#000000]  leading-[132%]">
              {" "}
              Standout Dishes <br />
              From Our Menu
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <button className="w-11 h-11 rounded-full bg-gray-200 hover:bg-gray-300 transition flex items-center justify-center">
              <FaChevronLeft className="text-gray-500 text-lg" />
            </button>

            <button className="w-11 h-11 rounded-full bg-[#39db4a] hover:bg-green-600 transition shadow-md flex items-center justify-center">
              <FaChevronRight className="text-white text-lg" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <DishCard key={index} dish={dish} />
          ))}
        </div>
      </div>
    </section>
  );
}
