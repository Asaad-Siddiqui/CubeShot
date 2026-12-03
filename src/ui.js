import { CLASSES, WEAPONS, MODES, MAPS, REGIONS, getClass, getWeaponByIndex } from '../shared/game.js';

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function keyCodeLabel(code) {
  const map = {
    1: 'LMB',
    3: 'RMB',
    8: 'BACKSPACE',
    9: 'TAB',
    13: 'ENTER',
    16: 'SHIFT',
    17: 'CTRL',
    18: 'ALT',
    27: 'ESC',
    32: 'SPACE',
    37: 'LEFT',
    38: 'UP',
    39: 'RIGHT',
    40: 'DOWN',
  };
  if (map[code]) return map[code];
  if (code >= 48 && code <= 90) return String.fromCharCode(code);
  return `KEY ${code}`;
}

export function shellMarkup(state) {
  const mapObj = MAPS.find((m) => m.id === state.mapId) || MAPS[0];
  const modeObj = MODES.find((m) => m.id === state.mode) || MODES[0];

  return `
    <menu-interface id="menu-ui">
      <div class="topLeft">
        <button class="top-link" data-modal="about">About Game</button>
        <button class="top-link" data-modal="faq">FAQ</button>
        <button class="top-link" data-modal="terms">Terms of Service</button>
        <button class="top-link" data-modal="privacy">Privacy Policy</button>
      </div>

      <logo-entry>
        <img class="logo" src="/img/cubeshot.png" alt="CubeShot.io" />
      </logo-entry>

      <menu-tools>
        <menu-tool id="btn-sound" title="Toggle Sound">
          <i class="fa-solid ${state.settings.sound.enabled ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>
        </menu-tool>
        <menu-tool id="btn-settings" title="Settings">
          <i class="fa-solid fa-gear"></i>
        </menu-tool>
      </menu-tools>

      <menu-tools-holder>
        <guide-holder id="btn-guide" role="button" tabindex="0">
          <img src="/textures/classes/icon_0.png" alt="" />
          <div><span>How to Play</span></div>
        </guide-holder>
        <streams-holder>
          <span class="twitchText"><i class="fa-brands fa-twitch"></i> CubeShot</span>
          <span class="streamText" id="online-status">Connecting...</span>
        </streams-holder>
      </menu-tools-holder>

      <menu-instructions id="click-to-play" role="button" tabindex="0">
        <span class="text">Click to play</span>
      </menu-instructions>

      <menu-entry>
        <username-input>
          <input id="username" maxlength="14" placeholder="Username" value="${esc(state.profile?.name || '')}" />
        </username-input>
        <menu-options>
          <side-item id="btn-classes" role="button" tabindex="0"><span class="text">Classes</span></side-item>
          <side-item id="btn-account" role="button" tabindex="0"><span class="text">Account</span></side-item>
          <side-item id="btn-servers" role="button" tabindex="0"><span class="text">Servers</span></side-item>
        </menu-options>
      </menu-entry>

      <map-info id="map-info" title="Switch Server / Map">
        <span class="name" id="menu-map-name">${esc(mapObj.name)}</span>
        <span id="menu-room-name"></span>
        <span class="mode" id="menu-mode-name">${esc(modeObj.name)}</span>
      </map-info>
    </menu-interface>

    <game-interface id="hud" class="hidden">
      <game-time>
        <i class="fa-solid fa-clock clock"></i>
        <span id="hud-time">05:00</span>
      </game-time>

      <game-stats id="hud-stats" data-visible="${state.settings.stats.fps || state.settings.stats.ping}">
        <stat-item id="stat-fps" data-visible="${state.settings.stats.fps}">
          <span id="hud-fps">60 FPS</span>
        </stat-item>
        <stat-item id="stat-ping" data-visible="${state.settings.stats.ping}">
          <i class="fa-solid fa-wifi"></i>
          <span id="hud-ping">0 ms</span>
        </stat-item>
      </game-stats>

      <div id="tdm-banner" class="tdm-banner hidden">
        <span class="red" id="tdm-red">RED 0</span>
        <span>:</span>
        <span class="blue" id="tdm-blue">0 BLUE</span>
      </div>

      <player-kills>
        <i class="fa-solid fa-skull"></i>
        <span id="hud-kills">0</span>
      </player-kills>

      <feed-entry id="killfeed"></feed-entry>

      <div class="health-hud-wrap">
        <player-health id="hud-health-bar" data-low="false" style="--value: 100%">
          <div class="indicator"></div>
          <span class="value" id="hud-health">100</span>
        </player-health>
      </div>

      <player-weapon-display id="hud-weapons"></player-weapon-display>

      <player-ammo>
        <img src="/assets/bullet.b4deaf66.png" alt="Ammo" />
        <span id="hud-ammo">30</span>
        <span class="clip" id="hud-max-ammo">/ 30</span>
      </player-ammo>

      <div class="crosshair" id="crosshair">
        <span class="bar top"></span>
        <span class="bar bottom"></span>
        <span class="bar left"></span>
        <span class="bar right"></span>
      </div>

      <recticle-entry id="scope" data-active="false">
        <div class="top"></div>
        <div class="bottom"></div>
        <div class="left"></div>
        <div class="right"></div>
        <img src="/assets/scope.274a7fe8.png" alt="Scope" />
      </recticle-entry>

      <hitmarker-entry id="hitmarker" data-active="false">
        <img src="/textures/hitmarker.png" alt="Hitmarker" />
      </hitmarker-entry>

      <blood-display id="blood" aria-hidden="true">
        <img src="/img/blood.png" alt="" />
      </blood-display>

      <reward-entry id="rewards" class="hidden"></reward-entry>
      <div id="damage-layer"></div>
      <div id="respawn-banner" class="respawn-banner hidden">Returning to lobby...</div>
      <leaderboard-entry id="scoreboard" data-open="false"></leaderboard-entry>
      <endboard-entry id="endboard" class="hidden"></endboard-entry>
    </game-interface>

    <chat-entry id="chat-box">
      <chat-list id="chat-messages"></chat-list>
      <input id="chat-input" maxlength="70" placeholder="Press Enter to chat..." />
    </chat-entry>

    <div id="touch-controls" class="touch-controls hidden">
      <div id="touch-look"></div>
      <div id="joystick"><div id="joystick-knob"></div></div>
      <button class="touch-btn" id="touch-fire" type="button">FIRE</button>
      <button class="touch-btn" id="touch-jump" type="button">JUMP</button>
      <button class="touch-btn" id="touch-reload" type="button">R</button>
    </div>

    <div id="pause-screen" class="pause-overlay hidden">
      <h2>PAUSED</h2>
      <div class="pause-actions">
        <button class="cs-btn primary" id="btn-resume">Click to resume</button>
        <button class="cs-btn" data-pause-modal="classes">Classes</button>
        <button class="cs-btn" data-pause-modal="settings">Settings</button>
        <button class="cs-btn" data-pause-modal="servers">Servers</button>
        <button class="cs-btn" id="btn-leave">Leave Match</button>
      </div>
    </div>

    <modal-entry id="modal" class="hidden">
      <modal-container role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <modal-title>
          <span class="text" id="modal-title">Modal</span>
          <header-events id="modal-header-extra"></header-events>
          <button class="modal-close-btn" id="modal-close" aria-label="Close dialog">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </modal-title>
        <modal-content id="modal-content"></modal-content>
      </modal-container>
    </modal-entry>
  `;
}

export function classesModalMarkup(state) {
  const cls = getClass(state.classId);
  const primary = getWeaponByIndex(cls.loadout[0]);
  const secondary = cls.loadout[1] != null ? getWeaponByIndex(cls.loadout[1]) : null;
  return `
    <loadout-entry>
      <property-entry><strong>Class</strong><span class="anchor">${esc(cls.name)}</span></property-entry>
      <property-entry><strong>Primary</strong><span>${esc(primary.name)}</span></property-entry>
      ${secondary ? `<property-entry><strong>Secondary</strong><span>${esc(secondary.name)}</span></property-entry>` : ''}
    </loadout-entry>
    <classes-entry>
      ${CLASSES.map((c) => {
        const wNames = c.loadout.map((idx) => getWeaponByIndex(idx).name).join(' / ');
        const active = c.id === cls.id;
        return `
          <class-entry data-class="${c.id}" data-active="${active}">
            <div class="icon"><img src="/textures/classes/${c.icon}.png" alt="${esc(c.name)}" /></div>
            <class-meta>
              <strong>${esc(c.name)}</strong>
              <span>${c.health} HP · ${wNames}</span>
            </class-meta>
            <i class="fa-solid fa-circle-play play" title="Select ${esc(c.name)}"></i>
          </class-entry>
        `;
      }).join('')}
    </classes-entry>
  `;
}

export function serverNavigationMarkup(section) {
  const nav = [['browse', 'Browse', 'fa-list'], ['code', 'Room Code', 'fa-key'], ['create', 'Create', 'fa-plus']]
    .map(([id, label, icon]) => `<button type="button" data-server-section="${id}" aria-pressed="${section === id}"><i class="fa-solid ${icon}" aria-hidden="true"></i> ${label}</button>`).join('');
  return `<nav class="room-nav" data-section="${section}" aria-label="Server browser">${nav}</nav>`;
}

export function serverPanelMarkup(rooms, filterMode, section) {
  let panel;
  if (section === 'create') {
    panel = `        <form id="create-room-form" class="cs-form-row room-form">
          <div class="room-form-heading">
            <h2>Create a room</h2>
            <p>Choose your arena. Set your rules.</p>
          </div>
          <label class="cs-field">Mode
            <select name="mode" class="cs-select">
              ${MODES.map((m) => `<option value="${m.id}">${esc(m.name)}</option>`).join('')}
            </select>
          </label>
          <label class="cs-field">Map
            <select name="map" class="cs-select">
              ${MAPS.map((m) => `<option value="${m.id}">${esc(m.name)}</option>`).join('')}
            </select>
          </label>
          <label class="cs-field">Region
            <select name="region" class="cs-select">
              ${REGIONS.map((r) => `<option value="${r.id}">${esc(r.name)}</option>`).join('')}
            </select>
          </label>
          <div class="room-options">
            <label class="room-option">
              <input type="checkbox" name="bots" class="cs-checkbox" />
              <span class="room-option-copy"><strong>Fill empty slots with bots</strong><span>Keep the action going with AI players.</span></span>
              <i class="fa-solid fa-crosshairs" aria-hidden="true"></i>
            </label>
            <label class="room-option">
              <input type="checkbox" name="private" class="cs-checkbox" />
              <span class="room-option-copy"><strong>Private room</strong><span>Only players with your code can join.</span></span>
              <i class="fa-solid fa-lock" aria-hidden="true"></i>
            </label>
          </div>
          <div class="room-form-footer">
            <span>Create your room, then click to play.</span>
            <button type="submit" class="cs-btn primary">Create Room <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
          </div>
        </form>
`;
  } else if (section === 'code') {
    panel = `<form id="join-room-form" class="cs-form-row room-form room-code-form">
          <div class="room-form-heading">
            <h2>Join your squad</h2>
            <p>Enter a room code to open its lobby.</p>
          </div>
          <label class="cs-field">Room Code
            <input name="code" class="cs-input" maxlength="8" placeholder="e.g. EU1FFA" autocomplete="off" autocapitalize="characters" spellcheck="false" required />
          </label>
          <button type="submit" class="cs-btn primary">Join Lobby <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
        </form>
`;
  } else {
    const filters = [['all', 'All modes'], ...MODES.map(m => [m.id, m.name])]
      .map(([id, name]) => `<button type="button" data-filter-mode="${id}" aria-pressed="${filterMode === id}">${esc(name)}</button>`).join('');
    const groups = REGIONS.map(region => {
      const list = rooms.filter(r => r.region === region.id && (filterMode === 'all' || r.mode === filterMode));
      if (!list.length) return '';
      return `<section class="room-region"><h3>${esc(region.name)}</h3><div class="room-grid">${list.map(r => `
        <article class="room-card">
          <div class="room-meta"><span>${esc(r.name)}</span><span aria-label="${r.humans} players out of ${r.maxPlayers}"><i class="fa-solid fa-user" aria-hidden="true"></i> ${r.humans}/${r.maxPlayers}</span></div>
          <strong>${esc(r.mapName)}</strong>
          <div class="room-actions"><span>${esc(r.modeName)}${r.bots ? ' · Bots' : ''}</span><button type="button" class="cs-btn" data-join="${esc(r.id)}" ${r.humans >= r.maxPlayers ? 'disabled' : ''}>${r.humans >= r.maxPlayers ? 'Full' : 'Join'}</button></div>
        </article>`).join('')}</div></section>`;
    }).join('');
    panel = `<div class="room-filters" aria-label="Filter by mode">${filters}</div>${groups || '<p>No rooms in this mode.</p>'}`;
  }
  return `<div class="room-panel">${panel}</div>`;
}

export function settingsModalMarkup(s) {
  const toggleRow = (label, path, checked) => `
    <option-root>
      <span>${esc(label)}</span>
      <switch-entry>
        <input type="checkbox" data-setting="${path}" ${checked ? 'checked' : ''} />
        <switch-slider></switch-slider>
      </switch-entry>
    </option-root>
  `;
  const rangeRow = (label, path, min, max, val) => `
    <option-root>
      <span>${esc(label)}</span>
      <div class="range">
        <input type="range" min="${min}" max="${max}" value="${val}" data-range="${path}" />
        <input type="number" min="${min}" max="${max}" value="${val}" data-number="${path}" />
      </div>
    </option-root>
  `;
  const keyRows = [
    ['Forward', 'forward'],
    ['Backward', 'backward'],
    ['Left', 'left'],
    ['Right', 'right'],
    ['Jump', 'jump'],
    ['Crouch', 'crouch'],
    ['Reload', 'reload'],
    ['Next Weapon', 'swap_u'],
    ['Prev Weapon', 'swap_d'],
    ['Chat', 'chat'],
    ['Menu / Pause', 'menu'],
  ];

  return `
    <group-entry data-open="true">
      <button type="button" class="title" data-accordion aria-expanded="true"><i class="fa-solid fa-display"></i><span class="text">UI</span><i class="fa-solid fa-angle-down arrow"></i></button>
      <div class="settings-fold"><div class="settings-clip"><group-content>
        ${toggleRow('FPS Stats', 'stats.fps', s.stats.fps)}
        ${toggleRow('Ping Stats', 'stats.ping', s.stats.ping)}
        ${toggleRow('Crosshair', 'crosshair.enabled', s.crosshair.enabled)}
      </group-content></div></div>
    </group-entry>

    <group-entry data-open="true">
      <button type="button" class="title" data-accordion aria-expanded="true"><i class="fa-solid fa-gamepad"></i><span class="text">Gameplay</span><i class="fa-solid fa-angle-down arrow"></i></button>
      <div class="settings-fold"><div class="settings-clip"><group-content>
        ${rangeRow('Sensitivity', 'sensitivity.value', 10, 500, s.sensitivity.value)}
        ${toggleRow('Invert Y-Axis', 'invert.y', s.invert.y)}
      </group-content></div></div>
    </group-entry>

    <group-entry data-open="false">
      <button type="button" class="title" data-accordion aria-expanded="false"><i class="fa-solid fa-palette"></i><span class="text">Graphics</span><i class="fa-solid fa-angle-down arrow"></i></button>
      <div class="settings-fold" inert><div class="settings-clip"><group-content>
        ${toggleRow('Enable Shadow', 'shadows.enabled', s.shadows.enabled)}
        ${toggleRow('Particles', 'particles.enabled', s.particles.enabled)}
        ${toggleRow('Show Weapons', 'weapons.enabled', s.weapons.enabled)}
        ${rangeRow('Resolution', 'resolution.value', 30, 200, s.resolution.value)}
        ${rangeRow('Field of view', 'camera.fov', 30, 150, s.camera.fov)}
      </group-content></div></div>
    </group-entry>

    <group-entry data-open="false">
      <button type="button" class="title" data-accordion aria-expanded="false"><i class="fa-solid fa-music"></i><span class="text">Sound</span><i class="fa-solid fa-angle-down arrow"></i></button>
      <div class="settings-fold" inert><div class="settings-clip"><group-content>
        ${toggleRow('Sound Enabled', 'sound.enabled', s.sound.enabled)}
        ${rangeRow('Master Volume', 'sound.volume', 0, 100, s.sound.volume)}
        ${rangeRow('Ambiance Volume', 'sound.ambiance_volume', 0, 100, s.sound.ambiance_volume)}
        ${rangeRow('Shoot Volume', 'sound.shoot_volume', 0, 100, s.sound.shoot_volume)}
        ${rangeRow('Reload Volume', 'sound.reload_volume', 0, 100, s.sound.reload_volume)}
      </group-content></div></div>
    </group-entry>

    <group-entry data-open="false">
      <button type="button" class="title" data-accordion aria-expanded="false"><i class="fa-solid fa-keyboard"></i><span class="text">Keybind</span><i class="fa-solid fa-angle-down arrow"></i></button>
      <div class="settings-fold" inert><div class="settings-clip"><group-content>
        ${keyRows
          .map(
            ([label, key]) => `
          <option-root>
            <span>${esc(label)}</span>
            <keybind-entry>
              <input readonly value="${esc(keyCodeLabel(s.keybind[key]))}" data-keybind="${key}" title="Click and press a key" />
            </keybind-entry>
          </option-root>
        `,
          )
          .join('')}
      </group-content></div></div>
    </group-entry>
  `;
}

export function accountModalMarkup(profile, leaders = []) {
  const p = profile || { name: 'Guest', kills: 0, deaths: 0, wins: 0, matches: 0, xp: 0, level: 1 };
  return `
    <div class="cs-stat-grid">
      <div class="cs-stat-box"><strong>${p.level || 1}</strong><span>Level (${p.xp || 0} XP)</span></div>
      <div class="cs-stat-box"><strong>${p.kills || 0}</strong><span>Kills</span></div>
      <div class="cs-stat-box"><strong>${p.wins || 0}</strong><span>Wins</span></div>
      <div class="cs-stat-box"><strong>${p.matches || 0}</strong><span>Matches</span></div>
    </div>
    ${
      p.registered
        ? `<div class="cs-panel" style="flex-direction:row;align-items:center;justify-content:space-between;">
             <span>Signed in as <strong>${esc(p.name)}</strong></span>
             <button type="button" class="cs-btn" id="btn-logout">Sign Out</button>
           </div>`
        : `<div class="cs-cards-2">
             <form id="register-form" class="cs-panel">
               <h3>Create Account</h3>
               <label class="cs-field">Username<input name="username" class="cs-input" minlength="3" maxlength="20" required /></label>
               <label class="cs-field">Password<input name="password" type="password" class="cs-input" minlength="8" required /></label>
               <button type="submit" class="cs-btn primary">Create Account</button>
             </form>
             <form id="login-form" class="cs-panel">
               <h3>Sign In</h3>
               <label class="cs-field">Username<input name="username" class="cs-input" required /></label>
               <label class="cs-field">Password<input name="password" type="password" class="cs-input" required /></label>
               <button type="submit" class="cs-btn">Sign In</button>
             </form>
           </div>`
    }
    <div class="cs-panel">
      <h3>Global Leaderboard</h3>
      <table style="width:100%;border-collapse:collapse;font-size:20px;">
        <tr style="color:#888;text-align:left;"><th>Player</th><th>XP</th><th>Kills</th><th>Wins</th></tr>
        ${
          leaders.length
            ? leaders.slice(0, 10).map((l, idx) => `<tr><td>#${idx + 1} ${esc(l.name)}</td><td>${l.xp}</td><td>${l.kills}</td><td>${l.wins}</td></tr>`).join('')
            : '<tr><td colspan="4" style="color:#777;">Play a match to appear on the leaderboard.</td></tr>'
        }
      </table>
    </div>
  `;
}

export function guideModalMarkup() {
  return `<faqHolder>
    <p>Press WASD to move, Shift to crouch, and Space to jump. Look around by moving the mouse cursor. Press RMB to aim down sights, and LMB to attack.</p>
    <p>Switch between different guns by turning the scrolling wheel or pushing Q and E. Experiment with the available loadouts to determine the most rewarding play-style.</p>
    <p>Sniper rifles are super powerful, but tricky to use at a short distance.</p>
    <p>Shotguns, on the other hand, are indispensable in close quarters. Mastering multiple armaments grants an advantage in a wide variety of scenarios.</p>
    <p>Return to the golden era of legendary multiplayer franchises and relive the glory days. Run CubeShot for free in a regular browser window without downloading any extra files.</p>
  </faqHolder>`;
}

export function aboutModalMarkup() {
  return `<aboutHolder>
    <p>CubeShot is an objective-based 3D first person shooter. On this awesome first person shooter game every match is an intense unique experience. Best IO game you can play it on browser, no download, and free!</p>
    <h4>To make the experience cohesive and well-rounded, the developers implemented the following features:</h4>
    <ul>
      <li>2 separate modes for free-for-all and team deathmatch</li>
      <li>6 soldier classes, each wielding a specialized set of deadly weapons</li>
      <li>Satisfying gunplay and character mobility</li>
      <li>Responsive controls that fans of Krunker and similar projects are already familiar with</li>
      <li>Crisp 3D visuals with a distinctive blocky style</li>
      <li>Top-notch map design that incorporates plenty of interesting locations</li>
    </ul>
  </aboutHolder>`;
}

export function faqModalMarkup() {
  return `<faqHolder>
    <h2>Lag! What should I do?</h2>
    <p>If your shots are delayed, or players are bouncing around all over the place, try closing other tabs, trying a closer server region, or checking your ping readout in the upper-left corner.</p>
    <h2>My frame rate is low. Now what?</h2>
    <p>Open Settings and lower Resolution or disable Shadows and Particles to improve FPS.</p>
    <h2>Are you going to add more (guns/maps/modes)?</h2>
    <p>CubeShot features 6 specialized classes, 7 authentic weapons, and classic arena maps (CubeTown & Temple) across FFA and TDM modes.</p>
  </faqHolder>`;
}

export function legalModalMarkup(kind) {
  if (kind === 'terms') {
    return `<faqHolder><p>By accessing CubeShot.io you agree to play fairly without automated cheating tools, respect other players in chat, and enjoy browser-based multiplayer combat responsibly.</p></faqHolder>`;
  }
  return `<faqHolder><p>CubeShot.io stores your local preferences (settings, keybinds, guest/account session token) locally and saves gameplay statistics (kills, wins, XP) only for your profile.</p></faqHolder>`;
}

export function scoreboardMarkup(state, players) {
  const sorted = [...players].sort((a, b) => b.score - a.score || b.kills - a.kills);
  return `
    <table>
      <tr><td>Username</td><td>Score</td><td>Kills</td><td>Deaths</td></tr>
      ${sorted
        .map((p) => {
          const isMe = state.self && p.id === state.self.id;
          const isTeammate = !isMe && state.mode === 'tdm' && state.self && p.team === state.self.team;
          return `
            <tr>
              <td><span class="text" data-me="${isMe}" data-teamate="${isTeammate}">${esc(p.name)}</span></td>
              <td>${p.score}</td>
              <td>${p.kills}</td>
              <td>${p.deaths}</td>
            </tr>
          `;
        })
        .join('')}
    </table>
  `;
}

export function endboardMarkup(endData, countdownSec) {
  const podium = endData.standings.slice(0, 3);
  return `
    <game-status-text data-victory="${!!endData.won}">
      <span class="text">${endData.won ? 'VICTORY' : 'DEFEAT'}</span>
      <span class="timerText">Next round in ${countdownSec}s</span>
    </game-status-text>
    <player-list>
      ${podium
        .map((p, idx) => {
          const cls = getClass(p.classId ?? p.classIndex ?? 0);
          return `
            <player-entry data-rank="${idx}">
              <img src="/textures/classes/${cls.icon}.png" alt="${esc(cls.name)}" />
              <strong>${esc(p.name)}</strong>
              <div>${p.score} PTS</div>
              <div style="font-size:18px;color:#ccc;">${p.kills} K / ${p.deaths} D</div>
            </player-entry>
          `;
        })
        .join('')}
    </player-list>
  `;
}
