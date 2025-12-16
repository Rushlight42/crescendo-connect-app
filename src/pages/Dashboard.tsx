import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  BookOpen,
  Clock,
  Trophy,
  Music,
  Bell,
  LogOut,
  Star,
  Play,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/')} className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                <Music className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold text-foreground">Мелодия</span>
            </button>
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
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
              <LogOut className="w-4 h-4 mr-2" />
              Выйти
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">
            Добро пожаловать, {user.name.split(' ')[0]}!
          </h1>
          <p className="text-muted-foreground">Продолжайте своё музыкальное путешествие</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={<Clock className="w-5 h-5" />} label="Часов практики" value="24.5" />
          <StatCard icon={<BookOpen className="w-5 h-5" />} label="Пройдено уроков" value="25" />
          <StatCard icon={<Trophy className="w-5 h-5" />} label="Достижений" value="3/12" />
          <StatCard icon={<Star className="w-5 h-5" />} label="Средний балл" value="4.8" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming lessons */}
          <Card className="lg:col-span-2 border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Ближайшие уроки
              </CardTitle>
              <CardDescription>Ваше расписание занятий</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border border-border/50"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Music className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{lesson.subject}</h4>
                    <p className="text-sm text-muted-foreground">{lesson.teacher}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground">{lesson.time}</p>
                    <p className="text-sm text-muted-foreground">{lesson.date}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Trophy className="w-5 h-5 text-primary" />
                Достижения
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-xl text-center ${
                      achievement.unlocked
                        ? 'bg-primary/10 border border-primary/30'
                        : 'bg-muted/30 border border-border/50 opacity-50'
                    }`}
                  >
                    <div className="text-2xl mb-1">{achievement.icon}</div>
                    <p className="text-xs font-medium text-foreground">{achievement.name}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Courses progress */}
        <Card className="border-border/50 bg-card/50 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Play className="w-5 h-5 text-primary" />
              Мои курсы
            </CardTitle>
            <CardDescription>Прогресс обучения</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="p-5 rounded-xl bg-background/50 border border-border/50"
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
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

const StatCard = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <Card className="border-border/50 bg-card/50 backdrop-blur">
    <CardContent className="p-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </div>
      <p className="text-2xl font-semibold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </CardContent>
  </Card>
);

export default Dashboard;
