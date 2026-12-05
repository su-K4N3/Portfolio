const LandingPageFooter = () => {
  return (
    <div className="grid grid-cols-2 mb-5">
      <div className="flex items-center justify-start gap-10">
        <label className="uppercase text-xs font-semibold">selected work</label>
        <label className="uppercase text-xs font-semibold">
          scroll to explore
        </label>
      </div>
      <div className="flex justify-end items-center">
        <label className="uppercase text-xs font-semibold">don't stop</label>
      </div>
    </div>
  );
};

export default LandingPageFooter;
