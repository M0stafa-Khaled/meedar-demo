import { ArrowLeft } from "lucide-react"
import { Button } from "./ui/button"

export const WeeklyOffers = () => {
  return (
    <section className="container py-12">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2 className="text-2xl font-extrabold text-[#111827] md:text-3xl">
          عروض هذا الأسبوع
        </h2>
        <a
          href="#"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#1E40AF]"
        >
          <span>كل العروض</span>
          <ArrowLeft className="h-4 w-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="group relative h-64 overflow-hidden rounded-3xl bg-gray-900 sm:h-72 lg:col-span-7">
          <img
            src="/images/week-offers-1.webp"
            alt="خصم 25% على غرف النوم"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-l from-foreground/85 via-foreground/55 to-foreground/30" />

          <div className="absolute inset-0 flex h-full flex-col items-start justify-end gap-4 p-7 text-white sm:p-10">
            <div>
              <h3 className="text-2xl font-extrabold sm:text-3xl">
                خصم 25% على غرف النوم
              </h3>
              <p className="mt-2 text-xs text-gray-200 sm:text-sm">
                ينتهي العرض الجمعة · 12 قطعة متاحة
              </p>
            </div>
            <Button size={"lg"} className="px-6 font-semibold">
              شوف العرض
            </Button>
          </div>
        </div>

        <a
          href="#"
          className="group relative block h-64 overflow-hidden rounded-3xl bg-gray-900 sm:h-72 lg:col-span-5"
        >
          <img
            src="/images/week-offers-2.webp"
            alt="تركيب مجاني"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-l from-foreground/85 via-foreground/55 to-foreground/30" />

          <div className="absolute right-7 bottom-7 text-white sm:right-9 sm:bottom-9">
            <h3 className="text-2xl font-extrabold">تركيب مجاني</h3>
            <p className="mt-1.5 text-xs text-gray-200 sm:text-sm">
              على كل طلب فوق 3,000 ريال
            </p>
          </div>
        </a>
      </div>
    </section>
  )
}
