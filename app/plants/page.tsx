'use client';

import React, { useState } from 'react';
import { ShoppingCart, Heart, Sun, Sparkles } from 'lucide-react';
import { ChevronDown } from 'lucide-react';

// بيانات المنتج
const product = {
  name: "Susie",
  type: "Snake Plant",
  price: "9.99$",
  images: [
    "/images/Bathroom.jpg", // الصورة 1 (الافتراضية)
    "https://i.ibb.co/cgyY7sr/background.jpg", // الصورة 2 (مجموعة نباتات)
    "/images/Bathroom.jpg", // الصورة 3 (نبات في غرفة)
  ]
};

// مكون لعرض قسم قابل للطي (Accordion Item)
function AccordionItem({ title, children }: { title: string; children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-none">
      <button 
        className="flex justify-between items-center w-full py-4 px-6 text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="text-2xl font-bold text-gray-900 font-serif">{title}</h2>
        <ChevronDown 
          className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} 
        />
      </button>
      <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-4 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="text-gray-600 text-lg leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  // حالة لتحديد الصورة الرئيسية المعروضة حالياً
  const [mainImage, setMainImage] = useState(product.images[0]);

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen flex flex-col font-sans pb-24"> {/* pb-24 لإفساح المجال للشريط السفلي */}
      
      {/* 1. قسم الصورة الرئيسية */}
      <div className="relative w-full aspect-square bg-[#f9f9f9] flex items-center justify-center p-8 transition-opacity duration-300">
        <img 
          src={mainImage} 
          alt={product.name}
          className="max-h-full object-contain mix-blend-multiply"
        />
      </div>

      {/* 2. قسم الصور المصغرة (عند الضغط تتغير الصورة الرئيسية) */}
      <div className="flex justify-between px-4 mt-4 gap-2">
        {product.images.map((img, index) => (
          <button 
            key={index} 
            onClick={() => setMainImage(img)} // تغيير الصورة الرئيسية عند النقر
            className={`w-1/3 aspect-square bg-[#f5f5f5] rounded-sm overflow-hidden border transition-all ${mainImage === img ? 'border-gray-400 opacity-100' : 'border-gray-100 opacity-70 hover:opacity-100'}`}
          >
            <img src={img} alt={`thumbnail ${index + 1}`} className="w-full h-full object-cover mix-blend-multiply" />
          </button>
        ))}
      </div>

      {/* 3. تفاصيل المنتج (الاسم والسعر) */}
      <div className="px-6 mt-8 flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 leading-none font-serif">{product.name}</h1>
          <p className="text-gray-400 text-xl mt-2 font-light">{product.type}</p>
        </div>
        <div className="text-3xl font-medium text-gray-500 font-serif">
          {product.price}
        </div>
      </div>

      {/* 4. أزرار السمات (Best buy, Aesthetic, Needs sun) */}
      <div className="grid grid-cols-3 gap-3 px-4 mt-8">
        <div className="aspect-square border border-gray-100 rounded-2xl flex flex-col items-center justify-center p-2 text-center">
          <ShoppingCart className="w-7 h-7 text-gray-700 mb-2" strokeWidth={1.5} />
          <span className="text-gray-400 text-lg font-light">Best buy</span>
        </div>
        <div className="aspect-square border border-gray-100 rounded-2xl flex flex-col items-center justify-center p-2 text-center">
          <Sparkles className="w-7 h-7 text-gray-700 mb-2" strokeWidth={1.5} />
          <span className="text-gray-400 text-lg font-light">Aesthetic</span>
        </div>
        <div className="aspect-square border border-gray-100 rounded-2xl flex flex-col items-center justify-center p-2 text-center">
          <Sun className="w-7 h-7 text-gray-700 mb-2" strokeWidth={1.5} />
          <span className="text-gray-400 text-lg font-light">Needs sun</span>
        </div>
      </div>

      {/* 5. الأقسام القابلة للطي (Description, How to treat) */}
      <div className="mt-8 bg-[#fcfcfc]">
        <AccordionItem title="Description">
          <p>The Snake Plant (Sansevieria) is a hardy and popular houseplant known for its stiff, upright, sword-like leaves. It's an excellent choice for beginners due to its low maintenance needs.</p>
        </AccordionItem>
        <AccordionItem title="how to treat a Snake Plant">
          <p>Snake plants prefer indirect sunlight but can tolerate low light. Allow the soil to dry out completely between waterings. They are succulent-like and susceptible to root rot if overwatered.</p>
        </AccordionItem>
      </div>

      {/* 6. الشريط السفلي الثابت (زر الإضافة والمفضلة) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 flex items-center justify-between max-w-md mx-auto">
        <button className="flex-grow bg-[#8B9D7D] text-white text-xl font-medium py-4 rounded-xl hover:bg-[#7a8a6e] transition-colors ml-4 mr-6">
          Add to cart
        </button>
        <div className="flex flex-col items-center mr-2">
          <button className="p-1">
            <Heart className="w-7 h-7 text-gray-700" strokeWidth={1.5} />
          </button>
          <span className="text-gray-500 text-sm">12</span>
        </div>
      </div>

    </div>
  );
}