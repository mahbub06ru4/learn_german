import { usePrefs } from '@/lib/prefs-context';

/** Which translations the learner wants beside German. */
export function useLangs() {
  const m = usePrefs().prefs.displayMode;
  return { bn: m === 'de-bn' || m === 'de-bn-en', en: m === 'de-bn-en', pron: m === 'de-pron' };
}

export function Tr({ bn, en }: { bn?: string; en?: string }) {
  const l = useLangs();
  return (
    <>
      {l.bn && bn && <span lang="bn" className="font-bangla block text-primary">{bn}</span>}
      {l.en && en && <span className="block text-muted-foreground">{en}</span>}
    </>
  );
}

export const De = ({ children, className = '' }: { children: string; className?: string }) => <span lang="de" className={`font-de ${className}`}>{children}</span>;
