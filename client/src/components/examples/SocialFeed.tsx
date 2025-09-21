import SocialFeed from '../SocialFeed';

export default function SocialFeedExample() {
  // TODO: Remove mock data
  const mockPosts = [
    {
      id: "1",
      user: {
        name: "علی احمدی",
        username: "ali_ahmadi",
        avatar: "/api/placeholder/40/40",
        verified: true
      },
      content: "اپ جدید صرافی کریپتو رو امتحان کردم. واقعاً عالیه! رابط کاربری بسیار ساده و امن. به همه توصیه می‌کنم.",
      app: {
        name: "صرافی کریپتو",
        icon: "💰"
      },
      timestamp: "۲ ساعت",
      likes: 24,
      comments: 5,
      shares: 3,
      isLiked: false,
      trending: true
    },
    {
      id: "2",
      user: {
        name: "فاطمه زارعی",
        username: "fatemeh_z",
        avatar: "/api/placeholder/40/40",
        verified: false
      },
      content: "چه اپ‌های جدیدی این هفته اضافه شده؟ دنبال یه اپ خوب برای مدیریت وقت هستم.",
      timestamp: "۴ ساعت",
      likes: 12,
      comments: 8,
      shares: 1,
      isLiked: true
    }
  ];

  return (
    <div className="p-4 max-w-md">
      <SocialFeed posts={mockPosts} />
    </div>
  );
}