import ArticleCard from '../ArticleCard';
import iphoneImage from "@assets/generated_images/iPhone_17_Pro_product_1aacedfa.png";

export default function ArticleCardExample() {
  return (
    <div className="p-8 max-w-md">
      <ArticleCard
        id="1"
        title="iPhone 17 Pro - كن أول من يحصل عليه"
        excerpt="اكتشف أحدث إصدارات آيفون مع تقنيات متطورة وأداء استثنائي. احصل عليه الآن بأقساط سهلة من زين"
        category="أجهزة ذكية"
        image={iphoneImage}
        date="٢ أكتوبر ٢٠٢٥"
        readTime="٥ دقائق"
      />
    </div>
  );
}
