'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { SITE_CONTENT } from '@/data/siteContent';

interface LegalModalProps {
  triggerLabel: string;
}

export function LegalModal({ triggerLabel }: LegalModalProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="text-xs text-slatex hover:text-ivory transition-colors underline underline-offset-4 decoration-ivory/20 hover:decoration-champagne"
        >
          {triggerLabel}
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-obsidian/85 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-2xl max-h-[84vh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-graphite border border-ivory/15 p-7 sm:p-10 text-ivory shadow-2xl focus:outline-none">
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-ivory/10">
            <div>
              <p className="text-[10px] uppercase tracking-widecode text-champagne mb-2">
                {SITE_CONTENT.doctor.fullIdentification}
              </p>
              <Dialog.Title className="font-serif text-2xl sm:text-3xl font-normal text-ivory">
                {SITE_CONTENT.legal.lgpdTitle}
              </Dialog.Title>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Fechar aviso legal"
                className="p-2 text-slatex hover:text-ivory border border-ivory/10 hover:border-champagne/50 transition-colors"
              >
                <X className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </Dialog.Close>
          </div>

          <div className="py-6 space-y-6">
            {SITE_CONTENT.legal.lgpdSections.map((section) => (
              <div key={section.heading}>
                <h3 className="text-xs uppercase tracking-editorial text-ivory font-semibold mb-2">
                  {section.heading}
                </h3>
                <p className="text-sm text-slatex leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-5 border-t border-ivory/10 flex items-center justify-between text-[11px] text-slatex">
            <span>{SITE_CONTENT.doctor.signature}</span>
            <Dialog.Close asChild>
              <button
                type="button"
                className="uppercase tracking-editorial text-champagne hover:text-ivory transition-colors"
              >
                Fechar
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
