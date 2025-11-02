"use client";

import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-white text-black hover:bg-white/90 hover:shadow-[0_15px_40px_-20px_rgba(255,255,255,0.6)]",
        ghost:
          "bg-transparent text-foreground border border-white/10 hover:border-white/30 hover:bg-white/5",
        gradient:
          "bg-[radial-gradient(circle_at_top,#ffffff_0%,rgba(255,255,255,0.1)_60%,rgba(255,255,255,0)_100%)] text-foreground border border-white/10 hover:border-white/20"
      },
      size: {
        default: "h-11 px-6 text-sm font-medium",
        lg: "h-14 px-8 text-base font-semibold",
        icon: "h-10 w-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

const Button = forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
