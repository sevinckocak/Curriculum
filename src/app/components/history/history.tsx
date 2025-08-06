import { useChatContext } from "../../context/chat-context";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { format } from "date-fns";

const HistoryPanel = () => {
  const { curriculumChats, topic } = useChatContext();

  const filteredChats = topic
    ? curriculumChats.filter((chat) => chat.topic.id === topic.id)
    : [];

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
        {filteredChats.length === 0 ? (
          <p className="text-zinc-500 text-center mt-8">
            Henüz bu konuyla ilgili geçmiş sohbetiniz bulunmuyor.
          </p>
        ) : (
          <ul className="space-y-2">
            {filteredChats
              .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
              .map((chat) => (
                <li key={chat.id}>
                  <Link
                    to={`/chat/${chat.id}`}
                    className="block p-3 rounded-lg hover:bg-zinc-800 transition-colors duration-200"
                  >
                    <div className="font-semibold text-zinc-100">
                      {chat.title}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">
                      {format(chat.updatedAt, "dd/MM/yyyy HH:mm")}
                    </div>
                  </Link>
                </li>
              ))}
          </ul>
        )}
      </div>
    </aside>
  );
};

export default HistoryPanel;