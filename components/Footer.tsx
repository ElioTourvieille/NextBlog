const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800 mt-16 py-8 text-center">
      <p className="text-sm text-gray-500">
        &copy; {currentYear} NextBlog. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
