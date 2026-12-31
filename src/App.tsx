import { AnnouncementBar } from "./components/layout/announcement-bar"
import { Footer } from "./components/layout/footer"
import { Header } from "./components/layout/header"
import { Hero } from "./components/hero"
import { Categories } from "./components/categories"
import { BestSeller } from "./components/best-seller"
import { CustomerReviews } from "./components/customer-review"
import { FreeMeasurement } from "./components/free-measurement"
import { WeeklyOffers } from "./components/week-offers"
import { DeliveryBanner } from "./components/delivery-banner"
import { WhyMeedar } from "./components/why-meedar"

const App = () => {
  return (
    <main>
      <AnnouncementBar />
      <Header />

      <Hero />
      <Categories />
      <BestSeller />
      <WhyMeedar />
      <DeliveryBanner />
      <WeeklyOffers />
      <CustomerReviews />
      <FreeMeasurement />

      <Footer />
    </main>
  )
}

export default App
