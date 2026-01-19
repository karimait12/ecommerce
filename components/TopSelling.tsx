import { div } from "motion/react-client"
import Link from "next/link";

export default function TopSelling() {
  return (
    <div>
    <h1 className="text-black text-4xl text-center">Our Products</h1>
    <div className="mt-8 flex flex-col items-center gap-6 overflow-x-auto px-4">
<div>
  <div className="w-64  p-4">
    <img
      src="https://res.cloudinary.com/patch-gardens/image/upload/c_fill,f_auto,h_840,q_auto:good,w_840/v1539776219/products/chlorophytum-comosum-bonnie-1f3b6c.jpg"
      alt="Plant 1"
      className="w-70 rounded-md mb-4"
    />
    <h2 className="text-lg text-black font-semibold mb-2">Aloe Vera</h2>
    <p className="text-gray-600 mb-4">$15.99</p>
    <Link href='/plants' className="flex items-center justify-center text-black border border-black px-4 py-2 w-full rounded-lg hover:bg-green-600 transition">
      Add to Cart
    </Link>
  </div>
    <div className="w-64  p-4">
      <div className="bg-[#F1F1F1] rounded-lg p-4 mb-4">
    <img
      src="/images/plant_cut_3.png"
      alt="Plant 1"
      className="h-48 w-96 object-contain object-center rounded-md"
    />
    </div>
    <h2 className="text-lg text-black font-semibold mb-2">Aloe Vera</h2>
    <p className="text-gray-600 mb-4">$15.99</p>
       <Link href='/plants' className="flex items-center justify-center text-black border border-black px-4 py-2 w-full rounded-lg hover:bg-green-600 transition">
      Add to Cart
    </Link>
  </div>
    <div className="w-64  p-4">
      <div className="bg-[#F1F1F1] rounded-lg p-4 mb-4">
    <img
      src="/images/plant_cut_1.png"
      alt="Plant 1"
      className="h-48 w-96 object-contain object-center rounded-md"
    />
    </div>
    <h2 className="text-lg text-black font-semibold mb-2">Aloe Vera</h2>
    <p className="text-gray-600 mb-4">$15.99</p>
        <Link href='/plants' className="flex items-center justify-center text-black border border-black px-4 py-2 w-full rounded-lg hover:bg-green-600 transition">
      Add to Cart
    </Link>
  </div>
</div>
<div>
 
</div>
    </div>
    </div>
  );
}