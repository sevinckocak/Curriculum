import {
  useState,
  type ReactNode,
  type ReactElement,
  useCallback,
  useEffect,
} from "react";
import { ChatContext } from "./chat-context";
import {
  type ChatMessage,
  type CurriculumChat,
  type Reference,
  type Topic,
  type Model,
} from "../types";
import { sampleData } from "../sample-data";
type ChatProviderProps = {
  children: ReactNode | ReactElement;
};
const ChatProvider = ({ children }: ChatProviderProps) => {
  const [topic, setTopic] = useState<Topic | undefined>(() => {
    try {
      const savedTopic = localStorage.getItem("currentTopic");
      if (savedTopic) {
        return JSON.parse(savedTopic) as Topic;
      }
    } catch (error) {
      console.error("Failed to parse topic from localStorage", error);
    }
    return undefined;
  });
  const [selectedTopicIds, setSelectedTopicIds] = useState<number[]>([]);
  useEffect(() => {
    if (topic) {
      localStorage.setItem("currentTopic", JSON.stringify(topic));
      setSelectedTopicIds((prevIds) => {
        if (!prevIds.includes(topic.id)) {
          return [...prevIds, topic.id];
        }
        return prevIds;
      });
    } else {
      localStorage.removeItem("currentTopic");
      setSelectedTopicIds([]);
    }
  }, [topic]);
  const [curriculumChats, setCurriculumChats] = useState<CurriculumChat[]>(
    sampleData.curriculumChats
  );
  const [topics] = useState<Topic[]>([
    { id: 1, name: "Cardiology" },
    { id: 2, name: "Pharmacology" },
    { id: 3, name: "Neurology" },
    { id: 4, name: "Anatomy" },
  ]);
  const [referencesByTopic] = useState<Record<number, Reference[]>>({
    1: [
      {
        id: 1,
        title: "Foundations of Cardiology",
        authors: "Dr. A. Smith, Dr. B. Johnson",
        journal: "Cardio Journal",
        year: 2022,
        doi: "10.1001/cj.2022.001",
      },
    ],
    2: [
      {
        id: 2,
        title: "Neuropharmacology Essentials",
        authors: "Dr. C. Lee",
        year: 2023,
        link: "https://neuropharma.edu/resources",
      },
    ],
    3: [
      {
        id: 3,
        title: "Neurological Studies",
        authors: "Dr. Neuro",
        journal: "Neuro Journal",
        year: 2021,
        doi: "10.2001/nj.2021.003",
      },
    ],
    4: [
      {
        id: 4,
        title: "Anatomy Basics",
        authors: "Dr. Anatomy",
        journal: "Anatomy Today",
        year: 2020,
        link: "https://anatomy.example.com",
      },
    ],
  });
  const [models] = useState<Model[]>([
    {
      name: "General Medical Consultation",
      desc: "For general medical inquiries and consultations",
    },
    {
      name: "Oncology Specialist",
      desc: "Specialized in cancer treatment protocols",
    },
    {
      name: "Surgical Decision Support",
      desc: "For surgical planning and risk assessment",
    },
    {
      name: "Emergency Medicine",
      desc: "For urgent care and emergency situations",
    },
    { name: "Pediatric Care", desc: "Specialized in child healthcare" },
  ]);
  const [aiLoading, setAILoading] = useState<boolean>(false);
  const [isMessagePlaying, setIsMessagePlaying] = useState<boolean>(false);
  const [openHistory, setOpenHistory] = useState<boolean>(false);
  const [openLiterature, setOpenLiterature] = useState<boolean>(false);
  const simulateAPI = (timeout: number = 1000, callback: () => void) => {
    setAILoading(true);
    setTimeout(() => {
      setAILoading(false);
      callback();
    }, timeout);
  };
  const addOrUpdateMessage = useCallback(
    (chatId: number, message: ChatMessage, currentText: string) => {
      setCurriculumChats((currentChats) => {
        const chat = currentChats.find((c) => c.id === chatId);
        if (!chat) return currentChats;
        const messageIndex = chat.messages.findIndex(
          (m) => m.id === message.id
        );
        const updatedMessage = { ...message, content: currentText };
        const updatedMessages =
          messageIndex === -1
            ? [...chat.messages, updatedMessage]
            : chat.messages.map((m) =>
                m.id === message.id ? updatedMessage : m
              );
        return currentChats.map((c) =>
          c.id === chatId
            ? { ...c, messages: updatedMessages, updatedAt: new Date() }
            : c
        );
      });
    },
    []
  );
  const typeMessage = useCallback(
    async (
      text: string,
      chatId: number,
      message: ChatMessage,
      speed: number = 5
    ): Promise<string> => {
      if (message.role === "user") {
        addOrUpdateMessage(chatId, message, text);
        return text;
      }
      const chars = text.split("");
      let currentText = "";
      for (const char of chars) {
        currentText += char;
        await new Promise<void>((resolve) => {
          addOrUpdateMessage(chatId, message, currentText);
          setTimeout(resolve, speed);
        });
      }
      return text;
    },
    [addOrUpdateMessage]
  );
  const playMessages = useCallback(
    async (chatId: number) => {
      try {
        setIsMessagePlaying(true);
        const chatMessages = sampleData.chatMessages.find(
          (item) => item.id === chatId
        );
        if (!chatMessages) return;
        for (const [index, message] of chatMessages.messages.entries()) {
          const isAI = message.role === "ai";
          if (!isAI && index !== 0)
            await new Promise((r) => setTimeout(r, 1000));
          if (isAI) {
            setAILoading(true);
            await new Promise((r) => setTimeout(r, 2000));
            setAILoading(false);
          }
          await typeMessage(message.content, chatId, message);
        }
        setIsMessagePlaying(false);
      } catch (error) {
        console.error("Failed to play messages:", error);
        setAILoading(false);
        setIsMessagePlaying(false);
      }
    },
    [typeMessage]
  );
  const handleMessageSend = (chatId: string, content: string) => {
    setCurriculumChats((currentChats) =>
      currentChats.map((chat) => {
        if (chat.id === Number(chatId)) {
          return {
            ...chat,
            messages: [
              ...chat.messages,
              {
                id: `msg-${Date.now()}`,
                content,
                timestamp: new Date(),
                role: "user",
              },
            ],
            updatedAt: new Date(),
          };
        }
        return chat;
      })
    );
    simulateAPI(2000, async () => {
      await typeMessage(
        "I understand your query. Let me help you with that.",
        Number(chatId),
        {
          id: `msg-${Date.now()}`,
          content: "",
          timestamp: new Date(),
          role: "ai",
        }
      );
    });
  };
  return (
    <ChatContext.Provider
      value={{
        setTopic,
        topic,
        topics,
        openHistory,
        handleOpenHistory: () => setOpenHistory((prev) => !prev),
        openLiterature,
        handleOpenLiterature: () => setOpenLiterature((prev) => !prev),
        curriculumChats,
        handleMessageSend,
        aiLoading,
        isMessagePlaying,
        playMessages,
        models,
        referencesByTopic,
        selectedTopicIds,
        setSelectedTopicIds,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};
export default ChatProvider;
