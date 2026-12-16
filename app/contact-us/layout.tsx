import type { ReactNode } from 'react';

export default function SectionLayout({ children }: { children: ReactNode }) {
  return <><style>{"main :is(h1,h2,h3),main :is(h1,h2,h3) :is(em,strong,span:not([aria-hidden])){font-family:\"Instrument Sans OR\", \"Manrope OR\", \"Helvetica Neue\", sans-serif!important}\nmain h1{text-wrap:balance;word-break:normal;overflow-wrap:break-word;hyphens:manual}\nmain :is(p,li,blockquote,table,summary,figcaption){font-family:\"Manrope OR\", \"Helvetica Neue\", Arial, sans-serif!important}\nmain :is(img,video){max-width:100%}\n"}</style>{children}</>;
}
