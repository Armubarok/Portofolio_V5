const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="px-[5%] sm:px-[10%] text-center">
        <hr className="my-3 border-gray-400 opacity-15 sm:mx-auto lg:my-6" />
        <span className="block text-sm pb-6 text-gray-400">
          © {currentYear} Dani Almustofa. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
