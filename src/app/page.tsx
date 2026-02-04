import React from 'react';

// --- Product Data ---
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

const PRODUCTS: Product[] = [
  { id: 1, name: "Executive Briefcase", price: 450, category: "Leather", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600" },
  { id: 2, name: "Midnight Chronograph", price: 299, category: "Watches", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600" },
  { id: 3, name: "Professional Portfolio", price: 120, category: "Accessories", image: "https://images.unsplash.com/photo-1512446813985-4603fc81e280?w=600" },
  { id: 4, name: "Elite Fountain Pen", price: 85, category: "Writing", image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600" },
];

// --- Main Component ---
export default function EliteEcommerce() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center shadow-md">
        <div className="bg-[#ff6b6b] text-white px-4 py-1 font-black text-xl cursor-pointer tracking-tighter">ELITE</div>

        {/* Navigation Boxes */}
        <div className="hidden md:flex gap-4">
          {['Home', 'Shop', 'About', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="px-6 py-2 bg-gray-100 hover:bg-[#ff6b6b] hover:text-white transition rounded-lg font-bold uppercase tracking-wide shadow-md text-sm text-gray-700 text-center"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button className="text-xl">🔍</button>
          <div className="relative cursor-pointer">
            <span className="text-2xl">🛒</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-[90vh] flex items-center justify-center bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600" 
          className="absolute w-full h-full object-cover opacity-40 blur-sm"
          alt="Hero Background"
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-white text-5xl md:text-7xl font-black mb-6 tracking-tight uppercase leading-tight">
            Elevate Your <span className="text-[#f9d342]">Style</span> <br /> 
            with Our 2026 Collection
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium">
            Discover premium accessories crafted for modern professionals. Luxury meets functionality.
          </p>
          <a 
            href="#shop"
            className="inline-block bg-[#f9d342] text-black px-12 py-4 rounded-full font-bold text-sm uppercase tracking-widest shadow-lg hover:bg-[#ffdd59] hover:scale-105 transition-all duration-300"
          >
            Shop Now
          </a>
        </div>

        {/* Decorative Pick Elements */}
        <div className="absolute top-10 left-10 w-12 h-12 bg-[#ff6b81] rounded-full mix-blend-multiply animate-pulse opacity-70"></div>
        <div className="absolute bottom-20 right-20 w-20 h-20 bg-[#1dd1a1] rounded-full mix-blend-multiply animate-bounce opacity-60"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-[#54a0ff] rounded-full mix-blend-multiply animate-spin-slow opacity-50"></div>
      </section>

      {/* Product Grid Section */}
      <section id="shop" className="py-24 px-6 max-w-7xl mx-auto bg-gray-50 rounded-3xl shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Featured Picks</h2>
            <p className="text-gray-500 mt-2 font-medium">Handpicked premium essentials just for you.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-gray-100 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition">All Items</button>
            <button className="px-4 py-2 bg-gray-100 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition">Latest</button>
            <button className="px-4 py-2 bg-gray-100 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition">Pick of the Week</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
              <div className="relative h-75 overflow-hidden rounded-3xl">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-25 transition-all duration-500 rounded-3xl"></div>
                {/* Pick Badge */}
                {product.price === 120 && (
                  <div className="absolute top-3 left-3 bg-[#f9d342] text-black font-bold text-xs px-2 py-1 rounded shadow-lg uppercase">Pick</div>
                )}
              </div>
              <div className="p-4 bg-white">
                <p className="text-[10px] text-[#f9d342] font-bold uppercase tracking-widest mb-1">{product.category}</p>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{product.name}</h3>
                <p className="text-gray-500 font-medium mb-3">${product.price}</p>
                <button className="w-full py-2 bg-[#f9d342] text-black font-bold uppercase text-xs rounded-xl shadow hover:bg-[#ffdd59] hover:scale-105 transition-all duration-300">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="pt-32 pb-20 px-6 max-w-4xl mx-auto text-center bg-linear-to-r from-gray-100 via-gray-50 to-gray-100 rounded-3xl shadow-xl">
        <h2 className="text-5xl font-black mb-8 italic text-[#ff6b6b]">Our Heritage</h2>
        <p className="text-xl text-gray-600 leading-relaxed font-medium">
          Since 2026, ELITE has been at the forefront of professional lifestyle design. 
          Every piece in our collection is a blend of traditional craftsmanship and modern utility.
        </p>
        <div className="mt-12 grid grid-cols-3 gap-4 italic font-bold text-gray-400 uppercase text-[10px] tracking-[0.3em]">
          <div>Quality First</div>
          <div>Modern Design</div>
          <div>Global Shipping</div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="pt-32 pb-20 px-6 max-w-2xl mx-auto bg-linear-to-r from-gray-50 via-gray-100 to-gray-50 rounded-3xl shadow-xl">
        <h2 className="text-4xl font-black mb-10 text-center text-[#ff6b6b]">Connect With Us</h2>
        <div className="space-y-6">
          <div className="flex flex-col">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
            <input type="text" className="border-b-2 border-gray-100 py-3 outline-none focus:border-[#ff6b6b] transition" placeholder="John Doe" />
          </div>
          <div className="flex flex-col">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
            <input type="email" className="border-b-2 border-gray-100 py-3 outline-none focus:border-[#ff6b6b] transition" placeholder="john@example.com" />
          </div>
          <div className="flex flex-col">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Message</label>
            <textarea rows={4} className="border-b-2 border-gray-100 py-3 outline-none focus:border-[#ff6b6b] transition" placeholder="How can we help?"></textarea>
          </div>
          <button className="w-full bg-[#ff6b6b] text-white py-5 font-black uppercase tracking-[0.2em] hover:bg-[#ff8787] transition shadow-xl rounded-xl">Send Inquiry</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-16 px-6 border-t border-gray-100 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-black tracking-tighter">ELITE.</div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">© 2026 Premium Collection. All rights reserved.</p>
          <div className="flex gap-6 text-sm font-bold">
            <span className="cursor-pointer hover:text-[#ff6b6b]">Instagram</span>
            <span className="cursor-pointer hover:text-[#ff6b6b]">LinkedIn</span>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50 bg-[#00c853] w-14 h-14 rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 transition active:scale-95">
        <span className="text-white text-2xl">💬</span>
      </div>
    </div>
  );
}
