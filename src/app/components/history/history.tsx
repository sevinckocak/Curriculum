import { useChatContext } from "../../context/chat-context";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { format } from "date-fns";
const HistoryPanel = () => {
  const { curriculumChats, topics, selectedTopicIds } = useChatContext();
  const selectedTopics = topics.filter((t) => selectedTopicIds.includes(t.id));
  const chatsByTopic = selectedTopics.map((t) => ({
    topic: t,
    chats: curriculumChats.filter((chat) => chat.topic.id === t.id),
  }));
  const hasChats = chatsByTopic.some((t) => t.chats.length > 0);
  return (
    <aside
      className={clsx(
        "h-screen bg-zinc-900 text-white shadow-xl transition-all duration-300 ease-in-out border-r border-zinc-700 w-1/4"
      )}
    >
      <div className="flex justify-between items-center px-4 pt-4 pb-8 border-b border-zinc-700">
        <h2 className="text-xl font-bold text-zinc-100">History</h2>
      </div>
      <div className="p-4 overflow-y-auto h-[calc(100vh-4rem)] space-y-6">
        {hasChats ? (
          chatsByTopic.map(({ topic, chats }) =>
            chats.length > 0 ? (
              <div key={topic.id}>
                <h3 className="text-lg font-semibold text-zinc-300 mb-2">
                  {topic.name}
                </h3>
                <ul className="space-y-2">
                  {chats
                    .sort(
                      (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()
                    )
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
              </div>
            ) : null
          )
        ) : (
          <p className="text-zinc-500 text-center mt-8">
            Henüz hiçbir konuya ait geçmiş sohbetiniz bulunmuyor.
          </p>
        )}
      </div>
    </aside>
  );
};
export default HistoryPanel;
