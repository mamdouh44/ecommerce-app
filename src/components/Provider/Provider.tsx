"use client"
import React, { ReactNode } from 'react'
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar/Navbar";
import { Toaster } from "react-hot-toast";
import Footer from "@/components/Footer/Footer";
import CartContextProvider from "@/components/Context/CartContext";
import { SessionProvider } from "next-auth/react";
export default function Provider({children} : {children : ReactNode}) {
  return <>
  <SessionProvider>
         <CartContextProvider>
        <Navbar/>
        <main className="container mx-auto py-4">
          <Toaster/>
        {children}
        </main>
        <Footer/>
        </CartContextProvider>
       </SessionProvider>
  </>
}
