export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-6 md:flex-row md:py-8">
        <div className="flex flex-col items-center gap-2 md:flex-row md:gap-4">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built with ❤️ using React 19 & Next.js 15
          </p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center text-sm text-muted-foreground md:text-right">
          <p>
            This JournalApp is made by{" "}
            <a
              href="https://github.com/ankitT20"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline underline-offset-4 hover:text-primary"
            >
              ankitT20
            </a>
          </p>
          <p className="text-xs">
            © {new Date().getFullYear()} Journal App. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}