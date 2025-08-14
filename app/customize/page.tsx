"use client";
import { useState } from "react";
import Image from "next/image";

type Flower = {
  id: number;
  name: string;
  price: number;
  image: string;
};

const flowers: Flower[] = [
  { id: 1, name: "Red Rose", price: 20, image: "/assets/img.jpeg"},
  { id: 2, name: "Tulip", price: 15, image: "/assets/img1.jpeg" },
  { id: 3, name: "Lily", price: 25, image: "/assets/img2.jpeg" },
];

export default function CustomizeBouquet() {
  const [selectedFlowers, setSelectedFlowers] = useState<{ [key: number]: number }>({});
  const [wrapper, setWrapper] = useState<string>("");

  const handleFlowerChange = (id: number, change: number) => {
    setSelectedFlowers((prev) => {
      const newQty = (prev[id] || 0) + change;
      if (newQty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: newQty };
    });
  };

  const totalPrice = Object.entries(selectedFlowers).reduce((total, [id, qty]) => {
    const flower = flowers.find((f) => f.id === Number(id));
    return total + (flower?.price || 0) * qty;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Left: Bouquet Preview */}
     <div className="space-y-6 ">
        {/* Flowers */}
        <section>
          <h3 className="text-lg font-semibold mb-2">Select Flowers</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {flowers.map((flower) => (
              <div key={flower.id} className="border rounded-lg p-2 bg-white text-black border-none shadow">
                <Image
                  src={flower.image}
                  alt={flower.name}
                  width={100}
                  height={100}
                  className="rounded"
                />
                <h4 className="font-medium mt-1">{flower.name}</h4>
                <p className="text-sm text-black">₹{flower.price}</p>
                <div className="flex items-center mt-2">
                  <button
                    onClick={() => handleFlowerChange(flower.id, -1)}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    -
                  </button>
                  <span className="mx-2">{selectedFlowers[flower.id] || 0}</span>
                  <button
                    onClick={() => handleFlowerChange(flower.id, 1)}
                    className="px-2 py-1 bg-green-500 text-white rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Wrapper */}
        <section>
          <h3 className="text-lg font-semibold mb-2 text-slate-600">Choose Wrapper</h3>
          <div className="flex gap-2 text-gray-900 border-none">
            {["Pink", "White", "Gold"].map((wrap) => (
              <button
                key={wrap}
                onClick={() => setWrapper(wrap)}
                className={`px-3 py-2 border rounded ${
                  wrapper === wrap ? "bg-green-500 text-white" : "bg-white"
                }`}
              >
                {wrap}
              </button>
            ))}
          </div>
        </section>

        {/* Order Summary */}
        <section className="border-t pt-4 text-slate-600">
          <h3 className="text-lg font-semibold mb-2 ">Order Summary</h3>
          {Object.entries(selectedFlowers).length === 0 ? (
            <p className="text-sm ">No flowers selected.</p>
          ) : (
            <ul className="text-sm mb-2">
              {Object.entries(selectedFlowers).map(([id, qty]) => {
                const flower = flowers.find((f) => f.id === Number(id));
                return (
                  <li key={id}>
                    {flower?.name} × {qty} = ₹{(flower?.price || 0) * qty}
                  </li>
                );
              })}
            </ul>
          )}
          <p className="font-bold">Total: ₹{totalPrice}</p>
          <button className="mt-3 w-full bg-orange-400 text-white py-2 rounded hover:bg-orange-300 cursor-pointer">
            Add to Cart
          </button>
        </section>
      </div>

      {/* Right: Customization Panel */}
      
       <div className="bg-white shadow rounded-lg p-4 flex flex-col items-center justify-center">
        <h2 className="text-xl font-semibold mb-4">Bouquet Preview</h2>
        <Image
          src="/bouquet-placeholder.png"
          alt="Bouquet Preview"
          width={300}
          height={300}
          className="rounded-lg object-cover"
        />
        <p className="text-sm text-gray-500 mt-2">
          AI preview will appear here in future.
        </p>
      </div>
    </div>
  );
}
