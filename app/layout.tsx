
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Footer from "./Footer";
import Navbar from "./Navbar";

const lato = Playfair_Display({
  weight: ['400', '500', '700'],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "#GlamOnBoard",
  description: "by Mehak",
  icons:{
    icon:[
      {
        url:'/whitelogo.png',
        type:'image/png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={lato.className}>
      <body>
        <Navbar />
       <main> {children}</main>
        <Footer/>
      </body>
    </html>
  );
}