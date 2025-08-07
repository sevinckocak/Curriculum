import { useState, useMemo } from "react";
import { useChatContext } from "../../context/chat-context";
import clsx from "clsx";
import { useParams } from "react-router-dom";

const Literature = () => {
  const [search, setSearch] = useState("");
  const { referencesByTopic } = useChatContext();
  const { id } = useParams();
  const topicId = Number(id);

  const filteredReferences = useMemo(() => {
    const references = referencesByTopic[topicId] || [];
    return references.filter((ref) =>
      ref.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, referencesByTopic, topicId]);

  return (
    <aside
      className={clsx(
        "h-screen bg-zinc-900 text-white p-4 border-l border-zinc-700 w-80"
      )}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-zinc-100">Literature</h2>
      </div>

      <input
        type="text"
        placeholder="Ara..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2.5 rounded-xl bg-zinc-800 text-zinc-100 placeholder-zinc-500 mb-6 border border-transparent focus:outline-none focus:border-blue-500 transition-colors duration-200"
      />

      {filteredReferences.length === 0 ? (
        <p className="text-zinc-500 text-center mt-8">Kaynak bulunamadı.</p>
      ) : (
        <div className="space-y-4 max-h-[calc(100vh-10rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent hover:scrollbar-thumb-zinc-600">
          {filteredReferences.map((ref) => (
            <div
              key={ref.id}
              className="p-4 bg-zinc-800 rounded-xl shadow-md border border-zinc-700"
            >
              <h3 className="font-semibold text-zinc-100 leading-tight mb-1">
                {ref.title}
              </h3>
              <p className="text-sm text-zinc-400 mb-1">{ref.authors}</p>
              <p className="text-xs text-zinc-500 mb-2">
                {ref.journal} ({ref.year})
              </p>
              <div className="flex flex-wrap gap-2">
                {ref.doi && (
                  <a
                    href={`https://doi.org/${ref.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline text-xs hover:text-blue-300 transition-colors duration-200"
                  >
                    DOI Linki
                  </a>
                )}
                {ref.link && (
                  <a
                    href={ref.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline text-xs hover:text-blue-300 transition-colors duration-200"
                  >
                    Daha Fazla Bilgi
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
};

export default Literature;
