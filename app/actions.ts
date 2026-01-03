"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addMember(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;

  await prisma.member.create({
    data: {
      name,
      email,
      phone,
    },
  });

  // This tells Next.js to refresh the data on the dashboard
  revalidatePath("/dashboard");
}
