"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const Card = forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "glassy rounded-3xl border border-white/5 bg-white/[0.02] p-8 transition-all duration-500 hover:border-white/15 hover:bg-white/[0.06]",
        className
      )}
      {...props}
    />
  );
});

Card.displayName = "Card";

const CardHeader = ({ className, ...props }) => (
  <div
    className={cn("flex flex-col space-y-4 text-foreground/80", className)}
    {...props}
  />
);

const CardTitle = ({ className, ...props }) => (
  <h3
    className={cn(
      "text-xl font-semibold tracking-tight text-foreground",
      className
    )}
    {...props}
  />
);

const CardDescription = ({ className, ...props }) => (
  <p
    className={cn("text-sm leading-relaxed text-foreground/60", className)}
    {...props}
  />
);

const CardContent = ({ className, ...props }) => (
  <div className={cn("mt-4 flex flex-col space-y-3", className)} {...props} />
);

export { Card, CardHeader, CardTitle, CardDescription, CardContent };
