'use client';

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from './LanguageProvider';

interface TerminalLine {
  type: 'input' | 'output';
  content: string;
}

export default function Terminal() {
  const { t, language } = useLanguage();

  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'output', content: t.terminal.welcome },
  ]);
  const [input, setInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const commandHistory = useRef<string[]>([]);

  // Reset terminal when language changes
  useEffect(() => {
    setLines([{ type: 'output', content: t.terminal.welcome }]);
    setInput('');
    setHistoryIndex(-1);
    commandHistory.current = [];
  }, [language, t.terminal.welcome]);

  const scrollToBottom = () => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [lines]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const commands = t.terminal.commands;
    const response = commands[trimmed] ?? (language === 'fa' 
      ? `دستور یافت نشد: ${trimmed}. "help" را امتحان کنید.` 
      : `command not found: ${trimmed}. Try "help".`);

    const newLines: TerminalLine[] = [
      ...lines,
      { type: 'input', content: `$ ${cmd}` },
      ...(typeof response === 'string'
        ? [{ type: 'output' as const, content: response }]
        : response.map((line: string) => ({ type: 'output' as const, content: line }))),
    ];

    setLines(newLines);

    if (trimmed === 'clear') {
      setLines([{ type: 'output', content: language === 'fa' ? 'ترمینال پاک شد.' : 'Terminal cleared.' }]);
    }

    // Scroll to real sections when relevant commands are used
    if (['about', 'skills', 'projects', 'contact'].includes(trimmed)) {
      const sectionId = trimmed === 'about' ? 'about' : trimmed;
      const el = document.getElementById(sectionId);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 350);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    commandHistory.current.push(input);
    setHistoryIndex(-1);

    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const hist = commandHistory.current;
      if (hist.length === 0) return;
      const newIndex = historyIndex < hist.length - 1 ? historyIndex + 1 : historyIndex;
      setHistoryIndex(newIndex);
      setInput(hist[hist.length - 1 - newIndex] ?? '');
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const hist = commandHistory.current;
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(hist[hist.length - 1 - newIndex] ?? '');
      }
    }
  };

  return (
    <div className="terminal-window max-w-3xl mx-auto">
      <div className="terminal-header">
        <div className="terminal-dot bg-[#ff5f57]" />
        <div className="terminal-dot bg-[#febc2e]" />
        <div className="terminal-dot bg-[#28c840]" />
        <span className="ml-auto text-xs text-[#8b949e] font-mono">
          {language === 'fa' ? 'guest@hossein — zsh' : 'guest@hossein — zsh'}
        </span>
      </div>

      <div ref={bodyRef} className="terminal-body max-h-[420px] overflow-y-auto text-sm leading-relaxed">
        {lines.map((line, idx) => (
          <div key={idx} className={line.type === 'input' ? 'text-[#d29922] whitespace-pre-wrap' : 'terminal-output whitespace-pre-wrap'}>
            {line.content}
          </div>
        ))}

        <form onSubmit={handleSubmit} className="flex items-center mt-2">
          <span className="terminal-prompt select-none">guest@hossein:~$ </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none text-[#c9d1d9] font-mono placeholder:text-[#484f58]"
            placeholder={t.terminal.placeholder}
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>

      <div className="bg-[#161b22] px-4 py-1.5 text-[10px] text-[#484f58] border-t border-gray-800 flex justify-between font-mono">
        <span>↑↓ history • {language === 'fa' ? 'clear برای پاک کردن' : 'type "clear"'}</span>
        <span className="text-[#3fb950]">● {t.terminal.status}</span>
      </div>
    </div>
  );
}
