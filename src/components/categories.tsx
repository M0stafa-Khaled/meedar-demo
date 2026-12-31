import { ChevronLeft, ArrowLeft } from "lucide-react"

interface Category {
  id: string
  title: string
  count: string
  image: string
}

const categories: Category[] = [
  {
    id: "bedrooms",
    title: "غرف نوم",
    count: "24 منتج",
    image: "/images/category-1.webp",
  },
  {
    id: "majlis",
    title: "مجالس",
    count: "18 منتج",
    image: "/images/category-2.webp",
  },
  {
    id: "offices",
    title: "مكاتب",
    count: "31 منتج",
    image: "/images/category-3.webp",
  },
]

export const Categories = () => {
  return (
    <section className="bg-white py-12">
      <div className="container">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold md:text-4xl">تسوّق حسب الغرفة</h2>
            <p className="mt-1.5 text-gray-500">
              كل قسم فيه القطع الأساسية للغرفة كاملة، أو تقدر تختار قطعة قطعة.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary"
          >
            <span>كل التصنيفات</span>
            <ArrowLeft className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {categories.map((item) => (
            <a
              key={item.id}
              href={"#"}
              className="group relative block h-64 overflow-hidden rounded-xl bg-gray-100 md:h-72"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />

              <div className="absolute top-4 left-4 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-300 group-hover:-translate-x-1">
                <ChevronLeft className="h-4 w-4 text-primary" />
              </div>

              <div className="absolute right-5 bottom-5 text-white">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-1 text-xs text-gray-200">{item.count}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
