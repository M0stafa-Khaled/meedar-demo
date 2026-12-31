const shop = ["غرف نوم", "مجالس", "مكاتب", "سفر", "العروض"]
const company = ["من نحن", "المعرض", "الوظائف", "المدونة"]
const support = ["تتبّع طلبك", "سياسة الإرجاع", "الضمان"]

export const Footer = () => {
  return (
    <footer className="mt-10 bg-[#0B1B34]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 pt-14 pb-12 sm:grid-cols-3 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:gap-8">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <a href="/" className="flex items-center gap-3">
              <img
                src="logo.png"
                alt="Logo"
                className="h-12 w-12 invert"
                loading="lazy"
              />
              <div>
                <h2 className="text-2xl leading-tight font-bold text-white">
                  ميدار للأثاث
                </h2>
                <p className="mt-1 text-sm text-[#8A9AB2]">
                  أثاث منزلي بتصميم سعودي
                </p>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#94A3B8]">
              معرض ومستودع في الرياض. نصنّع ونركّب أثاث منزلي بأسعار واضحة وضمان
              مكتوب.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">تسوّق</h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              {shop.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">الشركة</h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              {company.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">خدمة العملاء</h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              {support.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {l}
                  </a>
                </li>
              ))}
              <li className="text-[#94A3B8]">
                اتصل بنا: <span dir="ltr">920 000 111</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 sm:flex-row">
          <p className="text-xs text-[#64748B]">
            © 2026 ميدار للأثاث — الرياض، المملكة العربية السعودية
          </p>
        </div>
      </div>
    </footer>
  )
}
