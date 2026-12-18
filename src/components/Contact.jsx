import { useState } from 'react'
import { contact, site } from '../data.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: contact.types[0], message: '' })
  const [sent, setSent] = useState(false)

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    // 샘플이라 실제로 전송하지 않습니다.
    // Formspree 연결 방법:
    //   1) formspree.io에서 폼을 만들고 ID(예: xyzabcd)를 받습니다.
    //   2) 아래 주석을 풀고 setSent(true) 앞에 넣습니다.
    // await fetch('https://formspree.io/f/xyzabcd', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    //   body: JSON.stringify(form),
    // })
    setSent(true)
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap grid">
        <h2 className="h2 col-head" id="contact-title">문의</h2>
        <div className="col-body">
          <p className="contact__title">{contact.title}</p>
          <a className="contact__mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <p className="contact__note">{contact.note}</p>

          {sent ? (
            <div className="sent" role="status">
              <p className="sent__title">문의를 보냈습니다.</p>
              <p>{form.email || '남겨 주신 이메일'}로 1영업일 안에 답장 드릴게요.</p>
              <button type="button" className="link-btn" onClick={() => setSent(false)}>
                새 문의 쓰기
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit}>
              <div className="form__row">
                <label className="field">
                  <span>이름</span>
                  <input required value={form.name} onChange={update('name')} autoComplete="name" />
                </label>
                <label className="field">
                  <span>이메일</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    autoComplete="email"
                  />
                </label>
              </div>
              <fieldset className="field">
                <legend>프로젝트 종류</legend>
                <div className="form__types">
                  {contact.types.map((t) => (
                    <button
                      type="button"
                      key={t}
                      aria-pressed={form.type === t}
                      className={`filter${form.type === t ? ' is-active' : ''}`}
                      onClick={() => setForm({ ...form, type: t })}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="field">
                <span>내용</span>
                <textarea
                  rows="4"
                  value={form.message}
                  onChange={update('message')}
                  placeholder="일정, 예산, 참고 자료를 적어 주세요."
                />
              </label>
              <button type="submit" className="submit">
                문의 보내기
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
