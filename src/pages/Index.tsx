import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { ContentAnalyzer } from '@/components/ContentAnalyzer';
import { EnhancedAnalysisResults } from '@/components/EnhancedAnalysisResults';
import { MisinformationLibrary } from '@/components/MisinformationLibrary';
import { CommunityFeed } from '@/components/CommunityFeed';
import { InteractiveLearning } from '@/components/InteractiveLearning';
import { StatsTab } from '@/components/StatsTab';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface AnalysisResult {
  type: 'text' | 'url' | 'image';
  content: string;
  score: number;
  confidence: number;
  issues: string[];
  techniques: string[];
  patterns?: string[];
  sources_checked?: string[];
  explanation?: string;
  language?: string;
  cultural_context?: string;
}

const Index = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [currentSection, setCurrentSection] = useState<'home' | 'analyze' | 'learn' | 'community' | 'stats'>('home');

  const handleAnalyze = (result: AnalysisResult) => {
    setAnalysisResult(result);
  };

  const scrollToAnalyzer = () => {
    const analyzerSection = document.getElementById('analyzer-section');
    if (analyzerSection) {
      analyzerSection.scrollIntoView({ behavior: 'smooth' });
    }
    setCurrentSection('analyze');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <HeroSection onStartAnalysis={scrollToAnalyzer} />

      {/* Analyzer Section */}
      <div id="analyzer-section" className="container mx-auto px-4 py-16">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl font-bold">AI-Powered Analysis</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Submit any content - text, images, or URLs - and get instant AI-powered misinformation detection 
            with detailed explanations and credibility scoring.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <ContentAnalyzer onAnalyze={handleAnalyze} />
          <div>
            {analysisResult ? (
              <EnhancedAnalysisResults result={analysisResult} />
            ) : (
              <Card className="p-8 glass text-center">
                <div className="p-4 rounded-full bg-muted/50 w-fit mx-auto mb-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-primary animate-pulse"></div>
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">Ready to Analyze</h3>
                <p className="text-muted-foreground">
                  Submit content using the analyzer to see detailed AI-powered 
                  misinformation detection results appear here.
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Sections */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center gap-4 mb-12">
          <Button 
            variant={currentSection === 'learn' ? 'default' : 'outline'}
            onClick={() => setCurrentSection('learn')}
            className="flex items-center gap-2"
          >
            📚 Learn About Misinformation
          </Button>
          <Button 
            variant={currentSection === 'community' ? 'default' : 'outline'}
            onClick={() => setCurrentSection('community')}
            className="flex items-center gap-2"
          >
            👥 Community Reports
          </Button>
          <Button 
            variant={currentSection === 'stats' ? 'default' : 'outline'}
            onClick={() => setCurrentSection('stats')}
            className="flex items-center gap-2"
          >
            📊 Platform Statistics
          </Button>
        </div>

        {/* Dynamic Content Based on Selection */}
        {currentSection === 'learn' && (
          <div className="space-y-12">
            <MisinformationLibrary />
            <InteractiveLearning />
          </div>
        )}

        {currentSection === 'community' && <CommunityFeed />}
        {currentSection === 'stats' && <StatsTab />}
      </div>

      <Footer />
    </div>
  );
};

export default Index;