import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "tailwind-variants";

export function Input({
  className,
  type,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground focus-visible:border-primary/50 aria-invalid:border-destructive dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 h-9 w-full min-w-0 rounded-md border border-transparent bg-transparent px-2.5 py-1 text-base transition ease-in-out outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  );
}
