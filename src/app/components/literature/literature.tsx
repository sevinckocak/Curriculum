import { useState, useMemo } from "react";
import { useChatContext } from "../../context/chat-context";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { Button } from "@headlessui/react";
import clsx from "clsx";

const Literature = () => {
  const { references, openLiterature, handleOpenLiterature } = useChatContext();
  const [search, setSearch] = useState("");

  const filteredReferences = useMemo(() => {
    return references.filter((ref) =>
      ref.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, references]);

  return (
    <aside
      className={clsx(
        "h-screen bg-zinc-900 text-white p-4 transition-all duration-300 ease-in-out border-l border-zinc-700",
        openLiterature ? "w-80" : "w-0 overflow-hidden"
      )}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-zinc-100">Kaynaklar</h2>
        <Button
          onClick={handleOpenLiterature}
          className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
        >
          <XMarkIcon className="h-6 w-6" />
        </Button>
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
        <div className="space-y-4 max-h-[calc(100vh-14rem)] overflow-y-auto custom-scrollbar">
          {filteredReferences.map((ref) => (
            <div key={ref.id} className="p-4 bg-zinc-800 rounded-xl shadow-md border border-zinc-700">
              <h3 className="font-semibold text-zinc-100 leading-tight mb-1">{ref.title}</h3>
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
      
      {/* Custom scrollbar CSS */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #52525B;
          border-radius: 4px;
          border: 2px solid #18181B;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #71717A;
        }
      `}</style>
    </aside>
  );
};

export default Literature;
