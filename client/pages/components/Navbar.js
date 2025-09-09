const Navbar = () => {
    return (
        <>   <nav className="bg-pink-200 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold text-pink-800">
            SHEFUME
          </div>

          {/* Menu Items */}
          <div className="hidden md:flex space-x-6">
            <a href="/about" className="text-pink-900 hover:text-pink-700">
              About
            </a>
            <a href="#" className="text-pink-900 hover:text-pink-700">
              Services
            </a>
            <a href="#" className="text-pink-900 hover:text-pink-700">
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              type="button"
              className="text-pink-900 hover:text-pink-700 focus:outline-none"
            >
              ☰
            </button>
          </div>
        </div>
      </div>
    </nav>
    </>
    )
}

export default Navbar;