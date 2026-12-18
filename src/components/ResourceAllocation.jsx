import { useLanguage } from '../context/LanguageContext';
import {
  administrationCategories,
  resourceAllocationExample,
  resourceAllocationTotal,
} from '../data/resourceAllocation';

export default function ResourceAllocation() {
  const { language, t, isTamil } = useLanguage();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 rounded-[12px] bg-white border border-natural-border p-6 shadow-sm">
        <h3
          className={`text-sacred-maroon mb-4 ${
            isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
          }`}
        >
          {t.transparency.pillarsTitle}
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
          {administrationCategories.map((cat) => (
            <li
              key={cat.en}
              className={`flex items-center gap-2.5 text-sm text-sacred-charcoal py-1.5 border-b border-natural-border/50 last:border-b-0 ${
                isTamil ? 'font-body-ta' : 'font-body-en'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-antique-copper shrink-0" aria-hidden="true" />
              <span>{cat[language]}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-7 rounded-[12px] bg-white border border-antique-copper/45 shadow-sm overflow-hidden">
        <div className="bg-soft-sand/90 px-5 sm:px-6 py-4 border-b border-natural-border flex flex-wrap items-center justify-between gap-2">
          <h3
            className={`text-sacred-maroon ${
              isTamil ? 'supporting-heading-ta' : 'supporting-heading-en'
            }`}
          >
            {t.transparency.tableTitle}
          </h3>
          <span className="text-xs font-medium px-2.5 py-1 rounded bg-pale-gold text-deep-kumkum border border-temple-brass/40">
            {t.common.illustrativeLabel}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-warm-ivory/80 border-b border-natural-border text-xs uppercase tracking-wider text-accessible-bronze">
                <th className="py-3 px-5 font-semibold">{t.transparency.categoryCol}</th>
                <th className="py-3 px-5 font-semibold text-right">{t.transparency.amountCol}</th>
                <th className="py-3 px-5 font-semibold text-right">{t.transparency.shareCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-natural-border/75 text-sm">
              {resourceAllocationExample.map((row) => (
                <tr key={row.id} className="hover:bg-warm-ivory/50 transition-colors">
                  <td className="py-3.5 px-5">
                    <span className={`font-medium text-sacred-charcoal block ${isTamil ? 'font-body-ta' : 'font-body-en'}`}>
                      {row.category[language]}
                    </span>
                    <div className="mt-1.5 w-full max-w-[220px] h-1.5 rounded-full bg-soft-sand overflow-hidden">
                      <div
                        className="h-full bg-sacred-maroon rounded-full"
                        style={{ width: `${row.share}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-right font-semibold text-sacred-charcoal whitespace-nowrap">
                    {row.amount}
                  </td>
                  <td className="py-3.5 px-5 text-right font-semibold text-accessible-bronze whitespace-nowrap">
                    {row.share}%
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-deep-kumkum text-warm-ivory font-semibold text-sm">
                <td className={`py-3.5 px-5 ${isTamil ? 'font-body-ta' : 'font-body-en'}`}>
                  {t.transparency.totalLabel}
                </td>
                <td className="py-3.5 px-5 text-right whitespace-nowrap text-pale-gold">
                  {resourceAllocationTotal.amount}
                </td>
                <td className="py-3.5 px-5 text-right whitespace-nowrap text-pale-gold">
                  {resourceAllocationTotal.share}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
