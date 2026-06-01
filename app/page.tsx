export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          <span className="text-6xl font-black tracking-tight bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            ThePuffer
          </span>
        </div>
        <p className="text-xl text-slate-300 mb-4 leading-relaxed">
          Smart solutions for government, IT companies, and industrial factories.
        </p>
        <p className="text-slate-500 mb-12 text-sm">
          Something great is on its way.
        </p>
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/20 px-6 py-3">
          <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-blue-300 text-sm font-medium">Coming Soon</span>
        </div>
      </div>
      <footer className="absolute bottom-6 text-slate-600 text-xs">
        &copy; 2026 ThePuffer. All rights reserved.
      </footer>
    </main>
  );
}
