import { useState } from 'react'
import { Arrow } from './Marks.jsx'

// 웹 프로젝트는 이미지와 라이브 타입을 조합해 화면을 보여 줍니다.
function Website({ layout, image }) {
  const finance = layout === 'finance'
  return (
    <span className={`site-art site-art--${layout}`} aria-hidden="true">
      <span className="site-art__page">
        <span className="site-art__nav">
          <b>{finance ? 'flow.' : 'Forma'}</b>
          <span>{finance ? 'Product　　　 About　　　 FAQ' : 'Courses　　　 Faculty　　　 About'}</span>
          <i>{finance ? 'Get the app' : 'Sign in'} <Arrow /></i>
        </span>
        <span className="site-art__body">
          {image}
          <span>
            <strong>{finance ? 'Money' : 'Learn by'}<br />{finance ? 'in motion.' : 'making.'}</strong>
            <em>{finance ? 'Download app' : 'Explore courses'} <Arrow direction="right" /></em>
          </span>
        </span>
      </span>
    </span>
  )
}

export default function Artwork({ work, priority = false, sizes = '100vw' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="art-fallback">{work.title}</span>

  const image = (
    <img src={work.image} alt={work.alt} style={{ '--focus': work.focus }}
      srcSet={work.smallImage ? `${work.smallImage} 960w, ${work.image} ${work.width}w` : undefined}
      sizes={work.smallImage ? sizes : undefined}
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'}
      draggable={false} onError={() => setFailed(true)} />
  )
  return work.layout
    ? <span role="img" aria-label={work.alt}><Website layout={work.layout} image={image} /></span>
    : image
}
