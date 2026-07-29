import Navbar from "./Components/Navbar";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "./Components/FadeIn";

import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";  


export default function Home() {
  return (
    <>
      <Navbar />

<main className="bg-[#F8F4EF] min-h-screen pt-20">
  
{/* Hero Section */}

<section className="relative h-screen">

  <Image
      src="/images/hero.jpg"
      alt="Coffee Shop"
    fill
    priority
    className="object-cover"
  />

  <div className="absolute inset-0 bg-black/50"></div>

  <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">

    <p className="uppercase tracking-[6px] text-[#E6C36A] mb-4">
      Premium Coffee Experience
    </p>

    <h1 className="text-5xl md:text-7xl font-bold animate-pulse" >
      Bean & Bloom Café
    </h1>

    <p className="mt-6 max-w-2xl text-lg md:text-xl">
      Fresh Coffee. Fresh Moments.
      Crafted with passion and served with love.
    </p>

    <div className="mt-10 flex gap-4 flex-wrap justify-center">

  <Link
    href="/menu"
    className="bg-[#C89B3C] hover:bg-[#B8862B] px-8 py-3 rounded-full transition-all duration-300 hover:scale-105"
  >
    View Menu
  </Link>

  <Link
    href="/about"
    className="border-2 border-white hover:bg-white hover:text-[#4E342E] px-8 py-3 rounded-full transition-all duration-300"
  >
    Learn More
  </Link>

</div>

  </div>

</section>


 {/* Featured Coffees */}

<section className="py-20 px-6">

  <h2 className="text-4xl font-bold text-center text-[#4E342E] mb-4">
    Featured Coffee
  </h2>

  <p className="text-center text-gray-600 mb-12">
    Our most loved handcrafted drinks.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

    {/* Card 1 */}

    <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-3 transition duration-300">

      <Image
        src="/images/espresso.jpg"
        alt="Espresso"
        width={500}
        height={300}
        className="w-full h-60 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold text-[#4E342E]">
          Espresso
        </h3>

        <p className="mt-3 text-gray-600">
          Rich flavour with a bold aroma.
        </p>

      </div>

    </div>

    {/* Card 2 */}

    <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-3 transition duration-300">

      <Image
        src="/images/latte.jpg"
        alt="Latte"
        width={500}
        height={300}
        className="w-full h-60 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold text-[#4E342E]">
          Latte
        </h3>

        <p className="mt-3 text-gray-600">
          Smooth espresso with creamy milk.
        </p>

      </div>

    </div>

    {/* Card 3 */}

    <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-3 transition duration-300">

      <Image
        src="/images/mocha.jpg"
        alt="Mocha"
        width={500}
        height={300}
        className="w-full h-60 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold text-[#4E342E]">
          Mocha
        </h3>

        <p className="mt-3 text-gray-600">
          Chocolate and coffee blended perfectly.
        </p>

      </div>

    </div>

  </div>

</section>

{/* About Section */}

<section className="py-20 bg-white">

  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

    {/* Image */}

    <div>

      <Image
        src="/images/barista.jpg"
        alt="Our Cafe"
        width={600}
        height={700}
        className="rounded-3xl shadow-2xl object-cover"
      />

    </div>

    {/* Content */}

    <div>

      <p className="uppercase tracking-[4px] text-[#C89B3C] font-semibold">
        Our Story
      </p>

      <h2 className="text-5xl font-bold text-[#4E342E] mt-4">
        Coffee Crafted With Passion
      </h2>

      <p className="text-gray-600 mt-8 leading-8">
        At Bean & Bloom Café, every cup tells a story. We carefully
        select premium coffee beans and prepare every drink with
        dedication, ensuring every customer enjoys a warm and
        memorable café experience.
      </p>

      <p className="text-gray-600 mt-6 leading-8">
        Whether you're catching up with friends, working remotely,
        or simply relaxing, our café offers the perfect atmosphere
        with handcrafted coffee and delicious desserts.
      </p>

      <Link
        href="/about"
        className="inline-block mt-10 bg-[#4E342E] text-white px-8 py-4 rounded-full hover:bg-[#2D1F1A] transition"
      >
        Learn More
      </Link>

    </div>

  </div>

</section>

{/* Why Choose Us */}

<section className="bg-white py-20 px-6">

  <div className="max-w-7xl mx-auto">

    <h2 className="text-4xl font-bold text-center text-[#4E342E]">
      Why Choose Bean & Bloom?
    </h2>

    <p className="text-center text-gray-600 mt-4 mb-14">
      Every cup is crafted with care to give you an unforgettable café experience.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

      <div className="bg-[#F8F4EF] rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

        <div className="text-5xl">🌱</div>

        <h3 className="text-2xl font-bold text-[#4E342E] mt-6">
          Premium Beans
        </h3>

        <p className="mt-4 text-gray-600">
          We source the finest coffee beans from trusted farms around the world.
        </p>

      </div>

      <div className="bg-[#F8F4EF] rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

        <div className="text-5xl">👨‍🍳</div>

        <h3 className="text-2xl font-bold text-[#4E342E] mt-6">
          Expert Baristas
        </h3>

        <p className="mt-4 text-gray-600">
          Every drink is handcrafted by skilled baristas with passion and precision.
        </p>

      </div>

      <div className="bg-[#F8F4EF] rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

        <div className="text-5xl">❤️</div>

        <h3 className="text-2xl font-bold text-[#4E342E] mt-6">
          Cozy Atmosphere
        </h3>

        <p className="mt-4 text-gray-600">
          Relax, work, or meet friends in a warm and welcoming environment.
        </p>

      </div>

    </div>

  </div>

</section>

{/* Testimonials */}

<section className="py-20 bg-[#F8F4EF] px-6">

  <div className="max-w-7xl mx-auto">

    <h2 className="text-4xl font-bold text-center text-[#4E342E]">
      What Our Customers Say
    </h2>

    <p className="text-center text-gray-600 mt-4 mb-14">
      Loved by coffee enthusiasts every day.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

      <div className="bg-white rounded-3xl shadow-xl p-8">

        <div className="text-yellow-500 text-2xl">
          ★★★★★
        </div>

        <p className="italic mt-5 text-gray-600">
          "The cappuccino is incredible, and the atmosphere is perfect for studying."
        </p>

        <h4 className="mt-6 font-bold text-[#4E342E]">
          Sarah
        </h4>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8">

        <div className="text-yellow-500 text-2xl">
          ★★★★★
        </div>

        <p className="italic mt-5 text-gray-600">
          "Excellent desserts and outstanding customer service. Highly recommended!"
        </p>

        <h4 className="mt-6 font-bold text-[#4E342E]">
          Ahmed
        </h4>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8">

        <div className="text-yellow-500 text-2xl">
          ★★★★★
        </div>

        <p className="italic mt-5 text-gray-600">
          "My favourite place to enjoy coffee while working remotely."
        </p>

        <h4 className="mt-6 font-bold text-[#4E342E]">
          Emily
        </h4>

      </div>

    </div>

  </div>

</section>

{/* Gallery */}

<section className="py-20 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center text-[#4E342E]">
      Our Gallery
    </h2>

    <p className="text-center text-gray-600 mt-4 mb-12">
      A glimpse into the Bean & Bloom experience.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

     <Link href="/about">
  <Image
    src="/images/gallery1.jpg"
    alt="Gallery 1"
    width={400}
    height={400}
    className="rounded-3xl object-cover h-72 w-full hover:scale-105 transition duration-300"
  />
</Link>

     <Link href="/about">
  <Image
    src="/images/gallery2.jpg"
    alt="Gallery 2"
    width={400}
    height={400}
    className="rounded-3xl object-cover h-72 w-full hover:scale-105 transition duration-300"
  />
</Link>

      <Link href="/about">
  <Image
    src="/images/gallery3.jpg"
    alt="Gallery 3"
    width={400}
    height={400}
    className="rounded-3xl object-cover h-72 w-full hover:scale-105 transition duration-300"
  />
</Link>

      <Link href="/about">
  <Image
    src="/images/gallery4.jpg"
    alt="Gallery 4"
    width={400}
    height={400}
    className="rounded-3xl object-cover h-72 w-full hover:scale-105 transition duration-300"
  />
</Link>

    </div>

  </div>

</section>

{/* Call To Action */}

<section className="bg-[#4E342E] text-white py-20">

  <div className="max-w-4xl mx-auto text-center px-6">

    <h2 className="text-5xl font-bold">
      Visit Bean & Bloom Today
    </h2>

    <p className="mt-6 text-lg text-gray-300">
      Enjoy handcrafted coffee, delicious desserts, and a relaxing atmosphere made just for you.
    </p>

   <Link
  href="/menu"
  className="inline-block mt-10 bg-[#C89B3C] hover:bg-[#B8862B] px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-xl"
>
  Explore Our Menu
</Link>

  </div>

</section>

        {/* Footer */}
 <footer className="bg-[#2D1F1A] text-white">

  <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

    <div>

      <h2 className="text-3xl font-bold">
        Bean & Bloom Café
      </h2>

      <p className="mt-4 text-gray-300">
        Fresh coffee, handcrafted desserts, and unforgettable moments.
      </p>

    </div>

    <div>

      <h3 className="text-xl font-semibold mb-4">
        Opening Hours
      </h3>

      <p className="text-gray-300">
        Monday - Friday
      </p>

      <p className="text-gray-300">
        8:00 AM – 10:00 PM
      </p>

      <p className="mt-3 text-gray-300">
        Saturday - Sunday
      </p>

      <p className="text-gray-300">
        9:00 AM – 11:00 PM
      </p>

    </div>

    <div>

      <h3 className="text-xl font-semibold mb-4">
        Follow Us
      </h3>

      <div className="space-y-3">

  <div className="flex items-center gap-2 hover:text-[#E6C36A] cursor-pointer transition">
    <FaInstagram />
    Instagram
  </div>

  <div className="flex items-center gap-2 hover:text-[#E6C36A] cursor-pointer transition">
    <FaFacebook />
    Facebook
  </div>

  <div className="flex items-center gap-2 hover:text-[#E6C36A] cursor-pointer transition">
    <FaLinkedin />
    LinkedIn
  </div>

</div>

    </div>

  </div>

  <div className="border-t border-gray-700 py-6 text-center text-gray-400">

    © 2026 Bean & Bloom Café. All Rights Reserved.

  </div>

</footer>

      </main>
    </>
  );
}