import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border-2 border-current px-3 py-1 text-xs font-black tracking-wide",
  {
    variants: {
      variant: {
        default: "border-transparent bg-ink text-white",
        outline: "bg-transparent text-current",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
