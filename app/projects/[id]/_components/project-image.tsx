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
  // const borderRadius = !isFlow && "rounded-[30px]";
  const borderRadius = !isFlow && { borderRadius: "20px" };

  return (
    <img
     alt={alt}
      // className={`mx-auto self-center justify-self-center object-contain w-full h-auto sm:h-[500px] sm:w-auto`}
      onError={() => setHasError(true)}
      style={{ width: "100%", height: "auto", borderWidth: "0px", ...borderRadius }}
      // style={{ width: "auto", height: "300px", borderWidth: "0px", borderRadius: "20px" }}
      src={src}
    />
  );
}
