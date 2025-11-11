import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface LogoProps {
  image?: React.ComponentType<{ className?: string }>;
  name: string;
  version?: string;
  badge?: string;
  className?: string;
}

export default function Logo({
  image: Image,
  name,
  version,
  badge,
  className,
}: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {Image && <Image className="h-5 w-auto" />}
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold sm:text-base">{name}</h3>
        {version && (
          <p className="text-muted-foreground text-sm">{version}</p>
        )}
        {badge && (
          <Badge
            variant="outline"
            className="border-yellow-500/30 bg-yellow-500/10 text-yellow-500"
          >
            {badge}
          </Badge>
        )}
      </div>
    </div>
  );
}
