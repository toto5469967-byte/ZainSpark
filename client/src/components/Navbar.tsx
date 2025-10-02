import { Link } from "wouter";
import { Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { name: "الرئيسية", path: "/" },
    { name: "الأجهزة الذكية", path: "/devices" },
    { name: "باقات الإنترنت", path: "/packages" },
    { name: "خدمات الترفيه", path: "/entertainment" },
    { name: "العروض الخاصة", path: "/offers" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/">
              <a className="flex items-center gap-2" data-testid="link-home">
                <div className="text-2xl font-bold bg-gradient-to-l from-primary to-chart-2 bg-clip-text text-transparent">
                  زين الكويت
                </div>
              </a>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {categories.map((category) => (
                <Link key={category.path} href={category.path}>
                  <Button
                    variant="ghost"
                    className="text-sm"
                    data-testid={`link-category-${category.name}`}
                  >
                    {category.name}
                  </Button>
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="ابحث عن المنتجات..."
                className="pr-10 w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search"
              />
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t">
            <div className="pb-4">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="ابحث..."
                  className="pr-10 w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-mobile"
                />
              </div>
            </div>
            {categories.map((category) => (
              <Link key={category.path} href={category.path}>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-right"
                  onClick={() => setIsMenuOpen(false)}
                  data-testid={`link-mobile-${category.name}`}
                >
                  {category.name}
                </Button>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
