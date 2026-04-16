import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function Home() {
  return<>
 <div className="flex flex-col items-center justify-center min-h-screen ">
   <h1 className="text-5xl font-semibold">Welcome to ShopeMart</h1>
  <p className="mt-4 text-muted-foreground">Discover the latest technology, fashion, and lifestyle products. Quality guaranteed with <span className="block text-center"> fast shipping and excellent customer service.</span></p>
 <div className="flex mt-6 gap-2">
   <Button className=" cursor-pointer hover:bg-accent hover:text-black px-6 py-5"><Link href={'/products'}>Shop Now</Link></Button>
  <Button className="cursor-pointer bg-accent text-black hover:bg-black hover:text-white border-black border-2 px-6 py-5"><Link href={'/categories'}>Browse Categories</Link></Button>
 </div>
 </div>
  </>
}
