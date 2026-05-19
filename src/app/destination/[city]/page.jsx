"use client";

import { use } from "react";
import parisImg from '@/assets/Paris.webp'
import islamabadImg from '@/assets/Islamabad.jpg'
import LondonImg from '@/assets/London.jpg'
import NewyorkImg from '@/assets/Newyork.webp'
import tokyoImg from '@/assets/tokyo.avif'
import Image from "next/image";

export default function Page({ params }) {
  const { city } = use(params);

  return (
    <div className="text-white mt-[100px] w-[50%]">
      {city} is the beautiful city
      {city == "paris" && (
        <Image
          src={parisImg}
          width={400}
          height={400}
          className="rounded-4xl"
          alt="paris img"
        />
      )}
      {city == "islamabad" && (
        <Image
          src={islamabadImg}
          width={400}
          height={400}
          className="rounded-4xl"
          alt="islamabad img"
        />
      )}
      {city == "london" && (
        <Image
          src={LondonImg}
          width={400}
          height={400}
          className="rounded-4xl"
          alt="London img"
        />
      )}
      {city == "newyork" && (
        <Image
          src={NewyorkImg}
          width={400}
          height={400}
          className="rounded-4xl"
          alt="Newyork img"
        />
      )}
      {city == "tokyo" && (
        <Image
          src={tokyoImg}
          width={400}
          height={400}
          className="rounded-4xl"
          alt="tokyo img"
        />
      )}
    </div>
  );
}