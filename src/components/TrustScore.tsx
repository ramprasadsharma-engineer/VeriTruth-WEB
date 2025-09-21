import { Shield, AlertTriangle, X } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface TrustScoreProps {
  score: number;
  confidence: number;
  size?: 'sm' | 'lg';
  showDetails?: boolean;
}

export const TrustScore = ({ score, confidence, size = 'lg', showDetails = true }: TrustScoreProps) => {
  const getTrustLevel = (score: number) => {
    if (score >= 71) return { level: 'High', color: 'trusted', icon: Shield };
    if (score >= 31) return { level: 'Medium', color: 'warning', icon: AlertTriangle };
    return { level: 'Low', color: 'danger', icon: X };
  };

  const trust = getTrustLevel(score);
  const IconComponent = trust.icon;

  return (
    <div className={`flex ${size === 'lg' ? 'gap-6' : 'gap-3'} items-center`}>
      {/* Score Circle */}
      <div className={`relative ${size === 'lg' ? 'w-20 h-20' : 'w-12 h-12'}`}>
        <svg
          className={`${size === 'lg' ? 'w-20 h-20' : 'w-12 h-12'} transform -rotate-90`}
          viewBox="0 0 36 36"
        >
          {/* Background circle */}
          <path
            d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="3"
          />
          {/* Progress circle */}
          <path
            d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
            fill="none"
            stroke={`hsl(var(--${trust.color}))`}
            strokeWidth="3"
            strokeDasharray={`${score}, 100`}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <IconComponent className={`${size === 'lg' ? 'w-6 h-6' : 'w-4 h-4'} text-${trust.color}`} />
          <span className={`${size === 'lg' ? 'text-lg' : 'text-sm'} font-bold text-${trust.color}`}>
            {score}
          </span>
        </div>
      </div>

      {/* Details */}
      {showDetails && (
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className={`${size === 'lg' ? 'text-xl' : 'text-lg'} font-semibold text-${trust.color}`}>
              {trust.level} Trust
            </h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium bg-${trust.color} text-${trust.color}-foreground`}>
              {score}/100
            </span>
          </div>
          <p className={`${size === 'lg' ? 'text-sm' : 'text-xs'} text-muted-foreground mb-3`}>
            AI Confidence: {confidence}%
          </p>
          <Progress 
            value={confidence} 
            className={`${size === 'lg' ? 'h-2' : 'h-1.5'} bg-muted`}
          />
        </div>
      )}
    </div>
  );
};