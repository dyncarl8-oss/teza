import React from "react";
import { cn } from "@/lib/utils";
import darkWood from "@assets/generated_images/dark_mahogany_wood_texture.png";
import lightWood from "@assets/generated_images/light_honey_oak_wood_texture.png";

interface WoodenButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export const WoodenButton = React.forwardRef<HTMLButtonElement, WoodenButtonProps>(
  ({ className, variant = "dark", size = "md", children, ...props }, ref) => {
    const texture = variant === "dark" ? darkWood : lightWood;
    
    return (
      <button
        ref={ref}
        className={cn(
          "relative isolate inline-flex items-center justify-center overflow-hidden rounded-lg font-display font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-1 hover:shadow-floating active:translate-y-[1px] active:shadow-carved",
          {
            "px-4 py-2 text-sm": size === "sm",
            "px-8 py-3 text-base": size === "md",
            "px-10 py-4 text-xl": size === "lg",
            "text-amber-100": variant === "dark",
            "text-amber-900": variant === "light",
          },
          className
        )}
        style={{
          backgroundImage: `url(${texture})`,
          backgroundSize: "cover",
        }}
        {...props}
      >
        <span className="relative z-10 drop-shadow-md text-embossed">{children}</span>
        {/* Overlay for depth */}
        <div className="absolute inset-0 z-0 bg-black/10 mix-blend-overlay transition-opacity hover:opacity-0" />
        {/* Inner highlight for 3D edge */}
        <div className="absolute inset-0 z-20 rounded-lg ring-1 ring-white/20 inset-ring-1 inset-ring-white/10" />
      </button>
    );
  }
);

WoodenButton.displayName = "WoodenButton";
