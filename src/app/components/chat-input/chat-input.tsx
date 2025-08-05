import { useMemo, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { useParams } from "react-router-dom";
import { useChatContext } from "../../context/chat-context";
import {
  Button,
  Input,
  Popover,
  PopoverButton,
  PopoverPanel,
  Radio,
  RadioGroup,
} from "@headlessui/react";
import { CheckCircleIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import ResizableTextarea from "../../shared-components/common/ResizableTextarea";
import clsx from "clsx";

type Model = {
  name: string;
  desc: string;
};

const ChatInput = () => {
  const { id } = useParams();
  const [selectedModel, setSelectedModel] = useState<Model>();
  const [search, setSearch] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const { models, handleMessageSend, aiLoading, isMessagePlaying } =
    useChatContext();

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const filteredModel = useMemo(
    () =>
      models.filter((model) =>
        model.name.toLowerCase().includes(search.toLowerCase())
      ),
    [search, models]
  );

  const handleModelChange = (val: Model) => {
    setSelectedModel(val);
  };

  const handleSend = () => {
    if (content.trim() === "") return; // Boş mesaj engelleme
    handleMessageSend(id as string, content);
    setContent("");
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!aiLoading) {
        handleSend();
      }
    }
  };

  return (
    <div className="w-full bg-gradient-to-r from-blue-800 via-indigo-900 to-blue-900 p-5 rounded-t-xl flex flex-col shadow-lg">
      <div className="relative flex-grow">
        <ResizableTextarea
          value={content}
          onKeyDown={handleKeyPress}
          onChange={handleChange}
          placeholder="Type your message here..."
          className="w-full bg-transparent text-white max-h-40 font-mono min-h-12 h-12 text-base resize-none outline-none overflow-y-auto placeholder:text-gray-400"
          spellCheck="false"
        />

        {/* Top-right icons */}
        <div className="absolute top-3 right-3 flex space-x-1">
          <Button
            disabled={!content.trim().length || aiLoading || isMessagePlaying}
            onClick={handleSend}
            className={clsx(
              "w-12 h-10 rounded-l-md bg-gradient-to-br from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 flex items-center justify-center shadow-lg transition",
              {
                "opacity-50 cursor-not-allowed": !content.trim().length || aiLoading || isMessagePlaying,
              }
            )}
          >
            <svg
              className="w-5 h-5 text-white transform rotate-180"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
            </svg>
          </Button>

          <Popover>
            <PopoverButton className="w-10 h-10 rounded-r-md bg-gradient-to-br from-indigo-600 to-blue-700 hover:from-indigo-700 hover:to-blue-800 flex items-center justify-center shadow-lg transition">
              <ChevronDownIcon className="text-white w-5 h-5" />
            </PopoverButton>
            <PopoverPanel
              className="divide-y divide-gray-700 rounded-xl bg-gray-900 text-sm transition duration-200 ease-in-out max-w-xs max-h-96 overflow-auto shadow-xl p-4"
            >
              <Input
                className="mb-4 block w-full rounded-lg border-none bg-gray-800 py-2 px-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Search models..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <RadioGroup
                by="name"
                value={selectedModel}
                onChange={handleModelChange}
                aria-label="Model name"
                className="space-y-2"
              >
                {filteredModel.length === 0 && (
                  <div className="text-gray-400 py-2 text-center">No models found</div>
                )}
                {filteredModel.map((model) => (
                  <Radio
                    key={model.name}
                    value={model}
                    className={({ checked }) =>
                      clsx(
                        "relative flex cursor-pointer rounded-lg py-3 px-4 text-white transition hover:bg-indigo-700",
                        checked ? "bg-indigo-600 ring-2 ring-indigo-400" : "bg-gray-800"
                      )
                    }
                  >
                    <div className="flex w-full items-center justify-between">
                      <div>
                        <p className="font-semibold">{model.name}</p>
                        <p className="text-xs text-indigo-300">{model.desc}</p>
                      </div>
                      <CheckCircleIcon className="w-6 h-6 text-indigo-400 opacity-0 transition-opacity group-data-[checked]:opacity-100" />
                    </div>
                  </Radio>
                ))}
              </RadioGroup>
            </PopoverPanel>
          </Popover>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex justify-between items-center mt-4 text-sm text-indigo-300 select-none">
        <div>Using: <span className="font-semibold">{selectedModel?.name ?? "Default Model"}</span></div>
        <div className="italic text-xs">Use Shift + Enter for new line</div>
      </div>
    </div>
  );
};

export default ChatInput;
