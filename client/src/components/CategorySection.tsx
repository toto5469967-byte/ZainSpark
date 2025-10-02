import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface CategoryItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface CategorySectionProps {
  title: string;
  subtitle?: string;
  items: CategoryItem[];
}

export default function CategorySection({
  title,
  subtitle,
  items,
}: CategorySectionProps) {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            data-testid="text-section-title"
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              data-testid="text-section-subtitle"
            >
              {subtitle}
            </p>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className="hover-elevate active-elevate-2 transition-all duration-300"
                data-testid={`card-category-${index}`}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3
                    className="text-xl font-bold mb-3"
                    data-testid={`text-category-title-${index}`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-muted-foreground leading-relaxed"
                    data-testid={`text-category-description-${index}`}
                  >
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
