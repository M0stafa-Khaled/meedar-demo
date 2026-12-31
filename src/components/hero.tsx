import { LucideTruck } from "lucide-react"

const stats = [
  { value: "12,000+", label: "طلب تم توصيله" },
  { value: "4.8/5", label: "تقييم العملاء" },
  { value: "5 سنوات", label: "ضمان على الخشب" },
]

export const Hero = () => {
  return (
    <section className="bg-background pb-10">
      <div className="container">
        <div className="grid items-center gap-10 py-12 md:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              توصيل وتركيب داخل الرياض
            </span>

            <h1 className="mt-5 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              أثاث يكمّل بيتك، ويوصلك{" "}
              <span className="mt-2 text-primary">في 3 أيام</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              غرف نوم ومجالس ومكاتب بتصميم سعودي حديث. أسعار واضحة، توصيل
              وتركيب، وضمان خمس سنوات على الخشب.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-7 text-base font-bold text-primary-foreground transition hover:opacity-90"
              >
                تسوّق الان
              </a>
              <a
                href="#"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-primary px-7 text-base font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
              >
                شوف العروض
              </a>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              الدفع عند الاستلام، وتقدر ترجع خلال 14 يوم
            </p>
          </div>

          <div className="relative">
            <div className="aspect-4/3 overflow-hidden rounded-xl bg-secondary">
              <img
                src="/images/hero.webp"
                alt="غرفة معيشة من تشكيلة ميدار"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>

            <div className="absolute right-4 bottom-4 flex items-center gap-3 rounded-xl bg-card p-3 shadow-lg sm:-right-6 sm:bottom-6 sm:p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                <LucideTruck />
              </span>
              <div>
                <p className="text-sm font-bold text-foreground">
                  توصيل في 3 أيام
                </p>
                <p className="text-xs text-muted-foreground">
                  لباب البيت، والتركيب متاح
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 rounded-xl border border-border bg-card shadow-md sm:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className={`px-4 py-6 text-center not-last:border-b sm:not-last:border-l`}
            >
              <p className="text-2xl font-extrabold text-primary sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
