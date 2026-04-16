import { ProductI } from '@/interfaces';
import { Params } from 'next/dist/server/request/params'
import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import StarIcon from '@/components/Icons/StarIcon';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon } from 'lucide-react';
import ProductSlider from '@/components/ProductSlider/ProductSlider';
import AddToCard from '@/components/AddToCard/AddToCard';
export default async function ProductDetails({params}: {params: Params}) {
  const {productId} = await params;
    const respopnse = await fetch('https://ecommerce.routemisr.com/api/v1/products/' + productId);
    const {data : product} : {data : ProductI} = await respopnse.json();
  return <>
  <Card className='grid md:grid-cols-3 items-center'>
    <div className='col-span-1'>
      <ProductSlider images={product.images} altContent={product.title}/>
    </div>
  <div className='md:col-span-2 w-full p-4 space-y-4'>
    <CardHeader>
      <CardDescription>{product.brand.name}</CardDescription>
    <CardTitle className='text-2xl'>{product.title}</CardTitle>
    <CardDescription>{product.description}</CardDescription>
    
  </CardHeader>
  <CardContent>
    <CardDescription>{product.category.name}</CardDescription>
    <div className='flex items-center justify-between mt-3'>
      <p className='flex gap-1'> <StarIcon/> <span>{product.ratingsAverage}</span></p>
      <p className='flex gap-1'> Remaining <span>{product.ratingsQuantity}</span></p>
    </div>
    <div className='flex items-center justify-between mt-3'>
      <p className='flex gap-1'> Quantity: <span>{product.quantity}</span></p>
      <p className='flex gap-1 items-center'> EGP <span className='text-xl font-semibold'>{product.price}</span></p>
    </div>
  </CardContent>
   <AddToCard productId={product._id}/>
  </div>
</Card>
  </>
}
