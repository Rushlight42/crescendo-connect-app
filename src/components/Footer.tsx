import { Music } from "lucide-react";

const footerLinks = {
  courses: [
    { label: "Фортепиано", href: "#" },
    { label: "Гитара", href: "#" },
    { label: "Вокал", href: "#" },
    { label: "Скрипка", href: "#" },
  ],
  school: [
    { label: "О нас", href: "#" },
    { label: "Преподаватели", href: "#teachers" },
    { label: "Блог", href: "#" },
    { label: "Контакты", href: "#contacts" },
  ],
  legal: [
    { label: "Политика конфиденциальности", href: "#" },
    { label: "Пользовательское соглашение", href: "#" },
    { label: "Оплата и возврат", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border/50 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <Music className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-semibold">
                Harmonia
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Музыкальная школа нового поколения. Раскройте свой талант
              вместе с лучшими преподавателями города.
            </p>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-display font-semibold mb-4">Курсы</h4>
            <ul className="space-y-3">
              {footerLinks.courses.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* School */}
          <div>
            <h4 className="font-display font-semibold mb-4">Школа</h4>
            <ul className="space-y-3">
              {footerLinks.school.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold mb-4">Документы</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 Harmonia. Все права защищены.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground text-sm">
              Сделано с ♪ в России
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
