export function Rating({
  value,
  onChange,
  max = 5,
  readOnly = false,
  label = 'Rating',
}: {
  value: number;
  onChange?: (value: number) => void;
  max?: number;
  readOnly?: boolean;
  label?: string;
}) {
  return (
    <div className="tsui-rating" role="radiogroup" aria-label={label}>
      {Array.from({ length: max }, (_, index) => {
        const score = index + 1;
        const active = score <= value;
        return (
          <button
            key={score}
            type="button"
            className={`tsui-rating-star ${active ? 'is-active' : ''}`}
            aria-label={`${score}`}
            aria-checked={value === score}
            role="radio"
            disabled={readOnly}
            onClick={() => onChange?.(score)}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
