const MiddleNavbar = () => {
  return (
    <div className="h-[60px] w-full bg-black px-5">
      <div className="h-full w-full grid grid-cols-4">
        <div className="flex justify-start items-center">
          <label className="uppercase text-xs font-semibold text-white tracking-wider">
            [ about ]
          </label>
        </div>
        <div className="flex justify-center items-center">
          <label className="uppercase text-xs font-semibold text-white tracking-wider">
            [ work ]
          </label>
        </div>
        <div className="flex justify-center items-center">
          <label className="uppercase text-xs font-semibold text-white tracking-wider">
            [ experiments ]
          </label>
        </div>
        <div className="flex justify-end items-center">
          <label className="uppercase text-xs font-semibold text-white tracking-wider">
            [ contact ]
          </label>
        </div>
      </div>
    </div>
  );
};

export default MiddleNavbar;
