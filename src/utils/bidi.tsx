import { Children, Fragment, ReactNode } from 'react';

// One run of Latin text: words (with digits and . + # _ / : % & -) joined by spaces or " + ", so
// "Pivot Tables" stays one left-to-right phrase instead of two words that RTL flips.
const LATIN = /[A-Za-z][A-Za-z0-9.+#_/:%&-]*(?:[ \u00A0]+(?:[+&=/][ \u00A0]+)?[A-Za-z0-9][A-Za-z0-9.+#_/:%&-]*)*/g;
// Sentence punctuation at the end of a run belongs to the Arabic text around it.
const TRAILING = /[.:,-]+$/;

/** Keep English phrases in their own direction so Arabic sentences stay readable. */
export function renderBidi(children: ReactNode): ReactNode {
  return Children.map(children, (child, index) => {
    if (typeof child !== 'string') return child;
    const out: ReactNode[] = [];
    let last = 0;
    for (const m of child.matchAll(LATIN)) {
      const run = m[0].replace(TRAILING, '');
      const start = m.index ?? 0;
      if (start > last) out.push(child.slice(last, start));
      out.push(<bdi key={`${index}-${start}`} dir="ltr">{run}</bdi>);
      last = start + run.length;
    }
    if (out.length === 0) return child;
    if (last < child.length) out.push(child.slice(last));
    return <Fragment key={index}>{out}</Fragment>;
  });
}
