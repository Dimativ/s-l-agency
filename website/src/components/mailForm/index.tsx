'use client';

import type { FC, ReactNode } from 'react';

import { mailtoHref } from '@/lib/mailto';

interface MailFormProps {
  email: string | null | undefined;
  subject: string;
  className?: string;
  children: ReactNode;
}

/**
 * There is no form service yet: submitting opens the visitor's mail client with the fields filled
 * in. Without an address the fields are disabled, so nothing typed is ever silently lost.
 */
export const MailForm: FC<MailFormProps> = ({ email, subject, className, children }) => (
  <form
    className={className}
    onSubmit={(event) => {
      event.preventDefault();
      if (email) window.location.href = mailtoHref(email, subject, event.currentTarget);
    }}
  >
    <fieldset disabled={!email} style={{ display: 'contents' }}>
      {children}
    </fieldset>
  </form>
);
