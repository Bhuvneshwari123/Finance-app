import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-white pt-16 sm:pt-20">
      {/* Top Footer */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-12 sm:gap-[70px]">
        {/* First Row */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-0">
          {/* Logo */}
          <div className="flex justify-center lg:justify-start">
            <img src="/logo.png" alt="logo" className="w-[50px] sm:w-[60px]" />
          </div>

          {/* Links */}
          <div className="flex justify-center lg:justify-start gap-10 sm:gap-[60px] text-[#0B111D] text-[14px] sm:text-[16px] font-medium">
            <div className="flex flex-col gap-2 sm:gap-[12px] text-center lg:text-left">
              <p>Home</p>
              <p>About Us</p>
              <p>Advantages</p>
            </div>

            <div className="flex flex-col gap-2 sm:gap-[12px] text-center lg:text-left">
              <p>Mobile App</p>
              <p>Services</p>
              <p>Testimonials</p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="max-w-full sm:max-w-[320px] mx-auto lg:mx-0 text-center lg:text-left">
            <p className="text-[14px] sm:text-[16px] text-[#0B111D] mb-4">
              Be one of the first to get our update & financial tips
            </p>

            <div className="flex items-center border-b border-[#BDFF00] pb-2">
              <input
                type="email"
                placeholder="E-mail"
                className="flex-1 outline-none text-sm bg-transparent"
              />

              <div className="w-[28px] h-[28px] flex items-center justify-center bg-[#BDFF00] rounded-full cursor-pointer text-xs">
                ➜
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200"></div>

        {/* Second Row */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          {/* Heading */}
          <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-medium text-[#0B111D] max-w-[420px] text-center lg:text-left">
            Simplifying Your Financial Journey
          </h2>

          {/* Social */}
          <div className="flex flex-col items-center lg:items-end gap-4">
            <p className="text-[14px] text-[#0B111D]">Social Media</p>

            <div className="flex gap-3 sm:gap-4">
              <div className="w-[34px] h-[34px] sm:w-[36px] sm:h-[36px] border border-[#122038] rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100 transition">
                <FaFacebookF size={14} />
              </div>

              <div className="w-[34px] h-[34px] sm:w-[36px] sm:h-[36px] border border-[#122038] rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100 transition">
                <FaTwitter size={14} />
              </div>

              <div className="w-[34px] h-[34px] sm:w-[36px] sm:h-[36px] border border-[#122038] rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100 transition">
                <FaInstagram size={14} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Bar */}
      <div className="w-full mt-12 sm:mt-[60px] bg-gradient-to-r from-[#0B111D] to-[#2E6F5E] h-[55px] sm:h-[63px] flex items-center">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-white text-[12px] sm:text-[14px] text-center lg:text-left w-full">
          Copyright Dotcreativemarket, All Rights Reserved
        </div>
      </div>
    </footer>
  );
}
