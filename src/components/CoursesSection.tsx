import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Clock, Users, ArrowRight } from "lucide-react";
import courseGuitar from "@/assets/course-guitar.jpg";
import coursePiano from "@/assets/course-piano.jpg";
import courseVocal from "@/assets/course-vocal.jpg";
import courseViolin from "@/assets/course-violin.jpg";

const courses = [
  {
    id: 1,
    title: "Гитара",
    description: "Акустическая и электрогитара для всех уровней",
    image: courseGuitar,
    rating: 4.9,
    students: 234,
    duration: "от 45 мин",
    price: "от 2 500 ₽",
    popular: true,
  },
  {
    id: 2,
    title: "Фортепиано",
    description: "Классика и современные направления",
    image: coursePiano,
    rating: 4.8,
    students: 312,
    duration: "от 60 мин",
    price: "от 3 000 ₽",
    popular: true,
  },
  {
    id: 3,
    title: "Вокал",
    description: "Постановка голоса, эстрадный и академический",
    image: courseVocal,
    rating: 4.9,
    students: 189,
    duration: "от 45 мин",
    price: "от 2 800 ₽",
    popular: false,
  },
  {
    id: 4,
    title: "Скрипка",
    description: "Классическая школа и современные техники",
    image: courseViolin,
    rating: 4.7,
    students: 98,
    duration: "от 60 мин",
    price: "от 3 200 ₽",
    popular: false,
  },
];

export function CoursesSection() {
  return (
    <section id="courses" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Направления
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
              Популярные курсы
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Выберите инструмент и начните свой путь к мастерству
            </p>
          </div>
          <Button variant="outline" className="self-start lg:self-auto">
            Все курсы
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <Card
              key={course.id}
              variant="interactive"
              className="group overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                
                {/* Popular Badge */}
                {course.popular && (
                  <div className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    Популярное
                  </div>
                )}

                {/* Rating */}
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-background/80 backdrop-blur-sm rounded-full">
                  <Star className="w-3 h-3 fill-primary text-primary" />
                  <span className="text-xs font-medium">{course.rating}</span>
                </div>
              </div>

              <CardContent className="pt-4">
                <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {course.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {course.students} учеников
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {course.duration}
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="font-display text-lg font-semibold text-primary">
                    {course.price}
                  </span>
                  <Button size="sm" variant="ghost" className="group/btn">
                    Подробнее
                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
