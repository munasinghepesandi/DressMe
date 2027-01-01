import { useId } from "react";

export const BrandLogo = ({ light = false, size = "md" }) => {
  const textColor = light ? "text-[#F8F6F2]" : "text-[#171512]";
  const subColor = light ? "text-[#F8F6F2]/65" : "text-[#6E685F]";
  const strokeColor = light ? "#F8F6F2" : "#171512";

  const titleSize =
    size === "lg" ? "text-3xl md:text-4xl" : size === "sm" ? "text-xl" : "text-2xl md:text-[26px]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Minimal geometric monogram mark */}
      {/* <svg
        width={size === "lg" ? "34" : size === "sm" ? "24" : "28"}
        height={size === "lg" ? "34" : size === "sm" ? "24" : "28"}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="32" height="32" rx="16" stroke={strokeColor} strokeWidth="1.2" />
        <path
          d="M18 10.5C18 9.2 19 8.5 20 8.5C21 8.5 21.8 9.2 21.8 10.2C21.8 11.4 20.5 12 18 13.5V15"
          stroke={strokeColor}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M10.5 22.8L18 15.2L25.5 22.8C25.8 23.1 25.6 23.6 25.1 23.6H10.9C10.4 23.6 10.2 23.1 10.5 22.8Z"
          stroke={strokeColor}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="26.5" r="1.2" fill="#B85D3B" />
      </svg> */}

      <span className="flex flex-col leading-none">
        <span className={`font-display font-semibold tracking-[0.14em] uppercase ${titleSize} ${textColor}`}>
          Dress Me
        </span>
        <span className={`text-[9px] font-medium uppercase tracking-[0.34em] mt-0.5 ${subColor}`}>
          Atelier &amp; Store
        </span>
      </span>
    </span>
  );
};

export const EditorialStamp = ({
  text = "CURATED EDITION • 2026 • NEW DROP • ",
  className = "",
  light = false,
}) => {
  const pathId = useId();
  const fill = light ? "#F8F6F2" : "#171512";
  const ring = light ? "rgba(248,246,242,0.28)" : "rgba(23,21,18,0.16)";

  return (
    <div className={`relative w-24 h-24 md:w-28 md:h-28 pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <circle cx="60" cy="60" r="56" fill="none" stroke={ring} strokeWidth="0.9" />
        <text
          fill={fill}
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="3.4"
          className="uppercase"
        >
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="w-2.5 h-2.5 rounded-full bg-[#B85D3B]"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};

export const StarSparkle = ({ className = "w-4 h-4 text-[#B85D3B]" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
  </svg>
);
