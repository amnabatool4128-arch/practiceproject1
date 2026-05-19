"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'

const Navbar = () => {
   const pathname = usePathname()
  return (
    <div className="fixed top-0 w-full h-[70px] bg-white flex justify-between items-center px-[20px]">
      <div className="text-black font-bold text-2xl">🌍 Travel Guide</div>
      <div>
        <ul className="flex justify-center items-center gap-[20px]">
         <li>
          <Link href={"/"} className={pathname=="/" ? "text-blue-500": ""}>
           Home
          </Link>
          </li>
          <li>
            <Link href={"/destination"} className={pathname== "/destination" ? "text-blue-500" : ""}>
                Destination
            </Link>
          </li>
          <li>
          <Link href={"/contact"} className={pathname== "/contact" ? "text-blue-500" : ""}>
          Contact

          </Link>
          </li>


         
          
        </ul>
      </div>
    </div>
  );
}

export default Navbar
