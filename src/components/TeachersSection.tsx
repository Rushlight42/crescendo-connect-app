import { Card, CardContent } from "@/components/ui/card";
import { Star, Music } from "lucide-react";

const teachers = [
  {
    id: 1,
    name: "Александр Морозов",
    instrument: "Фортепиано",
    experience: "15 лет",
    rating: 4.9,
    avatar: "АМ",
    bio: "Выпускник Московской консерватории. Лауреат международных конкурсов.",
  },
  {
    id: 2,
    name: "Мария Светлова",
    instrument: "Вокал",
    experience: "12 лет",
    rating: 4.9,
    avatar: "МС",
    bio: "Солистка Мариинского театра. Работала с ведущими мировыми дирижёрами.",
  },
  {
    id: 3,
    name: "Игорь Волков",
    instrument: "Гитара",
    experience: "10 лет",
    rating: 4.8,
    avatar: "ИВ",
    bio: "Участник группы «Ария». Мастер акустической и электрогитары.",
  },
  {
    id: 4,
    name: "Елена Красина",
    instrument: "Скрипка",
    experience: "18 лет",
    rating: 4.9,
    avatar: "ЕК",
    bio: "Концертмейстер Национального симфонического оркестра.",
  },
];

export function TeachersSection() {
  return (
    <section id="teachers" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-background to-secondary/20 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Команда
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-6">
            Наши преподаватели
          </h2>
          <p className="text-muted-foreground text-lg">
            Профессионалы высочайшего уровня, влюблённые в своё дело
          </p>
        </div>

        {/* Teachers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((teacher, index) => (
            <Card
              key={teacher.id}
              variant="interactive"
              className="group text-center overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-8 pb-6">
                {/* Avatar */}
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-primary via-accent to-primary p-0.5">
                    <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                      <span className="font-display text-2xl font-bold text-gradient">
                        {teacher.avatar}
                      </span>
                    </div>
                  </div>
                  
                  {/* Instrument Badge */}
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg">
                    <Music className="w-4 h-4 text-primary-foreground" />
                  </div>
                </div>

                {/* Info */}
                <h3 className="font-display text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                  {teacher.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-2">
                  {teacher.instrument}
                </p>
                <p className="text-muted-foreground text-sm mb-4">
                  {teacher.bio}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-center gap-4 pt-4 border-t border-border/50 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="font-medium">{teacher.rating}</span>
                  </div>
                  <div className="text-muted-foreground">
                    Опыт: {teacher.experience}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
