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
import clsx from "clsx";
import { useState, useMemo } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { useChatContext } from "../../context/chat-context";
import { useParams } from "react-router";
import ResizableTextarea from "../../shared-components/common/ResizableTextarea";

type Model = {
  name: string;
  desc: string;
};

const ChatInput = () => {
  const { chatId } = useParams();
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
    handleMessageSend(chatId as string, content);
    setContent("");
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter") {
      if (e.shiftKey) {
        return;
      }
      e.preventDefault();

      if (aiLoading) {
        return;
      }

      handleSend();
    }
  };

  return (
    <div className="w-full bg-gradient-to-r from-blue-800 via-indigo-900 to-blue-900 p-5 rounded-t-xl flex flex-col shadow-lg">
      {/* Main textarea container */}
      <div className="relative flex-grow">
        <ResizableTextarea
          value={content}
          onKeyDown={handleKeyPress}
          onChange={handleChange}
          placeholder="Get advice"
          className="w-full bg-transparent text-white max-h-96 font-mono min-h-10 h-10 text-sm resize-none outline-none overflow-y-auto placeholder:text-gray-400"
          spellCheck="false"
        />

        {/* Top-right icons */}
        <div className="absolute top-2 right-2 flex">
          <Button
            disabled={!content.length || aiLoading || isMessagePlaying}
            onClick={handleSend}
            className="w-10 h-8 rounded-l-md bg-blue-500 hover:bg-blue-700 flex items-center justify-center"
          >
            <svg
              className="w-4 h-4 text-white transform rotate-180"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"
              />
            </svg>
          </Button>
          <Popover>
            <PopoverButton className="w-6 h-8 rounded-r-md bg-blue-600 hover:bg-blue-700 flex items-center justify-center">
              <ChevronDownIcon className="text-white w-4 h-4 " />
            </PopoverButton>
            <PopoverPanel
              transition
              anchor="top"
              className="divide-y divide-gray-700 rounded-xl bg-gray-900 text-sm/6 transition duration-200 ease-in-out [--anchor-gap:var(--spacing-5)] data-[closed]:-translate-y-1 data-[closed]:opacity-0"
            >
              <div className="p-4">
                <Input
                  className={clsx(
                    "mt-3 block w-full rounded-lg border-none bg-gray-800 py-1.5 px-3 text-sm/6 text-white",
                    "focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  )}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search models..."
                />
              </div>
              <RadioGroup
                by="name"
                value={selectedModel}
                onChange={handleModelChange}
                aria-label="Model name"
                className="space-y-2 p-4 min-w-80 max-h-96 overflow-auto"
              >
                {filteredModel.length === 0 && (
                  <div className="text-gray-400 py-4 px-5 text-center">No models found</div>
                )}
                {filteredModel.map((model) => (
                  <Radio
                    key={model.name}
                    value={model}
                    className={({ checked }) =>
                      clsx(
                        "group relative flex cursor-pointer rounded-lg py-4 px-5 text-white transition hover:bg-indigo-700 focus:outline-none data-[focus]:outline-1 data-[focus]:outline-white",
                        checked ? "bg-indigo-600 ring-2 ring-indigo-400" : "bg-gray-800"
                      )
                    }
                  >
                    <div className="flex w-full items-center justify-between">
                      <div className="text-sm/6">
                        <p className="font-semibold text-white">{model.name}</p>
                        <div className="flex gap-2 text-indigo-300 text-xs">
                          <div>{model.desc}</div>
                        </div>
                      </div>
                      <CheckCircleIcon className="size-6 text-indigo-400 opacity-0 transition group-data-[checked]:opacity-100" />
                    </div>
                  </Radio>
                ))}
              </RadioGroup>
            </PopoverPanel>
          </Popover>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex justify-between items-center mt-4 text-sm text-indigo-300">
        <div>Using {selectedModel?.name ?? "Default Model"}</div>
        <div>Use shift + return for new line</div>
      </div>
    </div>
  );
};

export default ChatInput;