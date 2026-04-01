const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container flex items-center justify-center">
        <span className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
