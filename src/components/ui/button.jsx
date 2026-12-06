import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-base font-black transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_5px_0_#25252d] hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_7px_0_#25252d] active:translate-y-1 active:shadow-[0_1px_0_#25252d]",
        outline:
          "border-2 border-ink bg-background text-ink shadow-[3px_3px_0_#25252d] hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#25252d]",
        ghost: "text-ink hover:bg-ink/5",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-10 px-4 text-sm",
        lg: "h-14 px-8 text-lg",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

function Button({ className, variant, size, asChild = false, ...props }) {
  if (asChild) {
    const child = React.Children.only(props.children)
    const { children, ...rest } = props
    return React.cloneElement(child, {
      ...rest,
      ...child.props,
      className: cn(buttonVariants({ variant, size }), className, child.props.className),
    })
  }

  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
