import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ResponseSection from "./components/ResponseSection";

function App() {
  const { response, isLoading } = useSelector((state) => state.chat);

  return (
    <Router>
      <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-blue-500/30">
        <Navbar />

        <main className="max-w-4xl mx-auto px-4 pt-10">
          <Routes>
            <Route
              path="/"
              element={
                <div className="flex flex-col items-center">
                  {!response && !isLoading && (
                    <div className="w-full mb-32 animate-in fade-in zoom-in duration-700">
                      <h2
                        className="text-5xl font-bold text-center mt-32 
               bg-linear-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent
               animate-in fade-in slide-in-from-bottom-20 duration-2000 fill-mode-both"
                      >
                        How can I help you today?
                      </h2>
                    </div>
                  )}

                  <ResponseSection />
                  <SearchBar />
                </div>
              }
            />

            <Route
              path="/about"
              element={
                <div className="mt-20 p-8 bg-zinc-900 border border-zinc-800 rounded-3xl">
                  <h1 className="text-3xl font-bold mb-4">About Conquest</h1>
                  <p className="text-zinc-400 leading-relaxed">
                    A professional AI interface built with React, Redux Toolkit,
                    Tailwind CSS, and the Google Gemini API.
                  </p>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
