export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold mb-8" data-testid="text-privacy-title">
        سياسة الخصوصية
      </h1>

      <div className="space-y-8 text-foreground/90 leading-relaxed">
        <section>
          <h2 className="text-2xl font-bold mb-4">المقدمة</h2>
          <p>
            تلتزم شركة زين الكويت بحماية خصوصيتك وبياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك عند زيارة موقعنا الإلكتروني أو استخدام خدماتنا.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">البيانات التي نجمعها</h2>
          <p className="mb-3">نقوم بجمع المعلومات التالية:</p>
          <ul className="list-disc list-inside space-y-2 mr-6">
            <li>معلومات الاتصال: الاسم، البريد الإلكتروني، رقم الهاتف</li>
            <li>معلومات الحساب: عند التسجيل في خدماتنا</li>
            <li>معلومات الاستخدام: كيفية تفاعلك مع موقعنا</li>
            <li>معلومات الجهاز: نوع المتصفح، عنوان IP، معلومات الموقع</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">كيفية استخدام البيانات</h2>
          <p className="mb-3">نستخدم بياناتك للأغراض التالية:</p>
          <ul className="list-disc list-inside space-y-2 mr-6">
            <li>تقديم وتحسين خدماتنا</li>
            <li>التواصل معك بشأن منتجاتنا وعروضنا</li>
            <li>معالجة طلباتك ومعاملاتك</li>
            <li>تخصيص تجربتك على الموقع</li>
            <li>الامتثال للمتطلبات القانونية والتنظيمية</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">مشاركة البيانات</h2>
          <p>
            لن نقوم ببيع أو تأجير معلوماتك الشخصية لأطراف ثالثة. قد نشارك بياناتك مع:
          </p>
          <ul className="list-disc list-inside space-y-2 mr-6 mt-3">
            <li>مزودي الخدمات الموثوق بهم الذين يساعدوننا في تشغيل أعمالنا</li>
            <li>السلطات القانونية عند الضرورة للامتثال للقانون</li>
            <li>شركاء الأعمال بموافقتك الصريحة</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">أمن البيانات</h2>
          <p>
            نستخدم تدابير أمنية متقدمة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو الاستخدام غير القانوني. يتم تشفير جميع البيانات الحساسة أثناء النقل والتخزين.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">حقوقك</h2>
          <p className="mb-3">لديك الحق في:</p>
          <ul className="list-disc list-inside space-y-2 mr-6">
            <li>الوصول إلى بياناتك الشخصية</li>
            <li>تصحيح البيانات غير الدقيقة</li>
            <li>طلب حذف بياناتك</li>
            <li>الاعتراض على معالجة بياناتك</li>
            <li>سحب موافقتك في أي وقت</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">ملفات تعريف الارتباط (Cookies)</h2>
          <p>
            نستخدم ملفات تعريف الارتباط لتحسين تجربتك على موقعنا. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">التواصل معنا</h2>
          <p>
            إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى الاتصال بنا على:
          </p>
          <div className="mt-3 space-y-1">
            <p>البريد الإلكتروني: privacy@kw.zain.com</p>
            <p>الهاتف: 107</p>
            <p>العنوان: الكويت، مدينة الكويت</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">التحديثات</h2>
          <p>
            قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سيتم نشر أي تغييرات على هذه الصفحة مع تحديث تاريخ "آخر تحديث".
          </p>
          <p className="mt-3 text-muted-foreground">
            آخر تحديث: ٢ أكتوبر ٢٠٢٥
          </p>
        </section>
      </div>
    </div>
  );
}
