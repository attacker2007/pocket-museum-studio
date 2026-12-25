/* Original vector illustrations for the starter collection. */
const MuseumArt = (() => {
  const shapes = {
    vase: id => `<defs><clipPath id="${id}v"><path d="M126 38 Q150 44 174 38 L170 63 Q170 70 188 85 C221 115 198 149 150 150 C102 149 79 115 112 85 Q130 70 130 63Z"/></clipPath></defs>
      <path d="M126 38 Q150 44 174 38 L170 63 Q170 70 188 85 C221 115 198 149 150 150 C102 149 79 115 112 85 Q130 70 130 63Z" fill="#cc6746" stroke="#663b34" stroke-width="2.5"/>
      <g clip-path="url(#${id}v)" fill="none" stroke="#f8d7a0" stroke-width="4">${Array.from({length:9},(_,i)=>`<path d="M88 ${51+i*12} Q108 ${36+i*12} 128 ${51+i*12} T168 ${51+i*12} T208 ${51+i*12} T228 ${51+i*12}"/>`).join('')}</g>
      <ellipse cx="150" cy="38" rx="24" ry="5.5" fill="#773b31" stroke="#f3b280" stroke-width="2"/>
      <path d="M123 147 Q150 153 177 147 L174 154 Q150 159 126 154Z" fill="#8e4735"/>
      <path d="M116 86 Q101 109 111 122" stroke="#ffe0af" stroke-width="3" opacity=".65" fill="none" stroke-linecap="round"/> `,
    camera: () => `<path d="M98 68 L117 68 125 54 158 54 166 68 198 68 Q205 68 205 76 L205 130 Q205 137 197 137 H96 Q89 137 89 130 V76 Q89 68 98 68Z" fill="#465763" stroke="#26333e" stroke-width="3"/>
      <path d="M90 91 H204 V123 H90Z" fill="#83949b"/><rect x="96" y="74" width="18" height="9" rx="2" fill="#e8d4a6"/>
      <circle cx="151" cy="105" r="28" fill="#303d46" stroke="#a9b8b5" stroke-width="4"/><circle cx="151" cy="105" r="19" fill="#78979b" stroke="#26333e" stroke-width="3"/><circle cx="151" cy="105" r="11" fill="#344e5a"/><path d="M140 101 Q144 92 151 93" stroke="#c4e2d5" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M174 65 H187 V70 H174Z" fill="#ad7254"/>`,
    shell: () => `<path d="M148 147 C125 143 91 130 79 109 Q70 94 84 85 Q83 72 98 70 Q103 57 117 61 Q130 48 143 58 Q158 48 171 60 Q187 55 193 69 Q210 69 213 83 Q229 92 215 110 C197 133 174 143 148 147Z" fill="#e3a78b" stroke="#945c53" stroke-width="2.5"/>
      <g stroke="#b87966" fill="none" stroke-width="2.4" stroke-linecap="round"><path d="M148 142 Q115 115 86 86 M148 142 Q122 100 99 72 M148 142 Q133 94 118 63 M148 142 Q144 92 143 60 M148 142 Q160 93 171 62 M148 142 Q176 103 193 71 M148 142 Q191 115 212 86"/></g>
      <path d="M131 140 Q148 135 165 140 L160 151 Q148 155 135 151Z" fill="#c58971" stroke="#945c53" stroke-width="2"/>`,
    key: () => `<g transform="rotate(-24 150 105)" stroke="#79582f" stroke-width="2.5" stroke-linejoin="round"><path d="M125 96 H206 V108 H194 V120 H183 V108 H172 V116 H162 V108 H125Z" fill="#ce9b4c"/>
      <path d="M125 82 A25 25 0 1 0 125 127 A25 25 0 0 0 125 82Z M113 94 A12 12 0 1 1 113 118 A12 12 0 0 1 113 94Z" fill="#dfb567" fill-rule="evenodd"/>
      <path d="M136 101 H196" stroke="#f6d58c" stroke-width="3"/></g>`,
    book: () => `<path d="M91 78 L163 59 208 81 137 103Z" fill="#537965" stroke="#365746" stroke-width="2.5"/><path d="M91 78 V124 L137 147 V103Z" fill="#345e4c" stroke="#365746" stroke-width="2.5"/>
      <path d="M137 103 L208 81 V123 L137 146Z" fill="#f2dfba" stroke="#806b51" stroke-width="2.5"/><path d="M142 114 L202 95 M142 122 L202 103 M142 131 L202 112" stroke="#bdab8b" stroke-width="1.5"/>
      <path d="M91 78 L163 59 208 81 137 103Z" fill="#648975" stroke="#365746" stroke-width="2.5"/><path d="M111 79 L161 66 187 79 138 93Z" fill="none" stroke="#c3cf9a" stroke-width="2"/>`,
    clock: () => `<path d="M118 140 L109 153 M182 140 L191 153" stroke="#685044" stroke-width="6" stroke-linecap="round"/>
      <path d="M100 65 Q88 52 101 44 Q116 36 128 53 M173 53 Q185 36 200 44 Q213 52 201 65" fill="#bc7654" stroke="#685044" stroke-width="3"/>
      <circle cx="150" cy="100" r="43" fill="#c68160" stroke="#685044" stroke-width="3"/><circle cx="150" cy="100" r="34" fill="#f8e7c2" stroke="#685044" stroke-width="2"/>
      <g stroke="#806958" stroke-width="2">${Array.from({length:12},(_,i)=>`<path d="M150 70 V76" transform="rotate(${i*30} 150 100)"/>`).join('')}</g>
      <path d="M150 81 V100 L164 108" stroke="#624c40" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="150" cy="100" r="3.5" fill="#624c40"/>`,
    pencil: () => `<g transform="rotate(-28 150 105)"><path d="M93 98 H195 L211 106 195 114 H93Z" fill="#e1a843" stroke="#79543a" stroke-width="2.5"/>
      <path d="M93 98 H108 V114 H93 Q88 114 88 109 V103 Q88 98 93 98Z" fill="#d48f83"/><path d="M108 98 H116 V114 H108Z" fill="#a7a9a0"/>
      <path d="M195 98 L211 106 195 114Z" fill="#edc993"/><path d="M205 103 L211 106 205 109Z" fill="#51463d"/><path d="M117 104 H194" stroke="#f7d778" stroke-width="3"/></g>`,
    teapot: () => `<path d="M184 82 C221 64 224 119 191 122" fill="none" stroke="#547771" stroke-width="10"/><path d="M184 82 C221 64 224 119 191 122" fill="none" stroke="#acc3ab" stroke-width="5"/>
      <path d="M112 93 Q96 101 87 81 L78 76 Q80 105 106 117" fill="#86a697" stroke="#4e6d65" stroke-width="2.5"/>
      <path d="M112 81 Q103 91 103 112 Q105 140 150 143 Q194 140 197 112 Q197 91 188 81Z" fill="#93b1a0" stroke="#4e6d65" stroke-width="2.5"/>
      <path d="M113 80 Q126 67 150 67 Q174 67 187 80Z" fill="#b4c7ab" stroke="#4e6d65" stroke-width="2.5"/><ellipse cx="150" cy="64" rx="8" ry="5" fill="#769586"/>
      <path d="M116 105 Q150 118 184 105 M116 114 Q150 127 184 114" fill="none" stroke="#d8ddad" stroke-width="3"/>`
  };
  function object(kind, id='a') { return shapes[kind] ? shapes[kind](id) : shapes.book(); }
  function card(kind, id, color) {
    return `<svg viewBox="0 0 300 170" role="img" aria-label="Illustration of ${kind}" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="170" fill="${color}"/><circle cx="150" cy="89" r="64" fill="#fff6dc" opacity=".25"/>
      <path d="M0 139 H300" stroke="#796250" opacity=".16"/><ellipse cx="151" cy="151" rx="64" ry="8" fill="#544538" opacity=".17"/>
      ${object(kind,id)}</svg>`;
  }
  function hero() {
    return `<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0 H0 V25" fill="none" stroke="#b6d5bb" stroke-opacity=".12"/></pattern></defs>
      <rect width="520" height="300" fill="url(#grid)"/>
      <path d="M155 249 V113 A105 105 0 0 1 365 113 V249Z" fill="#65927d" opacity=".55"/>
      <path d="M173 247 V113 A87 87 0 0 1 347 113 V247" fill="none" stroke="#b7cfab" stroke-opacity=".65" stroke-width="1.5"/>
      <path d="M147 248 H377 L402 263 H122Z" fill="#b4c4a0"/><path d="M122 263 H402 V280 H122Z" fill="#7e9e85"/><path d="M122 280 H402 L414 289 H110Z" fill="#587962"/>
      <ellipse cx="267" cy="245" rx="62" ry="8" fill="#263d33" opacity=".4"/>
      <g transform="translate(48 28) scale(1.4)">${object('vase','hero')}</g>
      <g fill="none" stroke="#d9d8a9" stroke-width="1.4" opacity=".85"><path d="M87 72 h16 M95 64 v16 M407 112 h12 M413 106 v12 M111 177 l5 5 -5 5 -5-5Z"/>
      <path d="M367 195 L405 175 H453" stroke-dasharray="3 4"/></g>
      <g transform="translate(399 151) rotate(7)"><rect width="83" height="30" rx="3" fill="#e7c995"/><circle cx="8" cy="15" r="2" fill="#647866"/><text x="16" y="19" fill="#524637" font-family="monospace" font-size="10">OBJ. 001</text></g>
      <text x="32" y="278" fill="#c6d4b8" opacity=".8" font-family="monospace" font-size="9" letter-spacing="2">FIG. 01</text>
    </svg>`;
  }
  return {card,hero};
})();
