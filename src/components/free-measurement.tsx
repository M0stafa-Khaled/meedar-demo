import { Button } from "./ui/button"

export const FreeMeasurement = () => {
  return (
    <section className="container">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-xl bg-foreground px-8 py-10 sm:flex-row sm:items-center sm:px-12 sm:py-12">
        <div>
          <h2 className="text-2xl font-extrabold text-white md:text-3xl">
            اطلب قياس الفراغ مجانًا
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-white/60">
            مندوب يجي يقيس الغرفة ويقترح التوزيع المناسب، وتاخد عرض سعر مكتوب.
            بدون أي التزام.
          </p>
        </div>
        <Button size={"lg"} className="px-7 font-semibold">
          احجز موعد القياس
        </Button>
      </div>
    </section>
  )
}
