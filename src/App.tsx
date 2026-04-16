/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  ShoppingCart, 
  Flame, 
  Star, 
  Plus, 
  Gamepad2, 
  ToyBrick, 
  Rabbit,
  ChevronRight
} from "lucide-react";

// --- Types & Constants ---

type ViewType = "figures" | "plushies" | "games";

const THEME = {
  primary: "#ba0015",
  black: "#2d2f2f",
  white: "#f6f6f6",
};

// --- Mock Data ---

const FIGURES = [
  {
    id: 1,
    name: "Classic Katana DP",
    price: 24.99,
    tag: "NEW",
    image: "https://lh3.googleusercontent.com/aida/ADBb0ugmbVQCw5ABz0IqcnH43aXH1CeFWVr3Mg7UgJwLgoK8sURrx-xc-ZdxJGxp3FDxUDRkguJzOwZ9ahBCERoBI57gSPnIyco6GahrrkU3RAYyZnUyKQlhe3Vs3tNUqtateqNyZVvi_HtzB5d0IyEdi-DYC9k_T5gYrkDJEL_NaA_0DV3olGwk7-rK_IFkfWD0M8EdE8_l3Mjn2sRl4OeYo9GNgfDvQ_5_EPXhrLuKUVnxl2AOZuUy6KCc9gpXEW2uT-ym_hYrqZioWQ"
  },
  {
    id: 2,
    name: "Super Cuddly Merc",
    price: 18.50,
    tag: "HOT",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWsru8hUQe9A4aFWDsYYXJ7uYAOvgULCGiAHyL62qGv-JOa4GhY1XoRjv7zvURgZ_K64OJtTz4jMogFDNu2155Q-7nOiSdECtZhdxQGVI-SSKZUfP_vX72vq4D9s3Gaa29ExQW_VqyAMFrOqDJFaI8mOcRPNk7ChxEFP1PmGmJDnGQ_tvXVoBeyIYjBKOPD_xFV8jAprXOp45jKfKWKHZ5s78I9fCAYBdn087mV_K1uxACM0fu-HvfPraAMA20AIYvz1TMjaq5ucDk"
  }
];

const PLUSHIES = [
  {
    id: 3,
    name: "Merc-Mallow",
    price: 19.99,
    tag: "POPULAR",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtva94lpddofjA8d-lB9-u37VQoNBzqi5t2Zw_7prdWQI8lWO2yLCW0jWTXZWD74O6dK_zWssURdaUztfBi50D98GVQd_bTnDwdJLG53AeHpE9K-LFE4vHUL2h3esnD5rLFj_4CJJG93obcY62rEXu6Y7HUD8eiovvl8SY-_tniu0tojkEJzUybZv_GI8qFdsjcj8ElKjEToQs2QTU3nEfalD0xghpGkf1PkSQubSwvvK6p0D9l5p4mlUaVGksYmJ32OGtwiyrMee9"
  },
  {
    id: 4,
    name: "Kidpool Mini",
    price: 12.99,
    tag: "AGES 3+",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRO71l5dCz4aK0SqocOOG9cjFhO5LGI9jblT3G8oMtZUTevnwBJVbvLmk_kyJ3cesjyT7tbXshPn9gt8zzdOqM24gV74C5izdFoRHTtp5QQORWMIv7nBMvcvahHupgO8bFQAowycq72p4XfnDZRt_Krevafk8Pt-DFWozeZBWaxLtJEsfCgAwb-jSffPseQc3jDpXdvTny_Iydzx7xTzhFdnMt6MQSTy5TVRKnFReB2AbKsXky6bP108ZXu0ssiFLPsOisrxJ_1jqn"
  }
];

// --- Subcomponents ---

const Header = () => (
  <header className="fixed top-0 w-full z-[100] bg-surface shadow-md">
    <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
      <div className="flex items-center gap-3 active:scale-95 transition-transform cursor-pointer">
        <img 
          alt="Deadpool character logo" 
          className="w-10 h-10 rounded-full bg-primary p-0.5 border-2 border-black" 
          src="https://lh3.googleusercontent.com/aida/ADBb0ug806UvvjH9oQhWhANTXnfmfwYO2s_qfyRudFfKVOYgjQZyHZDCKiWY0TROCN5bOrbwT9cGh33QWI6gvLYyo1UW9q4m47g6StfBXjF_TkwB7UfDslqFQw75aHNdudXfv3KrUDjj6sqWqgJLrkf34qJAUzCou4in7N44BtkEoAueq0ioUsmKyzokvAS81rasYzHbloS-ohROc0dCVn5Z_l18-HafZ7luQnTiB3Oya5aqfnxrQkSmQtzHKTDlIrz-ypvC7zqRy6ozCkw"
          referrerPolicy="no-referrer"
        />
        <h1 className="font-headline font-black tracking-tighter uppercase text-3xl italic text-primary drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          KAPOW! TOYS
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-on-surface hover:scale-110 transition-transform">
          <Search size={24} />
        </button>
        <button className="text-primary hover:scale-110 hover:rotate-3 transition-transform relative">
          <ShoppingCart size={30} />
          <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full border border-white font-bold">3</span>
        </button>
      </div>
    </div>
  </header>
);

const Navbar = ({ active, setView }: { active: ViewType, setView: (v: ViewType) => void }) => {
  const tabs = [
    { id: "figures" as ViewType, label: "Figures", icon: ToyBrick },
    { id: "plushies" as ViewType, label: "Plushies", icon: Rabbit },
    { id: "games" as ViewType, label: "Games", icon: Gamepad2 },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-[100] rounded-t-[32px] border-t-2 border-primary/10 bg-white/80 backdrop-blur-md shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
      <div className="flex justify-around items-end px-4 pb-6 pt-2 h-20">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={`flex flex-col items-center justify-center px-4 py-2 transition-all duration-300 relative ${
                isActive ? "text-white -translate-y-2" : "text-secondary"
              }`}
            >
              {isActive && (
                <motion.div 
                  layoutId="nav-bg"
                  className="absolute inset-0 bg-primary rounded-full shadow-[0_10px_20px_rgba(186,0,21,0.4)] scale-110"
                />
              )}
              <Icon size={24} className="mb-1 relative z-10" />
              <span className="font-label font-bold text-[10px] uppercase tracking-widest relative z-10">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

const ProductCard = ({ product, isCompact = false }: { product: any, isCompact?: boolean, key?: any }) => (
  <div className="bg-surface-container-lowest rounded-xl p-4 border-b-2 border-outline-variant hover:border-primary transition-colors flex flex-col group h-full">
    <div className={`bg-surface-container rounded-lg mb-4 overflow-hidden relative ${isCompact ? 'aspect-square h-24' : 'aspect-square'}`}>
      <img 
        alt={product.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        src={product.image}
        referrerPolicy="no-referrer"
      />
      {product.tag && (
        <div className={`absolute top-2 left-2 font-label font-bold text-[10px] px-2 py-0.5 rounded shadow-sm ${
          product.tag === 'NEW' ? 'bg-on-background text-white' : 'bg-primary text-white'
        }`}>
          {product.tag}
        </div>
      )}
    </div>
    <h5 className="font-body font-bold text-on-background leading-tight mb-1 line-clamp-2">
      {product.name}
    </h5>
    <div className="mt-auto flex flex-col gap-3">
      <span className="font-headline font-black text-primary text-xl">
        ${product.price.toFixed(2)}
      </span>
      <button className="w-full bg-secondary-container text-on-secondary-container font-label font-bold text-[10px] py-2 rounded-lg uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-2">
        <Plus size={14} /> Add to Bag
      </button>
    </div>
  </div>
);

// --- View Components ---

const FiguresView = ({ onExplore }: { onExplore: () => void, key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 20 }}
    className="px-6 py-8"
  >
    {/* Hero Section */}
    <div className="relative bg-surface-container-lowest rounded-xl p-8 border-b-4 border-r-4 border-on-background shadow-[12px_12px_0px_rgba(0,0,0,0.1)] mb-4">
      <div className="flex flex-col items-center">
        <div className="relative w-full aspect-square mb-6">
          <div className="absolute top-0 right-0 bg-tertiary-container text-on-tertiary-container px-4 py-1 rounded-full font-label font-bold text-xs uppercase tracking-widest -rotate-6 z-20 shadow-sm">
            Limited Edition!
          </div>
          <img 
            alt="Cute Mini Deadpool" 
            className="w-full h-full object-contain hover:scale-110 transition-all duration-300" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC63cRBh1LK5yPM-tds8DFbbFy83StfjADkpfu6kao9_kfbBQUCjSeePDc_W4UNcb6L0SmtdYvI_12kbdQR45eKElwcLuyIGb2toCKiR4yqZlOQ4gODCInbq7stdeaA6ZB_Qypn0dWqHjk919Ja25mLE12oVjQjgW0EQuKnyIcnZCzjaj2bHrvFgt3646ipR3EUaS6643Ey--8EZMtOjlXo2vH1qAWHa-843YREHWfeWU5g9MnMbujQWoVwcNMfsw3f9rOPl94nT8fH"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="text-center">
          <h2 className="font-headline text-5xl font-black text-primary leading-tight -rotate-1 mb-4 uppercase tracking-tighter">
            Unleash the <span className="bg-primary text-on-primary px-2 inline-block">Hero</span> Within!
          </h2>
          <p className="font-body text-secondary mb-8 text-lg font-medium">
            Maximum effort, minimum size. The Merc with a Mouth just got cuter.
          </p>
          <button 
            onClick={onExplore}
            className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-bold text-xl px-10 py-4 rounded-xl shadow-[0_10px_20px_rgba(186,0,21,0.3)] hover:scale-105 active:scale-95 transition-all uppercase tracking-tight"
          >
            Explore Plushies
          </button>
        </div>
      </div>
    </div>
    
    <div className="relative -mt-8 -left-2 inline-block bg-on-background text-surface px-6 py-2 font-headline font-black italic text-2xl uppercase skew-x-12 z-10 shadow-lg">
      BANG!
    </div>

    {/* Merc Deals */}
    <section className="mt-12">
      <div className="flex items-center gap-2 mb-6">
        <Flame className="text-primary fill-primary" />
        <h3 className="font-headline font-black text-3xl uppercase italic tracking-tighter">Merc Deals</h3>
      </div>
      <div className="relative bg-primary overflow-hidden rounded-xl p-6 flex items-center justify-between group">
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Percent size={120} className="rotate-12" />
        </div>
        <div className="relative z-10">
          <p className="font-label text-white/80 font-bold uppercase tracking-widest text-xs mb-1">Chimichanga Special</p>
          <h4 className="font-headline text-white font-black text-4xl uppercase leading-none mb-2">40% OFF</h4>
          <p className="font-body text-white font-medium">On all plushies this week!</p>
        </div>
        <div className="relative z-10">
          <button 
            onClick={onExplore}
            className="bg-surface text-primary font-headline font-black px-4 py-2 rounded-lg hover:bg-surface-container-lowest transition-colors whitespace-nowrap"
          >
            GRAB IT!
          </button>
        </div>
      </div>
    </section>

    {/* Top Missions */}
    <section className="mt-12 pb-12">
      <div className="flex justify-between items-end mb-6">
        <div>
          <span className="font-label text-tertiary font-bold uppercase tracking-[0.2em] text-[10px]">Recommended For You</span>
          <h3 className="font-headline font-black text-3xl uppercase italic tracking-tighter">Top Missions</h3>
        </div>
        <button className="text-secondary font-label font-bold text-xs uppercase hover:text-primary underline underline-offset-4 decoration-2">See All</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {FIGURES.map(item => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  </motion.div>
);

const PlushiesView = ({ onNext }: { onNext: () => void, key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="px-6 py-8"
  >
    <div className="flex flex-col gap-2 mb-8">
      <span className="font-label text-primary font-bold uppercase tracking-[0.2em] text-[10px]">Premium Collection</span>
      <h2 className="font-headline text-5xl italic uppercase text-on-background tracking-tighter leading-none comic-slant">
        Soft & <span className="text-primary underline decoration-4 decoration-secondary-container">Snarky</span>
      </h2>
      <p className="mt-4 text-sm text-secondary font-medium leading-relaxed max-w-xs">
        Who said mercenaries can't be cuddly? High-quality plushies with Maximum Effort™.
      </p>
    </div>

    <div className="space-y-6">
      {/* Featured Plush */}
      <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg border border-outline-variant/10">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <span className="bg-tertiary-container text-on-tertiary-container font-label font-bold px-3 py-1 rounded-full text-[10px] uppercase tracking-widest">Limited Edition</span>
            <div className="flex items-center gap-1 text-tertiary">
              <Star size={14} className="fill-tertiary" />
              <span className="text-xs font-bold">4.9</span>
            </div>
          </div>
          <h3 className="font-headline text-2xl italic uppercase mb-2">Cuddlepool Deluxe</h3>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-2xl font-headline italic text-primary font-black">$34.99</span>
            <span className="text-secondary line-through text-xs font-bold">$49.99</span>
          </div>
          <img 
            alt="Deluxe Plush" 
            className="w-full h-48 object-contain mb-6 hover:scale-110 transition-transform duration-500" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA33eWP9D5SekJPyzTl9FybqQR3PuNrKAF577PrH2j7VDsHFXYJf4LVroiDKiYMuqYMZjkCfgt1AQXwxkZ83arQzpNY_7QE9jbbkVn2pxZzHvqRd8TSUBpuds5NUgGC7O3F_LSeTA5gFHKVleTGXfrc_CgFI5uZ47IFh6UPvqs10bhx01vnUf8wf35eJOywXCUnkR6E6GydlRC8Z0Kc85lz6qLCbrYb4juPB1v7ozw9H9gK_iAChnfn70UrV3T9DwmfXMSfNEsOjO_4"
            referrerPolicy="no-referrer"
          />
          <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-headline italic uppercase tracking-wider text-lg shadow-lg active:scale-95 transition-all">
            Add to Bag
          </button>
        </div>
      </div>

      {/* Bento Style Grid for Plushies */}
      <div className="grid grid-cols-2 gap-4">
        {PLUSHIES.map(item => (
          <div key={item.id} className="bg-surface-container-low rounded-2xl p-4 flex flex-col hover:bg-surface-container active:scale-[0.98] transition-all">
            <div className="bg-primary text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm self-start mb-2 rotate-[-3deg] uppercase">
              {item.id === 3 ? "POPULAR" : "NEW"}
            </div>
            <h3 className="font-headline text-lg uppercase leading-none mb-4">{item.name}</h3>
            <img 
              alt={item.name} 
              className="w-full h-24 object-contain mb-4" 
              src={item.image}
              referrerPolicy="no-referrer"
            />
            <div className="mt-auto flex justify-between items-center">
              <span className="text-lg font-headline italic font-black">${item.price.toFixed(2)}</span>
              <button className="w-8 h-8 bg-on-background text-surface rounded-sm flex items-center justify-center">
                <Plus size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-8 pb-12">
        <button 
          onClick={onNext}
          className="bg-on-background text-surface px-8 py-3 rounded-full font-headline font-black uppercase italic tracking-tighter hover:bg-primary transition-colors inline-flex items-center gap-2 group"
        >
          Check Out Games <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </motion.div>
);

const GamesView = ({ key }: { key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="relative overflow-hidden pt-8 pb-32 px-6"
  >
    <div className="absolute inset-0 halftone-bg opacity-10 pointer-events-none"></div>
    <div className="relative z-10 comic-skew-reverse mb-8">
      <div className="inline-block bg-tertiary-container text-on-tertiary-container font-label text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
        Exclusive Drop
      </div>
      <h2 className="font-headline text-5xl font-black text-primary uppercase tracking-tighter leading-none mb-4">
        GAME ON, <br/><span className="text-on-background">CHIMICHANGA!</span>
      </h2>
      <p className="font-body text-sm text-secondary mb-6 max-w-[250px]">
        Strategy, chaos, and probably too many explosions.
      </p>
      <img 
        alt="Deadpool Board Game Box" 
        className="w-full h-48 object-cover rounded-2xl shadow-xl rotate-3 mb-8 border-4 border-white/50" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJjRxaqHCKmrFyCIjL7e7ofX04dtDZ6XjJ_v8wkWtUJrOv5zOYq1c2Cph_zCvfO5L5lDI8r-A07farJshdf7Ghpy83EnAN9aVucsbswJ8fY7eTQhCZkkqVtdZXvHLA11tDxqXLY_j-bJEDJexliNADDJsrM7UKpjZHuTPPNr7329mHmcwK9wE87u6N_F75DKaISe-NKghTwmy8NuJlIb5pwdBdkpPDs3dAEBBkGFSF3dLZ9-3Ni5u9zWmDfHcYhXNxo05DsVvI-PqR"
        referrerPolicy="no-referrer"
      />
    </div>

    <div className="grid grid-cols-1 gap-6">
      <div className="bg-surface-container-high rounded-2xl overflow-hidden border-b-4 border-primary shadow-lg group">
        <div className="p-6">
          <div className="overflow-hidden rounded-lg mb-4 h-40">
            <img 
              alt="Puzzle" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnxdwi2HFFwrnH4GdeHHAWYgna43XguY5gd3-7xjpimrPvQZDbFWAX8f3f3ogHNPMshcA0dQppw_DBS9hw-ywUs1oiBvCb6B9EMQd9uW4FluU9iPdzSmlwp44kK_pG-62e4vobGp_qbORCzcDVvhDWrUobJ91gZnYDAIvehziBYGfUvrUSGrUG5-74_BZ1OMFGzV9Yhu0Ai5KrXuFjvhswxsYQOuGSRBNd4JZKk-PPnFSHtCs9oRyYFROclNo0wc29dE4K9tMLSL5F"
              referrerPolicy="no-referrer"
            />
          </div>
          <h3 className="font-headline text-xl font-black text-on-background uppercase mb-2">Maximum Chaos 1k Puzzle</h3>
          <p className="text-secondary font-body text-xs mb-4">Assemble the madness with original cover art.</p>
          <div className="flex items-center justify-between">
            <span className="text-xl font-headline font-black text-primary">$24.99</span>
            <button className="bg-primary text-white p-2 rounded-full hover:scale-110 active:scale-95 transition-transform">
              <ShoppingCart size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Newsletter Speech Bubble */}
      <div className="relative bg-white p-8 rounded-3xl border-2 border-on-background shadow-[8px_8px_0px_rgba(0,0,0,0.1)] mb-12">
        <p className="font-headline text-2xl font-black text-primary leading-tight uppercase mb-6 italic">
          "WANT 20% OFF YOUR FIRST GAME? I WON'T USE YOUR EMAIL TO ORDER PIZZA. PROBABLY."
        </p>
        <div className="flex flex-col gap-3">
          <input 
            className="w-full border-2 border-on-background px-4 py-3 rounded-xl font-label text-xs uppercase focus:border-primary outline-none transition-colors" 
            placeholder="YOUR@AWESOME.EMAIL" 
            type="email" 
          />
          <button className="bg-primary text-white font-headline py-3 rounded-xl font-bold uppercase tracking-widest shadow-lg hover:bg-primary-container transition-colors">
            SUBSCRIBE
          </button>
        </div>
      </div>
    </div>
  </motion.div>
);

// --- Custom Icon ---

const Percent = ({ size, className }: { size: number, className: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="19" y1="5" x2="5" y2="19"></line>
    <circle cx="6.5" cy="6.5" r="2.5"></circle>
    <circle cx="17.5" cy="17.5" r="2.5"></circle>
  </svg>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState<ViewType>("figures");

  return (
    <div className="min-h-screen pb-20 pt-16 selection:bg-primary selection:text-white">
      <Header />
      
      <main className="max-w-screen-md mx-auto">
        <AnimatePresence mode="wait">
          {view === "figures" && (
            <FiguresView key="figures" onExplore={() => setView("plushies")} />
          )}
          {view === "plushies" && (
            <PlushiesView key="plushies" onNext={() => setView("games")} />
          )}
          {view === "games" && (
            <GamesView key="games" />
          )}
        </AnimatePresence>
      </main>

      <Navbar active={view} setView={setView} />
    </div>
  );
}
