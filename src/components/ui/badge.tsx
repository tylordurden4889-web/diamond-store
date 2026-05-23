import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.15em]",
  {
    variants: {
      variant: {
        default: "bg-foreground text-background",
        outline: "border border-foreground/40 text-foreground",
        sale: "bg-red-600 text-white",
        new: "bg-emerald-700 text-white",
        soft: "bg-secondary text-secondary-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
