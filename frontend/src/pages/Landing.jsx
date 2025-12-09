import { Link } from 'react-router-dom'

function Landing() {
  const watches = [
    {
      id: 1,
      name: "Heritage Classic",
      price: "₹2,07,000",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
      description: "Timeless elegance meets modern precision"
    },
    {
      id: 2,
      name: "Royal Chronograph",
      price: "₹3,32,000",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&h=500&fit=crop",
      description: "Swiss craftsmanship at its finest"
    },
    {
      id: 3,
      name: "Elite Masterpiece",
      price: "₹4,98,000",
      image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=500&h=500&fit=crop",
      description: "The pinnacle of luxury timekeeping"
    },
    {
      id: 4,
      name: "Vintage Collection",
      price: "₹1,58,000",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
      description: "Classic design with contemporary features"
    },
    {
      id: 5,
      name: "Diamond Edition",
      price: "₹7,47,000",
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500&h=500&fit=crop",
      description: "Ultimate luxury with precious stones"
    },
    {
      id: 6,
      name: "Sport Professional",
      price: "₹1,83,000",
      image: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=500&h=500&fit=crop",
      description: "Performance meets sophistication"
    }
  ]

  const features = [
    {
      icon: "✨",
      title: "Swiss Made",
      description: "Crafted with precision in Switzerland"
    },
    {
      icon: "🔒",
      title: "Lifetime Warranty",
      description: "Quality guaranteed for generations"
    },
    {
      icon: "💎",
      title: "Premium Materials",
      description: "Only the finest materials used"
    },
    {
      icon: "⚡",
      title: "Precision Movement",
      description: "Accurate to the second"
    }
  ]

  const testimonials = [
    {
      name: "James Anderson",
      role: "Collector",
      text: "The craftsmanship is exceptional. Each watch tells a story of perfection.",
      rating: 5
    },
    {
      name: "Sarah Mitchell",
      role: "Entrepreneur",
      text: "I've never owned a more beautiful timepiece. It's truly a work of art.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Designer",
      text: "The attention to detail is remarkable. A true luxury experience.",
      rating: 5
    }
  ]

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-premium-dark via-premium-gray to-premium-dark text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-premium font-bold mb-6 text-gradient">
              Timeless Elegance
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 font-light">
              Discover our collection of premium timepieces, where tradition meets innovation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="bg-premium-gold text-premium-dark px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-500 transition-all transform hover:scale-105 premium-shadow"
              >
                Contact Us
              </Link>
              <button className="border-2 border-premium-gold text-premium-gold px-8 py-4 rounded-lg font-semibold text-lg hover:bg-premium-gold hover:text-premium-dark transition-all">
                Explore Collection
              </button>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 border border-premium-gold opacity-20 rotate-45"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-premium-gold opacity-20 rotate-45"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-premium font-bold text-center mb-12 text-premium-dark">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-premium-dark">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Watches Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-premium font-bold mb-4 text-premium-dark">
              Featured Collection
            </h2>
            <p className="text-gray-600 text-lg">
              Handcrafted excellence in every detail
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {watches.map((watch) => (
              <div 
                key={watch.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 group"
              >
                <div className="relative overflow-hidden h-80 bg-gray-100">
                  <img 
                    src={watch.image} 
                    alt={watch.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-premium-gold text-premium-dark px-3 py-1 rounded-full text-sm font-semibold">
                    Premium
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-premium font-bold mb-2 text-premium-dark">
                    {watch.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{watch.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-premium-gold">{watch.price}</span>
                    <button className="bg-premium-dark text-white px-6 py-2 rounded-lg hover:bg-premium-gray transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-premium-dark text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-premium font-bold text-center mb-12">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-premium-gray p-6 rounded-lg hover:bg-opacity-90 transition-all"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-premium-gold text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-premium-gold to-yellow-600 text-premium-dark">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-premium font-bold mb-4">
            Ready to Find Your Perfect Timepiece?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get in touch with our experts today
          </p>
          <Link 
            to="/contact"
            className="inline-block bg-premium-dark text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-premium-gray transition-all transform hover:scale-105 premium-shadow"
          >
            Contact Us Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Landing

