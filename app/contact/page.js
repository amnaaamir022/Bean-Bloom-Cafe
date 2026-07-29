import Navbar from "../Components/Navbar";

export default function Contact() {
  return (
    <>
      <Navbar />

      <section className="pb-20 px-6">

  <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-xl">

   <section className="pb-20 px-6">
  <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-xl">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53238.60185268209!2d72.9978207374557!3d33.49064040735302!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfed7146581519%3A0xe1776e65cf1468e1!2sCova%20Specialty%20Coffee!5e0!3m2!1sen!2s!4v1785345144007!5m2!1sen!2s"
      width="100%"
      height="450"
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  </div>
</section>

  </div>

</section>

      <main className="pt-20 bg-[#F8F4EF] min-h-screen">

        {/* Hero */}
        <section className="bg-[#4E342E] text-white py-20 text-center">

          <p className="uppercase tracking-[5px] text-[#E6C36A]">
            Get In Touch
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-4">
            Contact Bean & Bloom
          </h1>

          <p className="mt-6 text-gray-300">
            We'd love to hear from you.
          </p>

        </section>

        {/* Contact Section */}

        <section className="py-20 px-6">

          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">

            {/* Contact Information */}

            <div>

              <h2 className="text-4xl font-bold text-[#4E342E]">
                Visit Our Café
              </h2>

              <p className="mt-8 text-gray-600">
                📍 Islamabad, Pakistan
              </p>

              <p className="mt-4 text-gray-600">
                📞 +92 300 1234567
              </p>

              <p className="mt-4 text-gray-600">
                ✉️ hello@beanbloom.com
              </p>

              <div className="mt-10">

                <h3 className="text-2xl font-bold text-[#4E342E]">
                  Opening Hours
                </h3>

                <p className="mt-4 text-gray-600">
                  Monday - Friday
                </p>

                <p className="text-gray-600">
                  8:00 AM - 10:00 PM
                </p>

                <p className="mt-4 text-gray-600">
                  Saturday - Sunday
                </p>

                <p className="text-gray-600">
                  9:00 AM - 11:00 PM
                </p>

              </div>

            </div>

            {/* Contact Form */}

            <div className="bg-white rounded-3xl shadow-xl p-8">

              <h2 className="text-3xl font-bold text-[#4E342E] mb-8">
                Send Us a Message
              </h2>

              <form className="space-y-6">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border rounded-xl p-4 text-black outline-none focus:ring-2 focus:ring-[#C89B3C]"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border rounded-xl p-4 text-black outline-none focus:ring-2 focus:ring-[#C89B3C]"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border rounded-xl p-4 text-black outline-none focus:ring-2 focus:ring-[#C89B3C]"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full border rounded-xl p-4 text-black outline-none focus:ring-2 focus:ring-[#C89B3C]"
                ></textarea>

                <button
                  className="w-full bg-[#4E342E] hover:bg-[#2D1F1A] text-white py-4 rounded-xl transition"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </section>

      </main>

    </>
  );
}