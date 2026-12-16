import { LANGUAGES, type Language } from '../data/content';

type LanguageSelectorProps = {
  selected: Language;
  onSelect: (language: Language) => void;
};

/** Grid of the 12 language editions. The selected edition is marked with aria-pressed. */
export default function LanguageSelector({ selected, onSelect }: LanguageSelectorProps) {
  return (
    <div role="group" aria-label="Choose a language edition" className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
      {LANGUAGES.map((language) => {
        const isSelected = language.slug === selected.slug;
        return (
          <button
            key={language.slug}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(language)}
            className={`rounded-md border px-3 py-2 text-sm transition-colors ${
              isSelected
                ? 'border-gold bg-gold text-paper'
                : 'border-ink/20 bg-paper hover:border-gold'
            }`}
          >
            {language.name}
          </button>
        );
      })}
    </div>
  );
}
