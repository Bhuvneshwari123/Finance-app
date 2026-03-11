import ClientCard from "./ClientCard";
import ContactCard from "./ContactCard";
import DottedPattern from "./DottedPattern";

export default function TestimonialSection() {
  return (
    <section className="w-full bg-[#0B111D] relative pb-[120px] lg:pb-[600px] overflow-hidden">
      {/* HEADER */}
      <div
        //    relative w-full lg:w-[90%]
        //         pt-[60px] lg:pt-[90px]
        //         pb-[80px] lg:pb-[50px]
        //         bg-gradient-to-r from-[#1F6F64] to-[#122038]
        //         rounded-br-[80px]
        //         border

        className="
     


 relative w-full lg:w-[90%]
  rounded-br-[80px]
  p-[1px]
  bg-gradient-to-r from-[#BDFF00] to-[#14B8A6]
        "
        // style={{
        //   borderTop: "1px solid",
        //   borderImage: "linear-gradient(to right,#BDFF00,#14B8A6) 1",
        //   borderRadius: "0 0 80px 0",
        // }}
      >
        <div
          className="
    pt-[60px] lg:pt-[90px]
    pb-[80px] lg:pb-[50px]
    bg-gradient-to-r from-[#1F6F64] to-[#122038]
    rounded-br-[80px]
    "
        >
          {/* IMAGE */}
          <div
            className="
          relative
          flex justify-center
          mb-8

          lg:absolute
          lg:left-[150px]
          lg:-bottom-[70px]
          z-30
          "
          >
            <img
              src="/src/assets/images/testimonial/testimonial2.jpg"
              className="
            w-[140px] h-[140px]
            sm:w-[180px] sm:h-[180px]
            lg:w-[310px] lg:h-[310px]
            rounded-[20px] object-cover
            "
            />
          </div>

          {/* HEART */}
          <div
            className="
          absolute
          top-[20px] right-[20px]

          lg:top-[130px]
          lg:left-[430px]

          w-[36px] h-[36px]
          lg:w-[50px] lg:h-[50px]

          rounded-[12px]
          bg-gradient-to-br from-[#14B8A6] to-[#D3BD00]
          flex items-center justify-center
          z-40
          "
          >
            <span className="text-white text-lg lg:text-3xl">♥</span>
          </div>

          {/* TEXT */}
          <div
            className="
          flex flex-col lg:flex-row
          items-center lg:items-start
          text-center lg:text-left
          gap-[20px] lg:gap-[40px]
          px-6 lg:px-20
          lg:ml-[460px]
          "
          >
            <div className="max-w-[387px]">
              <p className="uppercase text-[14px] lg:text-[18px] font-bold tracking-[0.2em] text-[#D3BD00]">
                TESTIMONIALS
              </p>

              <h2
                className="
              text-white
              text-[26px]
              sm:text-[34px]
              lg:text-[60px]

              leading-[32px]
              sm:leading-[40px]
              lg:leading-[60px]

              font-medium mt-[16px]
              "
              >
                Hear What Our Clients
                <br />
                Have to Say
              </h2>
            </div>

            <div className="max-w-[344px]">
              <p className="text-[#9CA3AF] text-[14px] lg:text-[16px] leading-[26px] mt-[10px] lg:mt-[35px]">
                We take pride in providing exceptional financial services to our
                valued clients. Don't just take our word for it – read what our
                satisfied customers have to say about their experience with us.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* CONNECTOR (DESKTOP ONLY) */}
      <div
        className="
        hidden lg:block
        absolute
        left-[420px]
        top-[430px]
        w-[130px]
        h-[6px]
        bg-white
        rotate-[45deg]
        z-0
        "
      />

      {/* CARDS */}
      <div
        className="
        relative
        flex flex-col
        items-center
        gap-[30px]
        mt-[60px]

        lg:absolute
        lg:flex-row
        lg:gap-[80px]
        lg:top-[410px]
        lg:left-[520px]
        z-20
        "
      >
        <ClientCard />
        <ContactCard />
      </div>

      {/* DOT BACKGROUND */}
      <DottedPattern />
    </section>
  );
}
