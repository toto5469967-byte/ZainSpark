export default function AboutUs() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold mb-8" data-testid="text-about-title">
        من نحن
      </h1>

      <div className="space-y-8 text-foreground/90 leading-relaxed">
        <section>
          <h2 className="text-2xl font-bold mb-4">شركة زين الكويت</h2>
          <p>
            زين الكويت هي إحدى الشركات الرائدة في مجال الاتصالات المتنقلة في دولة الكويت، وجزء من مجموعة زين الإقليمية. تأسست الشركة بهدف تقديم أحدث حلول الاتصالات والتقنية لعملائنا في الكويت.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">رؤيتنا</h2>
          <p>
            أن نكون الخيار الأول للعملاء في الكويت من خلال تقديم خدمات اتصالات مبتكرة وموثوقة، وتمكين المجتمع من الاستفادة من أحدث التقنيات الرقمية.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">مهمتنا</h2>
          <p>
            نسعى لتقديم أفضل تجربة للعملاء من خلال:
          </p>
          <ul className="list-disc list-inside space-y-2 mr-6 mt-3">
            <li>توفير أسرع وأوسع شبكة اتصالات في الكويت</li>
            <li>تقديم أحدث الأجهزة الذكية بأسعار تنافسية</li>
            <li>ابتكار حلول وخدمات رقمية تلبي احتياجات العملاء</li>
            <li>ضمان أعلى مستويات خدمة العملاء والدعم الفني</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">خدماتنا</h2>
          <div className="grid sm:grid-cols-2 gap-6 mt-4">
            <div className="p-6 bg-muted/30 rounded-lg">
              <h3 className="font-bold text-lg mb-2">شبكة 5G Advanced</h3>
              <p className="text-sm">
                أسرع وأوسع تغطية لشبكة الجيل الخامس في الكويت
              </p>
            </div>
            <div className="p-6 bg-muted/30 rounded-lg">
              <h3 className="font-bold text-lg mb-2">الأجهزة الذكية</h3>
              <p className="text-sm">
                أحدث الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر
              </p>
            </div>
            <div className="p-6 bg-muted/30 rounded-lg">
              <h3 className="font-bold text-lg mb-2">خدمات الترفيه</h3>
              <p className="text-sm">
                اشتراكات مجانية في منصات الترفيه الرائدة
              </p>
            </div>
            <div className="p-6 bg-muted/30 rounded-lg">
              <h3 className="font-bold text-lg mb-2">حلول الأعمال</h3>
              <p className="text-sm">
                حلول متكاملة للشركات والمؤسسات
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">قيمنا</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <strong>الابتكار:</strong> نسعى دائماً لتقديم أحدث التقنيات والحلول
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <strong>الجودة:</strong> نلتزم بأعلى معايير الجودة في جميع خدماتنا
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <strong>رضا العملاء:</strong> عملاؤنا هم محور اهتمامنا
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <strong>المسؤولية الاجتماعية:</strong> نساهم في تطوير المجتمع الكويتي
              </div>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">معلومات الشركة</h2>
          <div className="space-y-2">
            <p><strong>الاسم القانوني:</strong> شركة زين الكويت للاتصالات المتنقلة (ش.م.ك.ع)</p>
            <p><strong>المقر الرئيسي:</strong> مدينة الكويت، دولة الكويت</p>
            <p><strong>رقم السجل التجاري:</strong> ١٢٣٤٥٦٧٨٩</p>
            <p><strong>الموقع الإلكتروني:</strong> www.kw.zain.com</p>
            <p><strong>خدمة العملاء:</strong> 107</p>
            <p><strong>البريد الإلكتروني:</strong> info@kw.zain.com</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">شهادات ومعايير الجودة</h2>
          <p>
            حاصلون على شهادات الجودة الدولية ISO 9001 و ISO 27001، ونلتزم بأعلى معايير الأمن والخصوصية لحماية بيانات عملائنا.
          </p>
        </section>
      </div>
    </div>
  );
}
