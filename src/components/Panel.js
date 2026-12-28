const Panel = ({ title, children, isActive, setActiveIndex }) => {
  return (
    <div className="mx-auto w-6/12">
      <div
        className="flex justify-between border border-solid cursor-pointer"
        onClick={setActiveIndex}
      >
        <h3 className="font-bold p-1">{title}</h3>
        <span>⬇️</span>
      </div>
      <div className={`${isActive ? "block" : "hidden"}`}>{children}</div>
    </div>
  );
};

export default Panel;
