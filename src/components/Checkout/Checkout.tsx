import React, { useRef } from 'react'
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
import { Button } from '../ui/button'
export default function Checkout({cartId}: {cartId?: string}) {
    const detailsInput = useRef <HTMLInputElement | null>(null);
    const cityInput = useRef <HTMLInputElement | null>(null);
    const phoneInput = useRef <HTMLInputElement | null>(null);
    async function checkoutSession() {
        const shippingAddress = {
          details : detailsInput.current?.value,
          city : cityInput.current?.value,
          phone : phoneInput.current?.value,
        }
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`, {
          method: 'POST',
          body: JSON.stringify({shippingAddress}),
           headers: {
              token:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODY1YmQ2NDA5YTQ0MzA0MTkxNzU5NiIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzYwMjE2NTAwLCJleHAiOjE3Njc5OTI1MDB9.fEA-zbfNrb8-By46X5uA3KCaVY1HzWZMMl9QjvvSv-o',
              
              'Content-Type': 'application/json'
            },
        })
        const data = await response.json();
        if(data.status == 'success') {
          window.location.href = data.session.url
        }
      }
  return <>
            <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className='cursor-pointer w-full'>Proceed to Checkout</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Shipping Address</DialogTitle>
            <DialogDescription>
             Please Add Shipping Address
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="city">City</Label>
              <Input ref={cityInput} id="city" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="details">Details</Label>
              <Input ref={detailsInput} id="details" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="phone">Phone</Label>
              <Input ref={phoneInput} id="phone" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Cash</Button>
            <Button onClick={checkoutSession} className='cursor-pointer' type="submit">Visa</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  </>
}
