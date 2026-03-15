export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="font-display text-lg font-bold">
          <span className="text-gradient-gold">J</span>
          <span className="text-white/40">oão Pedro</span>
        </div>
        <p className="text-white/20 text-xs font-body text-center">
          © {year} — Desenvolvido com{" "}
          <span className="text-crimson-light">♥</span> e muito café ☕
        </p>
        <div className="h-px w-8 bg-gradient-to-r from-crimson to-gold hidden md:block" />
      </div>
    </footer>
  );
}
