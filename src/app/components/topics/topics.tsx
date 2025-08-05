import { useNavigate, useParams } from "react-router-dom";
import { useChatContext } from "../../context/chat-context";
import { useMemo, useState, type ChangeEvent } from "react";
import type { Topic } from "../../types";
import ComboboxSearch from "../../shared-components/common/combobox-search";
const Topics = () => {
  const navigate = useNavigate();
  const { topics, setTopic } = useChatContext();
  const [search, setSearch] = useState("");
  const { chatId } = useParams();
  const [selected, setSelected] = useState<Topic>();
  const filteredTopics = useMemo(
    () =>
      topics.filter((topic) =>
        topic.name.toLowerCase().includes(search.toLowerCase())
      ),
    [search, topics]
  );
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };
  const handleSelected = (val: Topic | null) => {
    if (!val) return;
    setSelected(val);
    setTopic(val);
    navigate(`/chat/${val.id}/info`);
  };
  const handleClose = () => {};
  return (
    <ComboboxSearch
      data={filteredTopics}
      defaultValue={
        chatId
          ? topics.find((item) => item.id.toString() === chatId)
          : undefined
      }
      labelKey="name"
      value={selected}
      onChange={handleChange}
      onSelected={handleSelected}
      onClose={handleClose}
    />
  );
};
export default Topics;