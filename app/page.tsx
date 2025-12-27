"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
const dummyData = [
  {
    title: "Mountain Sunrise",
    description:
      "A breathtaking view of golden sunrise over misty mountain peaks",
    imgSrc:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
  },
  {
    title: "City Lights",
    description: "Urban skyline illuminated at night with vibrant city energy",
    imgSrc: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800",
  },
  {
    title: "Ocean Waves",
    description: "Crystal clear turquoise waters meeting pristine sandy beach",
    imgSrc:
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800",
  },
  {
    title: "Forest Path",
    description: "Serene woodland trail surrounded by ancient towering trees",
    imgSrc:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
  },
  {
    title: "Desert Dunes",
    description: "Vast golden sand dunes stretching endlessly under blue sky",
    imgSrc:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800",
  },
  {
    title: "Northern Lights",
    description: "Spectacular aurora borealis dancing across the arctic night",
    imgSrc:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800",
  },
  {
    title: "Coffee Culture",
    description: "Artisan coffee with beautiful latte art in cozy cafe setting",
    imgSrc:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
  },
  {
    title: "Tropical Paradise",
    description: "Palm trees swaying over pristine tropical beach at sunset",
    imgSrc: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
  },
  {
    title: "Urban Architecture",
    description:
      "Modern geometric building design with striking angles and glass",
    imgSrc:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
  },
  {
    title: "Wildlife Wonder",
    description: "Majestic lion resting in the golden savanna grasslands",
    imgSrc: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800",
  },
  {
    title: "Autumn Colors",
    description: "Vibrant fall foliage painting the landscape in warm hues",
    imgSrc:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
  },
  {
    title: "Space Galaxy",
    description:
      "Stunning nebula with swirling cosmic clouds and distant stars",
    imgSrc:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800",
  },
];
const categories = ["Monitors", "P.C", "Accesories", "GPU"];
const searchBar = ["Filter", "Sort By", "Search"];

type ProductType = {
  title: string;
  description: string;
  images: string[];
};

export default function Home() {
  const [products, setProducts] = useState<ProductType[]>([]);
  async function fetchData() {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();
    console.log("data =>", data.products);
    setProducts(data.products);
  }
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="bg-white flex justify-center min-h-screen p-2 items-center ">
      <div className="bg-emerald-200/40  w-full rounded-2xl flex flex-col gap-y-2 ">
        <div className="bg-slate-200 w-full h-10 flex justify-between py-6 items-center rounded-2xl  hover:bg-slate-400 transition-all duration-800 hover:rounded-3xl hover:py-7 px-3  ">
          <div className="bg-slate-300 p-2 rounded-2xl text-black  cursor-pointer hover:bg-slate-200 transition-all duration-00 hover:rounded-3xl hover:p-3">
            LOGO
          </div>
          <div className="flex flex-row gap-20">
            <div className="bg-slate-300 p-2 rounded-2xl text-black cursor-pointer hover:bg-slate-200  transition-all duration-700 hover:rounded-3xl hover:p-3">
              Home
            </div>
            <div className="bg-slate-300 p-2 rounded-2xl text-black cursor-pointer hover:bg-slate-200  transition-all duration-700 hover:rounded-3xl hover:p-3">
              Products
            </div>
            <div className="bg-slate-300 p-2 rounded-2xl text-black cursor-pointer hover:bg-slate-200 transition-all duration-700 hover:rounded-3xl hover:p-3">
              About us
            </div>
          </div>
          <div className="bg-slate-300 p-2 rounded-2xl text-black cursor-pointer hover:bg-slate-200 transition-all duration-700 hover:rounded-3xl hover:p-3">
            TEST
          </div>
        </div>
        {/* <button onClick={fetchData} className="bg-red-400 p-5 ">
          Fetch Data
        </button> */}
        <div className=" w-full h-10 flex justify-center items-center gap-10 ">
          {categories.map((cat, i) => (
            <div
              key={cat + i}
              className="bg-zinc-400 p-2 rounded-2xl cursor-pointer hover:bg-zinc-300 transition-all duration-700 hover:rounded-3xl hover:p-3 text-black"
            >
              {cat}
            </div>
          ))}
        </div>
        <div className=" bg-slate-200 my-2 w-full h-10 flex items-center justify-end gap-10 rounded-2xl  hover:bg-slate-400 transition-all duration-800 hover:rounded-3xl hover:py-7 px-3">
          {searchBar.map((bar, i) => (
            <div
              key={bar + i}
              className="bg-slate-300 p-2 rounded-xl cursor-pointer hover:bg-slate-200 transition-all duration-700 hover: text-black"
            >
              {bar}
            </div>
          ))}
        </div>

        <div className=" w-full grid grid-cols-5 gap-10">
          {products.map((prod, index) => (
            <Product
              key={index}
              title={prod.title}
              description={prod.description}
              imgSrc={prod.images[0]}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
function Product({
  title,
  description,
  imgSrc,
}: {
  title: string;
  description: string;
  imgSrc: string;
}) {
  return (
    <div className="bg-slate-200 rounded-2xl p-2 space-y-2 outline-2 shadow-2xl hover:bg-slate-300 hover:p-3 transition-all duration-500 hover:outline-slate-400">
      <img
        src={imgSrc}
        alt="Gaming-Package-1"
        className="w-full max-h-28 object-contain rounded-lg"
      />
      <h1 className="text-black font-bold">{title}</h1>
      <p className="description">{description}</p>

      <Link
        href={"/product?=dsfdlakfj"}
        className="bg-[#39546f3e] text-center text-black cursor-pointer w-full rounded-2xl h-10 flex justify-center items-center"
      >
        Add To Cart
      </Link>
    </div>
  );
}
