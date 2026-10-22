"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/use-wishlist";
import { toast } from "@/components/ui/toast-notification";
import { cn } from "@/lib/utils";

interface JewelryWishlistHeartProps {
  productId: string;
  className?: string;
}

export function JewelryWishlistHeart({
  productId,
  className,
}: JewelryWishlistHeartProps) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [isLoading, setIsLoading] = useState(false);

  const inWishlist = isInWishlist(productId);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setIsLoading(true);
    try {
      if (inWishlist) {
        const success = await removeFromWishlist(productId);
        if (success) {
          toast.success("Removed from wishlist");
        }
      } else {
        const success = await addToWishlist(productId);
        if (success) {
          toast.success("Added to wishlist");
        }
      }
    } catch {
      toast.error("Failed to update wishlist");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
      aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
      className={cn(
        "absolute top-[8px] right-[8px] z-10 p-0 m-0 border-0 bg-transparent transition-transform duration-200 hover:scale-110 focus:outline-none cursor-pointer",
        className
      )}
    >
      <Heart
        className={cn(
          "h-[16px] w-[16px] transition-colors duration-200",
          inWishlist
            ? "fill-[#EF4444] text-[#EF4444]"
            : "fill-[#BDBDBD] text-[#BDBDBD] hover:fill-[#9E9E9E] hover:text-[#9E9E9E]"
        )}
      />
    </button>
  );
}
