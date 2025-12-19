const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 border-t border-secondary-foreground/20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold">
            The Benjamin's Global Healthcare Connect
          </h3>
          <p className="text-secondary-foreground/90 max-w-2xl mx-auto">
            Connecting Patients Worldwide to World-Class Hospitals in Bangalore,
            India
          </p>
          <hr></hr>
          <div className="flex items-center justify-center gap-2 text-sm pt-6">
            <span>for better healthcare accessibility</span>
          </div>

          <div className="text-sm text-secondary-foreground/80 pt-4">
            © 2025 The Benjamin's Global Healthcare Connect. All rights
            reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
