import { useState } from "react";
import { Link } from "wouter";
import { WoodenButton } from "@/components/ui/wooden-button";
import { Menu, X } from "lucide-react";
import darkWood from "@assets/generated_images/dark_mahogany_wood_texture.png";

export function WoodenNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 shadow-2xl"
      style={{
        backgroundImage: `url(${darkWood})`,
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 bg-black/20" /> {/* Darken slightly */}
      
      <div className="container mx-auto h-full flex items-center justify-between px-4 sm:px-6 relative z-10">
        <Link href="/">
          <a className="text-2xl sm:text-3xl font-display font-bold text-amber-100 tracking-widest text-embossed hover:text-white transition-colors">
            TEZA
          </a>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {["Sanctuary", "Villas", "Experiences", "Dining"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="font-body font-medium text-amber-100/80 hover:text-amber-50 uppercase tracking-widest text-sm transition-colors text-shadow-sm"
            >
              {item}
            </a>
          ))}
          <WoodenButton variant="light" size="sm">
            Book Your Stay
          </WoodenButton>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-amber-100 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-black/95 backdrop-blur-sm shadow-2xl border-t border-amber-900/30">
          <div className="flex flex-col px-4 py-6 space-y-4">
            {["Sanctuary", "Villas", "Experiences", "Dining"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="font-body font-medium text-amber-100 hover:text-amber-50 uppercase tracking-widest text-sm transition-colors py-2 border-b border-amber-900/20"
              >
                {item}
              </a>
            ))}
            <WoodenButton variant="light" size="sm" className="w-full mt-2">
              Book Your Stay
            </WoodenButton>
          </div>
        </div>
      )}
      
      {/* Bottom carved edge */}
      <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-black/40 blur-[2px]" />
    </nav>
  );
}
