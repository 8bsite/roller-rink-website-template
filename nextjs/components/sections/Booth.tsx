import BoothForm from '@/components/ui/BoothForm';

/** booth: booth story with a photo and a record request form, beside four record sleeves flipping like a crate (animation: scene:booth) */
export default function Booth() {
  return (
    <section id="booth" className="l-grain" data-8b-section="booth" aria-labelledby="booth-title">
      <div className="bo-grid l-wrap">
        <div className="bo-intro">
          <h2 className="m-text-3" id="booth-title">Records from the booth</h2>
          <p className="m-text-5">Friday nights are vinyl only. Dee Marlowe has run the booth since 1988 and keeps four crates under the counter, one for each era of the rink.</p>
          <figure className="m-frame bo-photo">
            <div className="m-frame__clip">
              <img src="https://images.unsplash.com/photo-1633379314499-d7e5a47c6ca7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGRqJTIwdHVybnRhYmxlJTIwdmlueWx8ZW58MXwwfHx8MTc5MTI5ODk1MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=610&amp;q=60" alt="A hand resting on a spinning record on a turntable in the booth" width="7952" height="5304" loading="lazy" />
            </div>
          </figure>
          <BoothForm />
        </div>
        <div className="bo-crates">
          <div className="bo-stage">
            <ol className="bo-stack" data-8b-items=":scope > li" data-8b-fixed="4">
              <li className="bo-sleeve m-surface">
                <span className="bo-rings" aria-hidden="true" />
                <h3 className="m-text-6">Crate one: 1976 to 1983</h3>
                <p className="m-text">Disco, Philly soul and roller boogie. The couples’ skate always comes from this crate.</p>
              </li>
              <li className="bo-sleeve m-surface-2">
                <span className="bo-rings" aria-hidden="true" />
                <h3 className="m-text-6">Crate two: the eighties</h3>
                <p className="m-text">Electro, freestyle and synth-pop. It plays when the lights go pink.</p>
              </li>
              <li className="bo-sleeve m-surface-3">
                <span className="bo-rings" aria-hidden="true" />
                <h3 className="m-text-6">Crate three: the nineties</h3>
                <p className="m-text">House and hip-hop for the inline summer and every summer after.</p>
              </li>
              <li className="bo-sleeve m-surface-5">
                <span className="bo-rings" aria-hidden="true" />
                <h3 className="m-text-6">Crate four: requests</h3>
                <p className="m-text">Anything you ask for, as long as it is on vinyl. Leave a card at the booth or send it from here.</p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
