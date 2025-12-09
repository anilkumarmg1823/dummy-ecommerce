function Footer() {
  return (
    <footer className="bg-premium-dark text-white mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-premium font-bold text-premium-gold mb-4">LUXE TIME</h3>
            <p className="text-gray-400">
              Crafting timeless elegance, one tick at a time. Premium watches for the discerning collector.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-premium-gold transition-colors">Home</a></li>
              <li><a href="/contact" className="hover:text-premium-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@luxetime.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Luxury Street, Premium City</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Luxe Time. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

