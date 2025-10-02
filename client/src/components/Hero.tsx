import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import heroImage from "@assets/generated_images/5G_network_hero_banner_b1ded893.png";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: string;
}

export default function Hero({
  title,
  subtitle,
  ctaText,
  ctaLink,
  backgroundImage = heroImage,
}: HeroProps) {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt="Hero background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-background/30" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-center h-full max-w-3xl">
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-l from-primary via-primary to-chart-2 bg-clip-text text-transparent leading-tight"
            data-testid="text-hero-title"
          >
            {title}
          </h1>
          <p
            className="text-lg md:text-xl text-foreground/90 mb-8 leading-relaxed"
            data-testid="text-hero-subtitle"
          >
            {subtitle}
          </p>
          <div className="flex gap-4">
            <Button
              size="lg"
              className="text-lg px-8"
              onClick={() => console.log('CTA clicked:', ctaLink)}
              data-testid="button-hero-cta"
            >
              {ctaText}
              <ArrowLeft className="mr-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 backdrop-blur-sm"
              onClick={() => console.log('Secondary CTA clicked')}
              data-testid="button-hero-secondary"
            >
              اعرف المزيد
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
