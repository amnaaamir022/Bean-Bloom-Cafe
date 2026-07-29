import Image from "next/image";

export default function MenuCard({ name, price, image, category }) {
  return (
<div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-3 hover:shadow-2xl transition-all duration-300">
      {/* Image */}
      <div className="relative overflow-hidden">
        <Image
          src={image}
          alt={name}
          width={500}
          height={350}
          className="w-full h-60 object-cover hover:scale-110 transition-all duration-500"        />

        {/* Category Badge */}
        <span className="absolute top-4 left-4 bg-[#C89B3C] text-white text-sm px-3 py-1 rounded-full">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        <h2 className="text-2xl font-bold text-[#4E342E]">
          {name}
        </h2>

        <p className="text-gray-600 mt-3">
          Freshly prepared using premium ingredients.
        </p>

        {/* Rating */}
        <div className="text-yellow-500 mt-4 text-lg">
          ★★★★★
        </div>

        {/* Price + Button */}
        <div className="flex justify-between items-center mt-6">

          <span className="text-2xl font-bold text-[#4E342E]">
            Rs {price}
          </span>

<button className="bg-[#4E342E] text-white px-5 py-2 rounded-full hover:bg-[#2D1F1A] hover:scale-105 transition-all duration-300">            Order
          </button>

        </div>

      </div>

    </div>
  );
}