import React, { useState, useRef, useEffect } from "react";
import {
  Book,
  MessageSquare,
  Lightbulb,
  BookOpen,
  Languages,
  Brain,
  Sparkles,
  FileText,
  Loader2,
} from "lucide-react";

export default function ReadingAssistant() {
  const [pdfText, setPdfText] = useState("");
  const [selectedText, setSelectedText] = useState("");
  const [selectionType, setSelectionType] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const textAreaRef = useRef(null);

  // Sample text for demonstration (replace with actual PDF loading)
  const sampleText = `Reading Comprehension and Semantic Processing

The ability to comprehend text involves multiple cognitive processes. Vocabulary depth significantly influences learners' ability to comprehend text. Specifically, passages with complex semantic structures, polysemous words, and idiomatic expressions pose challenges.

For instance, the terms "archaeological resource" and "coastal erosion" in IELTS reading passages require knowledge of specialized vocabulary that goes beyond surface-level meanings. Learners with poor vocabulary depth fail to understand such terms in their textual contexts, with the result that their comprehension has gaps.

The Construction-Integration Model suggests that comprehension is a two-phase process: construction and integration. At the construction stage, readers take the cognitive representation of text by decoding words and retrieving semantic and syntactic meanings. During the integration phase, this cognitive representation is improved by resolving ambiguities and making connections between new information and existing knowledge.

Semantic relations mapping deals with the relationships existing among words, such as synonyms, antonyms, hypernyms, hyponyms, and collocations. Understanding how semantic networks contribute to meaning is crucial for reading comprehension in second language acquisition.`;

  useEffect(() => {
    if (!pdfText) {
      setPdfText(sampleText);
    }
  }, []);

  const handleTextSelection = () => {
    const selection = window.getSelection();
    const text = selection.toString().trim();

    if (text.length > 0) {
      setSelectedText(text);

      // Determine selection type
      const wordCount = text.split(/\s+/).length;
      if (wordCount === 1) {
        setSelectionType("word");
      } else if (wordCount <= 10) {
        setSelectionType("phrase");
      } else {
        setSelectionType("passage");
      }
    }
  };

  const getPromptSuggestions = () => {
    if (!selectedText) return [];

    const suggestions = {
      word: [
        {
          icon: Languages,
          text: "Spiega il significato in questo contesto",
          color: "from-emerald-500 to-teal-600",
        },
        {
          icon: Book,
          text: "Mostra sinonimi e antonimi",
          color: "from-blue-500 to-indigo-600",
        },
        {
          icon: BookOpen,
          text: "Relazioni semantiche (iper/iponimi)",
          color: "from-violet-500 to-purple-600",
        },
        {
          icon: Sparkles,
          text: "Usi idiomatici ed espressioni comuni",
          color: "from-pink-500 to-rose-600",
        },
      ],
      phrase: [
        {
          icon: Brain,
          text: "Analizza la struttura grammaticale",
          color: "from-amber-500 to-orange-600",
        },
        {
          icon: Lightbulb,
          text: "Spiega il significato e le sfumature",
          color: "from-cyan-500 to-blue-600",
        },
        {
          icon: MessageSquare,
          text: "Aiutami a fare inferenze",
          color: "from-indigo-500 to-purple-600",
        },
        {
          icon: Languages,
          text: "Traduci e compara con l'italiano",
          color: "from-green-500 to-emerald-600",
        },
      ],
      passage: [
        {
          icon: Brain,
          text: "Riassumi i concetti principali",
          color: "from-purple-500 to-indigo-600",
        },
        {
          icon: Lightbulb,
          text: "Connessioni con conoscenze pregresse",
          color: "from-yellow-500 to-amber-600",
        },
        {
          icon: BookOpen,
          text: "Identifica termini tecnici e specialistici",
          color: "from-red-500 to-pink-600",
        },
        {
          icon: MessageSquare,
          text: "Discuti ambiguità e linguaggio figurativo",
          color: "from-teal-500 to-cyan-600",
        },
      ],
    };

    return suggestions[selectionType] || [];
  };

  const handlePromptClick = async (promptText) => {
    const userMessage = `"${selectedText}"\n\n${promptText}`;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage, selectedText },
    ]);
    setIsLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            ...conversationHistory,
            {
              role: "user",
              content: `Stai assistendo uno studente che sta leggendo un testo in inglese. Ha selezionato il seguente testo:\n\n"${selectedText}"\n\nDomanda: ${promptText}\n\nFornisci una spiegazione chiara, educativa e contestualizzata. Se appropriato, includi esempi.`,
            },
          ],
        }),
      });

      const data = await response.json();
      const assistantMessage = data.content[0].text;

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: assistantMessage },
      ]);
      setConversationHistory((prev) => [
        ...prev,
        { role: "user", content: userMessage },
        { role: "assistant", content: assistantMessage },
      ]);
    } catch (error) {
      console.error("Error calling Claude API:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Mi dispiace, si è verificato un errore. Riprova.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      // For now, just show a message. PDF parsing would require pdf.js or similar
      alert("PDF upload will be implemented with pdf.js library");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bitter:wght@400;600;700&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');
        
        * {
          font-family: 'IBM Plex Sans', sans-serif;
        }
        
        h1, h2, h3, .heading {
          font-family: 'Bitter', serif;
        }

        .selection-highlight {
          background: rgba(99, 102, 241, 0.2);
          border-radius: 2px;
          padding: 0 2px;
        }

        .text-content {
          line-height: 1.85;
          font-size: 1.05rem;
        }

        .text-content::selection {
          background: rgba(99, 102, 241, 0.4);
        }

        .glass-effect {
          background: rgba(30, 41, 59, 0.4);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(148, 163, 184, 0.1);
        }

        .prompt-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .prompt-card:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
        }

        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .message-animate {
          animation: fadeSlideIn 0.4s ease-out;
        }

        .scroll-fade {
          mask-image: linear-gradient(to bottom, black 90%, transparent 100%);
        }

        .grain {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          opacity: 0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E");
        }
      `}</style>

      <div className="grain" />

      {/* Header */}
      <header className="border-b border-slate-800/50 glass-effect sticky top-0 z-50">
        <div className="max-w-screen-2xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2.5 rounded-xl shadow-lg shadow-indigo-900/50">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold heading bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">
                  Lettura Assistita
                </h1>
                <p className="text-xs text-slate-400 font-light">
                  Apprendimento linguistico potenziato da AI
                </p>
              </div>
            </div>
            <div>
              <label className="cursor-pointer bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 px-5 py-2.5 rounded-xl font-medium text-sm transition-all shadow-lg shadow-emerald-900/30 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Carica PDF
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-screen-2xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-140px)]">
          {/* Left Panel - Text Reader */}
          <div className="glass-effect rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-900/50">
              <h2 className="text-lg font-semibold heading flex items-center gap-2">
                <Book className="w-5 h-5 text-indigo-400" />
                Documento di lettura
              </h2>
            </div>
            <div
              ref={textAreaRef}
              className="flex-1 overflow-y-auto p-8 scroll-fade"
              onMouseUp={handleTextSelection}
            >
              <div className="text-content text-slate-200 max-w-2xl">
                {pdfText.split("\n").map((paragraph, idx) => (
                  <p key={idx} className="mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            {selectedText && (
              <div className="px-6 py-4 bg-indigo-900/20 border-t border-indigo-800/30">
                <p className="text-xs text-indigo-300 mb-1 font-medium">
                  Testo selezionato:
                </p>
                <p className="text-sm text-slate-200 italic line-clamp-2">
                  "{selectedText}"
                </p>
              </div>
            )}
          </div>

          {/* Right Panel - AI Assistant */}
          <div className="glass-effect rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-700/50 bg-gradient-to-r from-purple-900/30 to-indigo-900/30">
              <h2 className="text-lg font-semibold heading flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-purple-400" />
                Assistente AI
              </h2>
            </div>

            {/* Suggested Prompts */}
            {selectedText && !isLoading && (
              <div className="p-6 border-b border-slate-700/30 bg-slate-900/30">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-4 h-4 text-yellow-400" />
                  <p className="text-sm font-medium text-slate-300">
                    Suggerimenti di approfondimento:
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {getPromptSuggestions().map((suggestion, idx) => {
                    const Icon = suggestion.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handlePromptClick(suggestion.text)}
                        className={`prompt-card glass-effect px-4 py-3 rounded-xl text-left flex items-center gap-3 group`}
                      >
                        <div
                          className={`p-2 rounded-lg bg-gradient-to-br ${suggestion.color} shadow-lg`}
                        >
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm text-slate-200 group-hover:text-white transition-colors">
                          {suggestion.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 scroll-fade">
              {messages.length === 0 && !selectedText && (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center max-w-md">
                    <div className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-indigo-500/30">
                      <Sparkles className="w-10 h-10 text-indigo-300" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 heading text-slate-200">
                      Inizia selezionando del testo
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Seleziona una parola, frase o passaggio nel documento a
                      sinistra per ricevere suggerimenti di approfondimento
                      personalizzati.
                    </p>
                  </div>
                </div>
              )}

              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`message-animate ${msg.role === "user" ? "flex justify-end" : ""}`}
                >
                  {msg.role === "user" ? (
                    <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl px-5 py-3 max-w-md shadow-lg">
                      <p className="text-sm text-white whitespace-pre-wrap">
                        {msg.content}
                      </p>
                    </div>
                  ) : (
                    <div className="glass-effect rounded-2xl px-5 py-4 shadow-lg border border-slate-700/50">
                      <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                        {msg.content}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-3 glass-effect rounded-2xl px-5 py-4">
                  <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
                  <p className="text-sm text-slate-300">
                    Claude sta analizzando...
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
