import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Send, Loader2 } from "lucide-react";
import { fetchGeminiResponse } from "../Chat/chatSlice";

const SearchBar = () => {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const { isLoading } = useSelector((state) => state.chat);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    dispatch(fetchGeminiResponse(input));
    setInput("");
  };

  return (
    <div className="fixed bottom-8 left-0 w-full px-4">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto relative group animate-in zoom-in-95 duration-700 delay-300 fill-mode-both"
      >
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Conquest anything..."
            className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-2xl py-4 pl-6 pr-14 
                       focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-500/50
                       transition-all duration-300 placeholder:text-zinc-500 shadow-2xl"
          />

          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-3 p-2 rounded-xl bg-blue-600 text-white 
                       disabled:bg-zinc-800 disabled:text-zinc-500 transition-all
                       hover:bg-blue-500 active:scale-95"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>

        <p className="text-center text-[10px] text-zinc-500 mt-3 tracking-wide uppercase">
          Conquest may display inaccurate info, including about people, so
          double-check its responses.
        </p>
      </form>
    </div>
  );
};

export default SearchBar;
