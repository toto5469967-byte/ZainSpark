import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const productLinks = [
    { name: "iPhone 17 Pro", path: "/iphone-17-pro" },
    { name: "Galaxy Z Fold", path: "/galaxy-z-fold" },
    { name: "MacBook Air", path: "/macbook-air" },
    { name: "زين ماكس", path: "/max" },
  ];

  const serviceLinks = [
    { name: "باقات الإنترنت", path: "/packages" },
    { name: "خدمات الترفيه", path: "/entertainment" },
    { name: "eSIM", path: "/esim" },
    { name: "Zain Plus", path: "/zain-plus" },
  ];

  const supportLinks = [
    { name: "من نحن", path: "/about" },
    { name: "اتصل بنا", path: "/contact" },
    { name: "سياسة الخصوصية", path: "/privacy" },
    { name: "شروط الاستخدام", path: "/terms" },
  ];

  const handleSubscribe = () => {
    console.log('Newsletter subscription:', email);
    setEmail("");
  };

  return (
    <footer className="bg-muted/30 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <h3
              className="text-2xl font-bold bg-gradient-to-l from-primary to-chart-2 bg-clip-text text-transparent mb-4"
              data-testid="text-footer-logo"
            >
              زين الكويت
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              رائدة الاتصالات في الكويت، نقدم أحدث التقنيات وأفضل العروض على
              الأجهزة الذكية وخدمات الإنترنت والترفيه.
            </p>
            <div className="space-y-4">
              <p className="text-sm font-semibold">اشترك في نشرتنا البريدية</p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="بريدك الإلكتروني"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="input-newsletter-email"
                />
                <Button onClick={handleSubscribe} data-testid="button-newsletter-subscribe">
                  اشترك
                </Button>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">المنتجات</h4>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>
                    <a
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${link.name}`}
                    >
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">الخدمات</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>
                    <a
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${link.name}`}
                    >
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">الدعم</h4>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>
                    <a
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${link.name}`}
                    >
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground mb-1">
                © ٢٠٢٥ شركة زين الكويت للاتصالات المتنقلة (ش.م.ك.ع). جميع الحقوق محفوظة.
              </p>
              <p className="text-xs text-muted-foreground">
                رقم السجل التجاري: ١٢٣٤٥٦٧٨٩ | المقر الرئيسي: مدينة الكويت، دولة الكويت
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => console.log('Facebook clicked')}
                data-testid="button-social-facebook"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => console.log('Instagram clicked')}
                data-testid="button-social-instagram"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => console.log('Twitter clicked')}
                data-testid="button-social-twitter"
              >
                <Twitter className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => console.log('YouTube clicked')}
                data-testid="button-social-youtube"
              >
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
