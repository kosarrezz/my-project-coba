import { Outlet } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer";


export default function AuthLayout() {
  return (
    <div className="relative min-h-screen w-full bg-white dark:bg-[#212121] text-gray-900 dark:text-white transition-colors duration-300 flex flex-col overflow-hidden">
      <div className="w-full z-20 hidden md:block">
        <Navbar />
      </div>

      <div className="relative z-10 w-full flex-grow flex items-center justify-center p-4">
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[242px] bg-[linear-gradient(90deg,#3DCAE8_0%,#0986A0_100%)] hidden md:block opacity-100 dark:opacity-80 z-0" />

        <div
          className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[242px] 
          bg-[linear-gradient(to_right,rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.25)_1px,transparent_1px)] 
          dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.15)_1px,transparent_1px)] 
          bg-[size:48px_48px] hidden md:block z-0"
        />

        <Outlet />
      </div>

      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
}