const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display text-lg font-bold text-foreground">
          Rohith<span className="text-primary">.</span>
        </span>
        <span className="text-sm text-muted-foreground">
          rohithravi08@gmail.com · Amsterdam, NL
        </span>
      </div>
    </footer>
  );
};

export default Footer;
