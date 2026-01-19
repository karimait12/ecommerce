import { div } from "motion/react-client";
import Link from "next/link";

export default function Setgg() {
    return (
        <div className="flex flex-col overflow-x-auto">
            <div className="flex bg-[#ddead1] relative py-6 rounded-md m-4">
            <div className="flex flex-col">
                <h2 className="text-black mx-3">Big sale Products</h2>
                <h1 className="text-black text-xl font-mono font-bold mx-3">Plants<br></br> For Interior</h1>
                <Link href='' className="text-black text-[12px] font-bold mx-3 mt-4 underline">SHOP NOW</Link>
            </div>
            <img src="/images/plant_cut_4.png" className="absolute right-0 bottom-0 size-35" alt="" />
            </div>
            <div className="flex bg-[#ddead1] relative py-6 rounded-md m-4">
            <div className="flex flex-col">
                <h2 className="text-black mx-3">Big sale Products</h2>
                <h1 className="text-black text-xl font-mono font-bold mx-3">Plants<br></br> For Interior</h1>
                <Link href='' className="text-black text-[12px] font-bold mx-3 mt-4 underline">SHOP NOW</Link>
            </div>
            <img src="/images/plant_cut_3.png" className="absolute right-0 bottom-0 h-40" alt="" />
            </div>
        </div>
    );
}