import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30  backdrop-blur-md shadow-lg">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-extrabold tracking-wide text-[#F8F4EF]"
        >
          ☕ Bean & Bloom
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8 text-lg">

          <Link
            href="/"
            className="relative hover:text-[#E6C36A] transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#E6C36A] after:transition-all after:duration-300 hover:after:w-full"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="relative hover:text-[#E6C36A] transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#E6C36A] after:transition-all after:duration-300 hover:after:w-full"
          >
            About
          </Link>

          <Link
            href="/menu"
            className="relative hover:text-[#E6C36A] transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#E6C36A] after:transition-all after:duration-300 hover:after:w-full"
          >
            Menu
          </Link>

          <Link
            href="/contact"
            className="relative hover:text-[#E6C36A] transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#E6C36A] after:transition-all after:duration-300 hover:after:w-full"
          >
            Contact
          </Link>

         <Link
  href="/menu"
  className="bg-[#C89B3C] hover:bg-[#B8862B] text-white px-5 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-md"
>
  Order Now
</Link>


        </div>

      </div>

    </nav>
  );
}