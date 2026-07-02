export default function StudentWelcomeCard() {
  return (
    <div
      className="
      relative
      overflow-hidden
      rounded-3xl
      bg-white
      px-8
      py-5
      shadow-[var(--shadow-soft)]
      "
    >
      {/* Glow */}
      <div
        className="
        absolute
        right-0
        top-0
        h-40
        w-40
        rounded-full
        bg-blue-300/20
        blur-3xl
        "
      />

      <div className="relative z-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          Student Dashboard
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)]">
          Welcome back 👋
        </h1>

        <p className="mt-2 max-w-2xl text-[var(--text-secondary)]">
          Track your activities, certificates, and achievements in one place.
        </p>
      </div>
    </div>
  );
}