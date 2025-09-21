import { Shield, Menu, User, BookOpen, Users, BarChart3, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, useLocation } from 'react-router-dom';

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  return (
    <header className="w-full bg-card/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="p-2 rounded-xl gradient-primary">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">VeriTruth</h1>
            <p className="text-xs text-muted-foreground">Your Guardian Against Misinformation</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`${location.pathname === '/' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => navigate('/')}
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`${location.pathname === '/how-it-works' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => navigate('/how-it-works')}
          >
            <BookOpen className="w-4 h-4 mr-2" />
            How It Works
          </Button>
        </nav>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Button variant="ghost" size="sm">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};