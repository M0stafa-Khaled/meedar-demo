import React from "react"
import { Truck, ShieldCheck, Tag, Banknote } from "lucide-react"

interface Feature {
  id: string
  title: string
  description: string
  icon: React.ElementType
}

const features: Feature[] = [
  {
    id: "delivery",
    title: "توصيل وتركيب",
    description: "الفريق يوصّل ويركّب في نفس اليوم، والشغل داخل الرياض مجاني.",
    icon: Truck,
  },
  {
    id: "warranty",
    title: "ضمان 5 سنوات",
    description: "ضمان على الخشب والتركيب، وأي عيب مصنعي نتولاه بدون نقاش.",
    icon: ShieldCheck,
  },
  {
    id: "pricing",
    title: "أسعار واضحة",
    description:
      "السعر على المنتج شامل التوصيل والتركيب. مفيش مفاجآت في الفاتورة.",
    icon: Tag,
  },
  {
    id: "payment",
    title: "الدفع عند الاستلام",
    description: "تعاين القطعة قبل ما تدفع، وتقدر تقسّط على 4 دفعات بدون فوائد.",
    icon: Banknote,
  },
]

export const WhyMeedar = () => {
  return (
    <section className="container py-12">
      <div className="mb-10">
        <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">
          ليه تشتري من ميدار؟
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <div
              key={feature.id}
              className="flex flex-col items-start rounded-2xl border border-border bg-white p-6 shadow-xs transition-shadow duration-300 hover:shadow-md"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="text-lg font-bold">{feature.title}</h3>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
