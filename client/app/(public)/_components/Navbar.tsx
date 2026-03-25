export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 backdrop-blur-lg  border-b border-white/10">
      
      {/* Logo */}
      <div className="font-mono text-lg font-semibold text-evliqWhite">
        <span className="text-evliqMain">ev</span>liq_labs
      </div>

      {/* Links */}
      <div className="hidden md:flex gap-8 text-sm font-mono text-gray-400">
        <a href="#services" className="hover:text-evliqMain">Services</a>
        <a href="#process" className="hover:text-evliqMain">Process</a>
        <a href="#why" className="hover:text-evliqMain">Why Us</a>
        <a href="#contact" className="hover:text-evliqMain">Contact</a>
      </div>

      {/* CTA */}
      <a
        href="#contact"
        className="border border-evliqMain text-evliqMain px-4 py-2 rounded hover:bg-evliqMain hover:text-black text-sm font-mono"
      >
        $ start project
      </a>
    </nav>
  );
}