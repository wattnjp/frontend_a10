import VenueCatalog from "@/components/VenueCatalog";
import getVenues from "@/libs/getVenues";

export default async function VenuePage() {
  const venuesJson = getVenues()
  return (
    <main className="min-h-screen pt-12 pb-16">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-black">Our Venues</h1>
        <p className="text-black mt-2">Choose a venue that fits your event</p>
      </div>
      <VenueCatalog venuesJson={venuesJson} />
    </main>
  )
}
