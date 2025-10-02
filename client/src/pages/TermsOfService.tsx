export default function TermsOfService() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold mb-8" data-testid="text-terms-title">
        شروط الاستخدام
      </h1>

      <div className="space-y-8 text-foreground/90 leading-relaxed">
        <section>
          <h2 className="text-2xl font-bold mb-4">قبول الشروط</h2>
          <p>
            باستخدامك لهذا الموقع، فإنك توافق على الالتزام بشروط الاستخدام هذه. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام موقعنا.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">استخدام الموقع</h2>
          <p className="mb-3">يجب عليك:</p>
          <ul className="list-disc list-inside space-y-2 mr-6">
            <li>استخدام الموقع للأغراض القانونية فقط</li>
            <li>عدم انتهاك أي قوانين محلية أو دولية</li>
            <li>عدم نشر محتوى مسيء أو ضار</li>
            <li>احترام حقوق الملكية الفكرية</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">المنتجات والخدمات</h2>
          <p>
            جميع المنتجات والخدمات المعروضة على هذا الموقع تخضع للتوافر. نحتفظ بالحق في تعديل أو إيقاف أي منتج أو خدمة دون إشعار مسبق.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">الأسعار والدفع</h2>
          <ul className="list-disc list-inside space-y-2 mr-6">
            <li>جميع الأسعار معروضة بالدينار الكويتي (د.ك)</li>
            <li>الأسعار شاملة الضرائب المطبقة</li>
            <li>نحتفظ بالحق في تغيير الأسعار في أي وقت</li>
            <li>طرق الدفع المتاحة: بطاقات الائتمان، الدفع عند الاستلام، أقساط زين</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">سياسة الإرجاع والاستبدال</h2>
          <p>
            يمكنك إرجاع المنتجات خلال ١٤ يوماً من تاريخ الشراء، بشرط أن تكون في حالتها الأصلية وغير مستخدمة. الأجهزة الإلكترونية المفتوحة لا يمكن إرجاعها إلا في حالة العيوب المصنعية.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">الضمان</h2>
          <p>
            جميع الأجهزة تأتي مع ضمان الشركة المصنعة. مدة الضمان تختلف حسب المنتج وتتراوح عادة بين ١٢ و٢٤ شهراً.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">حقوق الملكية الفكرية</h2>
          <p>
            جميع المحتويات على هذا الموقع، بما في ذلك النصوص والصور والشعارات، هي ملك لشركة زين الكويت ومحمية بموجب قوانين حقوق النشر والملكية الفكرية.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">إخلاء المسؤولية</h2>
          <p>
            نبذل قصارى جهدنا لضمان دقة المعلومات المعروضة، لكننا لا نضمن خلو الموقع من الأخطاء أو الانقطاعات. استخدامك للموقع يكون على مسؤوليتك الخاصة.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">القانون الحاكم</h2>
          <p>
            تخضع هذه الشروط لقوانين دولة الكويت، وأي نزاعات تنشأ عن استخدام الموقع تخضع للاختصاص القضائي الحصري للمحاكم الكويتية.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">التواصل</h2>
          <p>
            للاستفسارات حول شروط الاستخدام، يرجى التواصل معنا:
          </p>
          <div className="mt-3 space-y-1">
            <p>البريد الإلكتروني: support@kw.zain.com</p>
            <p>الهاتف: 107</p>
            <p>ساعات العمل: ٨ صباحاً - ١٠ مساءً (يومياً)</p>
          </div>
        </section>

        <section>
          <p className="text-muted-foreground">
            آخر تحديث: ٢ أكتوبر ٢٠٢٥
          </p>
        </section>
      </div>
    </div>
  );
}
