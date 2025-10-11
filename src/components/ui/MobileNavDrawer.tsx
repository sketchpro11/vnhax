"use client";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import {
  Menu,
  X,
  Grid3x3,
  GraduationCap,
  Lock,
  BookOpen,
  ChevronUp,
  ChevronRight,
  FileText,
  Bell,
  LogIn,
  UserPlus,
  Moon,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

export const MobileNavDrawer = () => {
  const [open, setOpen] = useState(false);
  const [legalExpanded, setLegalExpanded] = useState(true);
  const { theme, setTheme } = useTheme();

  const NavItem = ({
    icon: Icon,
    label,
    badge,
    rightElement,
    subItems,
    expanded,
    onToggle,
  }: {
    icon: any;
    label: string;
    badge?: number;
    rightElement?: React.ReactNode;
    subItems?: { label: string; hasArrow?: boolean }[];
    expanded?: boolean;
    onToggle?: () => void;
  }) => (
    <div>
      <button
        onClick={onToggle}
        className={cn(
          "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
          "hover:bg-drawer-hover text-drawer-item-muted hover:text-drawer-item active:scale-[0.98]"
        )}
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
        <span className="flex-1 text-left font-medium">{label}</span>
        {badge !== undefined && (
          <span className="px-2.5 py-0.5 bg-gradient-to-r from-badge-orange to-badge-yellow text-white text-xs font-bold rounded-full shadow-sm">
            {badge}
          </span>
        )}
        {rightElement}
        {subItems && (
          <ChevronUp
            className={cn(
              "w-4 h-4 transition-transform duration-200",
              !expanded && "rotate-180"
            )}
          />
        )}
      </button>
      {subItems && expanded && (
        <div className="mt-1 ml-8 space-y-0.5">
          {subItems.map((item, idx) => (
            <button
              key={idx}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm text-drawer-item-muted hover:text-drawer-item hover:bg-drawer-hover transition-all duration-200"
            >
              <span>{item.label}</span>
              {item.hasArrow && <ChevronRight className="w-4 h-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="fixed top-4 left-4 z-50 bg-primary hover:bg-primary/90 border-0 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 md:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-[300px] p-0 bg-drawer-bg border-drawer-divider flex flex-col shadow-2xl"
      >
        {/* Header with User Profile */}
        <div className="p-5 pb-4">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="w-14 h-14 border-2 border-primary/20 shadow-md">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=vnhax" />
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">VN</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-drawer-bg" />
              </div>
              <div>
                <p className="text-xs text-drawer-item-muted font-medium">Hello 👋</p>
                <p className="text-xl font-bold text-drawer-item bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  VNHAX
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              className="h-9 w-9 rounded-full hover:bg-drawer-hover text-drawer-item-muted hover:text-drawer-item transition-all duration-200"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-drawer-divider to-transparent" />
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 space-y-1 scrollbar-thin">
          <NavItem icon={Grid3x3} label="Products" />
          <NavItem icon={GraduationCap} label="Courses" badge={3} />
          <NavItem icon={Lock} label="Free Tools" />

          <div className="py-2">
            <div className="h-px bg-gradient-to-r from-transparent via-drawer-divider to-transparent mx-2" />
          </div>

          <NavItem
            icon={BookOpen}
            label="Legal"
            expanded={legalExpanded}
            onToggle={() => setLegalExpanded(!legalExpanded)}
            subItems={[
              { label: "About Us" },
              { label: "Contact Us", hasArrow: true },
              { label: "Privacy Policy" },
              { label: "Disclaimer" },
            ]}
          />
          <NavItem icon={FileText} label="Components" />
          <NavItem icon={Bell} label="Notifications" badge={8} />

          <div className="py-3">
            <div className="h-px bg-gradient-to-r from-transparent via-drawer-divider to-transparent mx-2" />
          </div>

          {/* Theme Toggle */}
          <div className="px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === "dark" ? (
                  <Moon className="w-5 h-5 text-drawer-item-muted" />
                ) : (
                  <Sun className="w-5 h-5 text-drawer-item-muted" />
                )}
                <span className="text-drawer-item-muted font-medium">
                  {theme === "dark" ? "Dark Mode" : "Light Mode"}
                </span>
              </div>
              <Switch
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                className="data-[state=checked]:bg-primary"
              />
            </div>
          </div>
        </div>

        {/* Auth Buttons */}
        <div className="p-5 pt-3 space-y-2 border-t border-drawer-divider bg-drawer-bg">
          <Button 
            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            size="lg"
          >
            <LogIn className="w-4 h-4 mr-2" />
            Login
          </Button>
          <Button 
            variant="outline"
            className="w-full border-2 border-primary/20 hover:bg-primary/5 text-drawer-item font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            size="lg"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Sign Up
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};
