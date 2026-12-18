import { useState } from 'react'
import { contact, site } from '../data.js'
import { Arrow } from './Marks.jsx'

export default function Contact() {
  const [feedback, setFeedback] = useState('')
  const [manualCopy, setManualCopy] = useState('')

  function compose(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = `[프로젝트 문의] ${form.get('type')} · ${form.get('name').trim()}`
    const body = [
      `이름 / 회사명　${form.get('name').trim()}`,
      `이메일　${form.get('email').trim()}`,
      `프로젝트　${form.get('type')}`,
      '',
      form.get('message').trim(),
    ].join('\r\n')

    if (event.nativeEvent.submitter?.value === 'copy') {
      copyDraft(`${subject}\r\n\r\n${body}`)
      return
    }
    setFeedback('메일 앱에서 전송을 마무리해 주세요. 앱이 열리지 않으면 문의 내용을 복사해 주세요.')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  async function copyDraft(draft) {
    try {
      await navigator.clipboard.writeText(draft)
      setManualCopy('')
      setFeedback(`문의 내용을 복사했습니다. ${site.email}로 보내 주세요.`)
    } catch {
      setManualCopy(draft)
      setFeedback('아래 내용을 선택해 복사해 주세요.')
    }
  }

  return (
    <section className="wrap section split contact" id="contact" aria-labelledby="contact-title">
      <div>
        <h2 className="section-title" id="contact-title">Contact</h2>
        <h3>{contact.title}</h3>
        <p>{contact.note}</p>
        <a className="contact__mail" href={`mailto:${site.email}`}>{site.email}<Arrow /></a>
      </div>
      <form onSubmit={compose} onChange={() => { setFeedback(''); setManualCopy('') }}>
        <fieldset>
          <legend>프로젝트 분야</legend>
          <div className="types">
            {contact.types.map((type, index) => (
              <label key={type}>
                <input type="radio" name="type" value={type} defaultChecked={index === 0} />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="form__row">
          <label>이름 / 회사명
            <input name="name" autoComplete="name" maxLength={60} pattern=".*\S.*" required
              title="이름이나 회사명을 입력해 주세요." placeholder="홍길동 / 디앤유" />
          </label>
          <label>이메일
            <input type="email" name="email" autoComplete="email" maxLength={120} required placeholder="name@company.com" />
          </label>
        </div>
        <label>프로젝트 내용
          <textarea name="message" rows="4" maxLength={1200} required
            onInput={(event) => event.target.setCustomValidity(event.target.value.trim() ? '' : '프로젝트 내용을 입력해 주세요.')}
            placeholder="필요한 작업, 예상 일정과 예산을 적어 주세요." />
        </label>
        <div className="form__actions">
          <button className="pill" type="submit" value="email">메일 앱에서 작성 <Arrow /></button>
          <button className="copy" type="submit" value="copy">문의 내용 복사</button>
        </div>
        <p className="feedback" role="status">{feedback}</p>
        {manualCopy && (
          <textarea readOnly value={manualCopy} aria-label="복사할 문의 내용" onFocus={(event) => event.target.select()} />
        )}
      </form>
    </section>
  )
}
