"use client";

import Image from "next/image";
import { useState } from "react";

type ProjectImageProps = {
  alt: string;
  src: string;
  type?: "flow";
};

export default function ProjectImage({ alt, src, type }: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);
  const isFlow = type === "flow";

  return (
    <img
     alt={alt}
      className="object-contain border-[32px] self-center md:mx-auto md:justify-self-center"
      onError={() => setHasError(true)}
      style={{ width: "auto", height: "600px", borderWidth: "0px", borderRadius: "0px" }}
      src={src}
    />
  );
}
