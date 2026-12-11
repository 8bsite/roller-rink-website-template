import type { CSSProperties } from 'react';

/** lessons: course heading with a photo, then four steps rising like a staircase with week ranges and a join button (animation: scene:lessons) */
export default function Lessons() {
  return (
    <section id="lessons" className="l-grain" data-8b-section="lessons" aria-labelledby="lessons-title">
      <div className="l-wrap">
        <div className="ls-head">
          <div className="ls-head-text">
            <h2 className="m-text-3" id="lessons-title">Learn to skate in eight Wednesdays</h2>
            <p className="m-text-5">Groups of eight, ages six and up, $96 for the course with rental included. Every course climbs the same four steps.</p>
          </div>
          <figure className="m-frame ls-photo">
            <div className="m-frame__clip">
              <img src="https://images.unsplash.com/photo-1578057183197-423269e14014?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cm9sbGVyJTIwcmlua3xlbnwxfDB8fHwxNzkxMjk4OTMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=610&amp;q=60" alt="A skater lacing up teal quad skates at the edge of the floor" width="4752" height="3168" loading="lazy" />
            </div>
          </figure>
        </div>
        <div className="ls-floor">
          <ol className="ls-steps" data-8b-items=":scope > li" data-8b-fixed="4">
            <li className="ls-step m-surface" style={{ '--ls-n': "1" } as CSSProperties}>
              <span className="ls-ring">1</span>
              <h3 className="m-text-6">Stand, then fall</h3>
              <p className="m-text">We teach the safe fall first, so the floor stops being scary.</p>
              <p className="m-text-4">Weeks 1–2</p>
            </li>
            <li className="ls-step m-surface-2" style={{ '--ls-n': "2" } as CSSProperties}>
              <span className="ls-ring">2</span>
              <h3 className="m-text-6">Glide</h3>
              <p className="m-text">Push, roll, recover. Long strides down the straight.</p>
              <p className="m-text-4">Weeks 3–4</p>
            </li>
            <li className="ls-step m-surface-3" style={{ '--ls-n': "3" } as CSSProperties}>
              <span className="ls-ring">3</span>
              <h3 className="m-text-6">Stop</h3>
              <p className="m-text">The toe stop, then the T-stop. Brakes before speed.</p>
              <p className="m-text-4">Weeks 5–6</p>
            </li>
            <li className="ls-step m-surface-5" style={{ '--ls-n': "4" } as CSSProperties}>
              <span className="ls-ring">4</span>
              <h3 className="m-text-6">Turn and cross over</h3>
              <p className="m-text">Lean into the curve and step over. That is a full lap.</p>
              <p className="m-text-4">Weeks 7–8</p>
            </li>
          </ol>
        </div>
        {" "}
        <span className="m-stripes ls-base" aria-hidden="true" />
        {" "}
        <div className="ls-foot">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Join the next course</span>
          </a>
          {" "}
          <p className="m-text">Next course starts Wednesday 3 June. Coaches answer questions at every session.</p>
        </div>
      </div>
    </section>
  );
}
