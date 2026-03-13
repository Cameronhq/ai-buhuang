'use client'

import { useCallback } from 'react'
import type { InputField } from '@/types'
import { FileUpload } from './FileUpload'

interface WorkflowInputFormProps {
  fields: InputField[]
  defaultValues?: Record<string, string>
  values: Record<string, string>
  onChange: (values: Record<string, string>) => void
}

export function WorkflowInputForm({
  fields,
  defaultValues,
  values,
  onChange,
}: WorkflowInputFormProps) {
  const update = useCallback(
    (key: string, val: string) => {
      onChange({ ...values, [key]: val })
    },
    [values, onChange],
  )

  return (
    <div className="space-y-5">
      {fields.map((field) => {
        const hasDefault = defaultValues?.[field.key]

        return (
          <div key={field.key}>
            <label className="mb-1.5 block text-sm font-medium">
              {field.label}
              {field.required && <span className="ml-0.5 text-brand-danger">*</span>}
            </label>

            {field.type === 'text' && (
              <input
                type="text"
                value={values[field.key] ?? ''}
                placeholder={field.placeholder}
                onChange={(e) => update(field.key, e.target.value)}
                className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-brand-text-placeholder focus:border-brand-border-active"
              />
            )}

            {field.type === 'textarea' && (
              <textarea
                value={values[field.key] ?? ''}
                placeholder={field.placeholder}
                onChange={(e) => update(field.key, e.target.value)}
                rows={4}
                className="w-full resize-none rounded-xl border border-brand-border bg-brand-surface px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-brand-text-placeholder focus:border-brand-border-active"
              />
            )}

            {field.type === 'select' && (
              <select
                value={values[field.key] ?? ''}
                onChange={(e) => update(field.key, e.target.value)}
                className="w-full appearance-none rounded-xl border border-brand-border bg-brand-surface px-4 py-2.5 text-sm outline-none transition-colors focus:border-brand-border-active"
              >
                <option value="">{field.placeholder ?? '请选择'}</option>
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            )}

            {field.type === 'file' && (
              <FileUpload
                accept={field.accept}
                onUpload={(path) => update(field.key, path)}
              />
            )}

            {hasDefault && (
              <p className="mt-1 text-xs text-brand-text-muted">
                (上次填的，可以直接改)
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
