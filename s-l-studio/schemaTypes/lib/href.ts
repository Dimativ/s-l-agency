export const HREF_MESSAGE = 'Start with /, # (anchor on the same page) or enter a full URL';

export const isHref = (value: unknown): boolean =>
  typeof value === 'string' &&
  (value.startsWith('/') || value.startsWith('#') || value.startsWith('http'));

/** Validation for an address that may be empty. */
export const optionalHref = (value: unknown) => !value || isHref(value) || HREF_MESSAGE;
