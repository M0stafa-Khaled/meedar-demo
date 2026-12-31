import { Button } from "../ui/button"

const navLinks = [
  { title: "غرف نوم" },
  { title: "مجالس" },
  { title: "مكاتب" },
  { title: "عروض" },
  { title: "اتصل بنا" },
]

export const Header = () => {
  return (
    <header className="flex h-21.5 w-full items-center justify-center bg-white shadow-sm">
      <div className="container flex h-full items-center justify-between gap-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-12 w-12"
            loading="eager"
          />
          <div className="hidden flex-col md:flex">
            <h3 className="text-lg font-bold text-foreground">ميدار للأثاث</h3>
            <p className="text-sm text-muted-foreground">
              أثاث منزلي بتصميم سعودي
            </p>
          </div>
        </a>

        <nav className="hidden items-center lg:flex">
          <ul className="flex items-center gap-4 text-lg font-medium">
            {navLinks.map((link, idx) => (
              <li key={idx}>
                <a href="#">{link.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            size={"lg"}
            variant="outline"
            className={
              "border border-primary bg-white px-7 font-bold text-primary hover:bg-primary hover:text-accent"
            }
          >
            تتبّع طلبك
          </Button>
          <Button className={"px-7 font-bold"} size={"lg"}>
            السلة (0)
          </Button>
        </div>
      </div>
    </header>
  )
}
