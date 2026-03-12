export default function ClientCard() {
  return (
    <div
      className="
      w-full
      max-w-[320px]
      sm:max-w-[340px]
      lg:w-[370px]

      min-h-[300px]
      lg:min-h-[370px]

      bg-white
      rounded-[20px]
      p-6 sm:p-8 lg:p-10
      text-center
      shadow-xl
      mx-auto
      flex flex-col
      items-center
      justify-center
      "
    >
      <img
        src="../../../src/assets/images/testimonial/testimonial1.jpg"
        className="
        w-[50px] h-[50px]
        sm:w-[55px] sm:h-[55px]
        lg:w-[60px] lg:h-[60px]
        rounded-full
        "
      />

      <p
        className="
        font-dmsans
  font-normal
  text-[#757575]
        text-[13px] sm:text-sm
        mt-4 sm:mt-5 lg:mt-6
        leading-[22px] sm:leading-[24px] lg:leading-[26px]
        "
      >
        The security measures in place also give me peace of mind knowing that
        my financial information is protected. I couldn't be happier with the
        level of service and convenience they provide.
      </p>

      <p
        className="
  font-dmsans
  font-bold
  text-[#0B111D]

  text-[16px]
  lg:text-[18px]

  leading-[24px]
  lg:leading-[26px]

  tracking-[0]
  uppercase
  text-center

  mt-[24px]
  max-w-[330px]
  mx-auto
  "
      >
        JENNIFER GOLDSTEIN
      </p>
    </div>
  );
}
