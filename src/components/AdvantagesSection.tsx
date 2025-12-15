import { Users, Calendar, Award, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const advantages = [
  {
    icon: Users,
    title: "Индивидуальный подход",
    description: "Каждый урок адаптируется под ваш уровень, цели и темп обучения",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Award,
    title: "Лучшие педагоги",
    description: "Наши преподаватели — выпускники консерваторий с многолетним опытом",
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Calendar,
    title: "Гибкое расписание",
    description: "Занимайтесь в удобное время — утром, днём или вечером",
    color: "from-gold/20 to-gold/5",
  },
  {
    icon: Sparkles,
    title: "Современные методики",
    description: "Сочетаем классическую школу с инновационными подходами",
    color: "from-primary/20 to-accent/5",
  },
];

export function AdvantagesSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Почему мы
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-6">
            Наши преимущества
          </h2>
          <p className="text-muted-foreground text-lg">
            Мы создали идеальные условия для вашего музыкального развития
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item, index) => (
            <div
              key={item.title}
              className={cn(
                "group relative p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm",
                "hover:border-primary/30 hover:bg-card/80 transition-all duration-500",
                "animate-fade-in"
              )}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Background on Hover */}
              <div className={cn(
                "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br",
                item.color
              )} />

              {/* Content */}
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Corner Decoration */}
              <div className="absolute top-4 right-4 text-4xl text-primary/10 font-display opacity-0 group-hover:opacity-100 transition-opacity">
                ♪
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
