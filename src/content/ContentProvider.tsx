import { createContext, useContext, useMemo, type ReactNode } from 'react';
import published from './site.json';
import type { SiteContent } from './types';

export const DRAFT_KEY = 'creatorsshub.draft';

/** Published content, or the admin's unsaved draft when the URL has ?preview. */
function loadContent(): { content: SiteContent; preview: boolean } {
  if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('preview')) {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (raw) return { content: JSON.parse(raw) as SiteContent, preview: true };
    } catch {
      /* fall back to published content */
    }
  }
  return { content: published as SiteContent, preview: false };
}

const Ctx = createContext<{ content: SiteContent; preview: boolean }>({
  content: published as SiteContent,
  preview: false,
});

export function ContentProvider({ children }: { children: ReactNode }) {
  const value = useMemo(loadContent, []);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useContent = () => useContext(Ctx).content;
export const usePreview = () => useContext(Ctx).preview;
export const publishedContent = published as SiteContent;
