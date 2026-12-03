import Image from "next/image";
import { brand } from "@/images";
import { cx } from "@/components/ui/primitives";

/**
 * The KTS logo.
 * - variant "shield": the shield alone (header, compact spaces).
 * - variant "stacked": shield with a live-text FINISHING SCHOOL line below,
 *   matching the logo; crisp at header size (header).
 * - variant "lockup": shield with the FINISHING SCHOOL wordmark image (footer).
 *   `light` picks the white-wordmark version for dark surfaces.
 */
export default function BrandMark({
  light = false,
  variant = "shield",
  size = "md",
  priority = false,
  className,
}: {
  light?: boolean;
  variant?: "shield" | "stacked" | "lockup";
  size?: "sm" | "md" | "lg";
  priority?: boolean;
  className?: string;
}) {
  if (variant === "lockup") {
    const height = { sm: "h-20", md: "h-28", lg: "h-36" }[size];
    return (
      <Image
        src={light ? brand.logoLight : brand.logo}
        alt="KTS Finishing School"
        width={131}
        height={144}
        priority={priority}
        className={cx("w-auto", height, className)}
      />
    );
  }
  if (variant === "stacked") {
    return (
      <span className={cx("flex flex-col items-center", className)}>
        <Image src={brand.shield} alt="" width={56} height={64} priority={priority} className="h-[3.4rem] w-auto lg:h-[3.9rem]" />
        <span className={cx("mt-0.5 flex items-center gap-1 whitespace-nowrap", light ? "text-white" : "text-indigo")}>
          <span className="h-[1.5px] w-2 rounded-full bg-tangerine" aria-hidden />
          <span className="font-sans text-[0.46rem] font-bold uppercase leading-none tracking-[0.16em] lg:text-[0.5rem]">Finishing School</span>
          <span className="h-[1.5px] w-2 rounded-full bg-tangerine" aria-hidden />
        </span>
      </span>
    );
  }
  const height = { sm: "h-10", md: "h-12 lg:h-[3.5rem]", lg: "h-24" }[size];
  return (
    <Image src={brand.shield} alt="KTS Finishing School" width={56} height={64} priority={priority} className={cx("w-auto", height, className)} />
  );
}
