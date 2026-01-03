import { prisma } from "../lib/prisma";

export const getMember = async () => {
  return await prisma.member.findMany();
};
