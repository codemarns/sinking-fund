// "use client";

// import React from "react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { addMember } from "../../../actions/add-member";
// import { getMember } from "../../../actions/get-members";
// import { MembersProps } from "../page";

// interface MembersListProps {
//   data: MembersProps[] | undefined;
// }

// export const MembersList: React.FC<MembersListProps> = ({ data }) => {
//   const queryClient = useQueryClient();

//   // Fetch logic
//   const { data: members } = useQuery({
//     queryKey: ["members"],
//     queryFn: async () => await getMember(),
//     initialData: data,
//   });

//   // Invalidation logic
//   const mutation = useMutation({
//     mutationFn: addMember,
//     onSuccess: () => {
//       // This forces the list to refetch from the database
//       queryClient.invalidateQueries({ queryKey: ["members"] });
//     },
//   });

//   if (!members || members.length === 0) {
//     return <div>No members found.</div>;
//   }

//   return (
//     <>
//       <div>
//         {members?.map((member, index) => (
//           <div key={index}>
//             <span>{member.id}</span>
//             <span>{member.name}</span>
//             <span>{member.email}</span>
//             <span>{member.phone}</span>
//           </div>
//         ))}
//       </div>

//       <form
//         onSubmit={async (e) => {
//           e.preventDefault();
//           const formData = new FormData(e.currentTarget);
//           await mutation.mutateAsync(formData);
//           e.currentTarget.reset(); // Clear form after success
//         }}
//         className="flex flex-col gap-4 max-w-sm"
//       >
//         <input
//           required
//           name="name"
//           placeholder="Full Name"
//           className="border p-2"
//         />
//         <input
//           required
//           name="email"
//           type="email"
//           placeholder="Email"
//           className="border p-2"
//         />
//         <input name="phone" placeholder="Phone Number" className="border p-2" />

//         <button type="submit" className="bg-blue-500 text-white p-2 rounded">
//           Join Sinking Fund
//         </button>
//       </form>
//     </>
//   );
// };
