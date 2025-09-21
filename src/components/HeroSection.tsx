import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  Zap, 
  Users, 
  BookOpen, 
  ArrowRight,
  CheckCircle,
  Brain,
  Eye
} from 'lucide-react';
import heroImage from '@/assets/hero-truthguard.jpg';

interface HeroSectionProps {
  onStartAnalysis?: () => void;
}

export const HeroSection = ({ onStartAnalysis }: HeroSectionProps) => {
  const navigate = useNavigate();
  
  const stats = [
    { label: "Content Analyzed", value: "2.5M+", icon: Brain },
    { label: "Misinformation Detected", value: "450K+", icon: Eye },
    { label: "Users Protected", value: "1.2M+", icon: Shield },
    { label: "Community Contributors", value: "15K+", icon: Users }
  ];

  const features = [
    "Multi-modal AI analysis (text, images, URLs)",
    "Real-time credibility scoring",
    "Educational misinformation library", 
    "Community verification network"
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                <Zap className="w-3 h-3 mr-1" />
                AI-Powered Detection
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Combat{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Misinformation
                </span>{" "}
                with AI
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                VeriTruth empowers you to detect, verify, and learn about misinformation 
                using advanced artificial intelligence. Protect yourself and your community 
                from false information with real-time analysis and educational tools.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-trusted flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="gradient-primary text-white hover-glow"
                onClick={onStartAnalysis}
              >
                Start Analysis
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="hover-lift"
                onClick={() => navigate('/how-it-works')}
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Learn How It Works
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 animate-slide-up">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="p-6 glass hover-lift text-center">
                  <div className="p-3 rounded-xl bg-primary/10 w-fit mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {stat.value}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};