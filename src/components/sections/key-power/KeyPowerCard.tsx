import Image from "next/image";
import { cn } from "@/lib/cn";


type KeyPowerCardProps = {
  item: {
    icon: string;
    title: string;
    text: string;
  };
  inverted?: boolean;
};

export function KeyPowerCard ( {
  item,
  inverted = false,
}: KeyPowerCardProps )
{
  return (
    <article
      className={ cn(
        "group relative flex h-full flex-col gap-8 overflow-hidden",
        "rounded-[20px] border p-6 sm:p-8",
        "border-[#9A6747]/65",
        "shadow-[inset_0_1px_0_rgba(255,190,130,0.08),0_12px_35px_rgba(0,0,0,0.25)]",
        "transition-all duration-500 ease-out",
        "hover:-translate-y-1 hover:border-[#D18A55]/80",
        "hover:shadow-[0_16px_45px_rgba(150,65,25,0.18)]",
        "before:pointer-events-none before:absolute before:inset-0",
        "before:bg-[radial-gradient(ellipse_at_top,rgba(190,90,40,0.10),transparent_65%)]",
        "before:opacity-0 before:transition-opacity before:duration-500",
        "hover:before:opacity-100",
        inverted
          ? "bg-[linear-gradient(180deg,#542B18_0%,#28140B_48%,#080706_100%)]"
          : "bg-[linear-gradient(180deg,#050505_0%,#100B08_50%,#452313_100%)]"
      ) }
    >
      {/* Icon container */ }
      <div
        className={ cn(
          "relative z-10 flex size-16 shrink-0 items-center justify-center",
          "rounded-xl border border-[#956343]/65",
          "bg-[linear-gradient(145deg,#171310,#080706)]",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
          "transition-all duration-300",
          "group-hover:-translate-y-1 group-hover:rotate-3",
          "group-hover:border-[#F28A43]/70"
        ) }
      >
        <Image
          src={ item.icon }
          alt=""
          width={ 48 }
          height={ 48 }
          className="size-12 object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Card content */ }
      <div className="relative z-10 flex flex-col gap-3">
        <h3 className="text-base font-semibold leading-normal text-[#F28A43]">
          { item.title }
        </h3>

        <p className="text-sm font-medium leading-[1.65] text-[#E8DED5]">
          { item.text }
        </p>
      </div>
    </article>
  );
}
