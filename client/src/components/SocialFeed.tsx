import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share, MoreHorizontal, TrendingUp } from "lucide-react";
import { useState } from "react";

interface SocialPost {
  id: string;
  user: {
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  content: string;
  app?: {
    name: string;
    icon: string;
  };
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  trending?: boolean;
}

interface SocialFeedProps {
  posts: SocialPost[];
}

export default function SocialFeed({ posts }: SocialFeedProps) {
  const [postStates, setPostStates] = useState(
    posts.reduce((acc, post) => ({
      ...acc,
      [post.id]: { isLiked: post.isLiked, likes: post.likes }
    }), {} as Record<string, { isLiked: boolean; likes: number }>)
  );

  const handleLike = (postId: string) => {
    setPostStates(prev => {
      const current = prev[postId];
      return {
        ...prev,
        [postId]: {
          isLiked: !current.isLiked,
          likes: current.isLiked ? current.likes - 1 : current.likes + 1
        }
      };
    });
    console.log(`Post ${postId} liked/unliked`);
  };

  return (
    <div className="space-y-4">
      {posts.map((post) => {
        const postState = postStates[post.id];
        
        return (
          <Card key={post.id} className="w-full" data-testid={`card-post-${post.id}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={post.user.avatar} alt={post.user.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground font-vazir">
                      {post.user.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-vazir font-semibold text-sm" data-testid={`text-user-name-${post.id}`}>
                        {post.user.name}
                      </span>
                      {post.user.verified && (
                        <Badge variant="secondary" className="text-xs px-1">✓</Badge>
                      )}
                      {post.trending && (
                        <Badge variant="outline" className="text-xs">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          ترند
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">@{post.user.username} • {post.timestamp}</p>
                  </div>
                </div>
                <Button size="icon" variant="ghost" data-testid={`button-more-${post.id}`}>
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              <p className="text-sm leading-relaxed text-right" data-testid={`text-post-content-${post.id}`}>
                {post.content}
              </p>

              {post.app && (
                <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/50" data-testid={`app-mention-${post.id}`}>
                  <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center text-xs">
                    {post.app.icon}
                  </div>
                  <span className="text-sm font-vazir">{post.app.name}</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div className="flex items-center gap-4">
                  <Button
                    size="sm"
                    variant="ghost"
                    className={`gap-1 ${postState.isLiked ? 'text-red-500' : 'text-muted-foreground'}`}
                    onClick={() => handleLike(post.id)}
                    data-testid={`button-like-${post.id}`}
                  >
                    <Heart className={`w-4 h-4 ${postState.isLiked ? 'fill-current' : ''}`} />
                    <span data-testid={`text-likes-${post.id}`}>{postState.likes}</span>
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    className="gap-1 text-muted-foreground"
                    onClick={() => console.log(`Comment on post ${post.id}`)}
                    data-testid={`button-comment-${post.id}`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span data-testid={`text-comments-${post.id}`}>{post.comments}</span>
                  </Button>
                </div>

                <Button
                  size="sm"
                  variant="ghost"
                  className="gap-1 text-muted-foreground"
                  onClick={() => console.log(`Share post ${post.id}`)}
                  data-testid={`button-share-${post.id}`}
                >
                  <Share className="w-4 h-4" />
                  <span data-testid={`text-shares-${post.id}`}>{post.shares}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}