"use client";

import Navbar from "@/components/Navbar";
import BouquetCard from "@/components/BouquetCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">
      <Navbar />
      <section className="px-6 py-12">
        <h1 className="text-4xl text-orange-800 font-bold text-center mb-8">
          Build & Send Bouquets in 15 Minutes 
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {/* Example featured bouquets */}
          <BouquetCard title="Romantic Roses" price={599} image="/images/roses.jpg"  onClick={() => console.log("Added to cart!")} />
          <BouquetCard title="Birthday Cheer" price={499} image="/images/birthday.jpg"  onClick={() => console.log("Added to cart!")}/>
          <BouquetCard title="Apology Lilies" price={549} image="/images/lilies.jpg"  onClick={() => console.log("Added to cart!")}/>
        </div>
      </section>
    </main>
  );
}
