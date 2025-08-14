"use client";

import Navbar from "@/components/Navbar";
import BouquetCard from "@/components/BouquetCard";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">
      <Navbar />
      <section className="px-6 py-12">
        <h1 className="text-4xl text-orange-800 font-bold text-center mb-8">
          Build & Send @@@@@ in 15 Minutes 
        </h1>
        <div className="grid grid-rows-1 grid-cols-2 sm:flex-row justify-center items-center gap-10 px-64 mb-32">
          <Link href="/customize" passHref>
           
              <BouquetCard title="Customize Now" price={499} image="/assets/orchid.jpeg" onClick={() => console.log("Customize Now")}  />
         
          </Link>
          <Link href="/ready-bouquets" passHref>
           
              <BouquetCard title="Browse Ready Made" price={499} image="/images/bouquet1.jpg" onClick={() => console.log("Browse Ready Made")} />
         
          </Link>
        </div>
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
