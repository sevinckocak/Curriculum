import { useParams } from "react-router-dom";
import { useChatContext } from "../../context/chat-context";
import { useEffect } from "react";
import type { Topic } from "../../types";
import HistoryPanel from "../../components/history/history";
import Header from "../../components/header/header";
import Literature from "../../components/literature/literature";
import Content from "../../components/content";


const CurriculumChat = () => {
  const { chatId } = useParams();
  const { setTopic, topics, openLiterature, openHistory } = useChatContext();

  useEffect(() => {
    if (chatId) {
      const foundTopic = topics.find((t: Topic) => t.id.toString() === chatId);
      if (foundTopic) {
        setTopic(foundTopic);
      }
    }
  }, [chatId, topics, setTopic]);

  return (
    <div className="h-full flex bg-zinc-900 font-sans">
      {openHistory && <HistoryPanel />}
      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        <div className="flex-grow overflow-hidden bg-zinc-900">
          <Content />
        </div>
      </div>
      {openLiterature && <Literature />}
    </div>
  );
};

export default CurriculumChat;
