/** Shared input rules, so every form on the site validates the same way. */
export const MOBILE = { pattern: '[6-9][0-9]{9}', title: 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9', inputMode: 'numeric' as const, placeholder: '10-digit mobile number' };
export const NAME = { pattern: '\\s*[^\\d\\s][^\\d]*', title: 'Please enter a valid name (no numbers)', minLength: 2, maxLength: 60 };

/** Keeps just the 10-digit mobile number, also when pasted with +91 or a leading 0. */
export const cleanMobile = (v: string) => {
  const d = v.replace(/\D/g, '');
  return (d.length > 10 && /^(91|0)/.test(d) ? d.replace(/^(91|0)/, '') : d).slice(0, 10);
};
