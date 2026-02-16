import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts";
import EmptyChat from "../pages/empty-chat";
import Chat from "../pages/chat";
import ChatInfo from "../pages/chat";

const Routers = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<EmptyChat />} />
        <Route path="chat/:id" element={<Chat />}>
          <Route path="info" element={<ChatInfo />} />
        </Route>
      </Route>
      <Route path="*" element={<div>Not Found</div>} />
    </Routes>
  );
};

export default Routers;
