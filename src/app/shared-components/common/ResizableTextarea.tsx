import { Textarea, type TextareaProps } from "@headlessui/react";
import { useCallback, useEffect, useRef } from "react";

interface ResizableTextareaProps extends TextareaProps {
  initHeight?: string;
  maxExpandHeight?: number;
}

const ResizableTextarea = ({
  value,
  initHeight = "10px",
  maxExpandHeight = 10,
  ...rest
}: ResizableTextareaProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = initHeight;
      const scrollHeight = textarea.scrollHeight;
      // Only expand beyond 10px if content exceeds it
      if (scrollHeight > maxExpandHeight) {
        textarea.style.height = `${scrollHeight}px`;
      }
    }
  }, [initHeight, maxExpandHeight]);

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  return <Textarea ref={textareaRef} value={value} {...rest} />;
};

export default ResizableTextarea;
