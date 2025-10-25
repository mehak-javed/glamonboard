import Image from "next/image";
import Home from "./Home";
import Navbar from "./Navbar";
import Features from './Features'
import Products from "./Products";
import Testimonials from "./Testimonials";
import Footer from "./Footer";
export default function Page() {
  return (
   <div>

    <Home/>
    <Features/>
    <Products/>
    <Testimonials/>

   </div>
  );
}
