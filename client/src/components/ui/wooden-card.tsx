import React from "react";
import { cn } from "@/lib/utils";
import roughWood from "@assets/generated_images/light_honey_oak_wood_texture.png";
import lightWood from "@assets/generated_images/light_honey_oak_wood_texture.png";

interface WoodenCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "rough" | "smooth";
}

export const WoodenCard = React.forwardRef<HTMLDivElement, WoodenCardProps>(
  ({ className, variant = "smooth", children, ...props }, ref) => {
    const texture = variant === "rough" ? roughWood : lightWood;

    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden rounded-xl shadow-xl transition-all hover:shadow-2xl",
          className
        )}
        style={{
          backgroundImage: `url(${texture})`,
          backgroundSize: "cover",
        }}
        {...props}
      >
        <div className="absolute inset-0 bg-black/10 mix-blend-multiply pointer-events-none" />
        <div className="relative z-10 p-6">
            {children}
        </div>
        {/* Carved border effect */}
        <div className="absolute inset-0 pointer-events-none border-4 border-black/10 rounded-xl" />
        <div className="absolute inset-[2px] pointer-events-none border-2 border-white/10 rounded-[10px]" />
      </div>
    );
  }
);

WoodenCard.displayName = "WoodenCard";
