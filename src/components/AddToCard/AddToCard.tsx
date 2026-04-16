"use client";
import React, {  useContext, useState } from "react";
import { CardFooter } from "../ui/card";
import { HeartIcon, Loader2, ShoppingCartIcon } from "lucide-react";
import { Button } from "../ui/button";
import toast from "react-hot-toast";
import { CartContext } from "../Context/CartContext";
import { addToCartAction } from "@/app/(pages)/products/_action/addToCart.action";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";


export default function AddToCard({ productId }: { productId: string }) {
    const [isLoading, setIsLoading] = useState(false)
    const {setCartData} = useContext(CartContext)
    const session = useSession();
    const router = useRouter();
  async function addProductToCart() {
  if (session.status == "authenticated"){
      setIsLoading(true)
    const data = await addToCartAction(productId)
    setCartData(data)
    data.status == "success" && toast.success(data.message)
    setIsLoading(false)
  }
  else{
    router.push('/login')
  }
  }
  return (
    <>
      <CardFooter className="gap-1">
        <HeartIcon className="ms-auto" />
        <Button disabled={isLoading} onClick={addProductToCart} className="grow  cursor-pointer">
          {isLoading? <Loader2 className="animate-spin"/> : <ShoppingCartIcon />} Add To Cart
        </Button>
      </CardFooter>
    </>
  );
}
