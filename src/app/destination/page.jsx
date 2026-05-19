"use client"
import { useRouter } from 'next/navigation'
import React from 'react'

const Page = () => {
  const destination = ["Paris", "Tokyo", "NewYork", "London",
    "Islamabad" ]
    const router =useRouter()
  
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-white gap-6">
      <div className="font-bold text-2xl">Choose Your Destination</div>

      <div className="flex flex-wrap justify-center gap-4 cursor-pointer">
        {destination.map((d, index) => (
          <div
            key={index}
            className="font-bold text-2xl flex items-center justify-center rounded-2xl w-[200px] h-[100px] text-black bg-white hover:opacity-[0.5] transition-all"
            onClick={() => router.push(`/destination/${d.toLowerCase()}`)}
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Page
