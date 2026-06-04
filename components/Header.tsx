// components/Header.tsx

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">Phomelelo Mkhatshwa</h1>

        <nav className="space-x-6">
          <a href="#about" className="hover:text-blue-600">
            About
          </a>

          <a href="#experience" className="hover:text-blue-600">
            Experience
          </a>

          <a href="#contact" className="hover:text-blue-600">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
