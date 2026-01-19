import { div } from "motion/react-client";

export default function Opption() {
    return (
<div className="items-center justify-center px-4">
    <div className="flex items-center my-2 p-4">
        <img src="/icons/icons8-in-transit-50.png" className="" alt="" />
    <div className="items-center px-4">
        <h1 className="text-black font-bold font-mono">Free Delivery</h1>
        <p className="text-gray-500">free shipping the wolrd for all snder $120</p>
    </div>
    </div>

      <div className="flex items-center my-3 p-4">
        <img src="/icons/icons8-in-transit-50.png" className="" alt="" />
    <div className="items-center px-4">
        <h1 className="text-black font-bold font-mono">Safe payment</h1>
        <p className="text-gray-500">free shipping the wolrd for all snder $120</p>
    </div>
    </div>
      <div className="flex items-center my-4 p-4">
        <img src="/icons/icons8-in-transit-50.png" alt="" />
    <div className="items-center px-4">
        <h1 className="text-black font-bold font-mono">Services</h1>
        <p className="text-gray-500">free shipping the wolrd for all snder $120</p>
    </div>
    </div>
</div>
    );
}