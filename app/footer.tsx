import { FaFacebookF, FaTwitter, FaInstagram, FaBehance } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white text-black py-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">

          {/* Useful Links */}
          <div className="md:order-1">
            <h3 className="text-sm tracking-widest mb-6 text-black font-semibold">
              USEFUL LINKS
            </h3>
            <ul className="space-y-3">
              {["About", "Services", "Contact", "Shop", "Blog"].map((item) => (
                <li
                  key={item}
                  className="cursor-pointer text-black hover:underline underline-offset-4 transition"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:order-2">
            <h3 className="text-sm tracking-widest mb-6 text-black font-semibold">
              NEWSLETTER
            </h3>
            
            <p className="leading-relaxed mb-4 text-black">
              Subscribe to get the latest updates and news.
            </p>

            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black transition"
              />
              <button className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition">
                Subscribe
              </button>
            </div>
          </div>

          {/* Contact */}
          <div className="md:order-3">
            <h3 className="text-sm tracking-widest mb-6 text-black font-semibold">
              CONTACT
            </h3>

            <p className="leading-relaxed mb-6 text-black">
              Street 41, PWD Housing Society
              <br />
              Islamabad, Punjab, PAK
            </p>

            <div className="flex gap-5 justify-center">
              <FaFacebookF className="cursor-pointer hover:opacity-70 transition" />
              <FaTwitter className="cursor-pointer hover:opacity-70 transition" />
              <FaInstagram className="cursor-pointer hover:opacity-70 transition" />
              <FaBehance className="cursor-pointer hover:opacity-70 transition" />
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}