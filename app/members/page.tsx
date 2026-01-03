import React from "react";
import { prisma } from "../../lib/prisma";
import { addMember } from "../../actions/add-member";
import { MembersList } from "./_components/MembersList";

export interface MemberProps {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
}

export default async function Members() {
  const members = (await prisma.member.findMany()) as MemberProps[];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl leading-none font-bold">Members</h2>

      <MembersList members={members} />

      <form action={addMember} className="flex flex-col gap-4 max-w-sm">
        <input
          required
          name="name"
          placeholder="Full Name"
          className="border p-2"
        />
        <input
          required
          name="email"
          type="email"
          placeholder="Email"
          className="border p-2"
        />
        <input name="phone" placeholder="Phone Number" className="border p-2" />

        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Join Sinking Fund
        </button>
      </form>
    </div>
  );
}
