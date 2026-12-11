/** floor: a photo of worn skates beside a heading about the maple floor, a stripe band and three facts */
export default function Floor() {
  return (
    <section id="floor" className="l-grain" data-8b-section="floor" aria-labelledby="floor-title">
      <div className="fl-grid l-wrap">
        <figure className="m-frame fl-photo" data-8b-motion="drift">
          <div className="m-frame__clip">
            <img src="https://images.unsplash.com/photo-1636504423407-e8d34a803a85?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHZpbnRhZ2UlMjByb2xsZXIlMjBza2F0aW5nfGVufDF8MHx8fDE3OTEyOTg5NTJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" alt="Two pairs of worn white quad skates standing on old wooden boards" width="3000" height="2002" loading="lazy" />
          </div>
        </figure>
        <div className="fl-text">
          <h2 className="m-text-3" id="floor-title">Sixteen hundred boards of hard maple</h2>
          {" "}
          <span className="m-stripes" aria-hidden="true" data-8b-motion="stripes" data-8b-enter="92%" />
          {" "}
          <p className="m-text-5">The floor is the rink. Ours is northern hard maple, tongue and groove, laid over a sprung timber frame so your knees forgive the falls.</p>
          <ul className="fl-facts" data-8b-items=":scope > li">
            <li data-8b-motion="slant" data-8b-enter="90%">
              <h3 className="m-text-6">Sprung, not slab</h3>
              <p className="m-text">Timber joists under every board give a softer landing than concrete.</p>
            </li>
            <li data-8b-motion="slant" data-8b-enter="90%">
              <h3 className="m-text-6">Sealed every August</h3>
              <p className="m-text">We close from 4 to 18 August, sand it back and lay seven coats.</p>
            </li>
            <li data-8b-motion="slant" data-8b-enter="90%">
              <h3 className="m-text-6">Skates only past the rail</h3>
              <p className="m-text">No street shoes on the maple, ever. Socks are fine for birthday photos.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
