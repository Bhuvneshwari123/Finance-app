import ClientCard from "./ClientCard";
import ContactCard from "./ContactCard";
import DottedPattern from "./DottedPattern";

export default function TestimonialSection() {
  return (
    <section className="w-full bg-[#0B111D] relative pb-[120px] lg:pb-[600px] overflow-hidden">
      {/* HEADER */}
      <div
        className="
  relative
  w-full lg:w-[90%]
  
  rounded-br-[80px]
  p-[1px]
  bg-gradient-to-r from-[#BDFF00] to-[#14B8A6]
"
      >
        <div
          className="

    pt-[30px]
    sm:pt-[40px]
    lg:pt-[60px]

    pb-[30px]
    sm:pb-[40px]
    lg:pb-[20px]

    bg-[radial-gradient(circle_at_15%_30%,rgba(91,251,148,0.25)_0%,transparent_55%),radial-gradient(circle_at_170%_100%,rgba(222,252,123,0.25)_0%,transparent_55%),linear-gradient(90deg,#1F6F64_0%,#122038_45%,#1A3148_100%)]

    rounded-br-[80px]
"
        >
          <div
            className="
      max-w-[1300px]
      mx-auto

      px-5
      sm:px-8
      lg:px-16

      flex
      flex-col
      xl:flex-row
      
      items-center
      lg:items-center

      justify-center
      lg:justify-between

      gap-8
      lg:gap-5
"
          >
            {/* IMAGE */}
            <div className="relative flex justify-center xl:justify-center xl:translate-y-[60px] xl:translate-x-[10px] ">
              <img
                src="/src/assets/images/testimonial/testimonial2.jpg"
                className="
    w-[160px]
    h-[160px]

    sm:w-[200px]
    sm:h-[200px]

    md:w-[240px]
    md:h-[240px]

    xl:w-[350px]
    xl:h-[350px]

    rounded-[20px]
    object-cover z-20
"
              />
              {/* HEART */}{" "}
              <div className="relative flex justify-center xl:justify-center xl:translate-y-[60px] xl:translate-x-[40px] z-20">
                {" "}
                <div className=" absolute top-[20px] left-[-20px] xl:left-[-70px] xl:top-[0px] w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] xl:w-[50px] xl:h-[50px] rounded-[12px] bg-gradient-to-br from-[#14B8A6] to-[#D3BD00] flex items-center justify-center ">
                  {" "}
                  <span className="text-white text-lg xl:text-2xl">♥</span>{" "}
                </div>{" "}
              </div>
              {/* CONNECTOR */}
              <div
                className="
    hidden xl:block
    absolute

    top-[430px]
    left-[70%]

    w-[400px]
    h-[6px]

    bg-white
    rotate-[45deg]
    z-0
"
              />
            </div>

            {/* HEADING */}
            <div className="text-center lg:text-left max-w-[420px]">
              <p className="uppercase text-[14px] lg:text-[18px] font-bold tracking-[0.2em] text-[#D3BD00]">
                TESTIMONIALS
              </p>

              <h2
                className="
          font-dmsans
          font-medium
          text-white
          mt-[16px]

          text-[28px]
          sm:text-[34px]
          md:text-[42px]
          lg:text-[60px]

          leading-[110%]
"
              >
                Hear What
                <br />
                Our Clients
                <br />
                Have to Say
              </h2>
            </div>

            {/* PARAGRAPH */}
            <div className="text-center lg:text-left max-w-[340px]">
              <p
                className="
          font-dmsans
          text-[#9CA3AF]
          opacity-80

          text-[14px]
          sm:text-[15px]
          lg:text-[16px]

          leading-[24px]
          lg:leading-[26px]
"
              >
                We take pride in providing exceptional financial services to our
                valued clients. Don't just take our word for it – read what our
                satisfied customers have to say about their experience with us.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* CONNECTOR (DESKTOP ONLY) */}
      {/* <div
        className="
  hidden xl:block
  absolute
  left-[760px]
  top-[490px]
left-1/2
xl:-translate-x-[350px]
  w-[150px]
  h-[6px]

  bg-white
  rotate-[45deg]
  z-0
"
      /> */}

      {/* CARDS */}
      <div
        className="
  relative
  flex
  flex-col
  items-center
  justify-center
  gap-[30px]
  mt-[90px]


  xl:absolute
  xl:flex-row
  xl:gap-[80px]
  xl:top-[450px]
  xl:left-1/2
xl:translate-x-[-230px]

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
