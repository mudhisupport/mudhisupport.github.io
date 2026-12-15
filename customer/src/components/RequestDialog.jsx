import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowUpRightFromSquare,
  faCopy,
  faEnvelope,
  faMessage,
  faPaperclip,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'

const defaultFields = [
  { name: 'customerName', label: 'Your name', type: 'text', required: true, placeholder: 'Enter your name' },
  { name: 'details', label: 'What do you need?', type: 'textarea', required: true, placeholder: 'Describe the service you need' },
]

function renderField(field) {
  const options = Array.isArray(field.options) ? field.options : []
  const controlProps = {
    name: field.name,
    required: Boolean(field.required),
    placeholder: field.placeholder ?? '',
  }

  if (field.type === 'textarea') {
    return <textarea {...controlProps} rows="3" />
  }
  if (field.type === 'dropdown') {
    return (
      <select {...controlProps} defaultValue="">
        <option value="" disabled>Select an option</option>
        {options.map((option) => <option value={option} key={option}>{option}</option>)}
      </select>
    )
  }
  if (field.type === 'radio') {
    return (
      <div className="choice-list">
        {options.map((option) => (
          <label className="choice-option" key={option}>
            <input type="radio" name={field.name} value={option} required={Boolean(field.required)} />
            {option}
          </label>
        ))}
      </div>
    )
  }
  if (field.type === 'checkbox' && options.length > 0) {
    return (
      <div className="choice-list">
        {options.map((option) => (
          <label className="choice-option" key={option}>
            <input type="checkbox" name={field.name} value={option} />
            {option}
          </label>
        ))}
      </div>
    )
  }

  const inputType = {
    email: 'email',
    phone: 'tel',
    date: 'date',
    file: 'file',
    number: 'number',
    checkbox: 'checkbox',
  }[field.type] ?? 'text'

  return (
    <input
      {...controlProps}
      type={inputType}
      accept={field.type === 'file' ? field.accept : undefined}
    />
  )
}

export default function RequestDialog({ service, forms, settings, onClose }) {
  const dialogRef = useRef(null)
  const [preparedMessage, setPreparedMessage] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const [formError, setFormError] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const form = forms.find((item) => item.id === service?.formId) ?? forms[0]
  const fields = form?.fields?.length ? form.fields : defaultFields
  const whatsappNumber = settings.whatsappNumber?.replace(/\D/g, '')
  const email = settings.email?.trim()
  const destination = service?.contactDestination
  const subject = `Service request: ${service?.name ?? 'General enquiry'}`
  const whatsappUrl = whatsappNumber && preparedMessage && destination !== 'email'
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(preparedMessage)}`
    : ''
  const emailUrl = email && preparedMessage && destination !== 'whatsapp'
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(preparedMessage)}`
    : ''

  function prepareMessage(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const lines = [
      `Hello, I would like to request ${service?.name ?? 'information about your services'}.`,
    ]
    const fileNames = []

    fields.forEach((field) => {
      const entries = field.type === 'checkbox' ? data.getAll(field.name) : [data.get(field.name)]
      const values = entries.flatMap((entry) => {
        if (entry instanceof File) {
          if (entry.name) fileNames.push(entry.name)
          return []
        }
        return entry ? [String(entry)] : []
      })
      if (values.length > 0) lines.push(`${field.label}: ${values.join(', ')}`)
    })

    if (fileNames.length > 0) {
      lines.push(`Files to attach manually: ${fileNames.join(', ')}`)
    }
    setPreparedMessage(lines.join('\n'))
    setCopyStatus('')
    setFormError('')
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(preparedMessage)
      setCopyStatus('Message copied.')
      setFormError('')
    } catch (copyError) {
      setCopyStatus('')
      setFormError(`Could not copy the message: ${copyError.message}`)
    }
  }

  return (
    <dialog
      className="request-dialog"
      ref={dialogRef}
      aria-labelledby="request-dialog-title"
      onClose={onClose}
      onCancel={onClose}
    >
      <div className="request-dialog-content">
        <header className="request-dialog-header">
          <div>
            <p className="eyebrow">MESTER STATIONARY</p>
            <h2 id="request-dialog-title">{service ? `Request ${service.name}` : 'Contact us'}</h2>
          </div>
          <button className="dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close request form">
            <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
          </button>
        </header>

        <form className="request-form" onSubmit={prepareMessage}>
          {fields.map((field) => (
            <label className="request-field" key={field.name}>
              <span>{field.label}{field.required && <span className="required-mark"> *</span>}</span>
              {renderField(field)}
            </label>
          ))}
          {fields.some((field) => field.type === 'file') && (
            <p className="attachment-note"><FontAwesomeIcon icon={faPaperclip} aria-hidden="true" /> Attachments must be added manually after opening WhatsApp or email.</p>
          )}
          {formError && <p className="request-error" role="alert">{formError}</p>}
          {copyStatus && <p className="request-success" role="status">{copyStatus}</p>}
          <button className="button-primary request-submit" type="submit">Prepare request</button>
        </form>

        {preparedMessage && (
          <section className="request-result" aria-live="polite">
            <h3>Your message is ready</h3>
            <p>Review and send it using your chosen contact app.</p>
            <textarea aria-label="Prepared request message" readOnly value={preparedMessage} rows="5" />
            <div className="request-result-actions">
              {whatsappUrl && <a className="contact-method whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faMessage} aria-hidden="true" /> Open WhatsApp <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" /></a>}
              {emailUrl && <a className="contact-method email" href={emailUrl}><FontAwesomeIcon icon={faEnvelope} aria-hidden="true" /> Open email</a>}
              <button className="button-secondary" type="button" onClick={copyMessage}><FontAwesomeIcon icon={faCopy} aria-hidden="true" /> Copy message</button>
            </div>
            {!whatsappUrl && !emailUrl && <p className="no-contact-note">No WhatsApp number or email is configured yet. You can copy this message and send it later.</p>}
          </section>
        )}
      </div>
    </dialog>
  )
}
