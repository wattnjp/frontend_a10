'use client'
import { useReducer } from 'react'
import Card from './Card'

type RatingAction =
  | { type: 'SET'; venueName: string; value: number }
  | { type: 'REMOVE'; venueName: string }

function ratingReducer(state: Map<string, number>, action: RatingAction): Map<string, number> {
  const next = new Map(state)
  if (action.type === 'SET') {
    next.set(action.venueName, action.value)
  } else if (action.type === 'REMOVE') {
    next.delete(action.venueName)
  }
  return next
}

interface VenueEntry {
  vid: string
  venueName: string
  imgSrc: string
}

const defaultVenues: VenueEntry[] = [
  { vid: '001', venueName: 'The Bloom Pavilion', imgSrc: '/img/bloom.jpg' },
  { vid: '002', venueName: 'Spark Space', imgSrc: '/img/sparkspace.jpg' },
  { vid: '003', venueName: 'The Grand Table', imgSrc: '/img/grandtable.jpg' },
]

export default function CardPanel({ venues: venuesProp }: { venues?: VenueEntry[] }) {
  const venueList = venuesProp ?? defaultVenues
  const [ratings, dispatch] = useReducer(
    ratingReducer,
    venueList,
    (vs) => new Map(vs.map((v) => [v.venueName, 0]))
  )

  const handleRatingChange = (venueName: string, value: number) => {
    dispatch({ type: 'SET', venueName, value })
  }

  const handleRemove = (venueName: string) => {
    dispatch({ type: 'REMOVE', venueName })
  }

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-6 px-8 pb-8 pt-4">
        {venueList.map((v) => (
          <Card
            key={v.vid}
            vid={v.vid}
            venueName={v.venueName}
            imgSrc={v.imgSrc}
            rating={ratings.get(v.venueName) ?? 0}
            onRatingChange={handleRatingChange}
          />
        ))}
      </div>

      <div className="px-8 pb-8">
        <h2 className="text-xl font-semibold mb-4">
          Venue List with Ratings : {ratings.size}
        </h2>
        <ul className="flex flex-col gap-2">
          {Array.from(ratings.entries()).map(([name, rating]) => (
            <li
              key={name}
              data-testid={name}
              onClick={() => handleRemove(name)}
              className="cursor-pointer w-fit px-4 py-2 bg-white rounded-lg shadow hover:bg-red-50 hover:shadow-md transition-all text-black"
            >
              {name} : {rating}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
