import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

interface ArticleCardProps {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  readTime: string;
  featured?: boolean;
}

export default function ArticleCard({
  id,
  title,
  excerpt,
  category,
  image,
  date,
  readTime,
  featured = false,
}: ArticleCardProps) {
  return (
    <Card
      className={`overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 ${
        featured ? "md:col-span-2" : ""
      }`}
      data-testid={`card-article-${id}`}
    >
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className={`w-full object-cover transition-transform duration-500 hover:scale-105 ${
            featured ? "h-64 md:h-80" : "h-48"
          }`}
        />
        <div className="absolute top-4 right-4">
          <Badge
            variant="secondary"
            className="bg-primary text-primary-foreground"
            data-testid={`badge-category-${id}`}
          >
            {category}
          </Badge>
        </div>
      </div>

      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3
            className={`font-bold leading-tight ${
              featured ? "text-2xl md:text-3xl" : "text-xl"
            }`}
            data-testid={`text-title-${id}`}
          >
            {title}
          </h3>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-muted-foreground leading-relaxed" data-testid={`text-excerpt-${id}`}>
          {excerpt}
        </p>
      </CardContent>

      <CardFooter className="flex justify-between items-center gap-4 flex-wrap">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1" data-testid={`text-date-${id}`}>
            <Calendar className="h-4 w-4" />
            {date}
          </span>
          <span className="flex items-center gap-1" data-testid={`text-readtime-${id}`}>
            <Clock className="h-4 w-4" />
            {readTime}
          </span>
        </div>
        <Link href={`/article/${id}`}>
          <Button variant="ghost" data-testid={`button-read-${id}`}>
            اقرأ المزيد
            <ArrowLeft className="mr-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
