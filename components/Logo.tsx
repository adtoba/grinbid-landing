import Image from "next/image";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizeConfig = {
  sm: { icon: 32, text: "text-lg" },
  md: { icon: 40, text: "text-xl" },
  lg: { icon: 72, text: "text-3xl" },
} as const;

export function Logo({
  className = "",
  showWordmark = true,
  size = "md",
}: LogoProps) {
  const { icon, text } = sizeConfig[size];

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/logo.png"
        alt="Grinbid logo"
        width={icon}
        height={icon}
        className="shrink-0 rounded-lg"
        priority={size !== "sm"}
      />
      {showWordmark && (
        <span className={`${text} font-bold tracking-tight text-primary`}>
          Grin<span className="text-secondary">bid</span>
        </span>
      )}
    </span>
  );
}
