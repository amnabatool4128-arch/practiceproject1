import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/commponent/Navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata={
  title: "Travel Guide website",
  description: "Best travel guidance"
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} min-h-screen bg-black `}
      >
      <Navbar/>
        {children}
      </body>
    </html>
  );
}
