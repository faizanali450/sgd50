"use client";
import Image from "next/image";
import React from "react";

const ContactPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          alt="Contact Space"
          width={800}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4 text-indigo-400">Contact Us</h1>
        <p className="text-lg text-gray-300 mb-4">
          Want to join our mission? Connect with us and be part of the journey to the stars.
        </p>
        <button className="px-6 py-3 bg-indigo-500 text-white font-semibold rounded-full shadow hover:bg-indigo-400 transition">
          Get in Touch
        </button>
      </div>
    </section>
  );
};

export default ContactPage;
