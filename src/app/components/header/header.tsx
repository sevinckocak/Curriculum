import { BookOpenIcon, ClockIcon } from "@heroicons/react/24/solid";
import { Button } from "@headlessui/react";
import { useChatContext } from "../../context/chat-context";
import Topics from "../topics";

const Header = () => {
  const { handleOpenHistory, handleOpenLiterature, topic } = useChatContext();

  return (
    <header className="bg-zinc-900 text-white border-b border-zinc-700">
      <div className="flex items-center justify-between p-4">
        <div className="w-1/3 ml-2 sm:ml-5">
          <Button
            onClick={handleOpenHistory}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          >
            <ClockIcon className="h-6 w-6" />
          </Button>
        </div>

        <div className="text-2xl font-extrabold text-blue-400 tracking-wide text-center">
          {topic?.name || "No topic selected"}
        </div>

        <div className="w-1/3 flex justify-end items-center mr-2 sm:mr-5 space-x-2">
          <Button
            onClick={handleOpenLiterature}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          >
            <BookOpenIcon className="h-6 w-6" />
          </Button>

          <Topics />
        </div>
      </div>
    </header>
  );
};

export default Header;
