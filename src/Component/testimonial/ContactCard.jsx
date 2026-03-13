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
bg-[linear-gradient(135deg,#D3BD00_0%,#14B8A6_100%)]
      flex flex-col justify-center
      "
    >
      <h3
        className="
  font-dmsans
  font-medium
  text-white

  text-[24px]
  sm:text-[28px]
  md:text-[32px]
  lg:text-[40px]

  leading-[100%]
  tracking-[0]
pb-[10px]

  "
      >
        Get in Touch
      </h3>

      <p
        className="
  font-dmsans
  font-normal
  italic

  text-white/70

  text-[14px]
  sm:text-[16px]
  lg:text-[20px]

  leading-[24px]
  lg:leading-[70px]

  tracking-[0]

  border-b
  border-white/40
  "
        // mt-[24px]
        // pb-[10px]
      >
        Email – connect@saa.ai
      </p>

      <p
        className="
  font-dmsans
  font-normal
  italic

  text-white/70

  text-[14px]
  sm:text-[16px]
  lg:text-[20px]

  leading-[24px]
  lg:leading-[70px]

  tracking-[0]

  border-b
  border-white/40
  "
        // mt-[16px]
        // pb-[10px]
      >
        Phone – +91 1800-123-4567
      </p>

      <button
        className="
  mt-6 sm:mt-8 lg:mt-12
  bg-white

  px-6 lg:px-8
  py-3

  rounded-[12px]

  font-dmsans
  font-medium

  text-[#0B111D]

  text-[16px]
  sm:text-[18px]
  lg:text-[24px]

  leading-[100%]
  tracking-[0]

  w-fit
  ml-auto
  "
      >
        Contact Us
      </button>
    </div>
  );
}
