const Loading = () => (
  <div className="flex items-center space-x-1 px-5 py-5">
    <div
      className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
      style={{ animationDelay: "0ms" }}
    />
    <div
      className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
      style={{ animationDelay: "150ms" }}
    />
    <div
      className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
      style={{ animationDelay: "300ms" }}
    />
  </div>
);

export default Loading;
