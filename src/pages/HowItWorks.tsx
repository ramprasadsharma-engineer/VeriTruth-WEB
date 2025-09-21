import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { 
  ArrowRight,
  Brain,
  Search,
  Shield,
  Users,
  Zap,
  CheckCircle,
  AlertTriangle,
  FileText,
  Image,
  Link,
  BarChart3,
  BookOpen,
  MessageSquare
} from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Submit Content",
      description: "Paste any suspicious text, upload an image, or share a URL you want to verify.",
      icon: FileText,
      color: "primary",
      details: [
        "Text messages from WhatsApp, social media posts",
        "Images, memes, screenshots",
        "News articles, blog posts, URLs",
        "Videos and audio content"
      ]
    },
    {
      number: "02", 
      title: "AI Analysis",
      description: "Our advanced AI system analyzes the content using multiple detection techniques.",
      icon: Brain,
      color: "trusted",
      details: [
        "Natural Language Processing",
        "Image recognition and reverse search",
        "Source credibility verification",
        "Pattern matching against known misinformation"
      ]
    },
    {
      number: "03",
      title: "Get Results",
      description: "Receive a detailed credibility score with explanations and recommendations.",
      icon: BarChart3,
      color: "warning",
      details: [
        "Trust score from 0-100",
        "Confidence level of analysis",
        "Detected manipulation techniques",
        "Sources checked and verified"
      ]
    },
    {
      number: "04",
      title: "Take Action",
      description: "Use the insights to make informed decisions about sharing or believing the content.",
      icon: Shield,
      color: "danger",
      details: [
        "Export detailed PDF reports",
        "Share findings with others",
        "Report to community",
        "Learn from educational resources"
      ]
    }
  ];

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Get results in under 2 seconds with our optimized AI models"
    },
    {
      icon: Brain,
      title: "Multi-Modal AI",
      description: "Analyzes text, images, videos, and URLs using advanced machine learning"
    },
    {
      icon: Search,
      title: "Source Verification",
      description: "Cross-checks information against 50+ trusted fact-checking sources"
    },
    {
      icon: Users,
      title: "Community Powered",
      description: "Leverages collective intelligence from our verified community members"
    },
    {
      icon: BookOpen,
      title: "Educational",
      description: "Learn about misinformation techniques while getting analysis results"
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data is analyzed securely and never stored permanently"
    }
  ];

  const detectionTechniques = [
    {
      name: "Emotional Manipulation",
      description: "Detects content designed to trigger strong emotional responses",
      examples: ["Fear-mongering", "Outrage bait", "Sensational headlines"]
    },
    {
      name: "Source Credibility",
      description: "Evaluates the reliability and track record of information sources",
      examples: ["Author verification", "Publication history", "Editorial standards"]
    },
    {
      name: "Fact Pattern Matching",
      description: "Compares against database of known false claims and misinformation",
      examples: ["Debunked stories", "Recycled hoaxes", "Conspiracy theories"]
    },
    {
      name: "Visual Analysis",
      description: "Analyzes images and videos for manipulation or misleading context",
      examples: ["Deepfakes", "Photo editing", "Context switching"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-primary/5 to-trusted/5">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge className="bg-primary/10 text-primary border-primary/20">
              <Brain className="w-4 h-4 mr-2" />
              How VeriTruth Works
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-bold">
              Simple, Powerful{" "}
              <span className="bg-gradient-to-r from-primary to-trusted bg-clip-text text-transparent">
                Misinformation Detection
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Understand how our AI-powered platform helps you identify, verify, and learn about 
              misinformation in just a few simple steps.
            </p>

            <div className="flex justify-center gap-4">
              <Button size="lg" className="gradient-primary text-white" onClick={() => window.location.href = '/'}>
                Try It Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg">
                <MessageSquare className="w-4 h-4 mr-2" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Steps */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered system makes misinformation detection simple and accessible for everyone
            </p>
          </div>

          <div className="grid gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="grid lg:grid-cols-2 gap-8 items-center">
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''} space-y-6`}>
                    <div className="flex items-center gap-4">
                      <div className={`text-6xl font-bold text-${step.color}/20`}>
                        {step.number}
                      </div>
                      <div className={`p-3 rounded-xl bg-${step.color}/10`}>
                        <IconComponent className={`w-8 h-8 text-${step.color}`} />
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {step.description}
                      </p>
                      
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm uppercase tracking-wide">Examples:</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {step.details.map((detail, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-trusted flex-shrink-0" />
                              <span className="text-sm">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <Card className="p-8 glass hover-lift">
                      <div className="text-center space-y-4">
                        <div className={`p-6 rounded-full bg-${step.color}/10 w-fit mx-auto`}>
                          <IconComponent className={`w-12 h-12 text-${step.color}`} />
                        </div>
                        <div className="space-y-2">
                          <div className={`text-3xl font-bold text-${step.color}`}>
                            Step {step.number}
                          </div>
                          <h4 className="text-xl font-semibold">{step.title}</h4>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold">Powerful Features</h2>
            <p className="text-muted-foreground">
              Advanced AI technology meets user-friendly design
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="p-6 glass hover-lift">
                  <div className="space-y-4">
                    <div className="p-3 rounded-lg bg-primary/10 w-fit">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detection Techniques */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold">AI Detection Techniques</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our AI uses multiple sophisticated techniques to identify misinformation patterns
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {detectionTechniques.map((technique, index) => (
              <Card key={index} className="p-6 glass">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-warning/10">
                      <AlertTriangle className="w-5 h-5 text-warning" />
                    </div>
                    <h3 className="font-semibold">{technique.name}</h3>
                  </div>
                  
                  <p className="text-muted-foreground">{technique.description}</p>
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Detects:</h4>
                    <div className="flex flex-wrap gap-2">
                      {technique.examples.map((example, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Ready to Combat Misinformation?</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Join thousands of users who are already protecting themselves and their 
              communities from false information.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => window.location.href = '/'}
            >
              Start Analyzing Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Users className="w-4 h-4 mr-2" />
              Join Community
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-2xl font-bold">2.5M+</div>
              <div className="text-sm opacity-75">Content Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">94.8%</div>
              <div className="text-sm opacity-75">Accuracy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">1.2M+</div>
              <div className="text-sm opacity-75">Users Protected</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorks;
