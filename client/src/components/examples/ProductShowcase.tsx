import ProductShowcase from '../ProductShowcase';
import galaxyImage from "@assets/generated_images/Galaxy_foldable_phone_product_28507ba4.png";

export default function ProductShowcaseExample() {
  return (
    <ProductShowcase
      title="Galaxy Z Fold 7 - تجربة فريدة قابلة للطي"
      description="اكتشف مستقبل الهواتف الذكية مع Galaxy Z Fold 7. شاشة قابلة للطي بتقنية متطورة وأداء لا مثيل له."
      price="١٦.٩ د.ك / شهرياً"
      features={[
        "شاشة AMOLED قابلة للطي ٧.٦ بوصة",
        "معالج Snapdragon الأحدث",
        "كاميرا ثلاثية بدقة ٥٠ ميجابكسل",
        "بطارية تدوم طوال اليوم مع شحن سريع",
      ]}
      image={galaxyImage}
      imagePosition="right"
    />
  );
}
