import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  BookOpen,
  Clock,
  Trophy,
  MessageSquare,
  Music,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Play,
  CheckCircle,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';

const Dashboard = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  const upcomingLessons = [
    { id: 1, subject: 'Фортепиано', teacher: 'Мария Соколова', time: '15:00', date: 'Сегодня' },
    { id: 2, subject: 'Теория музыки', teacher: 'Алексей Волков', time: '17:00', date: 'Завтра' },
    { id: 3, subject: 'Фортепиано', teacher: 'Мария Соколова', time: '15:00', date: 'Пт, 20 дек' },
  ];

  const courses = [
    { id: 1, name: 'Фортепиано для начинающих', progress: 65, lessons: 24, completed: 16 },
    { id: 2, name: 'Теория музыки', progress: 40, lessons: 12, completed: 5 },
    { id: 3, name: 'Сольфеджио', progress: 20, lessons: 18, completed: 4 },
  ];

  const achievements = [
    { id: 1, name: 'Первые шаги', icon: '🎵', unlocked: true },
    { id: 2, name: 'Неделя практики', icon: '🔥', unlocked: true },
    { id: 3, name: 'Мастер гамм', icon: '🎹', unlocked: true },
    { id: 4, name: 'Виртуоз', icon: '⭐', unlocked: false },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-card border-r border-border p-6 hidden lg:flex flex-col">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
            <Music className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl text-foreground">Мелодия</span>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem icon={<BookOpen />} label="Дашборд" active />
          <NavItem icon={<Calendar />} label="Расписание" />
          <NavItem icon={<Play />} label="Мои курсы" />
          <NavItem icon={<CheckCircle />} label="Домашние задания" badge={3} />
          <NavItem icon={<MessageSquare />} label="Сообщения" badge={2} />
          <NavItem icon={<Trophy />} label="Достижения" />
          <NavItem icon={<Settings />} label="Настройки" />
        </nav>

        <div className="pt-6 border-t border-border">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-3" />
            Выйти
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-display text-foreground">
                Добро пожаловать, {user.name.split(' ')[0]}!
              </h1>
              <p className="text-muted-foreground text-sm">Продолжайте своё музыкальное путешествие</p>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-[10px] text-primary-foreground rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>
              <Avatar className="w-10 h-10 border-2 border-primary/20">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="bg-primary/10 text-primary">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <div className="p-6 space-y-6">
          {/* Stats row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              icon={<Clock className="w-5 h-5" />}
              label="Часов практики"
              value="24.5"
              change="+2.5 за неделю"
              positive
            />
            <StatCard
              icon={<BookOpen className="w-5 h-5" />}
              label="Пройдено уроков"
              value="25"
              change="3 курса активны"
            />
            <StatCard
              icon={<Trophy className="w-5 h-5" />}
              label="Достижений"
              value="3/12"
              change="Новое доступно!"
              positive
            />
            <StatCard
              icon={<Star className="w-5 h-5" />}
              label="Средний балл"
              value="4.8"
              change="Отлично!"
              positive
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upcoming lessons */}
            <Card className="lg:col-span-2 border-border/50 bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Ближайшие уроки</CardTitle>
                  <CardDescription>Ваше расписание занятий</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-primary">
                  Все <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Music className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{lesson.subject}</h4>
                      <p className="text-sm text-muted-foreground">{lesson.teacher}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">{lesson.time}</p>
                      <p className="text-sm text-muted-foreground">{lesson.date}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Подробнее
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-foreground">Достижения</CardTitle>
                <CardDescription>Ваш прогресс и награды</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`p-4 rounded-xl text-center transition-all ${
                        achievement.unlocked
                          ? 'bg-primary/10 border border-primary/30'
                          : 'bg-muted/30 border border-border/50 opacity-50'
                      }`}
                    >
                      <div className="text-3xl mb-2">{achievement.icon}</div>
                      <p className="text-xs font-medium text-foreground">{achievement.name}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Courses progress */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-foreground">Мои курсы</CardTitle>
                <CardDescription>Прогресс обучения по направлениям</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                Все курсы <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="p-5 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg"
                  >
                    <h4 className="font-medium text-foreground mb-3">{course.name}</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Прогресс</span>
                        <span className="text-primary font-medium">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                      <p className="text-xs text-muted-foreground">
                        {course.completed} из {course.lessons} уроков
                      </p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-4">
                      Продолжить
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

// Helper components
const NavItem = ({
  icon,
  label,
  active,
  badge,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: number;
}) => (
  <button
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active
        ? 'bg-primary/10 text-primary'
        : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
    }`}
  >
    {icon}
    <span className="flex-1 text-left font-medium">{label}</span>
    {badge && (
      <span className="w-5 h-5 bg-primary text-[10px] text-primary-foreground rounded-full flex items-center justify-center">
        {badge}
      </span>
    )}
  </button>
);

const StatCard = ({
  icon,
  label,
  value,
  change,
  positive,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
  positive?: boolean;
}) => (
  <Card className="border-border/50 bg-card/50 backdrop-blur">
    <CardContent className="p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <p className="text-3xl font-display text-foreground mb-1">{value}</p>
      <p className={`text-xs ${positive ? 'text-green-500' : 'text-muted-foreground'}`}>{change}</p>
    </CardContent>
  </Card>
);

export default Dashboard;
