import { useState } from 'react';
import { Check, Code2, Copy, Download, ExternalLink } from 'lucide-react';
import { LINKEDIN_POST_TEMPLATE, PROFILE } from '../data/portfolioData';

export function LinkedInShareBox() {
  const [copiedPost, setCopiedPost] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [copyingHtml, setCopyingHtml] = useState(false);

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(LINKEDIN_POST_TEMPLATE);
      setCopiedPost(true);
      window.setTimeout(() => setCopiedPost(false), 2200);
    } catch {
      setCopiedPost(false);
    }
  };

  const handleCopyHtml = async () => {
    if (copyingHtml) return;
    setCopyingHtml(true);
    try {
      const response = await fetch('/assets/downloads/Portfolio-Sonia-Jemaa.html');
      if (!response.ok) throw new Error('HTML indisponible');
      const htmlText = await response.text();
      await navigator.clipboard.writeText(htmlText);
      setCopiedHtml(true);
      window.setTimeout(() => setCopiedHtml(false), 2500);
    } catch {
      setCopiedHtml(false);
    } finally {
      setCopyingHtml(false);
    }
  };

  return (
    <div className="bg-[#111C30] border border-[#1E2B45] rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="text-lg font-semibold text-[#F8FAFC] tracking-tight">
            Texte prêt à publier sur LinkedIn
          </h3>
          <p className="text-sm text-[#94A3B8] mt-1">
            Copiez ce post pour LinkedIn, ou téléchargez le fichier <strong>Portfolio (.html)</strong> complet (couleurs bleu nuit / bleu roi, portrait et 33 images intégrées hors-ligne pour Visual Studio Code).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href="/assets/downloads/Portfolio-Sonia-Jemaa.html"
            download="Portfolio-Sonia-Jemaa.html"
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] bg-[#0C1322] border border-[#1E2B45] hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Portfolio (.html)
          </a>
          <button
            type="button"
            onClick={handleCopyHtml}
            disabled={copyingHtml}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] bg-[#0C1322] border border-[#1E2B45] hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {copiedHtml ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                Code HTML copié
              </>
            ) : (
              <>
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                {copyingHtml ? 'Chargement...' : 'Copier le code HTML'}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleCopyPost}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedPost ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Texte copié
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copier le post
              </>
            )}
          </button>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F8FAFC] border border-[#1E2B45] hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Ouvrir LinkedIn
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#CBD5E1] bg-[#0C1322] border border-[#1E2B45] rounded-xl p-5 max-h-64 overflow-y-auto">
        {LINKEDIN_POST_TEMPLATE}
      </pre>
    </div>
  );
}
