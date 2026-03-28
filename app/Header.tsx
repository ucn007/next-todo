import Link from "next/link";

export default function Header() {
  return (
    <div className="w-full bg-gray-800 text-white p-4 flex items-center justify-between">
      <Link href="/" className="">
      <h1 className="text-2xl font-bold">To-Do List</h1></Link>
      <Link
        href="/create"
        className="text-gray-100 hover:text-white bg-blue-500 py-2 px-4 rounded"
      >Create</Link>
    </div>
  );
}
