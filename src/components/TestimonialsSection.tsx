import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    id: 1,
    name: "Анна Петрова",
    role: "Ученица по вокалу",
    avatar: "А",
    rating: 5,
    text: "За полгода занятий я научилась петь так, как мечтала всю жизнь. Преподаватель нашла подход именно ко мне и помогла раскрыть голос. Очень благодарна школе!",
  },
  {
    id: 2,
    name: "Михаил Козлов",
    role: "Ученик по гитаре",
    avatar: "М",
    rating: 5,
    text: "Пришёл с нуля, а через 3 месяца уже играю любимые песни. Атмосфера в школе потрясающая, преподаватели — настоящие профессионалы своего дела.",
  },
  {
    id: 3,
    name: "Елена Смирнова",
    role: "Мама ученика",
    avatar: "Е",
    rating: 5,
    text: "Мой сын занимается на фортепиано уже год. Прогресс невероятный! Педагог умеет заинтересовать ребёнка и сделать обучение увлекательным.",
  },
  {
    id: 4,
    name: "Дмитрий Волков",
    role: "Ученик по скрипке",
    avatar: "Д",
    rating: 5,
    text: "В 35 лет решил осуществить детскую мечту — научиться играть на скрипке. Благодаря терпению преподавателя и индивидуальному подходу это стало реальностью.",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
        setIsAnimating(false);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (index: number) => {
    if (index !== activeIndex) {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveIndex(index);
        setIsAnimating(false);
      }, 300);
    }
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Отзывы
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-6">
            Что говорят наши ученики
          </h2>
          <p className="text-muted-foreground text-lg">
            Истории успеха тех, кто уже открыл для себя мир музыки
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-3xl p-8 md:p-12">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Quote className="w-5 h-5 text-primary-foreground" />
            </div>

            {/* Content */}
            <div
              className={cn(
                "transition-all duration-300",
                isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
              )}
            >
              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Text */}
              <blockquote className="text-xl md:text-2xl leading-relaxed mb-8 font-light">
                "{testimonials[activeIndex].text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-lg font-semibold text-primary-foreground">
                  {testimonials[activeIndex].avatar}
                </div>
                <div>
                  <div className="font-display text-lg font-semibold">
                    {testimonials[activeIndex].name}
                  </div>
                  <div className="text-muted-foreground">
                    {testimonials[activeIndex].role}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    index === activeIndex
                      ? "w-8 bg-primary"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Side Cards (Desktop) */}
          <div className="hidden lg:grid grid-cols-2 gap-6 mt-6">
            {testimonials
              .filter((_, i) => i !== activeIndex)
              .slice(0, 2)
              .map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="p-6 bg-card/30 backdrop-blur-sm border border-border/30 rounded-xl opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                  onClick={() => handleDotClick(testimonials.indexOf(testimonial))}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-sm font-semibold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{testimonial.name}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
