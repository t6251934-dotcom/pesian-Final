import CategorySection from '../CategorySection';

export default function CategorySectionExample() {
  const mockCategories = [
    { id: "finance", name: "مالی", nameEn: "Finance", icon: "💰", count: 24, trending: true },
    { id: "social", name: "اجتماعی", nameEn: "Social", icon: "👥", count: 18 },
    { id: "games", name: "بازی", nameEn: "Games", icon: "🎮", count: 32, trending: true },
    { id: "tools", name: "ابزار", nameEn: "Tools", icon: "🔧", count: 15 },
  ];

  return (
    <div className="p-4">
      <CategorySection
        title="دسته‌بندی‌ها"
        subtitle="اپ‌های محبوب در هر دسته"
        categories={mockCategories}
      />
    </div>
  );
}