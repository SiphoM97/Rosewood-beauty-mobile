import Hero from './(components)/Hero'
import FeatureSection from './(components)/FeatureSection'
import ServicesSection from './(components)/ServicesSection'
import ServicesCategories from './(components)/ServicesCategories'   // ← add this
import InstagramSection from './(components)/InstagramSection'
export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <FeatureSection />
        <ServicesSection />
        <ServicesCategories />
        <InstagramSection />
      </main>
    </>
  )
}
