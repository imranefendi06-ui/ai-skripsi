import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between">
      <h1 className="font-bold text-xl">
        AI Skripsi
      </h1>

     <div className="space-x-6">
  <Link href="/login">
    <button>Login</button>
  </Link>

  <Link href="/register">
    <button>Register</button>
  </Link>
</div>
    </nav>
  );
}