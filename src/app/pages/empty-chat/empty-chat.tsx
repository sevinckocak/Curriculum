import Topics from "../../components/topics";

const EmptyChat = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-zinc-900 text-white p-4 font-sans">
      <div className="flex flex-col items-center max-w-2xl text-center space-y-4 mb-8 animate-fadeIn">
        <p className="text-lg font-bold text-white sm:text-xl">
          Please select a topic to begin
        </p>
      </div>
      <div className="w-full max-w-lg mx-auto">
        <Topics />
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default EmptyChat;
