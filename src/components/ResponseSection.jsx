import { useSelector } from "react-redux";
import ReactMarkdown from "react-markdown";
import { Bot, User } from "lucide-react";

const ResponseSection = () => {
  const { response, isLoading, prompt } = useSelector((state) => state.chat);

  if (!response && !isLoading) return null;

  return (
    <div className="w-full max-w-3xl mx-auto mt-8 space-y-8 pb-32">
      {prompt && (
        <div className="flex justify-end gap-3">
          <div className="bg-zinc-800 px-4 py-2 rounded-2xl max-w-[80%] border border-zinc-700">
            <p className="text-zinc-200 text-sm">{prompt}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      )}

      <div className="flex gap-4">
        <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
          <Bot className="w-5 h-5 text-blue-400" />
        </div>

        <div className="flex-1 pt-1">
          {isLoading ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-4 bg-zinc-800 rounded w-3/4"></div>
              <div className="h-4 bg-zinc-800 rounded w-full"></div>
              <div className="h-4 bg-zinc-800 rounded w-5/6"></div>
            </div>
          ) : (
            <div className="prose prose-invert prose-sm max-w-none text-zinc-300 leading-relaxed">
              <ReactMarkdown>{response}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResponseSection;
