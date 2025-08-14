import Image from "next/image";
import { FC } from "react";

interface BouquetCardProps {
  title: string;
  price: number;
  image: string;
  onClick?: () => void; 
}

const BouquetCard: FC<BouquetCardProps> = ({ title, price, image, onClick }) => {
  return (
    <div
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
      onClick={onClick}
    >
      {/* Bouquet Image */}
      <div className="relative w-full h-56">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 300px"
        />
      </div>

      {/* Bouquet Info */}
      <div className="p-4 flex flex-col justify-between h-36">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">{title}</h3>
        <div className="flex items-center justify-between mt-3">
          <span className="text-slate-600 font-bold text-lg">₹{price}</span>
          <button
            className="bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-400 transition-colors"
            onClick={(e) => {
              // e.stopPropagation(); 
              if (onClick) onClick();
            }}
           
          >
            {title}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BouquetCard;
