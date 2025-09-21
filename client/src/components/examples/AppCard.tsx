import AppCard from '../AppCard';

export default function AppCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <AppCard
        id="crypto-exchange"
        name="صرافی کریپتو"
        nameEn="Crypto Exchange"
        description="خرید و فروش ارز دیجیتال با بهترین نرخ‌ها و امنیت بالا. پشتیبانی از بیش از ۱۰۰ ارز دیجیتال مختلف."
        category="مالی"
        rating={4.8}
        downloads="10K+"
        icon="/api/placeholder/64/64"
        isInstalled={false}
        isFavorite={true}
      />
    </div>
  );
}