/** A `mailto:` address with the subject and the filled fields of a form. */
export function mailtoHref(email: string, subject: string, form: HTMLFormElement): string {
  const body = [...new FormData(form)].map(([name, value]) => `${name}: ${value}`).join('\n');
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
