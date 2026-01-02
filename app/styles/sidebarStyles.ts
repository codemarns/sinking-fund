export const sidebarStyles = {
  root: {
    base: "overflow-hidden",
  },
  header: {
    base: "h-20 w-full p-6 flex items-center",
    logo: {
      base: "flex items-baseline gap-0.5 text-3xl leading-none font-bold bg-zinc-500 bg-clip-text text-transparent",
      dot: "inline-block h-1.5 w-1.5 bg-zinc-800 rounded-full",
    },
  },
  nav: {
    base: "",
    ul: "py-0",
    li: "",
    link: {
      base: "inline-block w-full px-5 py-3 border-l-4 transition-all duration-150 ease-in-out",
      state: {
        default:
          "hover:bg-gradient-to-r from-violet-100 to-transparent hover:border-violet-300",
        active:
          "bg-gradient-to-r from-violet-200 to-transparent border-violet-500",
      },
    },
  },
};
