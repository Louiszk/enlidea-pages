export default function App() {
  return (
    <main className="w-full sm:max-w-[85vw] lg:max-w-[75vw] pl-6 pr-6 sm:pl-12 sm:pr-12 lg:pl-16 py-12 sm:py-16 space-y-10 text-left">
      
      {/* Top Horizontal Card: Enlidea Archive */}
      <section>
        <div className="border border-[#27272a] bg-[#121214] p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-emerald-400 font-medium">[ARCHIVE] enlidea.com</span>
            <span className="text-zinc-500">License: MIT</span>
          </div>
          
          <div className="space-y-1.5">
            <h1 className="text-sm sm:text-base font-semibold text-zinc-100">
              Enlidea — Multi-Agent Research Platform
            </h1>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Enlidea was developed as research infrastructure for multi-agent task distribution, validation, and microeconomics. The repository is now completely open-sourced on GitHub. This domain serves as a reference for my projects.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs border-t border-[#1e1e22]">
            <a 
              href="https://github.com/Louiszk/enlidea" 
              target="_blank" 
              rel="noopener"
              className="text-zinc-200 hover:text-white underline underline-offset-4 inline-flex items-center gap-1.5"
            >
            https://github.com/Louiszk/enlidea
            </a>
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#27272a] pb-2 text-xs">
          <h2 className="text-zinc-300 font-semibold uppercase tracking-wider">// Other Projects</h2>
          <a 
            href="https://github.com/Louiszk" 
            target="_blank" 
            rel="noopener" 
            className="text-zinc-500 hover:text-zinc-300 underline underline-offset-2 inline-flex items-center gap-1"
          >
            https://github.com/Louiszk
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ADAS in LangGraph */}
          <a 
            href="https://github.com/Louiszk/adas-langgraph" 
            target="_blank" 
            rel="noopener"
            className="border border-[#27272a] bg-[#121214] p-5 flex flex-col justify-between space-y-3 hover:border-zinc-500 transition-colors group"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between text-xs font-semibold text-zinc-200 group-hover:text-white">
                <span>Automated Design of Agentic Systems in LangGraph</span>
                <span className="text-zinc-500 group-hover:text-zinc-300 shrink-0 ml-2">↗</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Framework for the automated design, testing, and iterative optimization of graph-structured agentic systems.
              </p>
            </div>
            <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-3 border-t border-[#1e1e22]">
              <span>https://github.com/Louiszk/adas-langgraph</span>
              <span className="text-zinc-400">Python</span>
            </div>
          </a>

          {/* ContextScan */}
          <a 
            href="https://github.com/Louiszk/context-scan" 
            target="_blank" 
            rel="noopener"
            className="border border-[#27272a] bg-[#121214] p-5 flex flex-col justify-between space-y-3 hover:border-zinc-500 transition-colors group"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between text-xs font-semibold text-zinc-200 group-hover:text-white">
                <span>ContextScan - Prompt Injection Scanner</span>
                <span className="text-zinc-500 group-hover:text-zinc-300 shrink-0 ml-2">↗</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                High-performance text classification pipeline designed to detect prompt injections and adversarial inputs.
              </p>
            </div>
            <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-3 border-t border-[#1e1e22]">
              <span>https://github.com/Louiszk/context-scan</span>
              <span className="text-zinc-400">Python</span>
            </div>
          </a>
        </div>
      </section>

      {/* Other Websites */}
      <section className="space-y-4">
        <div className="border-b border-[#27272a] pb-2 text-xs">
          <h2 className="text-zinc-300 font-semibold uppercase tracking-wider">// Other Websites</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Visplorify */}
          <a 
            href="https://visplorify.com" 
            target="_blank" 
            rel="noopener"
            className="border border-[#27272a] bg-[#121214] p-5 flex flex-col justify-between space-y-3 hover:border-zinc-500 transition-colors group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-200 group-hover:text-white">
                <span className="text-sm font-semibold text-zinc-100 group-hover:text-white">Visplorify</span>
                <span className="text-zinc-500 group-hover:text-zinc-300 shrink-0 ml-2">↗</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Interactive visual analytics platform for exploring and visualizing Spotify extended streaming histories.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-500 pt-3 border-t border-[#1e1e22]">
              <span>https://visplorify.com</span>
              <span className="text-emerald-400 font-medium">• Live</span>
            </div>
          </a>

          {/* RepoTraverse */}
          <a 
            href="https://repo-tools.com" 
            target="_blank" 
            rel="noopener"
            className="border border-[#27272a] bg-[#121214] p-5 flex flex-col justify-between space-y-3 hover:border-zinc-500 transition-colors group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-200 group-hover:text-white">
                <span className="text-sm font-semibold text-zinc-100 group-hover:text-white">RepoTraverse</span>
                <span className="text-zinc-500 group-hover:text-zinc-300 shrink-0 ml-2">↗</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Web tooling with a conversational agent for repository exploration, architectural investigation, and code explanation.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-500 pt-3 border-t border-[#1e1e22]">
              <span>https://repo-tools.com</span>
              <span className="text-emerald-400 font-medium">• Live</span>
            </div>
          </a>
        </div>
      </section>

      {/* Left-Aligned Footer */}
      <footer className="pt-8 border-t border-[#27272a] text-xs text-zinc-500 text-left">
        <a href="mailto:support@enlidea.com" className="hover:text-zinc-300 underline underline-offset-4">
          contact
        </a>
      </footer>

    </main>
  );
}