import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Star,
  Clock,
  Users,
  ChevronDown,
  Music,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import courseGuitar from '@/assets/course-guitar.jpg';
import coursePiano from '@/assets/course-piano.jpg';
import courseVocal from '@/assets/course-vocal.jpg';
import courseViolin from '@/assets/course-violin.jpg';

const Courses = () => {
  const navigate = useNavigate();
  const [selectedInstrument, setSelectedInstrument] = useState<string | null>(null);
  const [selectedAge, setSelectedAge] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const instruments = ['Все', 'Фортепиано', 'Гитара', 'Вокал', 'Скрипка', 'Барабаны', 'Саксофон'];
  const ages = ['Все возрасты', 'Дети 5-7 лет', 'Дети 8-12 лет', 'Подростки 13-17', 'Взрослые 18+'];
  const levels = ['Все уровни', 'Начинающий', 'Средний', 'Продвинутый', 'Профессионал'];

  const courses = [
    {
      id: 1,
      title: 'Фортепиано для начинающих',
      instrument: 'Фортепиано',
      teacher: 'Мария Соколова',
      rating: 4.9,
      students: 156,
      duration: '3 месяца',
      lessons: 24,
      price: 12000,
      level: 'Начинающий',
      age: 'Все возрасты',
      image: coursePiano,
      popular: true,
    },
    {
      id: 2,
      title: 'Акустическая гитара: от нуля до первой песни',
      instrument: 'Гитара',
      teacher: 'Алексей Волков',
      rating: 4.8,
      students: 203,
      duration: '2 месяца',
      lessons: 16,
      price: 9500,
      level: 'Начинающий',
      age: 'Подростки 13-17',
      image: courseGuitar,
      popular: true,
    },
    {
      id: 3,
      title: 'Постановка голоса и вокальная техника',
      instrument: 'Вокал',
      teacher: 'Елена Романова',
      rating: 4.9,
      students: 89,
      duration: '4 месяца',
      lessons: 32,
      price: 15000,
      level: 'Средний',
      age: 'Взрослые 18+',
      image: courseVocal,
      new: true,
    },
    {
      id: 4,
      title: 'Классическая скрипка для детей',
      instrument: 'Скрипка',
      teacher: 'Анна Петрова',
      rating: 5.0,
      students: 45,
      duration: '6 месяцев',
      lessons: 48,
      price: 18000,
      level: 'Начинающий',
      age: 'Дети 8-12 лет',
      image: courseViolin,
    },
    {
      id: 5,
      title: 'Продвинутый курс фортепиано: классика',
      instrument: 'Фортепиано',
      teacher: 'Мария Соколова',
      rating: 4.7,
      students: 67,
      duration: '4 месяца',
      lessons: 32,
      price: 16000,
      level: 'Продвинутый',
      age: 'Взрослые 18+',
      image: coursePiano,
    },
    {
      id: 6,
      title: 'Электрогитара: рок и блюз',
      instrument: 'Гитара',
      teacher: 'Алексей Волков',
      rating: 4.8,
      students: 124,
      duration: '3 месяца',
      lessons: 24,
      price: 11000,
      level: 'Средний',
      age: 'Подростки 13-17',
      image: courseGuitar,
    },
    {
      id: 7,
      title: 'Детский вокал: развитие голоса',
      instrument: 'Вокал',
      teacher: 'Елена Романова',
      rating: 4.9,
      students: 78,
      duration: '3 месяца',
      lessons: 24,
      price: 10000,
      level: 'Начинающий',
      age: 'Дети 5-7 лет',
      image: courseVocal,
      new: true,
    },
    {
      id: 8,
      title: 'Скрипка: подготовка к конкурсам',
      instrument: 'Скрипка',
      teacher: 'Анна Петрова',
      rating: 5.0,
      students: 23,
      duration: '6 месяцев',
      lessons: 48,
      price: 25000,
      level: 'Профессионал',
      age: 'Подростки 13-17',
      image: courseViolin,
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesInstrument = !selectedInstrument || selectedInstrument === 'Все' || course.instrument === selectedInstrument;
    const matchesAge = !selectedAge || selectedAge === 'Все возрасты' || course.age === selectedAge;
    const matchesLevel = !selectedLevel || selectedLevel === 'Все уровни' || course.level === selectedLevel;
    const matchesSearch = !searchQuery || course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.teacher.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesInstrument && matchesAge && matchesLevel && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero section */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-display text-foreground mb-6">
              Каталог курсов
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Найдите идеальный курс для вашего музыкального развития. 
              Выберите инструмент, уровень подготовки и возрастную группу.
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Поиск по названию или преподавателю..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-6 text-lg bg-card/50 border-border/50 focus:border-primary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4 border-y border-border/50 bg-card/30 backdrop-blur sticky top-20 z-30">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-4 items-center justify-center">
            {/* Instrument filter */}
            <div className="flex flex-wrap gap-2">
              {instruments.map((instrument) => (
                <Button
                  key={instrument}
                  variant={selectedInstrument === instrument || (!selectedInstrument && instrument === 'Все') ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedInstrument(instrument === 'Все' ? null : instrument)}
                  className="rounded-full"
                >
                  {instrument}
                </Button>
              ))}
            </div>

            <div className="w-px h-8 bg-border hidden md:block" />

            {/* Age filter */}
            <div className="relative group">
              <Button variant="outline" size="sm" className="rounded-full">
                <Filter className="w-4 h-4 mr-2" />
                {selectedAge || 'Возраст'}
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
              <div className="absolute top-full mt-2 left-0 bg-card border border-border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 min-w-[180px]">
                {ages.map((age) => (
                  <button
                    key={age}
                    onClick={() => setSelectedAge(age === 'Все возрасты' ? null : age)}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-muted/50 first:rounded-t-xl last:rounded-b-xl transition-colors"
                  >
                    {age}
                  </button>
                ))}
              </div>
            </div>

            {/* Level filter */}
            <div className="relative group">
              <Button variant="outline" size="sm" className="rounded-full">
                {selectedLevel || 'Уровень'}
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
              <div className="absolute top-full mt-2 left-0 bg-card border border-border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 min-w-[180px]">
                {levels.map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level === 'Все уровни' ? null : level)}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-muted/50 first:rounded-t-xl last:rounded-b-xl transition-colors"
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear filters */}
            {(selectedInstrument || selectedAge || selectedLevel) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedInstrument(null);
                  setSelectedAge(null);
                  setSelectedLevel(null);
                }}
                className="text-muted-foreground"
              >
                Сбросить фильтры
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Courses grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <p className="text-muted-foreground">
              Найдено курсов: <span className="text-foreground font-medium">{filteredCourses.length}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <Card
                key={course.id}
                className="group border-border/50 bg-card/50 backdrop-blur overflow-hidden hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5 cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {course.popular && (
                      <Badge className="bg-primary text-primary-foreground">Популярный</Badge>
                    )}
                    {course.new && (
                      <Badge className="bg-accent text-accent-foreground">Новый</Badge>
                    )}
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-3 right-3">
                    <span className="text-2xl font-display text-foreground">
                      {course.price.toLocaleString('ru-RU')} ₽
                    </span>
                  </div>
                </div>

                <CardContent className="p-5">
                  <Badge variant="outline" className="mb-3">
                    {course.instrument}
                  </Badge>
                  
                  <h3 className="font-display text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-4">
                    {course.teacher}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.lessons} уроков</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {course.level}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {course.age}
                    </Badge>
                  </div>

                  <Button variant="hero" className="w-full mt-4" onClick={() => navigate('/auth')}>
                    Записаться
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-16">
              <Music className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-display text-foreground mb-2">Курсы не найдены</h3>
              <p className="text-muted-foreground mb-6">Попробуйте изменить параметры поиска</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedInstrument(null);
                  setSelectedAge(null);
                  setSelectedLevel(null);
                  setSearchQuery('');
                }}
              >
                Сбросить все фильтры
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Courses;
