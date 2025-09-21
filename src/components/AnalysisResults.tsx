import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { TrustScore } from './TrustScore';
import { 
  AlertTriangle, 
  Eye, 
  Brain, 
  Share2, 
  BookOpen,
  ExternalLink,
  Clock,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AnalysisResult {
  type: 'text' | 'url' | 'image';
  content: string;
  score: number;
  confidence: number;
  issues: string[];
  techniques: string[];
}

interface AnalysisResultsProps {
  result: AnalysisResult;
}

export const AnalysisResults = ({ result }: AnalysisResultsProps) => {
  const getTrustLevel = (score: number) => {
    if (score >= 71) return { level: 'Trusted', color: 'trusted', description: 'This content appears credible with minimal red flags.' };
    if (score >= 31) return { level: 'Questionable', color: 'warning', description: 'This content shows some concerning patterns that warrant verification.' };
    return { level: 'Suspicious', color: 'danger', description: 'This content exhibits multiple misinformation indicators.' };
  };

  const trust = getTrustLevel(result.score);

  const mockSourceAnalysis = {
    domain: "unverifiedsite.net",
    domainAge: "3 months",
    sslStatus: "Valid",
    reputation: "Unknown",
    socialShares: 1250
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Main Trust Score Card */}
      <Card className="p-6 glass">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold mb-2">Analysis Results</h3>
            <p className="text-sm text-muted-foreground">
              AI-powered verification complete
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <BookOpen className="w-4 h-4 mr-2" />
              Learn More
            </Button>
          </div>
        </div>

        <TrustScore score={result.score} confidence={result.confidence} />
        
        <div className="mt-4 p-4 rounded-lg bg-muted/50">
          <p className="text-sm">{trust.description}</p>
        </div>
      </Card>

      {/* Content Analysis */}
      <Card className="p-6 glass">
        <div className="flex items-center gap-3 mb-4">
          <Brain className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Content Analysis</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Issues Found */}
          <div>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              Issues Detected
            </h4>
            <div className="space-y-2">
              {result.issues.map((issue, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-warning" />
                  <span className="text-sm">{issue}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Techniques Identified */}
          <div>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <Eye className="w-4 h-4 text-danger" />
              Manipulation Techniques
            </h4>
            <div className="flex flex-wrap gap-2">
              {result.techniques.map((technique, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {technique}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Source Analysis (for URLs) */}
      {result.type === 'url' && (
        <Card className="p-6 glass">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Source Analysis</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Domain</p>
              <p className="text-sm font-medium">{mockSourceAnalysis.domain}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Domain Age</p>
              <p className="text-sm font-medium">{mockSourceAnalysis.domainAge}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">SSL Status</p>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-trusted" />
                <p className="text-sm font-medium">{mockSourceAnalysis.sslStatus}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Social Shares</p>
              <p className="text-sm font-medium">{mockSourceAnalysis.socialShares.toLocaleString()}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Verification Steps */}
      <Card className="p-6 glass">
        <h3 className="text-lg font-semibold mb-4">Recommended Verification Steps</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-primary">1</span>
            </div>
            <div>
              <p className="font-medium">Cross-reference with credible sources</p>
              <p className="text-sm text-muted-foreground">
                Check established news outlets and fact-checking websites
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-primary">2</span>
            </div>
            <div>
              <p className="font-medium">Verify source credibility</p>
              <p className="text-sm text-muted-foreground">
                Research the author and publication's track record
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-primary">3</span>
            </div>
            <div>
              <p className="font-medium">Check publication date and context</p>
              <p className="text-sm text-muted-foreground">
                Ensure the information is current and contextually relevant
              </p>
            </div>
          </div>
        </div>
        
        <Separator className="my-4" />
        
        <Button variant="outline" className="w-full">
          <ExternalLink className="w-4 h-4 mr-2" />
          View Detailed Verification Guide
        </Button>
      </Card>
    </div>
  );
};