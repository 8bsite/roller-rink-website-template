/** opening: first screen: two cut-corner photos beside the headline, a short story of the floor, two buttons and a link (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-screen op-screen--2 l-grain">
        <div className="op-photos">
          <figure className="m-frame op-photo op-photo--a">
            <div className="m-frame__clip">
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1593029352436-fc27ee1104d1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cm9sbGVyJTIwc2thdGVzfGVufDF8MXx8fDE3OTEyOTg5MzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="A skater gliding backwards across a dark rink under red lights, arms spread" width="4000" height="6000" />
            </div>
          </figure>
          <figure className="m-frame op-photo op-photo--b">
            <div className="m-frame__clip">
              <img src="https://images.unsplash.com/photo-1593029352324-5d8a5230d224?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cm9sbGVyJTIwcmlua3xlbnwxfDB8fHwxNzkxMjk4OTMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="The rink floor shining under ceiling lights, skaters circling past the snack bar" width="5371" height="3581" loading="lazy" />
            </div>
          </figure>
        </div>
        <div className="op-text">
          <h1 className="m-text-3" id="opening-title">Season fifty, same maple floor</h1>
          <p className="m-text-5">We laid sixteen hundred maple boards in the spring of 1976 and opened on the first warm Friday in May.</p>
          <p className="m-text">The mirror ball went up three years later. Since then the floor has been sanded forty-nine times, the snack bar has changed its fryer twice, and Friday nights have never once been called off for lack of skaters. This summer the doors open for the fiftieth time.</p>
          <div className="op-actions">
            <a className="m-btn" href="#sessions">
              <span className="m-btn__label">This week’s sessions</span>
            </a>
            <a className="m-btn-2" href="#parties">
              <span className="m-btn-2__label">Book a party</span>
            </a>
          </div>
          <p>
            <a className="m-link" href="#seasons">Fifty seasons, year by year</a>
          </p>
        </div>
      </div>
    </section>
  );
}
