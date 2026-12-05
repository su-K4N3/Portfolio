const Navbar = () => {
  return (
    <div className="w-full h-20px flex">
      <div className="grid grid-cols-3 w-full">
        <div>
          <label className="uppercase text-xs font-semibold">
            portfolio '26
          </label>
        </div>
        <div className="flex justify-center items-center">
          <label className="uppercase text-xs font-semibold transition-colors duration-300 hover:text-white">
            Home
          </label>
        </div>
        <div className="grid grid-cols-4">
          <div className="flex justify-center items-center">
            <label className="uppercase text-xs font-semibold transition-colors duration-300 hover:text-white">
              projects
            </label>
          </div>
          <div className="flex justify-center items-center">
            <label className="uppercase text-xs font-semibold transition-colors duration-300 hover:text-white">
              hobbies
            </label>
          </div>
          <div className="flex justify-center items-center">
            <label className="uppercase text-xs font-semibold transition-colors duration-300 hover:text-white">
              contact me
            </label>
          </div>
          <div className="flex justify-center items-center">
            <label className="uppercase text-xs font-semibold transition-colors duration-300 hover:text-white">
              help
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
