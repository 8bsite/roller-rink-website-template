// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:sessions
  motionKit.scene('sessions', () => {
    const section = document.getElementById('sessions');
    const list = section.querySelector('.ss-list');
    const rows = [...list.querySelectorAll(':scope > .ss-row')];
    const gap = 6, margin = 6, angle = -58, clearance = 10;
    const stripeOf = row => {
      const along = [...row.querySelectorAll('.ss-day, .ss-time, .m-badge')];
      const top = Math.max(0, Math.min(...along.map(el => el.offsetTop)) - margin);
      const bottom = Math.min(row.offsetHeight, Math.max(...along.map(el => el.offsetTop + el.offsetHeight)) + margin);
      return { top, bottom };
    };
    const textNodes = [...section.querySelectorAll('.ss-head, .ss-foot')].flatMap(block => {
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, { acceptNode: node => node.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      return nodes;
    });
    const fit = stripes => {
      const parent = list.offsetParent || section;
      const box = parent.getBoundingClientRect();
      const cx = box.left + parent.clientLeft + list.offsetLeft + list.offsetWidth / 2;
      const cy = box.top + parent.clientTop + list.offsetTop + list.offsetHeight / 2;
      const length = rows[0].offsetWidth / 2;
      const width = (stripes.reduce((sum, s) => sum + s.bottom - s.top, 0) + gap * (rows.length - 1)) / 2;
      const rad = angle * Math.PI / 180, u = [Math.cos(rad), Math.sin(rad)], v = [-u[1], u[0]];
      const range = document.createRange();
      const lines = textNodes.flatMap(node => { range.selectNodeContents(node); return [...range.getClientRects()]; });
      const clear = scale => lines.every(r => {
        const dx = (r.left + r.right) / 2 - cx, dy = (r.top + r.bottom) / 2 - cy;
        const hx = r.width / 2 + clearance, hy = r.height / 2 + clearance, a = length * scale, b = width * scale;
        return Math.abs(dx) > hx + a * Math.abs(u[0]) + b * Math.abs(v[0])
          || Math.abs(dy) > hy + a * Math.abs(u[1]) + b * Math.abs(v[1])
          || Math.abs(dx * u[0] + dy * u[1]) > a + hx * Math.abs(u[0]) + hy * Math.abs(u[1])
          || Math.abs(dx * v[0] + dy * v[1]) > b + hx * Math.abs(v[0]) + hy * Math.abs(v[1]);
      });
      let scale = 1;
      while (scale > 0.4 && !clear(scale)) scale -= 0.02;
      return scale;
    };
    motionKit.measure(() => {
      const stripes = rows.map(stripeOf);
      const total = stripes.reduce((sum, s) => sum + s.bottom - s.top, 0) + gap * (rows.length - 1);
      let slot = list.clientHeight / 2 - total / 2;
      rows.forEach((row, i) => {
        const { top, bottom } = stripes[i];
        motionKit.set(row, { '--sessions-y': `${slot - (row.offsetTop + top)}px`, '--sessions-top': `${top}px`, '--sessions-bottom': `${row.offsetHeight - bottom}px` });
        slot += bottom - top + gap;
      });
      motionKit.set(list, { '--sessions-fit': fit(stripes) });
    });
  });

  // scene-script:seasons
  motionKit.scene('seasons', () => {
    const section = document.getElementById('seasons');
    const track = section.querySelector('.se-track');
    const viewport = section.querySelector('.se-viewport');
    motionKit.measure(() => motionKit.set(section, { '--se-run': `${Math.max(0, track.scrollWidth - viewport.clientWidth + parseFloat(getComputedStyle(viewport).paddingLeft) * 2)}px` }));
  });
}
