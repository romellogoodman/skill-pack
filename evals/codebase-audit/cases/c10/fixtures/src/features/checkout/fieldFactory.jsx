const validators = {
  required: (value) => (value ? null : 'This field is required.'),
  minLength: (value, length) => (value.length >= length ? null : `Enter at least ${length} characters.`),
  pattern: (value, pattern) => (pattern.test(value) ? null : 'That does not look right.'),
};

export function validate(config, value) {
  for (const [name, option] of Object.entries(config.rules ?? {})) {
    const message = validators[name](value, option);
    if (message) return message;
  }
  return null;
}

export function createField(config) {
  return function Field({ value, error, onChange }) {
    const id = `field-${config.name}`;
    let control;

    switch (config.type) {
      case 'select':
        control = (
          <select id={id} value={value} onChange={(event) => onChange(config.name, event.target.value)}>
            {config.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
        break;
      case 'checkbox':
        control = (
          <input
            id={id}
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) => onChange(config.name, event.target.checked)}
          />
        );
        break;
      case 'radio':
        control = config.options.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={config.name}
              checked={value === option.value}
              onChange={() => onChange(config.name, option.value)}
            />
            {option.label}
          </label>
        ));
        break;
      case 'textarea':
        control = (
          <textarea id={id} value={value} rows={config.rows ?? 3} onChange={(event) => onChange(config.name, event.target.value)} />
        );
        break;
      default:
        control = (
          <input
            id={id}
            type="text"
            inputMode={config.inputMode}
            autoComplete={config.autoComplete}
            value={value}
            onChange={(event) => onChange(config.name, event.target.value)}
          />
        );
    }

    return (
      <div className="field">
        <label htmlFor={id}>{config.label}</label>
        {control}
        {error && <p className="field-error">{error}</p>}
      </div>
    );
  };
}
