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
    // <figure
    //   className={
    //     isFlow
    //       ? "my-3 mx-auto w-full max-w-64 overflow-hidden rounded-[1.5rem] "
    //       : "my-3 w-full overflow-hidden rounded-2xl "
    //   }
    // >
    //   <div className={` w-full ${isFlow ? "aspect-[3/5]" : ""}`}>
    //     {hasError ? (
    //       <div
    //         aria-label={alt}
    //         className="relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-10"
    //         role="img"
    //       >
    //         <span
    //           aria-hidden="true"
    //           className="absolute -right-12 -top-16 size-56 rounded-full border border-[#b6b1a3] sm:size-72"
    //         />
    //         <span
    //           aria-hidden="true"
    //           className="absolute -right-3 -top-7 size-36 rounded-full border border-[#b6b1a3] sm:size-48"
    //         />
    //         <span
    //           aria-hidden="true"
    //           className="absolute bottom-0 left-[18%] h-1/2 w-px bg-[#c5c0b2]"
    //         />
    //         <span
    //           aria-hidden="true"
    //           className="absolute bottom-[22%] left-0 h-px w-[60%] bg-[#c5c0b2]"
    //         />
    //         <span className="relative text-xs font-semibold uppercase tracking-[0.18em] text-[#666257]">
    //           Archivo visual
    //         </span>
    //         <span className="relative max-w-xs text-2xl font-semibold leading-tight text-[#383831] sm:text-4xl">
    //           Imagen no disponible
    //         </span>
    //       </div>
    //     ) : (
    //       <Image
    //         alt={alt}
    //         className="object-cover border-[32px]"
    //         onError={() => setHasError(true)}
    //         width={500}
    //         height={500}
    //         src={src}
    //       />
    //     )}
    //   </div>
    // </figure>
    <Image
      alt={alt}
      className="object-cover  border-[32px]"
      onError={() => setHasError(true)}
      width={1500}
      height={500}
      src={src}
    />
  );
}
