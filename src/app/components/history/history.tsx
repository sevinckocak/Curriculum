import { XMarkIcon } from "@heroicons/react/24/solid";
import { useChatContext } from "../../context/chat-context";
import { Button } from "@headlessui/react";
import clsx from "clsx";

const HistoryPanel = () => {
  const { openHistory, handleOpenHistory } = useChatContext();

  return (
    <aside
      className={clsx(
        "h-screen bg-zinc-900 text-white shadow-xl transition-all duration-300 ease-in-out border-r border-zinc-700",
        openHistory ? "w-1/2 sm:w-1/2 md:w-1/3 lg:w-1/4" : "w-0 overflow-hidden"
      )}
    >
      <div className="flex justify-between items-center p-4 border-b border-zinc-700">
        <h2 className="text-xl font-bold text-zinc-100">Geçmiş</h2>
        <Button
          onClick={handleOpenHistory}
          className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
        >
          <XMarkIcon className="h-6 w-6" />
        </Button>
      </div>

      <div className="p-4 overflow-y-auto h-[calc(100vh-4rem)]">
        <p className="text-zinc-500 text-center mt-8">Geçmiş kayıtları burada gösterilecek...</p>
      </div>
    </aside>
  );
};

export default HistoryPanel;
