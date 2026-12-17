import { CARTRIDGES, MISSIONS, escapeHtml, formatScore } from './data.js';

export function renderCartsHtml(selectedId) {
  return CARTRIDGES.map((cart) => `
      <button class="cart" type="button" data-cart="${cart.id}" aria-current="${cart.id === selectedId ? 'true' : 'false'}">
        <span class="cart__num">${cart.num}</span>
        <span class="cart__body">
          <span class="cart__name">${escapeHtml(cart.name)}</span>
          <span class="cart__genre">${escapeHtml(cart.genre)}</span>
        </span>
        <span class="cart__state">${escapeHtml(cart.available ? 'JOUABLE' : cart.state)}</span>
      </button>
    `).join('');
}

export function renderDetailHtml(cart, { unlocked, allDone, highScore, isUnlocked, missionTitle }) {
  const record = highScore > 0 ? ` · RECORD ${formatScore(highScore)}` : '';
  let html = `
      <header class="detail__head">
        <p class="detail__kicker">CARTOUCHE ${cart.num} · ${escapeHtml(cart.genre)}</p>
        <div class="detail__title-row">
          <h2 class="detail__title">${escapeHtml(cart.name)}</h2>
          <span class="detail__state ${cart.available ? '' : 'detail__state--soon'}">${escapeHtml(cart.available ? 'DÉMO JOUABLE' : cart.state)}</span>
        </div>
        <p class="detail__pitch">${escapeHtml(cart.pitch)}</p>
      </header>
      <p class="detail__desc">${escapeHtml(cart.desc)}</p>
    `;

  if (cart.available) {
    html += `
        <div class="detail__missions">
          <div class="detail__subhead">
            <span>PROJETS À DÉBLOQUER</span>
            <span>${unlocked} / ${MISSIONS.length}</span>
          </div>
          <ul class="mission-list">
            ${MISSIONS.map((mission) => {
              const open = isUnlocked(mission.idx);
              const title = missionTitle(mission);
              const tag = mission.future ? 'Futur projet · en préparation' : mission.tag;
              const points = open ? (mission.future ? 'TEASER' : 'DÉBLOQUÉ') : `${mission.score} PTS`;
              return `
                <li class="mission ${open ? 'is-open' : ''} ${mission.future ? 'mission--future' : ''}">
                  <span class="mission__mark">${open ? '◆' : '◇'}</span>
                  <span class="mission__copy">
                    <strong>${escapeHtml(title)}</strong>
                    <small>${escapeHtml(tag)}</small>
                  </span>
                  <span class="mission__pts">${escapeHtml(points)}</span>
                </li>
              `;
            }).join('')}
          </ul>
        </div>
        <div class="detail__controls">
          <span>CONTRÔLES</span>
          <strong>${escapeHtml(cart.controls)}</strong>
          <span>·</span>
          <span>ESPACE / A</span>
          <strong>PULSE</strong>
        </div>
        <div class="detail__cta">
          <button class="arcade__cta ${allDone ? 'arcade__cta--pink' : ''}" type="button" data-start>
            ${allDone ? '▶ BATTRE LE RECORD' : '▶ INSÉRER UNE PIÈCE'}
          </button>
          <span class="detail__cta-note">${escapeHtml(cart.note)}${record}${allDone ? ' · tous les projets sont ouverts' : ''}</span>
        </div>
      `;
  } else {
    html += `
        <div class="detail__missions">
          <div class="detail__subhead">
            <span>CE QUI T'ATTEND</span>
            <span>EN ATELIER</span>
          </div>
          <ul class="mission-list">
            <li class="mission">
              <span class="mission__mark">◇</span>
              <span class="mission__copy">
                <strong>Nouvelle cartouche</strong>
                <small>${escapeHtml(cart.pitch)}</small>
              </span>
              <span class="mission__pts">BIENTÔT</span>
            </li>
            <li class="mission">
              <span class="mission__mark">◇</span>
              <span class="mission__copy">
                <strong>Projets à débloquer</strong>
                <small>Les missions de la borne, avec une nouvelle mécanique</small>
              </span>
              <span class="mission__pts">BIENTÔT</span>
            </li>
          </ul>
        </div>
        <div class="detail__cta">
          <button class="arcade__cta" type="button" disabled>CARTOUCHE EN ATELIER</button>
          <span class="detail__cta-note">Prochainement sur la borne</span>
        </div>
      `;
  }
  return html;
}
