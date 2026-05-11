'use client';

import { useTranslations } from 'next-intl';
import { FormEvent, useState } from 'react';
import { contactSchema, type ContactInput } from '@/lib/validations/contact';

const initialValues: ContactInput = {
  name: '',
  company: '',
  email: '',
  phone: '',
  message: '',
  _honeypot: '',
};

type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function ContactForm() {
  const t = useTranslations('contact');
  const [values, setValues] = useState<ContactInput>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  function update(field: keyof ContactInput, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('idle');

    const parsed = contactSchema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const [key, messages] of Object.entries(parsed.error.flatten().fieldErrors)) {
        if (messages?.[0]) {
          fieldErrors[key as keyof ContactInput] = messages[0] === 'invalidEmail' ? t('invalidEmail') : t('required');
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setValues(initialValues);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  const fields: Array<{ key: keyof ContactInput; label: string; type?: string; area?: boolean; required?: boolean }> = [
    { key: 'name', label: t('name'), required: true },
    { key: 'company', label: t('company') },
    { key: 'email', label: t('email'), type: 'email', required: true },
    { key: 'phone', label: t('phone') },
    { key: 'message', label: t('message'), area: true, required: true },
  ];

  return (
    <form onSubmit={onSubmit} noValidate>
      <input
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        value={values._honeypot}
        onChange={(event) => update('_honeypot', event.target.value)}
        aria-hidden="true"
      />
      <div className="form-row">
        {fields.slice(0, 2).map((field) => (
          <div key={field.key} className="form-group">
            <label htmlFor={field.key}>{field.label}</label>
            <input
              id={field.key}
              type={field.type || 'text'}
              value={values[field.key] || ''}
              onChange={(event) => update(field.key, event.target.value)}
              placeholder={t(`placeholders.${field.key}`)}
              required={field.required}
            />
            {errors[field.key] ? <span className="form-error">{errors[field.key]}</span> : null}
          </div>
        ))}
      </div>
      {fields.slice(2).map((field) => (
        <div key={field.key} className="form-group">
          <label htmlFor={field.key}>{field.label}</label>
            {field.area ? (
              <textarea
                id={field.key}
                value={values[field.key] || ''}
                onChange={(event) => update(field.key, event.target.value)}
                placeholder={t(`placeholders.${field.key}`)}
                required={field.required}
              />
            ) : (
              <input
                id={field.key}
                type={field.type || 'text'}
                value={values[field.key] || ''}
                onChange={(event) => update(field.key, event.target.value)}
                placeholder={t(`placeholders.${field.key}`)}
                required={field.required}
              />
            )}
            {errors[field.key] ? <span className="form-error">{errors[field.key]}</span> : null}
        </div>
      ))}
      {status === 'success' ? <p className="form-status form-status-success">{t('success')}</p> : null}
      {status === 'error' ? <p className="form-status form-status-error">{t('error')}</p> : null}
      <button type="submit" className="btn-submit" disabled={status === 'loading'}>
        {status === 'loading' ? '...' : t('submit')}
      </button>
    </form>
  );
}
