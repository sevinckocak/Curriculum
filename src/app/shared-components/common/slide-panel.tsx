import type { ReactElement, ReactNode } from "react";

const SlidePanel = ({
  open,
  title,
  children,
}: {
  open: boolean;
  title: string;
  children: ReactNode | ReactElement;
}) => {
  return (
    <div
      className={`
        flex-1 flex flex-col
        bg-white rounded-tl-lg  rounded-bl-lg shadow-lg
        transition-all duration-300 ease-in-out
        fixed right-0 h-5/6
        ${open ? "translate-x-0 w-1/2" : "translate-x-full w-0 opacity-0"}
      `}
    >
      <div className="flex flex-col h-full">
        <div className="p-6 flex-shrink-0">
          <h2 className="text-xl font-bold">{title}</h2>
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          <div className="space-y-4">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default SlidePanel;
