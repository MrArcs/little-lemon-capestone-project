/**
 * BlogSection Component
 * 
 * Displays blog posts in a grid layout.
 * Features responsive design and accessibility support.
 * 
 * @returns {JSX.Element} The blog section component
 */

import { Card, CardContent } from "@/components/ui/card"

const blogPosts = [
  {
    id: 1,
    title: "Most popular design systems to learn from in 2022",
    image: "/images/blog_post1.png"
  },
  {
    id: 2,
    title: "Understanding accessibility makes you a better",
    image: "/images/blog_post2.png"
  },
  {
    id: 3,
    title: "15 best tools that will help you build your website",
    image: "/images/blog_post3.png"
  }
]

export default function BlogSection() {
  return (
    <section id="blog" className="w-full bg-gray-50 py-16" aria-label="Blog posts">
      <div className="container mx-auto px-4">
        <div className="text-center mb-4">
          <p className="text-sm text-gray-600 mb-2">Community Support</p>
          <h2 className="text-4xl font-bold text-black mb-12">Read our blog</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8" role="list">
          {blogPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden" role="listitem">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold">{post.title}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

