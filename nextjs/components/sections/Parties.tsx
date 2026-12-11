/** parties: party heading with a photo, three slanted package panels with lists and prices, deposit note and button */
export default function Parties() {
  return (
    <section id="parties" className="l-grain" data-8b-section="parties" aria-labelledby="parties-title">
      <div className="l-wrap">
        <div className="pa-top">
          <div className="pa-head">
            <h2 className="m-text-3" id="parties-title">Your party, our floor</h2>
            <p className="m-text-5">Birthdays, office nights and the odd wedding. Every package comes with skates, a host and the floor swept before you arrive.</p>
          </div>
          <figure className="m-frame pa-photo" data-8b-motion="drift">
            <div className="m-frame__clip">
              <img src="https://images.unsplash.com/photo-1644566498425-4a42cb7c4dcd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGtpZHMlMjBiaXJ0aGRheSUyMHBhcnR5JTIwc2thdGluZ3xlbnwxfDB8fHwxNzkxMjk4OTU0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=610&amp;q=60" alt="Two girls laughing at a birthday party with balloons and a paper banner" width="6240" height="4160" loading="lazy" />
            </div>
          </figure>
        </div>
        <ul className="pa-panels" data-8b-items=":scope > li">
          <li className="pa-panel m-surface" data-8b-motion="slant" data-8b-enter="90%">
            <h3 className="m-text-6">The Lap</h3>
            <ul className="m-text">
              <li>Up to 10 skaters</li>
              <li>Two hours on a public session</li>
              <li>Party table, rental and a slice each</li>
            </ul>
            <p className="m-badge">$180</p>
          </li>
          <li className="pa-panel m-surface-2" data-8b-motion="slant" data-8b-enter="90%">
            <h3 className="m-text-6">The Disco</h3>
            <ul className="m-text">
              <li>Up to 20 skaters</li>
              <li>Two and a half hours, lights down</li>
              <li>A shout-out and one request from the booth</li>
            </ul>
            <p className="m-badge">$320</p>
          </li>
          <li className="pa-panel m-surface-3" data-8b-motion="slant" data-8b-enter="90%">
            <h3 className="m-text-6">The Whole Floor</h3>
            <ul className="m-text">
              <li>Private hire for up to 250</li>
              <li>Three hours, your playlist, our DJ</li>
              <li>Snack bar open just for you</li>
            </ul>
            <p className="m-badge">from $1,400</p>
          </li>
        </ul>
        <div className="pa-foot">
          <a data-8b-placeholder="email" className="m-btn" href="mailto:parties@spinway.example">
            <span className="m-btn__label">Ask for a date</span>
          </a>
          {" "}
          <p className="m-text">Weekend dates go about six weeks ahead. A $50 deposit holds the date.</p>
        </div>
      </div>
    </section>
  );
}
