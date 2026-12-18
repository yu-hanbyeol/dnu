export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <p className="eyebrow">Graphic Design Studio · Seoul</p>
        <h1 className="hero__title">
          보이는 것에서
          <br />
          <em>기억되는 것</em>으로.
        </h1>
        <p className="hero__lead">
          DNU는 키비주얼, 브랜딩, 웹디자인을 만드는 1인 디자인 스튜디오입니다.{" "}
          <br className="hide-mobile" />
          기획서 한 장을 사람들이 기억하는 장면으로 바꿉니다.
        </p>
        <div className="hero__actions">
          <a href="#works" className="btn">작업 보기</a>
          <a href="#contact" className="btn btn--ghost">문의하기 →</a>
        </div>
      </div>

      <div className="hero__shapes" aria-hidden="true">
        <span className="shape shape--circle" />
        <span className="shape shape--square" />
        <span className="shape shape--ring" />
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              Key Visual ✦ Branding ✦ Web Design ✦ Editorial ✦ Pop-up ✦ Event ✦&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
