import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Eye, 
  Heart, 
  TrendingUp, 
  Image, 
  MessageSquare,
  ExternalLink,
  AlertCircle
} from 'lucide-react';

const techniques = [
  {
    id: 1,
    name: "Emotional Manipulation",
    description: "Using fear, anger, or outrage to bypass critical thinking",
    icon: Heart,
    examples: ["Fear-mongering headlines", "Outrage bait", "Emotional imagery"],
    severity: "high",
    color: "danger"
  },
  {
    id: 2,
    name: "Cherry-Picking Data",
    description: "Selecting only data that supports a predetermined conclusion",
    icon: TrendingUp,
    examples: ["Misleading statistics", "Selective reporting", "Out-of-context quotes"],
    severity: "medium",
    color: "warning"
  },
  {
    id: 3,
    name: "Deepfakes & Manipulated Media",
    description: "AI-generated or digitally altered images and videos",
    icon: Image,
    examples: ["Face swapping", "Audio manipulation", "Context switching"],
    severity: "high",
    color: "danger"
  },
  {
    id: 4,
    name: "Echo Chamber Amplification",
    description: "Reinforcing existing beliefs through selective information exposure",
    icon: MessageSquare,
    examples: ["Algorithm bias", "Filter bubbles", "Confirmation bias"],
    severity: "medium",
    color: "warning"
  },
  {
    id: 5,
    name: "False Authority",
    description: "Misrepresenting credentials or expertise to lend credibility",
    icon: Eye,
    examples: ["Fake expert opinions", "Misleading credentials", "Appeal to authority"],
    severity: "high",
    color: "danger"
  },
  {
    id: 6,
    name: "Clickbait Headlines",
    description: "Sensationalized titles designed to generate clicks over accuracy",
    icon: AlertCircle,
    examples: ["Exaggerated claims", "Question headlines", "Emotional triggers"],
    severity: "low",
    color: "trusted"
  }
];

export const MisinformationLibrary = () => {
  const [selectedTechnique, setSelectedTechnique] = useState<any>(null);
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Misinformation Techniques Library</h2>
        <p className="text-muted-foreground">
          Learn to identify common manipulation tactics used to spread false information
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {techniques.map((technique) => {
          const IconComponent = technique.icon;
          return (
            <Card 
              key={technique.id} 
              className="p-6 glass hover-lift cursor-pointer transition-smooth"
              onClick={() => setSelectedTechnique(technique)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-2 rounded-lg bg-${technique.color}/10`}>
                  <IconComponent className={`w-5 h-5 text-${technique.color}`} />
                </div>
                <Badge 
                  variant={technique.severity === 'high' ? 'destructive' : 
                          technique.severity === 'medium' ? 'outline' : 'secondary'}
                  className="text-xs"
                >
                  {technique.severity}
                </Badge>
              </div>

              <h3 className="font-semibold mb-2">{technique.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {technique.description}
              </p>

              <div className="space-y-3">
                <div>
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                    Common Examples
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {technique.examples.map((example, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {example}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => window.open(`https://en.wikipedia.org/wiki/Misinformation`, '_blank')}
                >
                  <ExternalLink className="w-3 h-3 mr-2" />
                  Learn More
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="p-6 glass text-center">
        <h3 className="text-lg font-semibold mb-2">Interactive Learning Modules</h3>
        <p className="text-muted-foreground mb-4">
          Take our comprehensive course to become a misinformation detection expert
        </p>
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          <Badge variant="secondary">15 Modules</Badge>
          <Badge variant="secondary">Interactive Quizzes</Badge>
          <Badge variant="secondary">Real Examples</Badge>
          <Badge variant="secondary">Certification</Badge>
        </div>
        <Button 
          className="gradient-primary text-white hover-glow"
          onClick={() => {
            // Scroll to interactive learning section or switch to a learning tab
            const event = new CustomEvent('switchToInteractiveLearning');
            window.dispatchEvent(event);
          }}
        >
          Start Learning Journey
        </Button>
      </Card>

      {/* Technique Detail Modal */}
      {selectedTechnique && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg bg-${selectedTechnique.color}/10`}>
                    <selectedTechnique.icon className={`w-6 h-6 text-${selectedTechnique.color}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedTechnique.name}</h3>
                    <Badge 
                      variant={selectedTechnique.severity === 'high' ? 'destructive' : 
                              selectedTechnique.severity === 'medium' ? 'outline' : 'secondary'}
                    >
                      {selectedTechnique.severity} severity
                    </Badge>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedTechnique(null)}>
                  ✕
                </Button>
              </div>

              <p className="text-muted-foreground">{selectedTechnique.description}</p>

              <div className="space-y-3">
                <h4 className="font-semibold">Common Examples:</h4>
                <ul className="space-y-2">
                  {selectedTechnique.examples.map((example: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      <span className="text-sm">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">How to Spot It:</h4>
                <div className="p-4 rounded-lg bg-muted/30">
                  <ul className="text-sm space-y-1">
                    {selectedTechnique.name === 'Emotional Manipulation' && (
                      <>
                        <li>• Look for extreme language (SHOCKING, URGENT, BREAKING)</li>
                        <li>• Check if the content makes you feel angry or scared</li>
                        <li>• Notice if it pressures you to act quickly</li>
                      </>
                    )}
                    {selectedTechnique.name === 'Cherry-Picking Data' && (
                      <>
                        <li>• Look for missing context or timeframes</li>
                        <li>• Check if opposing data is mentioned</li>
                        <li>• Verify the source of statistics</li>
                      </>
                    )}
                    {selectedTechnique.name === 'False Authority' && (
                      <>
                        <li>• Verify the person's actual credentials</li>
                        <li>• Check if they're speaking in their field of expertise</li>
                        <li>• Look for peer consensus on the topic</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  className="flex-1"
                  onClick={() => {
                    setSelectedTechnique(null);
                    const event = new CustomEvent('switchToInteractiveLearning');
                    window.dispatchEvent(event);
                  }}
                >
                  Practice Identifying This
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.open(`https://en.wikipedia.org/wiki/Misinformation`, '_blank')}
                >
                  Learn More
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};