export const headerStyles = {
  root: {
    base: "h-20 w-full p-6 flex items-center justify-between gap-4",
  },
  menuBtn: {
    base: "h-10 w-10 p-2 hover:bg-violet-200",
  },
  profile: {
    base: "flex items-center gap-2",
    info: {
      base: "flex flex-col items-end justify-center gap-1",
      name: "text-sm leading-none",
      role: "text-sm leading-none text-zinc-500",
    },
    avatar: {
      base: "h-12 w-12 flex items-center justify-center bg-zinc-200 rounded-full overflow-hidden",
    },
  },
};
