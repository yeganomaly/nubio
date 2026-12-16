import {
  BookOpen,
  Headset,
  MessagesSquare,
  PenLine,
  ServerCog,
  Share2,
  ShoppingBag,
  Sparkles,
  Telescope,
  Wand2,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  workflow: Workflow,
  pen: PenLine,
  share: Share2,
  bag: ShoppingBag,
  messages: MessagesSquare,
  book: BookOpen,
  wand: Wand2,
  headset: Headset,
  sparkles: Sparkles,
  telescope: Telescope,
  server: ServerCog,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Wand2;
  return <Icon className={className} strokeWidth={2.2} aria-hidden="true" />;
}

export const brandIconMap = ICONS;
