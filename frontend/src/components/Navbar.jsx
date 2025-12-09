import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  return (
    <nav className="bg-premium-dark text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-premium font-bold text-premium-gold hover:text-yellow-400 transition-colors">
            LUXE TIME
          </Link>
          
          <div className="flex items-center space-x-8">
            <Link 
              to="/" 
              className={`hover:text-premium-gold transition-colors ${
                location.pathname === '/' ? 'text-premium-gold' : ''
              }`}
            >
              Home
            </Link>
            <Link 
              to="/contact" 
              className={`hover:text-premium-gold transition-colors ${
                location.pathname === '/contact' ? 'text-premium-gold' : ''
              }`}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

