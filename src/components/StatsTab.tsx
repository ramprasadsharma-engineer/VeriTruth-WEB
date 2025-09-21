import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Shield,
  Zap,
  Globe,
  TrendingUp,
  Calendar,
  Users,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Activity
} from 'lucide-react';

interface StatData {
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
}

export const StatsTab = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'24h' | '7d' | '30d' | '90d'>('30d');
  const [stats, setStats] = useState({
    accuracy: { value: '94.8%', change: '+2.3%', trend: 'up' as const },
    usersProtected: { value: '1.2M', change: '+15%', trend: 'up' as const },
    misinformationDetected: { value: '450K', change: '+8%', trend: 'up' as const },
    responseTime: { value: '1.2s', change: '-0.3s', trend: 'up' as const }
  });

  const [liveStats, setLiveStats] = useState({
    activeAnalyses: 23,
    queuedAnalyses: 7,
    communityReports: 156
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        activeAnalyses: Math.max(0, prev.activeAnalyses + Math.floor(Math.random() * 6) - 2),
        queuedAnalyses: Math.max(0, prev.queuedAnalyses + Math.floor(Math.random() * 4) - 1),
        communityReports: prev.communityReports + Math.floor(Math.random() * 3)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const categoryData = [
    { category: "Health & Medical", percentage: 35, color: "danger", count: "157.5K" },
    { category: "Political Claims", percentage: 28, color: "warning", count: "126K" },
    { category: "Financial Schemes", percentage: 20, color: "primary", count: "90K" },
    { category: "Technology", percentage: 17, color: "trusted", count: "76.5K" }
  ];

  const contentTypeData = [
    { type: "Text Content", count: "1.8M", color: "primary", percentage: 60 },
    { type: "Images & Memes", count: "450K", color: "trusted", percentage: 15 },
    { type: "URLs & Links", count: "320K", color: "warning", percentage: 15 },
    { type: "Videos", count: "180K", color: "danger", percentage: 10 }
  ];

  const recentTrends = [
    { name: "Fake Health Cures", change: "+45%", severity: "high" },
    { name: "Political Deepfakes", change: "+23%", severity: "high" },
    { name: "Investment Scams", change: "+18%", severity: "medium" },
    { name: "Celebrity Hoaxes", change: "-12%", severity: "low" }
  ];

  const updateStatsForPeriod = (period: '24h' | '7d' | '30d' | '90d') => {
    setSelectedPeriod(period);
    // Simulate different data for different periods
    const multipliers = { '24h': 0.1, '7d': 0.4, '30d': 1, '90d': 2.8 };
    const multiplier = multipliers[period];
    
    setStats({
      accuracy: { 
        value: `${(94.8 - Math.random() * 2).toFixed(1)}%`, 
        change: `${(Math.random() * 3).toFixed(1)}%`, 
        trend: 'up' 
      },
      usersProtected: { 
        value: `${(1.2 * multiplier).toFixed(1)}M`, 
        change: `+${(10 + Math.random() * 10).toFixed(0)}%`, 
        trend: 'up' 
      },
      misinformationDetected: { 
        value: `${Math.floor(450 * multiplier)}K`, 
        change: `+${(5 + Math.random() * 8).toFixed(0)}%`, 
        trend: 'up' 
      },
      responseTime: { 
        value: `${(1.0 + Math.random() * 0.5).toFixed(1)}s`, 
        change: `-${(Math.random() * 0.5).toFixed(1)}s`, 
        trend: 'up' 
      }
    });
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl font-bold">Platform Statistics</h2>
        <p className="text-muted-foreground">
          Real-time insights into our misinformation detection efforts
        </p>
      </div>

      {/* Time Period Selector */}
      <div className="flex justify-center gap-2">
        {[
          { key: '24h', label: '24 Hours' },
          { key: '7d', label: '7 Days' },
          { key: '30d', label: '30 Days' },
          { key: '90d', label: '90 Days' }
        ].map((period) => (
          <Button
            key={period.key}
            variant={selectedPeriod === period.key ? 'default' : 'outline'}
            size="sm"
            onClick={() => updateStatsForPeriod(period.key as any)}
          >
            <Calendar className="w-4 h-4 mr-1" />
            {period.label}
          </Button>
        ))}
      </div>

      {/* Live Stats Banner */}
      <Card className="p-4 glass border-primary/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            <span className="font-medium">Live Statistics</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-1">
              <Activity className="w-4 h-4 text-primary" />
              <span>{liveStats.activeAnalyses} Active</span>
            </div>
            <div className="flex items-center gap-1">
              <BarChart3 className="w-4 h-4 text-warning" />
              <span>{liveStats.queuedAnalyses} Queued</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4 text-trusted" />
              <span>{liveStats.communityReports} Reports</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 glass text-center hover-lift">
          <div className="p-3 rounded-xl gradient-primary w-fit mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div className="text-3xl font-bold mb-2">{stats.accuracy.value}</div>
          <div className="text-sm text-muted-foreground mb-1">Detection Accuracy</div>
          <div className="text-xs text-trusted flex items-center justify-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {stats.accuracy.change} this {selectedPeriod === '24h' ? 'day' : selectedPeriod === '7d' ? 'week' : 'month'}
          </div>
        </Card>

        <Card className="p-6 glass text-center hover-lift">
          <div className="p-3 rounded-xl gradient-trust w-fit mx-auto mb-4">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <div className="text-3xl font-bold mb-2">{stats.usersProtected.value}</div>
          <div className="text-sm text-muted-foreground mb-1">Users Protected</div>
          <div className="text-xs text-trusted flex items-center justify-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {stats.usersProtected.change} this period
          </div>
        </Card>

        <Card className="p-6 glass text-center hover-lift">
          <div className="p-3 rounded-xl bg-warning/20 w-fit mx-auto mb-4">
            <Globe className="w-8 h-8 text-warning" />
          </div>
          <div className="text-3xl font-bold mb-2">{stats.misinformationDetected.value}</div>
          <div className="text-sm text-muted-foreground mb-1">Misinformation Detected</div>
          <div className="text-xs text-warning flex items-center justify-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {stats.misinformationDetected.change} this period
          </div>
        </Card>

        <Card className="p-6 glass text-center hover-lift">
          <div className="p-3 rounded-xl bg-trusted/20 w-fit mx-auto mb-4">
            <Activity className="w-8 h-8 text-trusted" />
          </div>
          <div className="text-3xl font-bold mb-2">{stats.responseTime.value}</div>
          <div className="text-sm text-muted-foreground mb-1">Avg Response Time</div>
          <div className="text-xs text-trusted flex items-center justify-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {stats.responseTime.change} improvement
          </div>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 glass">
          <h3 className="text-lg font-semibold mb-4">Top Misinformation Categories</h3>
          <div className="space-y-4">
            {categoryData.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.category}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {item.count}
                    </Badge>
                    <span className="text-sm font-medium w-8">{item.percentage}%</span>
                  </div>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 glass">
          <h3 className="text-lg font-semibold mb-4">Analysis by Content Type</h3>
          <div className="space-y-3">
            {contentTypeData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full bg-${item.color}`}></div>
                  <span className="text-sm font-medium">{item.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold text-${item.color}`}>{item.count}</span>
                  <span className="text-xs text-muted-foreground">({item.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Trending Misinformation Types */}
      <Card className="p-6 glass">
        <h3 className="text-lg font-semibold mb-4">Trending Misinformation Types</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentTrends.map((trend, index) => (
            <div key={index} className="p-4 rounded-lg bg-muted/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{trend.name}</span>
                {trend.severity === 'high' && <AlertTriangle className="w-4 h-4 text-danger" />}
                {trend.severity === 'medium' && <AlertTriangle className="w-4 h-4 text-warning" />}
                {trend.severity === 'low' && <CheckCircle className="w-4 h-4 text-trusted" />}
              </div>
              <div className={`text-lg font-bold ${
                trend.change.startsWith('+') ? 'text-warning' : 'text-trusted'
              }`}>
                {trend.change}
              </div>
              <div className="text-xs text-muted-foreground">vs last period</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Global Impact */}
      <Card className="p-6 glass gradient-primary text-white">
        <div className="text-center space-y-4">
          <Globe className="w-12 h-12 mx-auto opacity-90" />
          <div>
            <h3 className="text-xl font-bold">Global Impact</h3>
            <p className="text-sm opacity-90 mb-4">
              WiseWatch AI is protecting communities worldwide from misinformation
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">195</div>
              <div className="text-xs opacity-75">Countries</div>
            </div>
            <div>
              <div className="text-2xl font-bold">47</div>
              <div className="text-xs opacity-75">Languages</div>
            </div>
            <div>
              <div className="text-2xl font-bold">99.2%</div>
              <div className="text-xs opacity-75">Uptime</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
