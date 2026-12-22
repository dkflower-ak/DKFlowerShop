
const pad = (n: number) => String(n).padStart(2, '0');
/** Current time as a Date whose local fields are Indian Standard Time. */
export const istNow = () => { const d = new Date(); return new Date(d.getTime() + (d.getTimezoneOffset() + 330) * 60000); };
export const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
/** Milliseconds left until today's same-day cut-off (negative once passed). */
export const orderId = () => { const n = istNow(); return `DK${String(n.getFullYear()).slice(2)}${pad(n.getMonth() + 1)}${pad(n.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`; };
export const prettyDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
