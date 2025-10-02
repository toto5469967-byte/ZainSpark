import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function ContactUs() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    toast({
      title: "تم إرسال رسالتك بنجاح",
      description: "سنتواصل معك في أقرب وقت ممكن",
    });
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4" data-testid="text-contact-title">
          اتصل بنا
        </h1>
        <p className="text-lg text-muted-foreground">
          نحن هنا لمساعدتك. تواصل معنا عبر أي من الطرق التالية
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        <Card>
          <CardHeader>
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>الهاتف</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-2">خدمة العملاء متوفرة ٢٤/٧</p>
            <p className="text-xl font-bold text-primary">107</p>
            <p className="text-sm text-muted-foreground mt-2">
              للاتصال من خارج الكويت: ‎+965 97642211
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>البريد الإلكتروني</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-2">راسلنا في أي وقت</p>
            <a
              href="mailto:support@kw.zain.com"
              className="text-primary hover:underline font-semibold"
            >
              support@kw.zain.com
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              سنرد عليك خلال ٢٤ ساعة
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>العنوان</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-2">المقر الرئيسي</p>
            <p className="font-semibold">مدينة الكويت</p>
            <p className="text-sm text-muted-foreground mt-2">
              شارع سالم المبارك، الصفاة
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>أرسل لنا رسالة</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  الاسم الكامل *
                </label>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="أدخل اسمك الكامل"
                  data-testid="input-contact-name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  البريد الإلكتروني *
                </label>
                <Input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="example@email.com"
                  data-testid="input-contact-email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  رقم الهاتف
                </label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="٥٠١٢٣٤٥٦"
                  data-testid="input-contact-phone"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  الموضوع *
                </label>
                <Input
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="موضوع الرسالة"
                  data-testid="input-contact-subject"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  الرسالة *
                </label>
                <Textarea
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="اكتب رسالتك هنا..."
                  rows={5}
                  data-testid="input-contact-message"
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                data-testid="button-contact-submit"
              >
                إرسال الرسالة
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <CardTitle>ساعات العمل</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">الأحد - الخميس</span>
                <span className="font-semibold">٨:٠٠ص - ١٠:٠٠م</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">الجمعة - السبت</span>
                <span className="font-semibold">١٠:٠٠ص - ٨:٠٠م</span>
              </div>
              <div className="pt-3 border-t">
                <p className="text-sm text-muted-foreground">
                  خدمة العملاء الهاتفية متوفرة ٢٤ساعة / ٧ أيام في الأسبوع
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>مواقع التواصل الاجتماعي</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                تابعنا على منصات التواصل الاجتماعي للحصول على آخر الأخبار
                والعروض الحصرية
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => console.log('Facebook clicked')}
                >
                  Facebook
                </Button>
                <Button
                  variant="outline"
                  onClick={() => console.log('Instagram clicked')}
                >
                  Instagram
                </Button>
                <Button
                  variant="outline"
                  onClick={() => console.log('Twitter clicked')}
                >
                  Twitter
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-6">
              <h3 className="font-bold text-lg mb-2">تطبيق زين</h3>
              <p className="text-sm mb-4 opacity-90">
                حمّل تطبيق زين الآن وأدر حسابك بسهولة من هاتفك
              </p>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => console.log('App Store clicked')}
                >
                  App Store
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => console.log('Google Play clicked')}
                >
                  Google Play
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
