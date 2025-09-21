import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { TrustScore } from './TrustScore';
import { 
  MessageSquare, 
  ThumbsUp, 
  Share2, 
  Clock, 
  TrendingUp,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

const communityPosts = [
  {
    id: 1,
    user: {
      name: "Dr. Priya Sharma",
      avatar: "PS",
      verified: true,
      role: "Fact-Checker"
    },
    type: "analysis",
    content: "WhatsApp forward claiming 'miracle cure for diabetes' spreading rapidly",
    trustScore: 15,
    confidence: 92,
    timestamp: "2 hours ago",
    engagement: { likes: 45, comments: 12, shares: 8 },
    status: "debunked"
  },
  {
    id: 2,
    user: {
      name: "Community Moderator",
      avatar: "CM",
      verified: true,
      role: "Moderator"
    },
    type: "alert",
    content: "Trending: Fake video of political rally with 50K+ shares",
    trustScore: 8,
    confidence: 88,
    timestamp: "4 hours ago",
    engagement: { likes: 123, comments: 34, shares: 67 },
    status: "investigating"
  },
  {
    id: 3,
    user: {
      name: "Rahul Verma",
      avatar: "RV",
      verified: false,
      role: "Contributor"
    },
    type: "submission",
    content: "Suspicious financial scheme promising 300% returns",
    trustScore: 22,
    confidence: 76,
    timestamp: "6 hours ago",
    engagement: { likes: 28, comments: 15, shares: 5 },
    status: "verified"
  }
];

export const CommunityFeed = () => {
  const [posts, setPosts] = useState(communityPosts);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [newPost, setNewPost] = useState({ content: '', type: 'submission' as const });
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Community Verification</h2>
          <p className="text-muted-foreground">
            Real-time collaborative fact-checking and misinformation alerts
          </p>
        </div>
        <Button 
          className="gradient-primary text-white hover-glow"
          onClick={() => setShowSubmitForm(true)}
        >
          Submit Content
        </Button>
      </div>

      {/* Submit Content Form */}
      {showSubmitForm && (
        <Card className="p-6 glass border-primary/50">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Submit Suspicious Content</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowSubmitForm(false)}>
                ✕
              </Button>
            </div>
            
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium">Content Type</label>
                <div className="flex gap-2 mt-1">
                  {['Text', 'URL', 'Image'].map((type) => (
                    <Button
                      key={type}
                      variant={newPost.type === type.toLowerCase() ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setNewPost({...newPost, type: type.toLowerCase() as any})}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium">Suspicious Content</label>
                <Textarea
                  placeholder="Paste the suspicious content, URL, or describe what you found..."
                  value={newPost.content}
                  onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  className="mt-1"
                  rows={4}
                />
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowSubmitForm(false)}>
                  Cancel
                </Button>
                <Button 
                  className="gradient-primary text-white"
                  onClick={() => {
                    if (newPost.content.trim()) {
                      const newSubmission = {
                        id: posts.length + 1,
                        user: {
                          name: "You",
                          avatar: "YU",
                          verified: false,
                          role: "Community Member"
                        },
                        type: newPost.type,
                        content: newPost.content,
                        trustScore: Math.floor(Math.random() * 40) + 10, // Random low score for demo
                        confidence: Math.floor(Math.random() * 30) + 60,
                        timestamp: "Just now",
                        engagement: { likes: 0, comments: 0, shares: 0 },
                        status: "investigating" as const
                      };
                      setPosts([newSubmission, ...posts]);
                      setNewPost({ content: '', type: 'submission' });
                      setShowSubmitForm(false);
                    }
                  }}
                  disabled={!newPost.content.trim()}
                >
                  Submit for Analysis
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Trending Alerts */}
      <Card className="p-4 glass border-warning/50">
        <div className="flex items-center gap-3 mb-3">
          <TrendingUp className="w-5 h-5 text-warning" />
          <h3 className="font-semibold text-warning">Trending Misinformation Alert</h3>
          <Badge variant="outline" className="text-warning border-warning/50">
            High Priority
          </Badge>
        </div>
        <p className="text-sm mb-3">
          Fake health advice regarding "immunity boosting" spreading across social platforms. 
          <strong> 50,000+ shares</strong> in the last 24 hours.
        </p>
        <Button variant="outline" size="sm" className="border-warning text-warning hover:bg-warning/10">
          View Details
        </Button>
      </Card>

      {/* Community Posts */}
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} className="p-4 glass hover-lift">
            <div className="flex gap-4">
              {/* User Info */}
              <Avatar className="w-10 h-10">
                <AvatarImage src="" />
                <AvatarFallback className="bg-primary/10 text-primary">
                  {post.user.avatar}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-3">
                {/* Header */}
                <div className="flex items-center gap-2">
                  <span className="font-medium">{post.user.name}</span>
                  {post.user.verified && (
                    <CheckCircle className="w-4 h-4 text-trusted" />
                  )}
                  <Badge variant="outline" className="text-xs">
                    {post.user.role}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.timestamp}
                  </span>
                </div>

                {/* Content */}
                <p className="text-sm">{post.content}</p>

                {/* Trust Score */}
                <div className="flex items-center justify-between">
                  <TrustScore 
                    score={post.trustScore} 
                    confidence={post.confidence}
                    size="sm"
                    showDetails={false}
                  />
                  
                  <div className="flex items-center gap-1">
                    {post.status === 'debunked' && (
                      <Badge variant="destructive" className="text-xs">
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        Debunked
                      </Badge>
                    )}
                    {post.status === 'investigating' && (
                      <Badge variant="outline" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        Investigating
                      </Badge>
                    )}
                    {post.status === 'verified' && (
                      <Badge className="bg-trusted text-trusted-foreground text-xs">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Engagement */}
                <div className="flex items-center gap-4 pt-2 border-t border-border/50">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`h-8 px-2 ${likedPosts.has(post.id) ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                    onClick={() => {
                      const newLikedPosts = new Set(likedPosts);
                      if (likedPosts.has(post.id)) {
                        newLikedPosts.delete(post.id);
                        setPosts(posts.map(p => p.id === post.id ? 
                          {...p, engagement: {...p.engagement, likes: p.engagement.likes - 1}} : p
                        ));
                      } else {
                        newLikedPosts.add(post.id);
                        setPosts(posts.map(p => p.id === post.id ? 
                          {...p, engagement: {...p.engagement, likes: p.engagement.likes + 1}} : p
                        ));
                      }
                      setLikedPosts(newLikedPosts);
                    }}
                  >
                    <ThumbsUp className={`w-4 h-4 mr-1 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                    {post.engagement.likes}
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground hover:text-foreground">
                    <MessageSquare className="w-4 h-4 mr-1" />
                    {post.engagement.comments}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 px-2 text-muted-foreground hover:text-foreground"
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: 'VeriTruth Community Post',
                          text: post.content,
                          url: window.location.href
                        });
                      } else {
                        navigator.clipboard.writeText(`${post.content}\n\nShared from VeriTruth`);
                        alert('Content copied to clipboard!');
                      }
                    }}
                  >
                    <Share2 className="w-4 h-4 mr-1" />
                    {post.engagement.shares}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline">
          Load More Posts
        </Button>
      </div>
    </div>
  );
};