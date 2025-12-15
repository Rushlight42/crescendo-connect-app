import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  BookOpen,
  Calendar,
  DollarSign,
  TrendingUp,
  Music,
  Settings,
  LogOut,
  Bell,
  Search,
  MoreVertical,
  Plus,
  FileText,
  MessageSquare,
  Shield,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';

const AdminPanel = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    if (user?.role !== 'admin') {
      navigate('/dashboard');
    }
  }, [isAuthenticated, user, navigate]);

  if (!user || user.role !== 'admin') return null;

  const stats = [
    { label: 'Всего учеников', value: '256', change: '+12%', positive: true, icon: <Users className="w-5 h-5" /> },
    { label: 'Активных курсов', value: '18', change: '+3', positive: true, icon: <BookOpen className="w-5 h-5" /> },
    { label: 'Уроков сегодня', value: '34', change: '-2', positive: false, icon: <Calendar className="w-5 h-5" /> },
    { label: 'Доход за месяц', value: '₽847,000', change: '+18%', positive: true, icon: <DollarSign className="w-5 h-5" /> },
  ];

  const recentUsers = [
    { id: 1, name: 'Анна Козлова', email: 'anna@mail.ru', role: 'Ученик', status: 'active', joined: '2 дня назад' },
    { id: 2, name: 'Дмитрий Сидоров', email: 'dmitry@gmail.com', role: 'Ученик', status: 'active', joined: '3 дня назад' },
    { id: 3, name: 'Елена Попова', email: 'elena@yandex.ru', role: 'Преподаватель', status: 'pending', joined: '5 дней назад' },
    { id: 4, name: 'Михаил Иванов', email: 'mikhail@mail.ru', role: 'Ученик', status: 'active', joined: '1 неделю назад' },
  ];

  const recentActivity = [
    { id: 1, action: 'Новая регистрация', user: 'Анна Козлова', time: '5 мин назад', type: 'user' },
    { id: 2, action: 'Оплата курса', user: 'Михаил Иванов', time: '15 мин назад', type: 'payment' },
    { id: 3, action: 'Урок завершён', user: 'Мария Соколова', time: '1 час назад', type: 'lesson' },
    { id: 4, action: 'Новый отзыв', user: 'Дмитрий Сидоров', time: '2 часа назад', type: 'review' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Дашборд', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'users', label: 'Пользователи', icon: <Users className="w-5 h-5" />, badge: 5 },
    { id: 'courses', label: 'Курсы', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'schedule', label: 'Расписание', icon: <Calendar className="w-5 h-5" /> },
    { id: 'finances', label: 'Финансы', icon: <DollarSign className="w-5 h-5" /> },
    { id: 'content', label: 'Контент', icon: <FileText className="w-5 h-5" /> },
    { id: 'messages', label: 'Сообщения', icon: <MessageSquare className="w-5 h-5" />, badge: 12 },
    { id: 'settings', label: 'Настройки', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-card border-r border-border p-6 hidden lg:flex flex-col">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <span className="font-display text-xl text-foreground block">Мелодия</span>
            <span className="text-xs text-muted-foreground">Админ-панель</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              {item.icon}
              <span className="flex-1 text-left font-medium">{item.label}</span>
              {item.badge && (
                <span className="w-5 h-5 bg-primary text-[10px] text-primary-foreground rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-border space-y-2">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-muted-foreground hover:text-foreground"
            onClick={() => navigate('/dashboard')}
          >
            <Users className="w-4 h-4 mr-3" />
            Личный кабинет
          </Button>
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
            <div className="flex items-center gap-4 flex-1">
              <div className="relative max-w-md flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Поиск пользователей, курсов..."
                  className="pl-10 bg-muted/50 border-border/50"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-[10px] text-destructive-foreground rounded-full flex items-center justify-center">
                  8
                </span>
              </Button>
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary">А</AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-foreground">{user.name}</p>
                  <p className="text-xs text-muted-foreground">Администратор</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <div className="p-6 space-y-6">
          {/* Stats row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card key={index} className="border-border/50 bg-card/50 backdrop-blur overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="p-5 relative">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      {stat.icon}
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-medium ${stat.positive ? 'text-green-500' : 'text-red-500'}`}>
                      {stat.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {stat.change}
                    </div>
                  </div>
                  <p className="text-3xl font-display text-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent users */}
            <Card className="lg:col-span-2 border-border/50 bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Новые пользователи</CardTitle>
                  <CardDescription>Последние регистрации</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Добавить
                  </Button>
                  <Button variant="ghost" size="sm" className="text-primary">
                    Все <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUsers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-colors"
                    >
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary/10 text-primary text-sm">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground truncate">{user.name}</h4>
                        <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                      </div>
                      <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                        {user.role}
                      </Badge>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{user.joined}</span>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent activity */}
            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-foreground">Активность</CardTitle>
                <CardDescription>Последние события</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        activity.type === 'user' ? 'bg-blue-500/10 text-blue-500' :
                        activity.type === 'payment' ? 'bg-green-500/10 text-green-500' :
                        activity.type === 'lesson' ? 'bg-purple-500/10 text-purple-500' :
                        'bg-yellow-500/10 text-yellow-500'
                      }`}>
                        {activity.type === 'user' && <Users className="w-4 h-4" />}
                        {activity.type === 'payment' && <DollarSign className="w-4 h-4" />}
                        {activity.type === 'lesson' && <Music className="w-4 h-4" />}
                        {activity.type === 'review' && <MessageSquare className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.user}</p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick actions */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-foreground">Быстрые действия</CardTitle>
              <CardDescription>Часто используемые функции</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <QuickAction icon={<Users />} label="Добавить ученика" />
                <QuickAction icon={<BookOpen />} label="Создать курс" />
                <QuickAction icon={<Calendar />} label="Расписание" />
                <QuickAction icon={<FileText />} label="Отчёты" />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

const QuickAction = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <button className="p-6 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all flex flex-col items-center gap-3 group">
    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <span className="text-sm font-medium text-foreground">{label}</span>
  </button>
);

export default AdminPanel;
