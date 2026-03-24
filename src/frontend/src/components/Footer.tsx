export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);
  return (
    <footer className="border-t border-border bg-card text-center py-6 text-sm text-muted-foreground pb-20 md:pb-6">
      © {year}. Built with <span aria-label="love">❤️</span> using{" "}
      <a
        href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-foreground transition-colors"
      >
        caffeine.ai
      </a>
    </footer>
  );
}
