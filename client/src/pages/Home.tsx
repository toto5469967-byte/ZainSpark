import Hero from "@/components/Hero";
import ArticleCard from "@/components/ArticleCard";
import ProductShowcase from "@/components/ProductShowcase";
import CategorySection from "@/components/CategorySection";
import { Smartphone, Wifi, Film, Gift, Zap, Shield } from "lucide-react";
import iphoneImage from "@assets/generated_images/iPhone_17_Pro_product_1aacedfa.png";
import galaxyImage from "@assets/generated_images/Galaxy_foldable_phone_product_28507ba4.png";
import macbookImage from "@assets/generated_images/MacBook_Air_workspace_386f6c31.png";
import entertainmentImage from "@assets/generated_images/Entertainment_streaming_lifestyle_b27b4e72.png";
import familyImage from "@assets/generated_images/Arab_family_using_technology_23ad5db1.png";
import heroImage from "@assets/generated_images/5G_network_hero_banner_b1ded893.png";

export default function Home() {
  const articles = [
    {
      id: "1",
      title: "iPhone 17 Pro - كن أول من يحصل عليه مع زين",
      excerpt:
        "اكتشف أحدث إصدارات آيفون مع تقنيات متطورة وأداء استثنائي. احصل عليه الآن بأقساط سهلة تبدأ من ٨.٩ د.ك شهرياً",
      category: "أجهزة ذكية",
      image: iphoneImage,
      date: "٢ أكتوبر ٢٠٢٥",
      readTime: "٥ دقائق",
      featured: true,
    },
    {
      id: "2",
      title: "زين ماكس - فيه كل شي لأنه أقوى شي",
      excerpt:
        "استمتع بملايين الأفلام والمسلسلات والموسيقى والرياضة على أسرع شبكة 5G Advanced في الكويت",
      category: "باقات الإنترنت",
      image: heroImage,
      date: "١ أكتوبر ٢٠٢٥",
      readTime: "٤ دقائق",
    },
    {
      id: "3",
      title: "ترفيه غير محدود مع ويّانا من زين",
      excerpt:
        "احصل على اشتراكات مجانية في شاهد VIP، TOD، ديزني بلس، وSpotify مع باقات زين",
      category: "خدمات الترفيه",
      image: entertainmentImage,
      date: "٣٠ سبتمبر ٢٠٢٥",
      readTime: "٦ دقائق",
    },
    {
      id: "4",
      title: "MacBook Air M4 - قوة وأناقة بلا حدود",
      excerpt:
        "احصل على أحدث MacBook Air مع معالج M4 الجديد. أداء خارق وتصميم رائع بأقساط تبدأ من ٨.٤٩ د.ك",
      category: "أجهزة ذكية",
      image: macbookImage,
      date: "٢٩ سبتمبر ٢٠٢٥",
      readTime: "٥ دقائق",
    },
    {
      id: "5",
      title: "Galaxy Z Fold 7 - تجربة فريدة قابلة للطي",
      excerpt:
        "اكتشف مستقبل الهواتف الذكية مع Galaxy Z Fold 7. شاشة قابلة للطي وأداء لا مثيل له",
      category: "أجهزة ذكية",
      image: galaxyImage,
      date: "٢٨ سبتمبر ٢٠٢٥",
      readTime: "٤ دقائق",
    },
  ];

  const features = [
    {
      icon: Smartphone,
      title: "أحدث الأجهزة",
      description: "احصل على أحدث الهواتف والأجهزة الذكية بأقساط سهلة ومريحة",
    },
    {
      icon: Wifi,
      title: "أسرع شبكة 5G",
      description: "استمتع بتجربة إنترنت فائقة السرعة مع شبكة 5G Advanced",
    },
    {
      icon: Film,
      title: "ترفيه غير محدود",
      description: "شاهد آلاف الأفلام والمسلسلات مع اشتراكات مجانية",
    },
    {
      icon: Gift,
      title: "عروض حصرية",
      description: "استفد من العروض الخاصة والخصومات المذهلة على جميع المنتجات",
    },
    {
      icon: Zap,
      title: "خدمة سريعة",
      description: "احصل على جهازك في نفس اليوم مع خدمة التوصيل السريع",
    },
    {
      icon: Shield,
      title: "ضمان شامل",
      description: "احم جهازك مع خدمات الضمان والدعم الفني على مدار الساعة",
    },
  ];

  return (
    <div>
      <Hero
        title="زين ماكس - فيه كل شي لأنه أقوى شي"
        subtitle="استمتع بملايين الأفلام والمسلسلات والموسيقى والرياضة على أسرع شبكة 5G Advanced في الكويت. تجربتك بتكون أسرع وأقوى مع زين"
        ctaText="اشترك الآن"
        ctaLink="/max"
        backgroundImage={heroImage}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              أحدث المقالات والعروض
            </h2>
            <p className="text-lg text-muted-foreground">
              اكتشف آخر الأخبار والعروض الحصرية من زين الكويت
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        </div>
      </section>

      <ProductShowcase
        title="Galaxy Z Fold 7 - تجربة فريدة قابلة للطي"
        description="اكتشف مستقبل الهواتف الذكية مع Galaxy Z Fold 7. شاشة قابلة للطي بتقنية متطورة وأداء لا مثيل له مع أسرع شبكة 5G في الكويت. السعر يشمل ضريبة القيمة المضافة."
        price="١٦.٩ د.ك / شهرياً*"
        features={[
          "شاشة AMOLED قابلة للطي ٧.٦ بوصة بدقة فائقة",
          "معالج Snapdragon الأحدث للأداء الخارق",
          "كاميرا ثلاثية احترافية بدقة ٥٠ ميجابكسل",
          "بطارية تدوم طوال اليوم مع شحن سريع ٤٥ واط",
          "ضمان الشركة المصنعة لمدة عامين",
        ]}
        image={galaxyImage}
        imagePosition="right"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <p className="text-xs text-muted-foreground text-center">
          * الأسعار المذكورة هي أسعار تقديرية وقد تختلف حسب الخطة المختارة. تطبق الشروط والأحكام. لمزيد من التفاصيل، يرجى زيارة أقرب فرع أو الاتصال على 107.
        </p>
      </div>

      <ProductShowcase
        title="MacBook Air M4 - قوة وأناقة بلا حدود"
        description="احصل على أحدث MacBook Air مع معالج M4 الثوري. أداء خارق وعمر بطارية يدوم طوال اليوم في تصميم نحيف وأنيق. السعر يشمل ضريبة القيمة المضافة."
        price="٨.٤٩ د.ك / شهرياً*"
        features={[
          "معالج Apple M4 فائق القوة والكفاءة",
          "شاشة Liquid Retina ١٣.٦ بوصة",
          "عمر بطارية يصل إلى ١٨ ساعة",
          "تصميم نحيف بسماكة ١١.٣ ملم فقط",
          "ضمان Apple الرسمي لمدة عام",
        ]}
        image={macbookImage}
        imagePosition="left"
      />

      <CategorySection
        title="لماذا تختار زين؟"
        subtitle="نقدم لك أفضل الخدمات والعروض في الكويت"
        items={features}
      />

      <section
        className="py-16 md:py-24 bg-gradient-to-l from-primary to-chart-2"
        style={{
          backgroundImage: `url(${familyImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-primary/80 to-primary/60" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            انضم إلى عائلة زين اليوم
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8">
            استمتع بأفضل العروض والخدمات من رائدة الاتصالات في الكويت
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => console.log('Join Zain clicked')}
              className="px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-colors"
              data-testid="button-join-zain"
            >
              اشترك الآن
            </button>
            <button
              onClick={() => console.log('Learn more clicked')}
              className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 backdrop-blur-sm transition-colors"
              data-testid="button-learn-more"
            >
              اعرف المزيد
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
