const Designation = () => {
  return (
    <div className="h-auto w-full grid grid-cols-3">
      <div className="uppercase font-semibold leading-[0.95em] text-[70px] col-span-2">
        <label className="tracking-tighter">software developer</label> <br />{" "}
        <label className="text-white tracking-tight">frontend/full stack</label>
      </div>
      <div className="flex items-end justify-end">
        <label className="uppercase text-xs font-semibold">
          I BUILD USEFUL, <br />
          DISTINCTIVE THINGS FOR THE WEB.
        </label>
      </div>
    </div>
  );
};

export default Designation;
