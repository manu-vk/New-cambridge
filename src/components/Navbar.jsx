import { useState } from "react";
import { menuItems } from "../data/navigation";
import schoolLogo from "../assets/new-logo-1.png";
import { Link } from "react-router-dom";
import { Phone, Mail, ChevronDown, Menu, X } from "lucide-react";
import { School, GraduationCap, BookOpen } from "lucide-react";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <>
      {/* Top Contact Bar */}

      <div className="w-full h-auto xl:h-12 bg-[#172B4D] text-white">
        <div
          className="flex h-full w-full flex-col sm:flex-row
                     items-center justify-center
                     gap-2 sm:gap-4 lg:gap-5 xl:gap-90
                     px-3 py-2 xl:px-0 xl:py-0"
        >
          <div
            className="flex flex-wrap items-center justify-center
                       ml-0 xl:ml-[100px]
                       gap-2 sm:gap-4 xl:gap-6"
          >
            <a
              href="tel:+919900324860"
              className="flex items-center gap-2
                         text-xs sm:text-sm cursor-pointer
                         transition-opacity duration-300 hover:opacity-60"
            >
              <Phone size={15} />
              <span>+91 99003 24860</span>
            </a>
            <a
              href="mailto:newcambridge.schl@gmail.com"
              className="flex items-center gap-2
                         text-xs sm:text-sm cursor-pointer
                         transition-opacity duration-300 hover:opacity-60"
            >
              <Mail size={16} />
              <span>newcambridge.schl@gmail.com</span>
            </a>
          </div>

          <div
            className="hidden items-center gap-5 xl:flex
                       uppercase text-sm font-medium"
          >
            <div className="cursor-pointer transition-opacity duration-300 hover:opacity-60">
              Affiliation No : 8822445
            </div>

            <span className="text-gray-400">|</span>

            <div className="cursor-pointer transition-opacity duration-300 hover:opacity-60">
              Campus Tour
            </div>

            <span className="text-gray-400">|</span>

            <div className="cursor-pointer transition-opacity duration-300 hover:opacity-60">
              Enquiry Now
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}

      <div className="w-full h-20 sm:h-24 md:h-28 xl:h-30 text-black">
        <div className="flex h-full w-full items-center justify-between xl:justify-start">

          {/* School Logo */}

          <div
            className="w-[140px] sm:w-[180px] md:w-[220px]
                       lg:w-[260px] xl:w-[350px]
                       flex items-center"
          >
            <Link to="/" className="flex items-center">
              <img
                src={schoolLogo}
                alt="New Cambridge Public School"
                className="h-20 sm:h-24 md:h-28 xl:h-35
                           w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation — Original Structure */}

          <div className="hidden xl:flex w-[1020px] flex-col">

            <div
              className="w-[1000px] h-10 flex items-center
                         gap-40 uppercase text-sm font-medium
                         border-b border-black/30 text-gray-600"
            >
              <div className="flex items-center gap-2 text-gray-500 hover:text-blue-500 cursor-pointer transition-colors duration-300">
                <School size={16} />
                New Cambridge public school
              </div>

              <div className="flex items-center gap-2 text-gray-500 hover:text-blue-500 cursor-pointer transition-colors duration-300">
                <GraduationCap size={16} />
                New Cambridge high school
              </div>

              <div className="flex items-center gap-2 text-gray-500 hover:text-blue-500 cursor-pointer transition-colors duration-300">
                <BookOpen size={16} />
                CKM
              </div>
            </div>

            <div className="h-20 flex items-center normal-case text-sm font-medium gap-7">
              {menuItems.map((item) => (
                <div
                  key={item.title}
                  className="relative group h-full flex items-center"
                >
                  {item.children?.length > 0 ? (
                    <>
                      <button
                        className="flex items-center text-gray-600 gap-1
                     hover:text-blue-500 cursor-pointer
                     transition-colors duration-300"
                      >
                        {item.title}
                        <ChevronDown size={14} />
                      </button>

                      <div
                        className="absolute top-full left-0 z-50
                     invisible opacity-0 translate-y-2
                     group-hover:visible group-hover:opacity-100
                     group-hover:translate-y-0
                     group-focus-within:visible
                     group-focus-within:opacity-100
                     transition-all duration-300
                     bg-white shadow-xl rounded-xl
                     min-w-56 py-1 normal-case
                     flex flex-col gap-2"
                      >
                        {item.children.map((child) => {
                          const childTitle = typeof child === "string" ? child : child.title;
                          const childPath = typeof child === "string" ? "#" : child.path;

                          return (
                            <Link
                              key={childTitle}
                              to={childPath}
                              className="block px-10 py-4 text-gray-700 text-center
                 hover:text-blue-600 hover:bg-blue-50
                 transition-colors duration-200"
                            >
                              {childTitle}
                            </Link>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className="text-gray-600 hover:text-blue-500
                   transition-colors duration-300"
                    >
                      {item.title}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile and Tablet Menu Button */}

          <button
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setActiveDropdown(null);
            }}
            className="xl:hidden flex items-center
                       justify-center p-3 mr-3 sm:mr-6
                       text-gray-600 hover:text-blue-500
                       transition-colors duration-300"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile and Tablet Navigation */}

      {mobileOpen && (
        <div
          className="xl:hidden w-full bg-white shadow-xl
                     px-4 sm:px-6 md:px-8 py-3"
        >
          {/* School Names */}

          <div
            className="flex flex-col gap-3
                       sm:flex-row sm:flex-wrap sm:gap-5
                       border-b border-black/30 pb-4
                       uppercase text-xs sm:text-sm
                       font-medium text-gray-600"
          >
            <div>New Cambridge public school</div>
            <div>New Cambridge high school</div>
            <div>CKM</div>
          </div>

          {/* Mobile Menu Items */}

          {menuItems.map((item) => (
            <div
              key={item.title}
              className="border-b border-gray-200"
            >
              <button
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === item.title ? null : item.title
                  )
                }
                className="flex items-center justify-between w-full
                           py-4 uppercase text-sm sm:text-base
                           text-gray-600 font-medium hover:text-blue-500"
                aria-expanded={activeDropdown === item.title}
              >
                {item.title}

                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${activeDropdown === item.title ? "rotate-180" : ""
                    }`}
                />
              </button>

              {/* Mobile Dropdown */}

              {activeDropdown === item.title && (
                <div className="bg-white shadow-lg rounded-xl mb-3 py-2">
                  {item.children.map((child) => {
                    const childTitle = typeof child === "string" ? child : child.title;
                    const childPath = typeof child === "string" ? "#" : child.path;

                    return (
                      <Link
                        key={childTitle}
                        to={childPath}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-center
                 px-4 sm:px-6 py-3 sm:py-4
                 text-center text-gray-700
                 hover:text-blue-600 hover:bg-blue-50
                 transition-colors duration-200 rounded-lg"
                      >
                        {childTitle}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          ))}

          {/* Additional Links */}

          <div className="flex flex-col gap-4 py-4 text-sm text-gray-600">
            <div>Affiliation No : 8822445</div>

            <div className="cursor-pointer hover:text-blue-500">
              Campus Tour
            </div>

            <div className="cursor-pointer hover:text-blue-500">
              Enquiry Now
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;