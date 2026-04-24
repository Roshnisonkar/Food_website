
import Image from "next/image";
import { Heart, Star } from "lucide-react";

export default function DishCard({ dish }) {
  return (
    <div className="relative bg-white rounded-[40px] px-7 pt-7 pb-6 shadow-[2px_10px_30px_0px_#0000001A] hover:-translate-y-1 transition duration-300">

      <div className="absolute top-0 right-0 w-14 h-14 bg-green-500 rounded-tr-[40px] rounded-bl-[24px] flex items-center justify-center">
        <Heart className="w-5 h-5 text-white fill-white" />
      </div>

      <div className="flex justify-center mb-6 mt-2">
        <Image
          src={dish.image}
          alt={dish.name}
          width={180}
          height={180}
          className="object-contain w-40 h-40"
        />
      </div>

      <h3 className="text-3xl font-bold text-gray-900 leading-tight">
        {dish.name}
      </h3>

      <p className="text-gray-500 text-lg mt-2">
        Description of the item
      </p>

      <div className="flex items-center justify-between mt-6">
        <p className="text-3xl font-bold text-gray-900">
          <span className="text-[#ff6868]">$</span>
          {dish.price.replace("$", "")}
        </p>

        <div className="flex items-center gap-2">
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <span className="text-xl font-semibold text-gray-700">
            {dish.rating}
          </span>
        </div>
      </div>
    </div>
  );
}