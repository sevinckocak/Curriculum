import type { CurriculumChat, Model, Reference, Topic } from "../types";

export type ChatContextType = {
  topics: Topic[];
  topic: Topic | undefined;
  setTopic: (topic: Topic) => void;

  openHistory: boolean;
  handleOpenHistory: () => void;

  openLiterature: boolean;
  handleOpenLiterature: () => void;

  curriculumChats: CurriculumChat[];
  handleMessageSend: (chatId: string, content: string) => void;

  aiLoading: boolean;
  isMessagePlaying: boolean;
  playMessages: (chatId: number) => void;
  models: Model[];
  referencesByTopic: Record<number, Reference[]>;
  selectedTopicIds: number[];
 setSelectedTopicIds: (ids: number[] | ((prevIds: number[]) => number[])) => void;
  
};