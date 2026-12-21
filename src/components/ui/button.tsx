import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

const buttonStyles = cva(
  "inline-flex shrink-0 items-center justify-center rounded-control font-bold whitespace-nowrap transition-[background-color,scale] duration-200 select-none active:scale-95 disabled:pointer-events-none disabled:opacity-50 aria-disabled:cursor-default aria-disabled:opacity-50 contrast-more:inset-ring-2 contrast-more:inset-ring-white/75 forced-colors:border [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        quiet: "bg-white/14 hover:bg-white/24 aria-disabled:hover:bg-white/14",
        link: "text-link rounded-sm font-semibold contrast-more:inset-ring-0 forced-colors:border-0",
      },
      size: {
        default: "min-h-13 gap-2.5 px-6 [&_svg:not([class*='size-'])]:size-5",
        text: "gap-1.5 py-0.5 [&_svg:not([class*='size-'])]:size-4",
        icon: "size-[46px] [&_svg:not([class*='size-'])]:size-[20px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export function buttonVariants(options?: Parameters<typeof buttonStyles>[0]) {
  return cn(buttonStyles(options));
}

export function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonStyles>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
