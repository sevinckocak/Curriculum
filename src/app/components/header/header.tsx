import { BookOpenIcon, Bars3Icon } from "@heroicons/react/20/solid";
import { Button } from "@headlessui/react";
import { useChatContext } from "../../context/chat-context";

const Header = () => {
  const { handleOpenHistory, handleOpenLiterature, openLiterature, topic } =
    useChatContext();

  return (
    <header className="flex items-center justify-between p-4 bg-zinc-900 text-white border-b border-zinc-700">
      <div className="w-1/3 ml-2 sm:ml-5">
        <Button
          onClick={handleOpenHistory}
          className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
        >
          <Bars3Icon className="h-6 w-6" />
        </Button>
      </div>
      <div className="text-2xl font-extrabold text-blue-400 tracking-wide">
        {topic?.name || "No topic selected"}
      </div>
      <div className="w-1/3 flex justify-end mr-2 sm:mr-5">
        
        {!openLiterature && (
          <Button
            onClick={handleOpenLiterature}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          >
            <BookOpenIcon className="h-6 w-6" />
          </Button>
        )}
      </div>
    </header>
  );
};

export default Header;
