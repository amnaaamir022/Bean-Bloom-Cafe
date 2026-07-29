import Navbar from "../Components/Navbar";
import Image from "next/image";

export default function About() {
  return (
    <>
      <Navbar />

      <main className="pt-20 bg-[#F8F4EF]">

        {/* Hero */}
        <section className="relative h-[60vh]">

          <Image
            src="/images/about-hero.jpg"
            alt="Cafe Interior"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/50"></div>

          <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-6">

            <p className="uppercase tracking-[5px] text-[#E6C36A]">
              About Bean & Bloom
            </p>

            <h1 className="text-5xl md:text-7xl font-bold mt-4">
              Crafted With Passion
            </h1>

          </div>

        </section>

        {/* Story */}

        <section className="py-20">

          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

            <Image
              src="/images/barista.jpg"
              alt="Barista"
              width={600}
              height={700}
              className="rounded-3xl shadow-xl"
            />

            <div>

              <h2 className="text-5xl font-bold text-[#4E342E]">
                Our Story
              </h2>

              <p className="mt-8 text-gray-600 leading-8">
                Bean & Bloom Café was created with one simple dream:
                bringing people together over exceptional coffee.
              </p>

              <p className="mt-6 text-gray-600 leading-8">
                Every cup is handcrafted by passionate baristas using
                carefully selected beans from trusted farms around the world.
              </p>

              <p className="mt-6 text-gray-600 leading-8">
                Whether you're here for work, a meeting, or simply to
                relax, we want every visit to feel warm, welcoming,
                and unforgettable.
              </p>

            </div>

          </div>

        </section>

        {/* Statistics */}

<section className="bg-[#4E342E] text-white py-20">

  <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

    <div>
      <h2 className="text-5xl font-bold text-[#E6C36A]">10+</h2>
      <p className="mt-3">Years Experience</p>
    </div>

    <div>
      <h2 className="text-5xl font-bold text-[#E6C36A]">5000+</h2>
      <p className="mt-3">Happy Customers</p>
    </div>

    <div>
      <h2 className="text-5xl font-bold text-[#E6C36A]">20+</h2>
      <p className="mt-3">Coffee Varieties</p>
    </div>

    <div>
      <h2 className="text-5xl font-bold text-[#E6C36A]">100%</h2>
      <p className="mt-3">Premium Beans</p>
    </div>

  </div>

</section>

{/* Meet Our Team */}

<section className="py-20 bg-[#F8F4EF]">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-5xl font-bold text-center text-[#4E342E]">
      Meet Our Team
    </h2>

    <p className="text-center text-gray-600 mt-4 mb-14">
      Passionate people behind every perfect cup.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

      {/* Team Member 1 */}

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition duration-300">

        <Image
          src="/images/barista1.jpg"
          alt="Head Barista"
          width={500}
          height={500}
          className="w-full h-80 object-cover"
        />

        <div className="p-6 text-center">

          <h3 className="text-2xl font-bold text-[#4E342E]">
            Emma Wilson
          </h3>

          <p className="text-[#C89B3C] mt-2">
            Head Barista
          </p>

        </div>

      </div>

      {/* Team Member 2 */}

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition duration-300">

        <Image
          src="/images/barista2.jpg"
          alt="Pastry Chef"
          width={500}
          height={500}
          className="w-full h-80 object-cover"
        />

        <div className="p-6 text-center">

          <h3 className="text-2xl font-bold text-[#4E342E]">
            Daniel Smith
          </h3>

          <p className="text-[#C89B3C] mt-2">
            Pastry Chef
          </p>

        </div>

      </div>

      {/* Team Member 3 */}

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition duration-300">

        <Image
          src="/images/barista3.jpg"
          alt="Cafe Manager"
          width={500}
          height={500}
          className="w-full h-80 object-cover"
        />

        <div className="p-6 text-center">

          <h3 className="text-2xl font-bold text-[#4E342E]">
            Sophia Brown
          </h3>

          <p className="text-[#C89B3C] mt-2">
            Café Manager
          </p>

        </div>

      </div>

    </div>

  </div>

</section>


      </main>
    </>
  );
}