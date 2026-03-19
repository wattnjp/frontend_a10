import CardPanel from './CardPanel'

interface VenueItem {
  _id: string
  name: string
  address: string
  district: string
  province: string
  postalcode: string
  tel: string
  picture: string
  dailyrate: number
  __v: number
  id: string
}

interface VenueJson {
  success: boolean
  count: number
  pagination: Object
  data: VenueItem[]
}

export default async function VenueCatalog({ venuesJson }: { venuesJson: Promise<VenueJson> }) {
  const venueData = await venuesJson
  const venues = venueData.data.map((venue: VenueItem) => ({
    vid: venue.id,
    venueName: venue.name,
    imgSrc: venue.picture,
  }))

  return <CardPanel venues={venues} />
}
