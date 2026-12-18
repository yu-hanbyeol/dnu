import { useState } from 'react'

const types = ['키비주얼', '브랜딩', '웹디자인', '편집·제작물', '기타']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: '키비주얼', message: '' })
  const [sent, setSent] = useState(false)

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    // 샘플이라 실제 전송은 하지 않습니다. Formspree·EmailJS 등을 연결하면 됩니다.
    setSent(true)
  }

  return (
    <section className="section section--accent" id="contact">
      <div className="container contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="section__title">
            함께 만들
            <br />
            프로젝트가 있나요?
          </h2>
          <p className="contact__note">
            간단한 내용만 남겨 주시면 1영업일 안에 답장 드릴게요.
            <br />
            hello@dnu.studio
          </p>
        </div>

        {sent ? (
          <div className="form form--done" role="status">
            <span className="form__check">✓</span>
            <h3>{form.name || '고객'}님, 문의가 접수됐어요.</h3>
            <p>{form.email}로 곧 연락드릴게요.</p>
            <button className="btn btn--ghost-dark" onClick={() => setSent(false)}>
              다시 작성하기
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit}>
            <label>
              이름
              <input required value={form.name} onChange={update('name')} placeholder="홍길동" />
            </label>
            <label>
              이메일
              <input
                required
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@company.com"
              />
            </label>
            <fieldset>
              <legend>프로젝트 종류</legend>
              <div className="form__types">
                {types.map((t) => (
                  <button
                    type="button"
                    key={t}
                    className={`chip chip--dark ${form.type === t ? 'is-active' : ''}`}
                    onClick={() => setForm({ ...form, type: t })}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>
            <label>
              내용
              <textarea
                rows="4"
                value={form.message}
                onChange={update('message')}
                placeholder="일정, 예산, 참고 자료 등을 자유롭게 적어 주세요."
              />
            </label>
            <button type="submit" className="btn btn--dark">문의 보내기</button>
          </form>
        )}
      </div>
    </section>
  )
}
