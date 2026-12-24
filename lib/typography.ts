export const text = {
  mainBanner: {
    banner: "flex items-center justify-center flex-col text-center pt-8",
    bannerTitle:"break-words text-[56px] font-bold leading-[0.94] tracking-tight mb-8",
    bannerSubtitle:"text-[34px] leading-[1.2] tracking-tight mb-8",
  },
  sections: {
    title: "text-[30px] font-bold leading-none"
  },
  projectsCard: {
    title: "text-[18px] font-bold mb-2 text-start",
    description: "text-[14px] text-[#55534c] dark:text-[#c7c7c7] text-start",
    category: "text-[14px] p-2 bg-black text-white dark:bg-white dark:text-black mt-2 inline-block rounded-[6px]"
  },
  projectDetails: {
    mainTitle: "mx-auto max-w-6xl break-words text-[40px] w-full text-pretty font-bold leading-[0.94] tracking-[-0.065em]",
    subtitle: "text-[16px] font-normal leading-[1.4] tracking-tight",
    meta: {
        metaLabel: "mb-2 text-[14px] font-semibold uppercase text-[#777365] dark:text-[#c7c7c7]",
        metaValue: "text-[14px] break-words",
    },
  }, // text-[clamp(3.5rem,11vw,8.5rem)]

  eyebrow:
    "text-xs sm:text-sm font-semibold uppercase text-[#858585] dark:text-[#b5b5b5]",
  h2: "w-full text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight tracking-[-0.04em]",
  h3: "w-full text-xl sm:text-2xl font-semibold tracking-tight",
  body: "text-[16px] w-full text-base sm:text-base leading-relaxed", // ete
  small: "text-sm leading-relaxed text-[#55534c]",
  
  
  navLabel:
    "text-xs font-semibold uppercase text-[#777365]",
  navTitle: "text-base font-semibold sm:text-lg",
  empty: "text-lg leading-relaxed text-[#55534c] sm:text-xl",
} as const;
