import { ArrowLeft } from "lucide-react"
import { Button } from "./ui/button"

interface Product {
  id: string
  category: string
  title: string
  price: string
  oldPrice?: string
  image: string
  badge?: {
    text: string
    variant: "dark" | "pink" | "blue"
  }
}

const bestSellers: Product[] = [
  {
    id: "rose-bedroom",
    category: "غرف نوم",
    title: "طقم غرفة نوم «روز» - 4 قطع",
    price: "3,850 ريال",
    oldPrice: "4,600 ريال",
    image: "/images/best-sellers-1.webp",
    badge: { text: "الأكثر مبيعًا", variant: "dark" },
  },
  {
    id: "diriyah-majlis",
    category: "مجالس",
    title: "مجلس «الدرعية» - 6 مقاعد",
    price: "5,200 ريال",
    oldPrice: "6,350 ريال",
    image: "/images/best-sellers-3.webp",
    badge: { text: "خصم 18%", variant: "pink" },
  },
  {
    id: "nakheel-dining",
    category: "سفرة",
    title: "طاولة سفرة «نخيل» - 6 كراسي",
    price: "2,950 ريال",
    image: "/images/best-sellers-2.webp",
    badge: { text: "جديد", variant: "blue" },
  },
  {
    id: "sidra-desk",
    category: "مكاتب",
    title: "مكتب منزلي «سدرة» - خشب بلوط",
    price: "1,780 ريال",
    image: "/images/best-sellers-4.webp",
  },
]

const getBadgeStyle = (variant: "dark" | "pink" | "blue") => {
  switch (variant) {
    case "pink":
      return "bg-pink-600 text-white"
    case "blue":
      return "bg-blue-600 text-white"
    case "dark":
    default:
      return "bg-foreground text-white"
  }
}

export const BestSeller = () => {
  return (
    <section className="border-b border-border bg-white py-12">
      <div className="container">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">
              الأكثر مبيعًا
            </h2>
            <p className="mt-1.5 text-sm text-gray-500">
              القطع اللي طلبها العملاء أكثر من غيرها هذا الشهر.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary"
          >
            <span>شاهد الكل</span>
            <ArrowLeft className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <div
              key={product.id}
              className="flex flex-col overflow-hidden rounded-xl border border-gray-200/80 bg-white transition-shadow duration-300 hover:shadow-md"
            >
              <div className="relative h-56 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                {product.badge && (
                  <span
                    className={`absolute top-3 right-3 rounded-full px-3 py-1 text-[11px] font-semibold ${getBadgeStyle(
                      product.badge.variant
                    )}`}
                  >
                    {product.badge.text}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="text-xs font-medium text-gray-400">
                    {product.category}
                  </span>
                  <h3 className="mt-1 text-sm leading-snug font-bold text-foreground">
                    {product.title}
                  </h3>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-foreground">
                      {product.price}
                    </span>
                    {product.oldPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        {product.oldPrice}
                      </span>
                    )}
                  </div>

                  <Button
                    size={"lg"}
                    type="button"
                    className="w-full cursor-pointer rounded-lg border border-border bg-primary/5 py-2.5 text-base font-semibold text-primary transition-colors hover:border-blue-200 hover:bg-primary/10"
                  >
                    أضف للسلة
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
