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
  const borderRadius = isFlow ? "" : "rounded-[30px]";

  return (
    <img
     alt={alt}
      className={`mx-auto self-center justify-self-center object-contain border-[0px] w-full h-auto sm:h-[500px] sm:w-auto ${borderRadius}`}
      onError={() => setHasError(true)}
      // style={{ width: "100%", height: "auto", borderWidth: "0px", borderRadius: "0px" }}
      // style={{ width: "auto", height: "300px", borderWidth: "0px", borderRadius: "0px" }}
      src={src}
    />
  );
}
