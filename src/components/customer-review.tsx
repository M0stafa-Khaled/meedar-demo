import { ArrowLeft, Star } from "lucide-react"

interface Review {
  id: string
  name: string
  location: string
  rating: number
  comment: string
}

const reviews: Review[] = [
  {
    id: "noura",
    name: "نورة العتيبي",
    location: "الرياض · حي الملقا",
    rating: 5,
    comment:
      "طلبت غرفة نوم كاملة ووصلت في 3 أيام زي ما اتقال بالظبط، والتركيب كان نضيف. السعر أقل من المعارض بفرق واضح.",
  },
  {
    id: "khaled",
    name: "خالد الشمري",
    location: "الرياض · حي النرجس",
    rating: 5,
    comment:
      "أهم حاجة عندي إن السعر شامل كل حاجة. دفعت اللي اتفقنا عليه بالظبط ومافيش أي إضافات في الآخر.",
  },
  {
    id: "sara",
    name: "سارة القحطاني",
    location: "الخرج",
    rating: 4,
    comment:
      "المجلس جودته عالية والخشب ثقيل وحقيقي. التأخير كان يوم واحد بس، واعتذروا وخصموا من التركيب.",
  },
]

export const CustomerReviews = () => {
  return (
    <section className="container py-16">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">
            آراء العملاء
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            تقييمات حقيقية من طلبات تم توصيلها في آخر 90 يوم.
          </p>
        </div>
        <a
          href="#"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary"
        >
          <span>كل التقييمات</span>
          <ArrowLeft className="h-4 w-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="flex flex-col justify-between rounded-xl border border-border bg-white p-6 shadow-xs transition-shadow duration-300 hover:shadow-md"
          >
            <div>
              <div className="mb-4 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= review.rating
                        ? "fill-amber-400 text-amber-400"
                        : "fill-transparent text-amber-400/60"
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm leading-relaxed text-gray-600">
                {review.comment}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 pt-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-sm font-bold text-primary">
                {review.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  {review.name}
                </h3>
                <p className="mt-0.5 text-xs text-gray-400">
                  {review.location}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
