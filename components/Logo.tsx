import Image from "next/image";

// Logo oficial da MV3 (wordmark branco). Em fundo claro, exibimos sobre um
// selo navy; em fundo escuro, usamos direto.
const SRC = "/logo-mv3.png";
const RATIO = 300 / 110;

export function Logo({
  variant = "plain",
  height = 36,
  className = "",
}: {
  variant?: "plain" | "badge";
  height?: number;
  className?: string;
}) {
  const width = Math.round(height * RATIO);
  const image = (
    <Image
      src={SRC}
      alt="Grupo MV3"
      width={width}
      height={height}
      priority
      style={{ height, width: "auto" }}
    />
  );

  if (variant === "badge") {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-navy px-3.5 py-2 shadow-md ${className}`}
      >
        {image}
      </span>
    );
  }
  return <span className={`inline-flex items-center ${className}`}>{image}</span>;
}
