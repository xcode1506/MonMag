import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SaaSCard - adapted from saa-s-template style.
 * Visual only. No hero, no landing navigation, no fake data, no images, no gradients.
 */
export interface SaaSCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

const SaaSCard = React.forwardRef<HTMLDivElement, SaaSCardProps>(
  ({ className, interactive = false, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="card"
      className={cn(
        "vault-panel rounded-3xl border border-border bg-card text-card-foreground shadow-[0_2px_20px_rgba(0,0,0,0.06)]",
        "transition-all duration-200",
        interactive && "hover:-translate-y-0.5 hover:shadow-md focus-within:ring-2 focus-within:ring-ring",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
      {...props}
    />
  ),
);
SaaSCard.displayName = "SaaSCard";

const SaaSCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="card-header" className={cn("flex flex-col gap-1.5 p-6", className)} {...props} />
  ),
);
SaaSCardHeader.displayName = "SaaSCardHeader";

const SaaSCardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} data-slot="card-title" className={cn("font-display text-lg font-semibold leading-none tracking-[-0.02em]", className)} {...props} />
  ),
);
SaaSCardTitle.displayName = "SaaSCardTitle";

const SaaSCardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} data-slot="card-description" className={cn("text-sm text-muted-foreground", className)} {...props} />
  ),
);
SaaSCardDescription.displayName = "SaaSCardDescription";

const SaaSCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="card-content" className={cn("p-6 pt-0", className)} {...props} />,
);
SaaSCardContent.displayName = "SaaSCardContent";

const SaaSCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="card-footer" className={cn("flex items-center p-6 pt-0", className)} {...props} />
  ),
);
SaaSCardFooter.displayName = "SaaSCardFooter";

export { SaaSCard, SaaSCardHeader, SaaSCardTitle, SaaSCardDescription, SaaSCardContent, SaaSCardFooter };