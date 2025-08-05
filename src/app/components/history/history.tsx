import clsx from "clsx";

const HistoryPanel = () => {

  return (
    <aside
      className={clsx(
        "h-screen bg-zinc-900 text-white shadow-xl transition-all duration-300 ease-in-out border-r border-zinc-700 w-1/4"
      )}
    >
      <div className="flex justify-between items-center px-4 pt-4 pb-7 border-b border-zinc-700">
        <h2 className="text-xl font-bold text-zinc-100">History</h2>
      </div>

      <div className="p-4 overflow-y-auto h-[calc(100vh-4rem)]">
        <p className="text-zinc-500 text-center mt-8">
          Their past records will be shown here...
        </p>
      </div>
    </aside>
  );
};

export default HistoryPanel;
