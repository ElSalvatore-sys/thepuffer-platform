export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-6">
      <h1 className="text-6xl font-black text-slate-600 mb-4">404</h1>
      <p className="text-slate-400">Page not found.</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className="mt-6 text-blue-400 hover:text-blue-300 underline">
        Back to home
      </a>
    </main>
  );
}
