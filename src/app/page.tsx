"use client";
import Image from "next/image";


const HomePage = () => {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      
      <img
        src="space.jpg"
        alt="Space Galaxy"
        
        className="object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/70 -z-10"></div>

      
      <h1 className="text-6xl font-extrabold text-indigo-400 drop-shadow-lg mb-4">
        Journey to Space 🚀
      </h1>
      <p className="text-lg text-gray-300 max-w-xl mb-6">
        Explore the universe and discover the mysteries of the future.
      </p>
      <button className="px-6 py-3 bg-indigo-500 text-white font-semibold rounded-full shadow hover:bg-indigo-400 transition">
        Explore Now
      </button>
    </main>
  );
};

export default HomePage;
