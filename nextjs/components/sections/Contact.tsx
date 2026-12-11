/** contact: address, phone and email, session hours, box office note, beside a drawn street map with a route to the rink (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="l-grain" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-grid l-wrap">
        <div className="ct-info">
          <h2 className="m-text-3" id="contact-title">Find the rink</h2>
          <p className="m-text-5">Two blocks south of the 14 bus stop at Larkspur and Third. Free parking behind the building after six.</p>
          <div className="ct-blocks">
            <div className="ct-block">
              <p className="m-text-4">Address</p>
              <p className="m-text">100 Example Avenue<br />Bellmont, OR 97000</p>
            </div>
            <div className="ct-block">
              <p className="m-text-4">Call or write</p>
              <p className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+15550000000">(555) 000-0000</a>
              </p>
              <p className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@spinway.example">hello@spinway.example</a>
              </p>
            </div>
            <div className="ct-block">
              <p className="m-text-4">Sessions</p>
              <dl className="ct-hours m-text">
                <dt>Tue</dt>
                <dd>8–11 pm</dd>
                <dt>Wed</dt>
                <dd>5–7 pm</dd>
                <dt>Fri</dt>
                <dd>8 pm–midnight</dd>
                <dt>Sat</dt>
                <dd>1–4 pm</dd>
                <dt>Sun</dt>
                <dd>11 am–2 pm</dd>
              </dl>
            </div>
            <div className="ct-block">
              <p className="m-text-4">Box office</p>
              <p className="m-text">Opens thirty minutes before each session. Closed Mondays and from 4 to 18 August.</p>
            </div>
          </div>
        </div>
        <div className="ct-map">
          <svg viewBox="0 0 600 600" role="img" aria-labelledby="ct-map-title">
            {" "}
            <title id="ct-map-title">Map: from the bus stop at Larkspur and Third, two blocks south to the rink</title>
            {" "}
            <g className="ct-zoom">
              {" "}
              <path className="ct-street" d="M0 120H600M0 300H600M0 470H600M150 0V600M450 0V600" />
              {" "}
              <path className="ct-street ct-street--main" d="M300 0V600M0 210H600" />
              {" "}
              <path className="ct-route-cream" d="M232 182V210H300V360" />
              {" "}
              <path className="ct-route-ink" d="M232 182V210H300V360" />
              {" "}
              <rect className="ct-stop" x="212" y="150" width="40" height="40" />
              {" "}
              <rect className="ct-rink-cream" x="190" y="380" width="250" height="150" rx="75" />
              {" "}
              <rect className="ct-rink-1" x="196" y="386" width="238" height="138" rx="69" />
              {" "}
              <rect className="ct-rink-2" x="208" y="398" width="214" height="114" rx="57" />
              {" "}
              <rect className="ct-rink-3" x="220" y="410" width="190" height="90" rx="45" />
              {" "}
              <text className="ct-label" x="60" y="140">Bus 14</text>
              {" "}
              <text className="ct-label" x="310" y="200">Larkspur Ave</text>
              {" "}
              <text className="ct-label ct-label--rink" x="265" y="466">Spinway</text>
              {" "}
            </g>
            {" "}
          </svg>
        </div>
      </div>
    </section>
  );
}
