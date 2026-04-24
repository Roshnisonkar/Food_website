
import Image from "next/image";

export default function CategoryCard({ item }) {
  return (
    <div className="bg-white rounded-[40px] shadow-[2px_10px_30px_0px_#0000001A] border border-transparent hover:border-green-100 hover:shadow-[0_25px_60px_rgba(15,23,42,0.12)] transition-all duration-300 overflow-hidden">
      <div className="p-8 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center shadow-sm">
          <Image
            src={item.image}
            alt={item.title}
            width={64}
            height={64}
            className="object-contain"
          />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {item.title}
        </h3>
        <p className="text-sm text-gray-500">
          ({item.items})
        </p>
      </div>
    </div>
  );
}