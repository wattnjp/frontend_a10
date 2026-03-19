import Image from "next/image";
import getVenue from "@/libs/getVenue";

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ vid: string }>
}) {
  const { vid } = await params
  const venueJson = await getVenue(vid)
  const venue = venueJson.data

  return (
    <main className="min-h-screen p-8">
      <div className="flex flex-row gap-8 items-start">
        <div className="relative w-96 h-64 rounded-xl overflow-hidden shadow-lg flex-shrink-0">
          <Image
            src={venue.picture}
            alt={venue.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-black">{venue.name}</h1>
          <p className="text-black">{venue.address}</p>
          <p className="text-black">{venue.district}, {venue.province} {venue.postalcode}</p>
          <p className="text-black">Tel: {venue.tel}</p>
          <p className="text-black">Daily Rate: {venue.dailyrate} THB</p>
        </div>
      </div>
    </main>
  )
}
