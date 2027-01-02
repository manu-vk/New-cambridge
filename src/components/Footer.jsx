
import { Link } from "react-router-dom";
import { menuItems } from "../data/navigation";
import logo from "../assets/new-logo-1.png";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="w-full bg-[#172B4D] text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

<div className="mb-12 flex items-center justify-between">

  {/* Logo */}
  <Link to="/">
    <img
      src={logo}
      alt="New Cambridge Public School"
      className="w-48 md:w-56 h-auto object-contain cursor-pointer"
    />
  </Link>

  {/* Social Media Icons */}
  <div className="flex items-center gap-4">

  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center
                         text-[#172B4D] hover:bg-yellow-400 transition duration-300">
    <FaFacebookF size={18} />
  </a>

  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center
                         text-[#172B4D] hover:bg-yellow-400 transition duration-300">
    <FaInstagram size={20} />
  </a>

  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center
                         text-[#172B4D] hover:bg-yellow-400 transition duration-300">
    <FaXTwitter size={18} />
  </a>

</div>
</div>

        {/* Menu Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-5">

          {menuItems
          .filter((item) => item.title !== "Admission")
          .map((item, index) => (
            <div key={index}>

              <h3 className="text-lg font-bold text-yellow-400 mb-5">
                {item.title}
              </h3>

              <ul className="space-y-3">

                {!item.children?.length && item.path && (
                  <li>
                    <Link
                      to={item.path}
                      className="text-gray-300 text-sm hover:text-yellow-400 transition"
                    >
                      {item.title}
                    </Link>
                  </li>
                )}

                {item.children?.map((child, childIndex) => {
                  const childTitle =
                    typeof child === "string" ? child : child.title;

                  const childPath =
                    typeof child === "string" ? "#" : child.path;

                  return (
                    <li key={childIndex}>
                      <Link
                        to={childPath}
                        className="text-gray-300 text-sm hover:text-yellow-400 transition"
                      >
                        {childTitle}
                      </Link>
                    </li>
                  );
                })}

              </ul>
            </div>
          ))}

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/20 px-6 py-5 text-center">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} New Cambridge Public School. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
