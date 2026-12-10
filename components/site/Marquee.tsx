import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
}

function MarqueeGroup({ items, itemClassName }: { items: string[]; itemClassName?: string }) {
  return (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className={cn("flex shrink-0 items-center gap-10 px-5", itemClassName)}>
          <span>{item}</span>
          <span aria-hidden className="h-2 w-2 rounded-full bg-ember" />
        </span>
      ))}
    </div>
  );
}

export function Marquee({ items, reverse = false, className, itemClassName }: MarqueeProps) {
  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)}>
      <div className={cn("flex w-max animate-marquee", reverse && "[animation-direction:reverse]")}>
        <MarqueeGroup items={items} itemClassName={itemClassName} />
        <div aria-hidden className="flex">
          <MarqueeGroup items={items} itemClassName={itemClassName} />
        </div>
      </div>
    </div>
  );
}
