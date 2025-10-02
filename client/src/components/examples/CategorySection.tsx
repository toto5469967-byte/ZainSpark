import CategorySection from '../CategorySection';
import { Smartphone, Wifi, Film, Gift } from 'lucide-react';

export default function CategorySectionExample() {
  return (
    <CategorySection
      title="لماذا تختار زين؟"
      subtitle="نقدم لك أفضل الخدمات والعروض في الكويت"
      items={[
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
          description: "شاهد آلاف الأفلام والمسلسلات مع اشتراكات مجانية في منصات الترفيه",
        },
      ]}
    />
  );
}
