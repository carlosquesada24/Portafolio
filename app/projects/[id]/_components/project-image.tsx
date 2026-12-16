"use client";

import Image from "next/image";
import { useState } from "react";
import type { SlideType } from "@/data/projects";

type ProjectImageProps = {
  alt: string;
  src: string;
  type?: SlideType;
};

export default function ProjectImage({ alt, src, type }: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);
  const isFlow = type === "flow";

  return (
    <img
     alt={alt}
      className="mx-auto self-center justify-self-center object-contain border-[32px]"
      onError={() => setHasError(true)}
      style={{ width: "auto", height: "600px", borderWidth: "0px", borderRadius: "0px" }}
      src={src}
    />
  );
}
