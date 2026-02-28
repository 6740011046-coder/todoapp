import Image from "next/image";

export default function ProductCard({ item }: any) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
      
      
      <div className="flex justify-center items-center h-60 p-6">
        <Image
          src={item.image}
          alt={item.title}
          width={200}
          height={200}
          className="object-contain h-48"
        />
      </div>

      
      <div className="bg-purple-50 p-6">
        <h2 className="text-sm font-semibold line-clamp-2 h-12">
          {item.title}
        </h2>

        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-purple-600">
            ${item.price}
          </span>

          <button className="bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700 transition">
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}