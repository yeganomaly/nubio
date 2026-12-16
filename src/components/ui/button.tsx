import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-transparent bg-clip-padding text-sm font-bold whitespace-nowrap outline-none select-none transition-[background-color,color,border-color,box-shadow,transform] duration-150 ease-[var(--ease-out)] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_4px_0_var(--primary-deep)] hover:bg-[var(--primary-hover)] active:translate-y-[2px] active:shadow-[0_2px_0_var(--primary-deep)]",
        secondary:
          "bg-secondary text-secondary-foreground shadow-[0_4px_0_rgba(20,17,43,0.22)] hover:bg-white active:translate-y-[2px] active:shadow-[0_2px_0_rgba(20,17,43,0.22)]",
        outline:
          "border-border bg-white text-foreground hover:border-primary hover:bg-accent hover:text-accent-foreground",
        ghost:
          "text-foreground hover:bg-accent hover:text-accent-foreground",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "text-primary underline-offset-[6px] hover:underline decoration-[var(--pink)]",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-10 gap-1.5 rounded-lg px-3.5 text-[0.8125rem]",
        lg: "h-13 px-7 text-base",
        icon: "size-11",
        "icon-sm": "size-10 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
