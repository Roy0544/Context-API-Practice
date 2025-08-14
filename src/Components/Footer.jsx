import { NavLink } from "react-router-dom";




function Footer() {


  return (
    <footer className="bg-white shadow-inner mt-10 ">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          
          {/* Left side - Site Info */}
          <div className="text-gray-700 text-sm">
            &copy; {new Date().getFullYear()} My Shop. All rights reserved.
          </div>

          {/* Center - Navigation Links */}
         

          {/* Right side - Social Icons (placeholders) */}
          <div className="space-x-4 text-gray-600 text-lg">
            <a href="#" aria-label="Facebook" className="hover:text-blue-600">📘</a>
            <a href="#" aria-label="Twitter" className="hover:text-blue-600">🐦</a>
            <a href="#" aria-label="Instagram" className="hover:text-pink-600">📸</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
