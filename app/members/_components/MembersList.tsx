"use client";

import React from "react";
import { MemberProps } from "../page";

interface MembersListProps {
  members: MemberProps[] | undefined;
}

export const MembersList: React.FC<MembersListProps> = ({ members }) => {
  if (!members || members.length === 0) {
    return <div>No members found.</div>;
  }

  return (
    <table className="table-auto w-full border-collapse border border-gray-300">
      <tbody>
        {members.map((member, index) => (
          <tr key={index}>
            <td className="border border-gray-300 p-2">
              <span className="inline-block leading-none">{member.id}</span>
            </td>
            <td className="border border-gray-300 p-2">
              <span className="inline-block leading-none">{member.name}</span>
            </td>
            <td className="border border-gray-300 p-2">
              <span className="inline-block leading-none">{member.email}</span>
            </td>
            <td className="border border-gray-300 p-2">
              <span className="inline-block leading-none">{member.phone}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
