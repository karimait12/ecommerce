export default function Navbar() {
    return (
        <nav className="flex h-16 items-center justify-between md:px-48 px-5 fixed top-0 w-full z-20 false bg-[] backdrop-blur-md">
            <h1 className="text-3xl font-bold">M</h1>
            <div className="flex gap-8 text-white font-medium">
            <div className="w-11 h-11 border-[0.7px] rounded-full p-3 transition hover:bg-[#ffffff2c] cursor-pointer"><img className="w0" src="/icons/user-icon.svg"/></div>
             <div className="w-11 h-11 border-[0.7px] rounded-full p-3 transition hover:bg-[#ffffff2c] cursor-pointer"><img className="w0" src="/icons/cart-icon.svg"/></div>
   </div> 
   </nav>
    );
}