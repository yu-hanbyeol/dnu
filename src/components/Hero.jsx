import { hero, site } from '../data.js'

const year = new Date().getFullYear()

// 히어로는 인쇄 교정지처럼: 네 모서리 재단선과 레지스트레이션 마크.
function CropMarks() {
  return (
    <div className="crop" aria-hidden="true">
      <span className="crop__c crop__c--tl" />
      <span className="crop__c crop__c--tr" />
      <span className="crop__c crop__c--bl" />
      <span className="crop__c crop__c--br" />
      <svg className="reg reg--l" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="9" />
        <path d="M20 2v36M2 20h36" />
      </svg>
      <svg className="reg reg--r" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="9" />
        <path d="M20 2v36M2 20h36" />
      </svg>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__sheet">
        <CropMarks />

        <h1 className="hero__title" id="hero-title">
          {hero.title.map((line) => (
            <span key={line} className="hero__line">
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <div className="hero__foot">
          <p className="hero__lead">{hero.lead}</p>
          <a href={hero.cta.href} className="link-btn">
            {hero.cta.label}
          </a>
        </div>

        <p className="hero__slug" aria-hidden="true">
          <span>{site.name}</span>
          <span>{site.location}</span>
          <span>Proof {year}</span>
          <span className="swatches">
            <i style={{ background: '#00a0e9' }} />
            <i style={{ background: '#e4007f' }} />
            <i style={{ background: '#fff100' }} />
            <i style={{ background: '#000' }} />
          </span>
        </p>
      </div>
    </section>
  )
}
