import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <h1 className="text-5xl font-bold text-blue-600">
          AI Skripsi
        </h1>

        <p className="mt-4 text-gray-600">
          Asisten AI untuk membantu penelitian dan penulisan skripsi.
        </p>

        <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg">
          Mulai Sekarang
        </button>
      </main>
    </>
  );
}