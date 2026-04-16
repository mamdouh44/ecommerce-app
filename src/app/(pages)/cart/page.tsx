"use client"
import Loading from '@/app/loading'
import { CartContext } from '@/components/Context/CartContext'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/Helpers/formatPrice'
import { CartResponse } from '@/interfaces'
import { Loader2, Trash } from 'lucide-react'
import Link from 'next/link'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Checkout from '@/components/Checkout/Checkout'



export default function Cart() {
  const {cartData, isLoading, getCart, setCartData} = useContext(CartContext)
  const [removingId, setRemovingId] = useState<string | null>(null)
  const [updateId, setUpdateId] = useState<string | null>(null)
  const [isClearing, setIsClearing] = useState<boolean>(false)
  if(typeof cartData?.data.products[0]?.product == 'string' || cartData== null){ getCart()}
  async function clearCart() {
    setIsClearing(true)
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart/', {
      method: 'DELETE',
       headers: {
          token:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODY1YmQ2NDA5YTQ0MzA0MTkxNzU5NiIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzYwMjE2NTAwLCJleHAiOjE3Njc5OTI1MDB9.fEA-zbfNrb8-By46X5uA3KCaVY1HzWZMMl9QjvvSv-o',
          
        },
    })
    const data : CartResponse = await response.json();
    if(data.message == 'success') {
      setCartData(null)
    }
    setIsClearing(false)
  }
  async function removeCartItem(productId:string) {
    setRemovingId(productId)
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart/'+productId, {
      method: 'DELETE',
       headers: {
          token:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODY1YmQ2NDA5YTQ0MzA0MTkxNzU5NiIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzYwMjE2NTAwLCJleHAiOjE3Njc5OTI1MDB9.fEA-zbfNrb8-By46X5uA3KCaVY1HzWZMMl9QjvvSv-o',
          
        },
    })
    const data : CartResponse = await response.json();
    if(data.status == 'success') {
      toast.success("Item Removed Successfully")
      setCartData(data)
    }
    setRemovingId(null)
  }
  async function updateCartItemCount(productId:string, count:number) {
  if (count == 0){
    removeCartItem(productId)
  }else{
      setUpdateId(productId)
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart/'+productId, {
      method: 'PUT',
      body: JSON.stringify({count}),
       headers: {
          token:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODY1YmQ2NDA5YTQ0MzA0MTkxNzU5NiIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzYwMjE2NTAwLCJleHAiOjE3Njc5OTI1MDB9.fEA-zbfNrb8-By46X5uA3KCaVY1HzWZMMl9QjvvSv-o',
          
          'Content-Type': 'application/json'
        },
    })
    const data : CartResponse = await response.json();
    if(data.status == 'success') {
      toast.success("Product Quantity updated Successfully")
      setCartData(data)
    }
    setUpdateId(null)
  }
  }
  
  
  return <>
  {isLoading || typeof cartData?.data.products[0]?.product == 'string'? <Loading/> : cartData?.numOfCartItems! > 0 ? 
  <div className="container mx-auto px-4 py-6">
    <h1 className='text-3xl font-bold tracking-tight'>Shoping Cart</h1>
    <p className='text-muted-foreground mt-1'>1 Item in your cart</p>
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start mt-6">
      <div className="lg:col-span-2 space-y-4">
       {cartData?.data.products.map((item) => 
       <div key={item._id} className="flex gap-4 rounded-xl border p-4 shadow-sm bg-card">
          <img src={item.product.imageCover} alt={item.product.title} className='w-24 h-24 rounded-lg object-cover md:w-28 md:h-28' />
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div className="min-w-0">
                <h3 className='font-semibold text-base md:text-lg line-clamp-2'>
                  {item.product.title}
                </h3>
                <p className='text-sm text-muted-foreground mt-1'>
                  {item.product.brand.name}.{item.product.category.name}
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="font-semibold">
                  {formatCurrency(item.price)}
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button aria-label='decrease' onClick={()=>updateCartItemCount(item.product._id, item.count -1)} className='size-8 rounded-lg hover:bg-accent border'>
                  -
                </button>
                <span className='w-6 text-center font-medium'>{updateId === item.product._id ? <Loader2 className='animate-spin'/> : item.count}</span>
                <button aria-label='increase' onClick={()=>updateCartItemCount(item.product._id, item.count +1)} className='size-8 rounded-lg hover:bg-accent border'>
                  +
                </button>
              </div>
              <button onClick={()=> removeCartItem(item.product.id)} disabled={removingId == item.product.id} aria-label='remove' className='text-destructive hover:underline text-sm cursor-pointer flex gap-1 items-center'>
                {removingId == item.product.id && <Loader2 className='animate-spin size-3'/>}Remove</button>
            </div>
          </div>
        </div>)}
      </div>
      <div className="lg:col-span-1 sticky top-18">
        <div className='rounded-xl border p-5 shadow-sm'>
          <h2 className='text-lg font-semibold'>Order Summary</h2>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className='text-sm text-muted-foreground'>Subtotal ({cartData?.numOfCartItems} items)</span>
              <span className='font-semibold'>{formatCurrency(cartData?.data.totalCartPrice!)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className='text-sm text-muted-foreground'>Shipping</span>
              <span className='text-emerald-600 font-medium'>Free</span>
              </div>
          </div>
          <div className="my-4 border-t">
            <div className="flex items-center justify-between">
              <span className='text-base font-semibold'>Total</span>
              <span className='text-base font-bold'>{formatCurrency(cartData?.data.totalCartPrice!)}</span>
            </div>
          <Checkout cartId={cartData?.cartId}/>
            <button className='w-full mt-3 h-11 rounded-xl border hover:bg-accent'>
            Continue Shopping
            </button>
          </div>
        </div>
        <Button onClick={clearCart} variant={'outline'} className='mt-2 text-destructive hover:text-destructive ms-auto flex cursor-pointer'>{isClearing?  <Loader2 className='animate-spin'/> : <Trash/>}Clear Cart</Button>
      </div>
    </div>
  </div>
  : <div className='min-h-[60vh] flex justify-center items-center flex-col'>
    <h2 className='text-2xl mb-3'>Your Cart Is Empty</h2>
    <Link href={"/products"}>
    <Button className='cursor-pointer'>Add ones</Button>
    </Link>
    </div>}
  </>
}
