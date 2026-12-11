/** faq: questions and answers in native details elements beside a heading with a stripe band */
export default function Faq() {
  return (
    <section id="faq" className="l-grain" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-grid l-wrap">
        <div className="fq-head">
          <h2 className="m-text-3" id="faq-title">Before your first lap</h2>
          {" "}
          <span className="m-stripes" aria-hidden="true" data-8b-motion="stripes" data-8b-enter="92%" />
          {" "}
          <p className="m-text-5">Still wondering? Call the counter during any session and someone will pick up between songs.</p>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          <details data-8b-motion="slant" data-8b-enter="90%">
            <summary>
              <span className="m-text-6">Do I need my own skates?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">No. Rental quads are included in every ticket. Your own quads or inline skates are welcome if the wheels are clean and the toe stops are not metal.</p>
          </details>
          <details data-8b-motion="slant" data-8b-enter="90%">
            <summary>
              <span className="m-text-6">Is there a minimum age?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Children of any age can skate with an adult on the floor. Lessons start at six, and Tuesday nights are eighteen and over.</p>
          </details>
          <details data-8b-motion="slant" data-8b-enter="90%">
            <summary>
              <span className="m-text-6">Do I have to wear a helmet?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Helmets are required for under-twelves and lent free at the counter. Wrist guards are a good idea for anyone on their first few sessions.</p>
          </details>
          <details data-8b-motion="slant" data-8b-enter="90%">
            <summary>
              <span className="m-text-6">Can I just watch?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Yes, the benches along the rail are free for anyone with a skater in the family. The snack bar is open to everyone.</p>
          </details>
          <details data-8b-motion="slant" data-8b-enter="90%">
            <summary>
              <span className="m-text-6">Can I pay at the door?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Always. Cash or card, no booking needed for public sessions. Courses and parties are booked ahead.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
