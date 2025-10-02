import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface ProductShowcaseProps {
  title: string;
  description: string;
  price: string;
  features: string[];
  image: string;
  imagePosition?: "left" | "right";
  ctaText?: string;
}

export default function ProductShowcase({
  title,
  description,
  price,
  features,
  image,
  imagePosition = "right",
  ctaText = "اشتر الآن",
}: ProductShowcaseProps) {
  const imageElement = (
    <div className="relative">
      <img
        src={image}
        alt={title}
        className="w-full h-auto rounded-lg"
        data-testid="img-product"
      />
    </div>
  );

  const contentElement = (
    <div className="flex flex-col justify-center space-y-6">
      <h2
        className="text-3xl md:text-4xl font-bold leading-tight"
        data-testid="text-product-title"
      >
        {title}
      </h2>
      <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-product-description">
        {description}
      </p>
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li
            key={index}
            className="flex items-start gap-3"
            data-testid={`text-feature-${index}`}
          >
            <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <div className="h-2 w-2 rounded-full bg-primary" />
            </div>
            <span className="text-foreground">{feature}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-6 pt-4">
        <div>
          <p className="text-sm text-muted-foreground">ابتداءً من</p>
          <p className="text-3xl font-bold text-primary" data-testid="text-product-price">
            {price}
          </p>
        </div>
        <Button
          size="lg"
          onClick={() => console.log('Product CTA clicked:', title)}
          data-testid="button-product-cta"
        >
          {ctaText}
          <ArrowLeft className="mr-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {imagePosition === "right" ? (
            <>
              {contentElement}
              {imageElement}
            </>
          ) : (
            <>
              {imageElement}
              {contentElement}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
