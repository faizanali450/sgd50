"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564"
          alt="About Space"
          width={800}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4 text-indigo-400">About Space</h1>
        <p className="text-lg text-gray-300">
          Space is full of wonders. We bring you closer to stars, galaxies, and beyond with knowledge and discovery.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
