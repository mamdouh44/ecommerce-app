import { ProductI } from '@/interfaces/product';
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
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon } from 'lucide-react';
import StarIcon from '@/components/Icons/StarIcon';
import Link from 'next/link';
import AddToCard from '@/components/AddToCard/AddToCard';

export  default async function Products() {
    const respopnse = await fetch('https://ecommerce.routemisr.com/api/v1/products', {
        next: {
            revalidate: 10*60
        }
    });
    const {data : products} : {data : ProductI[]} = await respopnse.json();
  return <>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
    {
        products.map((product) =>
        <div key={product._id} className="">
    
    <Card className=''>
        <Link href={"/products/" + product._id}>
    <Image src={product.imageCover} className='w-full' alt='' width={300} height={300}/>
  <CardHeader>
    <CardTitle>{product.title.split(' ',2)}</CardTitle>
    <CardDescription>{product.category.name}</CardDescription>
    <CardAction>{product.brand.name}</CardAction>
  </CardHeader>
  <CardContent className='flex justify-between'>
    <div className='flex gap-1'>
        <StarIcon/>
        <p>{product.ratingsAverage}</p>
    </div>
    <p className='pt-2'> <span className='font-bold'>{product.price} EGP</span></p>
  </CardContent>
  </Link>
 <AddToCard productId={product._id}/>
</Card>
    
  </div>
        )
    }
  </div>
  </>
}
