/** sessions: five weekly sessions as colour rows with day, name, note, time and price; ticket note and button (animation: scene:sessions) */
export default function Sessions() {
  return (
    <section id="sessions" className="l-grain" data-8b-section="sessions" aria-labelledby="sessions-title">
      <div className="ss-stage">
        <div className="ss-head l-wrap">
          <h2 className="m-text-3" id="sessions-title">Five sessions a week</h2>
          <p className="m-text">Skate rental is in every ticket. Bring your own quads and we will check the wheels and toe stops for free at the counter.</p>
        </div>
        <ol className="ss-list" data-8b-items=":scope > li" data-8b-fixed="5">
          <li className="ss-row m-surface">
            <p className="m-text-6 ss-day">Tuesday</p>
            <div className="ss-what">
              <h3 className="m-text-6">Adults Only</h3>
              <p className="m-text">Eighteen and over. Soul, funk and slow laps with the lights half down.</p>
            </div>
            <p className="m-text-4 ss-time">8–11 pm</p>
            <p className="m-badge">$14</p>
          </li>
          <li className="ss-row m-surface-2">
            <p className="m-text-6 ss-day">Wednesday</p>
            <div className="ss-what">
              <h3 className="m-text-6">Learn to Skate</h3>
              <p className="m-text">Coaches on the floor, cones out, nobody rushing you.</p>
            </div>
            <p className="m-text-4 ss-time">5–7 pm</p>
            <p className="m-badge">$12</p>
          </li>
          <li className="ss-row m-surface-3">
            <p className="m-text-6 ss-day">Friday</p>
            <div className="ss-what">
              <h3 className="m-text-6">Disco Night</h3>
              <p className="m-text">Mirror ball on, couples’ skate at ten, records all evening.</p>
            </div>
            <p className="m-text-4 ss-time">8 pm–midnight</p>
            <p className="m-badge">$16</p>
          </li>
          <li className="ss-row m-surface-4">
            <p className="m-text-6 ss-day">Saturday</p>
            <div className="ss-what">
              <h3 className="m-text-6">Matinee</h3>
              <p className="m-text">All ages and the busiest floor of the week. Come early for rental sizes.</p>
            </div>
            <p className="m-text-4 ss-time">1–4 pm</p>
            <p className="m-badge">$12</p>
          </li>
          <li className="ss-row m-surface-5">
            <p className="m-text-6 ss-day">Sunday</p>
            <div className="ss-what">
              <h3 className="m-text-6">Family Skate</h3>
              <p className="m-text">Under-sevens skate free with a paying adult. Walkers for first laps.</p>
            </div>
            <p className="m-text-4 ss-time">11 am–2 pm</p>
            <p className="m-badge">$10</p>
          </li>
        </ol>
        <div className="ss-foot">
          <p className="m-text">Tickets at the door, cash or card. Last entry an hour before close.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Plan your visit</span>
          </a>
        </div>
      </div>
    </section>
  );
}
