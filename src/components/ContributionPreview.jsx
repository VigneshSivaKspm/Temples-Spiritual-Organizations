import { useState } from 'react';
import { Eye } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { contributionAmounts, contributionCategories } from '../data/contributionExamples';
import Button from './Button';
import AccessibleModal from './AccessibleModal';
import DemoNotice from './DemoNotice';

export default function ContributionPreview() {
  const { language, t, isTamil } = useLanguage();
  const [selectedAmount, setSelectedAmount] = useState(contributionAmounts[2]);
  const [selectedCategory, setSelectedCategory] = useState(contributionCategories[0]);
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <div className="rounded-[14px] bg-white border border-antique-copper/45 p-6 sm:p-8 shadow-sm space-y-6">
      <div>
        <p
          className={`text-sm font-semibold text-sacred-charcoal mb-3 ${
            isTamil ? 'font-body-ta' : 'font-body-en'
          }`}
        >
          {t.contribution.categoryPrompt}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {contributionCategories.map((cat) => {
            const active = selectedCategory.id === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[52px] p-4 rounded-[10px] border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-lotus-blush/85 border-sacred-maroon text-sacred-maroon shadow-sm'
                    : 'bg-warm-ivory/60 border-natural-border text-sacred-charcoal hover:border-antique-copper'
                }`}
              >
                <span
                  className={`block font-semibold text-sm ${
                    isTamil ? 'font-body-ta' : 'font-body-en'
                  }`}
                >
                  {cat.title[language]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p
          className={`text-sm font-semibold text-sacred-charcoal mb-3 ${
            isTamil ? 'font-body-ta' : 'font-body-en'
          }`}
        >
          {t.contribution.amountPrompt}
        </p>
        <div className="flex flex-wrap gap-3">
          {contributionAmounts.map((amt) => {
            const active = selectedAmount.id === amt.id;
            return (
              <button
                key={amt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedAmount(amt)}
                className={`min-w-[84px] min-h-[48px] px-4 py-2 rounded-[8px] border text-base font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-sacred-maroon text-white border-sacred-maroon'
                    : 'bg-warm-ivory text-sacred-charcoal border-natural-border hover:border-antique-copper'
                }`}
              >
                {amt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-[10px] bg-soft-sand/75 border border-natural-border p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze">
            {selectedCategory.title[language]} — {selectedAmount.label} ({t.common.illustrativeLabel})
          </p>
          <p
            className={`text-sm text-sacred-charcoal ${
              isTamil ? 'font-body-ta' : 'font-body-en'
            }`}
          >
            {selectedCategory.description[language]}
          </p>
        </div>

        <Button
          onClick={() => setPreviewOpen(true)}
          showArrow={false}
          className="shrink-0"
        >
          <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.contribution.cta}</span>
        </Button>
      </div>

      <AccessibleModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={t.contribution.previewTitle}
      >
        <div className="space-y-4">
          <DemoNotice message={t.contribution.notice} variant="blush" />
          <div className="rounded-[10px] bg-soft-sand/75 border border-natural-border p-5 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accessible-bronze">
              {t.common.illustrativeLabel}
            </p>
            <p className="text-lg font-semibold text-sacred-maroon">
              {selectedCategory.title[language]} — {selectedAmount.label}
            </p>
            <p className={`text-sm text-sacred-charcoal ${isTamil ? 'font-body-ta' : 'font-body-en'}`}>
              {selectedCategory.description[language]}
            </p>
          </div>
          <p className="text-xs text-muted-stone">{t.contribution.previewNote}</p>
        </div>
      </AccessibleModal>
    </div>
  );
}
