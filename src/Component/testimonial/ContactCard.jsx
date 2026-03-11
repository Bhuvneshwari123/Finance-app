export default function ContactCard() {
  return (
    <div
      className="
      w-full
      max-w-[300px] 
      sm:max-w-[340px]
      md:max-w-[360px]
      lg:w-[370px]

      min-h-[260px]
      sm:min-h-[300px]
      md:min-h-[330px]
      lg:h-[370px]

      rounded-[20px]
      p-6 sm:p-7 md:p-8 lg:p-10

      text-white
      bg-gradient-to-br from-[#14B8A6] to-[#D3BD00]

      flex flex-col justify-center
      "
    >
      <h3 className="text-[20px] sm:text-[22px] md:text-[24px] lg:text-[28px] font-semibold">
        Get in Touch
      </h3>

      <p className="mt-6 sm:mt-7 md:mt-8 lg:mt-10 text-[13px] sm:text-sm border-b border-white/40 pb-2">
        Email – connect@saa.ai
      </p>

      <p className="mt-4 sm:mt-5 md:mt-6 text-[13px] sm:text-sm border-b border-white/40 pb-2">
        Phone – +91 1800-123-4567
      </p>

      <button
        className="
        mt-6 sm:mt-8 lg:mt-12
        bg-white text-black
        px-5 sm:px-6 lg:px-8
        py-2 lg:py-3
        rounded-[12px]
        text-sm lg:text-base
        w-fit
        "
      >
        Contact Us
      </button>
    </div>
  );
}
