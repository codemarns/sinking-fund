import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-auto w-full p-20 flex items-center justify-center">
      <h2 className="font-bold">Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/" className="hover:text-blue-500">
        Return to Home
      </Link>
    </div>
  );
}
