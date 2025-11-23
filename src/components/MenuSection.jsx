/**
 * MenuSection Component
 * 
 * Displays restaurant menu items in a grid layout with filtering and sorting options.
 * Features responsive design and accessibility support.
 * 
 * @returns {JSX.Element} The menu section component
 */

import { Card, CardContent } from "@/components/ui/card"
import { Heart, Plus, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"

const menuItems = [
  {
    id: 1,
    name: "Chicken Shawarma",
    price: "$599",
    rating: 5,
    reviews: 243,
    image: "/images/chicken_shawarma.png"
  },
  {
    id: 2,
    name: "Fis Curry",
    price: "$1,449",
    rating: 5,
    reviews: 98,
    image: "/images/prawns.png"
  },
  {
    id: 3,
    name: "Burger",
    price: "$739",
    rating: 5,
    reviews: 1002,
    image: "/images/burger.png"
  },
  {
    id: 4,
    name: "Pasta",
    price: "$186",
    rating: 5,
    reviews: 243,
    image: "/images/pasta.png"
  },
  {
    id: 5,
    name: "French Fires",
    price: "$98",
    rating: 5,
    reviews: 98,
    image: "/images/fries.png"
  },
  {
    id: 6,
    name: "Chicken Shawarma",
    price: "$739",
    rating: 5,
    reviews: 1002,
    image: "/images/chicken_shawarma.png"
  }
]

export default function MenuSection() {
  return (
    <section id="menu" className="w-full bg-white py-16" aria-label="Restaurant menu">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-bold text-black">Menu Pack</h2>
          <div className="flex items-center gap-4" role="toolbar" aria-label="Menu sorting and view options">
            <label htmlFor="sort-select" className="sr-only">Sort menu items</label>
            <select 
              id="sort-select"
              className="px-4 py-2 border rounded-md"
              aria-label="Sort menu items"
            >
              <option>Sort by Featured</option>
            </select>
            <div className="flex gap-2" role="group" aria-label="View options">
              <Button 
                variant="outline" 
                size="icon"
                aria-label="Grid view"
              >
                <Grid className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                aria-label="List view"
              >
                <List className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6" role="list">
          {menuItems.map((item) => (
            <Card key={item.id} className="overflow-hidden" role="listitem">
              <div className="relative">
                <img
                  src={item.image}
                  alt={`${item.name} - ${item.price}`}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="bg-white/80 hover:bg-white"
                    aria-label={`Add ${item.name} to favorites`}
                  >
                    <Heart className="w-4 h-4" aria-hidden="true" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="bg-white/80 hover:bg-white"
                    aria-label={`Add ${item.name} to order`}
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold" aria-label={`Price: ${item.price}`}>
                    {item.price}
                  </span>
                  <div className="flex items-center gap-1" aria-label={`Rating: ${item.rating} out of 5 stars, ${item.reviews} reviews`}>
                    <span className="text-yellow-400" aria-hidden="true">
                      {"★".repeat(item.rating)}
                    </span>
                    <span className="text-sm text-gray-600 ml-1">{item.reviews}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

