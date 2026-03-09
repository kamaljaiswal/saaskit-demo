"use client";

import Image from "next/image";

export default function Home() {
  const triggerChat = () => {
    window.dispatchEvent(new Event("synergon:open_chat"));
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-[#0a0a0a] p-8">
      <main className="flex flex-col items-center max-w-5xl text-center space-y-12 py-16">
        <div className="space-y-6">
          <h1 className="text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white md:text-7xl">
            SaaSKit Widget <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C96342] to-[#ff8e6e]">Integration Guide</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-zinc-600 dark:text-zinc-400">
            A complete Next.js starter boilerplate demonstrating how to integrate and control the SaaSKit widget dynamically with React state and global events.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            onClick={triggerChat}
            className="rounded-full bg-gradient-to-r from-[#C96342] to-[#e6734e] px-8 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 ring-1 ring-white/20"
          >
            Contact Sales (Open Chat)
          </button>

          <a
            href="https://github.com/synergon-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-200 hover:bg-zinc-50 dark:bg-white/5 dark:text-white dark:ring-white/10 dark:hover:bg-white/10 transition-all duration-300 hover:scale-105"
          >
            Read Documentation
          </a>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 w-full">
          <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-sm p-8 text-left shadow-sm hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-[#C96342]/10 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-[#C96342]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">Deferred Loading</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">The widget waits for GDPR consent before injecting any scripts, ensuring compliance and optimal performance.</p>
          </div>

          <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-sm p-8 text-left shadow-sm hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-[#C96342]/10 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-[#C96342]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">Custom UI Shell</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">We hide the default SaaSKit launcher to provide a beautifully animated React Floating Action Button tailored to your brand.</p>
          </div>

          <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-sm p-8 text-left shadow-sm hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-[#C96342]/10 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-[#C96342]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">Global Events</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">Trigger the widget from anywhere in the codebase using simple window events instead of complex prop drilling.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
