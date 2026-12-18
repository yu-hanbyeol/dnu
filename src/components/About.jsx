import { stats } from '../data.js'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <div>
          <p className="eyebrow">About</p>
          <h2 className="section__title">
            광고대행사와 디자인 에이전시에서
            <br />
            13년, 이제 직접 만듭니다.
          </h2>
        </div>
        <div className="about__body">
          <p>
            대기업 행사·콘서트·팝업부터 공공·금융·교육·제약 분야의 키비주얼과 웹디자인까지.
            팀장으로 일정과 퀄리티를 책임지던 경험을 그대로 가져와, 한 사람이 처음부터 끝까지
            책임지는 스튜디오를 운영합니다.
          </p>
          <ul className="stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>
                  {s.value}
                  <span>{s.unit}</span>
                </strong>
                <p>{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
