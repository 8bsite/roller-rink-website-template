import type { CSSProperties } from 'react';

/** skates: rental heading, wall photo, four wheel-colour size rows, a heap-of-skates photo and a pro shop price list */
export default function Skates() {
  return (
    <section id="skates" className="l-grain" data-8b-section="skates" aria-labelledby="skates-title">
      <div className="sk-grid l-wrap">
        <div className="sk-head">
          <h2 className="m-text-3" id="skates-title">Two hundred and forty pairs on the wall</h2>
          <p className="m-text-5">Rental quads in every size from kids’ 10 to adult 14, re-laced every week and re-wheeled every spring. The wheel colour tells the size at a glance.</p>
        </div>
        <figure className="m-frame sk-photo--wall" data-8b-motion="drift">
          <div className="m-frame__clip">
            <img src="https://images.unsplash.com/photo-1674247004472-1601a23df9c0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cm9sbGVyJTIwcmlua3xlbnwxfDB8fHwxNzkxMjk4OTMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=760&amp;q=60" alt="Rows of rental skates on numbered wooden shelves behind the counter" width="6188" height="4125" loading="lazy" />
          </div>
        </figure>
        <ul className="sk-sizes" data-8b-items=":scope > li">
          <li data-8b-motion="slant" data-8b-enter="90%">
            <span className="sk-wheel" style={{ '--sk-c': "var(--color-4)" } as CSSProperties} aria-hidden="true" />
            <p className="m-text-6">Yellow wheels</p>
            <p className="m-text-4">Kids 10–13</p>
          </li>
          <li data-8b-motion="slant" data-8b-enter="90%">
            <span className="sk-wheel" style={{ '--sk-c': "var(--color-5)" } as CSSProperties} aria-hidden="true" />
            <p className="m-text-6">Orange wheels</p>
            <p className="m-text-4">Adult 1–5</p>
          </li>
          <li data-8b-motion="slant" data-8b-enter="90%">
            <span className="sk-wheel" style={{ '--sk-c': "var(--color-6)" } as CSSProperties} aria-hidden="true" />
            <p className="m-text-6">Red wheels</p>
            <p className="m-text-4">Adult 6–10</p>
          </li>
          <li data-8b-motion="slant" data-8b-enter="90%">
            <span className="sk-wheel" style={{ '--sk-c': "var(--color-1)" } as CSSProperties} aria-hidden="true" />
            <p className="m-text-6">Teal wheels</p>
            <p className="m-text-4">Adult 11–14</p>
          </li>
        </ul>
        <figure className="m-frame sk-photo--pile" data-8b-motion="drift">
          <div className="m-frame__clip">
            <img src="https://images.unsplash.com/photo-1761089867735-abc1ce8e2eca?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cm9sbGVyJTIwcmlua3xlbnwxfDB8fHwxNzkxMjk4OTMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=610&amp;q=60" alt="A heap of colourful quad skates with bright wheels, laces and toe stops" width="6000" height="4000" loading="lazy" />
          </div>
        </figure>
        <div className="sk-shop">
          <h3 className="m-text-6">From the pro shop</h3>
          <ul data-8b-items=":scope > li">
            <li className="m-text">
              <span>Outdoor wheels, set of eight</span>
              <span>$64</span>
            </li>
            <li className="m-text">
              <span>Toe stops, pair</span>
              <span>$18</span>
            </li>
            <li className="m-text">
              <span>Bearings, set of sixteen</span>
              <span>$38</span>
            </li>
            <li className="m-text">
              <span>Laces, 72 inch</span>
              <span>$6</span>
            </li>
            <li className="m-text">
              <span>Wheel and bearing check</span>
              <span>Free</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
