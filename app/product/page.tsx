"use client";
import React, { useState } from "react";
export default function Product() {
  const [quantity, setQuantity] = useState(0);
  function decrease() {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  }
  return (
    <div className="bg-amber-100 min-h-screen p-20 grid grid-cols-2">
      <div className="bg-black">
        <img
          src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800"
          alt="desert"
        />
      </div>
      <div className="bg-white p-10 space-y-10 text-black">
        <h2 className="text-5xl">Title</h2>
        <h2>
          Description : Lorem ipsum dolor sit amet consectetur, adipisicing
          elit. A, quos ad pariatur error fugiat, laboriosam sint nihil
          assumenda vero, quia delectus soluta rem quo id nulla voluptates non
          est modi!
        </h2>
        <div className="bg-yellow-300 space-x-10 flex justify-center items-center">
          <button
            onClick={decrease}
            className="bg-slate-500 p-5 text-white cursor-pointer rounded-2xl"
          >
            -
          </button>
          <span>{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="bg-slate-500 p-5 text-white cursor-pointer rounded-2xl"
          >
            +
          </button>
        </div>
        <button className="bg-[#39546f3e] text-center text-black cursor-pointer w-full rounded-2xl h-10">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
