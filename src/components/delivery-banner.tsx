import { Check } from "lucide-react"
import { Button } from "./ui/button"

const features = [
  "تأكيد الطلب على واتساب خلال ساعة",
  "توصيل وتركيب في نفس الزيارة",
  "تنظيف مكان التركيب قبل المغادرة",
]

export const DeliveryBanner = () => {
  return (
    <section className="bg-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-foreground shadow-sm lg:grid-cols-2">
          <div className="flex flex-col items-start justify-center p-8 text-white sm:p-12 lg:p-14">
            <h2 className="text-2xl leading-snug font-extrabold sm:text-3xl lg:text-4xl">
              من المستودع لباب بيتك في 3 أيام
            </h2>

            <p className="mt-4 max-w-md text-lg leading-relaxed text-gray-300 sm:text-base">
              عندنا مستودع في الرياض وفريق تركيب متخصص، فمش بنستنى شحن من بره.
            </p>

            <ul className="mt-6 space-y-3">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2.5 text-white/80"
                >
                  <Check className="h-4 w-4 shrink-0 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Button size={"lg"} className="mt-8 px-7 font-semibold">
              اطلب على واتساب
            </Button>
          </div>

          <div className="relative h-72 min-h-80 bg-foreground sm:h-96 lg:h-full">
            <img
              src="/images/delivery.webp"
              alt="فريق توصيل وتركيب ميدار للأثاث"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
