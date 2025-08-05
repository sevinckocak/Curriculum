import { useEffect, useRef, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useChatContext } from "../../context/chat-context";
import ChatInput from "../chat-input";
import Loading from "../../shared-components/common/loading";
import { BookOpenIcon } from "@heroicons/react/20/solid";
import { Button } from "@headlessui/react";
import clsx from "clsx";

const Content = () => {
  const { id } = useParams();
  const { curriculumChats, playMessages, handleOpenLiterature, aiLoading } =
    useChatContext();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentChat = curriculumChats.find((chat) => chat.id === Number(id));

  const currentMessages = useMemo(
    () => currentChat?.messages || [],
    [currentChat?.messages]
  );

  useEffect(() => {
    if (id && currentMessages.length === 0) {
      playMessages(Number(id));
    }
  }, [id, playMessages, currentMessages.length]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentMessages]);

  if (!currentChat) {
    return (
      <div className="p-4 text-red-400 text-center">
        ID: {id} için sohbet bulunamadı.
      </div>
    );
  }

  return (
    <main className="flex flex-col h-full bg-zinc-900">
      <div className="flex-1 overflow-y-auto px-4 pt-4 scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent hover:scrollbar-thumb-zinc-600">
        <div className="max-w-3xl mx-auto space-y-6 py-6">
          {currentMessages.map((message, index) => (
            <div
              key={index}
              className={clsx(
                "flex relative",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={clsx(
                  "rounded-2xl p-4 shadow-lg",
                  message.role === "user"
                    ? "bg-zinc-700 text-zinc-100 max-w-sm"
                    : "bg-blue-600 text-white w-full max-w-xl"
                )}
              >
                {message.content}
              </div>
              {message.role === "ai" && (
                <div className="absolute -bottom-2 right-0">
                  <Button
                    onClick={handleOpenLiterature}
                    className="p-2 rounded-full bg-zinc-700 text-zinc-400 hover:text-white hover:bg-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                    title="Kaynakları Göster"
                  >
                    <BookOpenIcon className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
          {aiLoading && <Loading />}
        </div>
      </div>
      <div className="px-4 pb-4 **bg-gradient-to-r from-blue-800 via-indigo-900 to-blue-900** sticky bottom-0 z-10">
        <div className="w-full mx-auto max-w-3xl">
          <ChatInput />
        </div>
      </div>
    </main>
  );
};

export default Content;
