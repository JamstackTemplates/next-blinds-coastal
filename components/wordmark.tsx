import { site } from '../lib/site';
import { LouvreMark } from './art/icons';

/**
 * The live name from site.config.json in Young Serif, after the louvred-window mark. Any "&" is set
 * in italic coral; names without one render plainly. It wraps freely for long names.
 */
export function Wordmark({ className = '', name = site.name, mark = true }: { className?: string; name?: string; mark?: boolean }) {
  const parts = name.split('&');
  const size = name.length > 28 ? 'text-[1.02rem] sm:text-[1.15rem]' : 'text-[1.28rem]';
  return <span className={`inline-flex min-w-0 items-center gap-2.5 ${className}`}>
    {mark ? <LouvreMark className="size-8 shrink-0" /> : null}
    <span className={`min-w-0 font-display ${size} leading-[1.05] tracking-[-.01em] text-balance`}>
      {parts.map((part, i) => <span key={i}>{i > 0 ? <em className="px-[.08em] text-accent italic">&amp;</em> : null}{part}</span>)}
    </span>
  </span>;
}
