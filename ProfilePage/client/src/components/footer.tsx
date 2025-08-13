export default function Footer() {
  return (
    <footer className="bg-secondary/80 text-secondary-foreground/60 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p data-testid="footer-copyright">
            &copy; 2024 Tharika Ganesan. All rights reserved.
          </p>
          <p className="mt-2" data-testid="footer-tagline">
            Built with passion for technology and innovation
          </p>
        </div>
      </div>
    </footer>
  );
}
