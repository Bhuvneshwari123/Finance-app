export default function PrimaryButton({ title, onClick }) {
  return (
    <button
      onClick={onClick}
      className="
      w-full
      h-[70px] sm:h-[75px] lg:h-[83px]
      rounded-[16px]
      flex items-center justify-center gap-2

      text-white
      text-[17px] sm:text-[18px] lg:text-[19px]
      font-bold

      bg-gradient-to-r
      from-[#002B3F]
      to-[#14B8A6]

      shadow-[0px_6px_0px_#021F2B]

      transition-all
      duration-200
      hover:scale-[1.02]
      active:scale-[0.98]
      "
    >
      {title}
      <span className="text-[18px]">→</span>
    </button>
  );
}
