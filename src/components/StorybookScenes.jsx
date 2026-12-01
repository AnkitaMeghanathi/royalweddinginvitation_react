import React from 'react'

export function HangingBellsAndGarlands() {
  const leftBells = [
    { x: 54, len: 130, r: 14, delay: '0s' },
    { x: 108, len: 185, r: 17, delay: '-1.2s' },
    { x: 162, len: 110, r: 12, delay: '-0.6s' },
  ]
  const rightBells = [
    { x: 162, len: 110, r: 12, delay: '-0.9s' },
    { x: 108, len: 185, r: 17, delay: '-1.8s' },
    { x: 54, len: 130, r: 14, delay: '-0.3s' },
  ]

  return (
    <div className="garlands-bells-layer" aria-hidden="true">
      {/* Left Floral Garland + Hanging Brass Bells */}
      <svg className="corner-garland corner-left" viewBox="0 0 260 260" fill="none">
        <path d="M0 0 C55 15 110 42 190 12 L240 0 L0 0 Z" fill="#e8cfa0" opacity="0.25" />
        {/* Floral clusters */}
        {[
          [22, 22, 18, '#d97a6c'],
          [54, 18, 15, '#e6a84c'],
          [86, 26, 17, '#c85b52'],
          [122, 18, 13, '#e8b658'],
          [156, 12, 11, '#d98878'],
          [24, 54, 16, '#e3a246'],
          [48, 44, 12, '#7d8e62'],
          [16, 86, 14, '#d16d61'],
        ].map(([cx, cy, r, fill], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r={r} fill={fill} opacity="0.92" />
            <circle cx={cx - r * 0.25} cy={cy - r * 0.25} r={r * 0.45} fill="#fbe7c6" opacity="0.32" />
          </g>
        ))}
        {/* Swaying Bells */}
        {leftBells.map((b, idx) => (
          <g key={idx} className="swaying-bell" style={{ animationDelay: b.delay, transformOrigin: `${b.x}px 18px` }}>
            <line x1={b.x} y1="18" x2={b.x} y2={b.len} stroke="#b68942" strokeWidth="1.6" />
            <path
              d={`M${b.x - b.r} ${b.len + b.r * 1.1} Q${b.x - b.r * 0.85} ${b.len} ${b.x} ${b.len} Q${b.x + b.r * 0.85} ${b.len} ${b.x + b.r} ${b.len + b.r * 1.1} Z`}
              fill="url(#brassBellGrad)"
              stroke="#8c6223"
              strokeWidth="1"
            />
            <circle cx={b.x} cy={b.len + b.r * 1.25} r="3.2" fill="#9a6e29" />
          </g>
        ))}
        <defs>
          <linearGradient id="brassBellGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbe3a4" />
            <stop offset="55%" stopColor="#c79544" />
            <stop offset="100%" stopColor="#8a5e1e" />
          </linearGradient>
        </defs>
      </svg>

      {/* Right Floral Garland + Hanging Brass Bells */}
      <svg className="corner-garland corner-right" viewBox="0 0 260 260" fill="none">
        {[
          [238, 22, 18, '#d97a6c'],
          [206, 18, 15, '#e6a84c'],
          [174, 26, 17, '#c85b52'],
          [138, 18, 13, '#e8b658'],
          [104, 12, 11, '#d98878'],
          [236, 54, 16, '#e3a246'],
          [212, 44, 12, '#7d8e62'],
          [244, 86, 14, '#d16d61'],
        ].map(([cx, cy, r, fill], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r={r} fill={fill} opacity="0.92" />
            <circle cx={cx - r * 0.25} cy={cy - r * 0.25} r={r * 0.45} fill="#fbe7c6" opacity="0.32" />
          </g>
        ))}
        {rightBells.map((b, idx) => {
          const bx = 260 - b.x
          return (
            <g key={idx} className="swaying-bell" style={{ animationDelay: b.delay, transformOrigin: `${bx}px 18px` }}>
              <line x1={bx} y1="18" x2={bx} y2={b.len} stroke="#b68942" strokeWidth="1.6" />
              <path
                d={`M${bx - b.r} ${b.len + b.r * 1.1} Q${bx - b.r * 0.85} ${b.len} ${bx} ${b.len} Q${bx + b.r * 0.85} ${b.len} ${bx + b.r} ${b.len + b.r * 1.1} Z`}
                fill="url(#brassBellGradR)"
                stroke="#8c6223"
                strokeWidth="1"
              />
              <circle cx={bx} cy={b.len + b.r * 1.25} r="3.2" fill="#9a6e29" />
            </g>
          )
        })}
        <defs>
          <linearGradient id="brassBellGradR" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbe3a4" />
            <stop offset="55%" stopColor="#c79544" />
            <stop offset="100%" stopColor="#8a5e1e" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export function GaneshCrest() {
  return (
    <svg className="ganesh-crest-svg" viewBox="0 0 90 90" width="64" height="64" fill="none" aria-hidden="true">
      <circle cx="45" cy="45" r="40" stroke="#c6a15b" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M45 14 C36 22 33 32 45 40 C57 32 54 22 45 14Z" fill="#d9a85a" opacity="0.35" />
      {/* Stylized auspicious Ganesh / Swastika-Lotus motif */}
      <path d="M32 36 C36 27 54 27 58 36 C58 45 50 48 45 49 C40 50 40 58 47 61 C51 62 54 59 53 56" stroke="#9b6a2c" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M29 36 C25 40 26 48 32 47" stroke="#9b6a2c" strokeWidth="2" strokeLinecap="round" />
      <path d="M61 36 C65 40 64 48 58 47" stroke="#9b6a2c" strokeWidth="2" strokeLinecap="round" />
      <path d="M35 28 L45 21 L55 28" stroke="#c6a15b" strokeWidth="2" strokeLinecap="round" />
      <circle cx="45" cy="34" r="2" fill="#9c2d31" />
    </svg>
  )
}

export function PinkLotusMotif({ size = 54 }) {
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 100 72" fill="none" aria-hidden="true">
      <path d="M50 8 C41 25 41 44 50 58 C59 44 59 25 50 8Z" fill="#e9919b" stroke="#c05c68" strokeWidth="1.2" />
      <path d="M50 58 C34 52 24 40 24 22 C35 27 44 40 50 58Z" fill="#f3aeb6" stroke="#c05c68" strokeWidth="1.2" />
      <path d="M50 58 C66 52 76 40 76 22 C65 27 56 40 50 58Z" fill="#f3aeb6" stroke="#c05c68" strokeWidth="1.2" />
      <path d="M50 60 C27 60 12 52 8 38 C22 40 37 48 50 60Z" fill="#f7c8cd" stroke="#c05c68" strokeWidth="1.1" />
      <path d="M50 60 C73 60 88 52 92 38 C78 40 63 48 50 60Z" fill="#f7c8cd" stroke="#c05c68" strokeWidth="1.1" />
      <path d="M26 63 Q50 70 74 63" stroke="#6f9063" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function PeacockBridgeScene() {
  return (
    <svg className="peacock-bridge-svg" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf4e8" />
          <stop offset="100%" stopColor="#efe2cb" />
        </linearGradient>
        <linearGradient id="sandstoneBridge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e5c597" />
          <stop offset="100%" stopColor="#be905d" />
        </linearGradient>
      </defs>
      <rect width="1440" height="520" fill="url(#gardenSky)" />

      {/* Distant Twin Sandstone Palace Domes */}
      <g opacity="0.88">
        <path d="M180 260 V175 Q245 105 310 175 V260 Z" fill="#dfb98b" stroke="#b2824d" strokeWidth="2" />
        <line x1="245" y1="108" x2="245" y2="85" stroke="#c6a15b" strokeWidth="3" />
        <path d="M1130 260 V175 Q1195 105 1260 175 V260 Z" fill="#dfb98b" stroke="#b2824d" strokeWidth="2" />
        <line x1="1195" y1="108" x2="1195" y2="85" stroke="#c6a15b" strokeWidth="3" />
      </g>

      {/* Lush Royal Garden Foliage */}
      <g fill="#5b7a52">
        <circle cx="110" cy="270" r="95" />
        <circle cx="220" cy="290" r="85" fill="#6f8d63" />
        <circle cx="1330" cy="270" r="95" />
        <circle cx="1220" cy="290" r="85" fill="#6f8d63" />
      </g>
      <g fill="#456542">
        <path d="M0 520 V300 Q260 220 520 310 T1040 295 T1440 310 V520 Z" />
      </g>

      {/* Arched Stone Garden Bridge */}
      <path
        d="M310 380 Q720 220 1130 380 L1130 430 Q720 280 310 430 Z"
        fill="url(#sandstoneBridge)"
        stroke="#9a6d3f"
        strokeWidth="3"
      />
      <path d="M320 336 Q720 185 1120 336" stroke="#c69b67" strokeWidth="14" strokeLinecap="round" />
      {Array.from({ length: 17 }, (_, i) => {
        const t = i / 16
        const x = 350 + t * 740
        const y = 328 - Math.sin(t * Math.PI) * 74
        return <line key={i} x1={x} y1={y} x2={x} y2={y + 38} stroke="#a67949" strokeWidth="6" />
      })}

      {/* Left & Right Royal Peacocks perched on the Bridge */}
      <g transform="translate(465, 196)">
        {/* Peacock Tail */}
        <path d="M22 48 C-40 70 -75 130 -92 182 C-55 152 -20 110 26 65 Z" fill="#2c6f6d" />
        <path d="M24 52 C-25 85 -55 142 -64 195 C-32 162 -4 115 28 65 Z" fill="#468b7c" />
        {[
          [-38, 112],
          [-56, 146],
          [-22, 134],
          [-44, 168],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="5.5" fill="#d9a94e" />
            <circle cx={cx} cy={cy} r="2.6" fill="#1b435d" />
          </g>
        ))}
        {/* Peacock Body & Neck */}
        <ellipse cx="32" cy="46" rx="18" ry="12" fill="#1e5378" />
        <path d="M40 42 Q52 24 47 8" stroke="#1e5378" strokeWidth="8" strokeLinecap="round" />
        <circle cx="47" cy="6" r="6" fill="#1b4768" />
        <path d="M52 6 L61 8 L52 10 Z" fill="#d8a24a" />
      </g>

      <g transform="translate(975, 196) scale(-1, 1)">
        <path d="M22 48 C-40 70 -75 130 -92 182 C-55 152 -20 110 26 65 Z" fill="#2c6f6d" />
        <path d="M24 52 C-25 85 -55 142 -64 195 C-32 162 -4 115 28 65 Z" fill="#468b7c" />
        {[
          [-38, 112],
          [-56, 146],
          [-22, 134],
          [-44, 168],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="5.5" fill="#d9a94e" />
            <circle cx={cx} cy={cy} r="2.6" fill="#1b435d" />
          </g>
        ))}
        <ellipse cx="32" cy="46" rx="18" ry="12" fill="#1e5378" />
        <path d="M40 42 Q52 24 47 8" stroke="#1e5378" strokeWidth="8" strokeLinecap="round" />
        <circle cx="47" cy="6" r="6" fill="#1b4768" />
        <path d="M52 6 L61 8 L52 10 Z" fill="#d8a24a" />
      </g>

      {/* Foreground Blooming Rose Shrubs & Stone Balustrade */}
      {[
        [180, 390, '#d96f73'],
        [230, 415, '#e89ba3'],
        [330, 410, '#f0b892'],
        [1120, 410, '#f0b892'],
        [1210, 415, '#e89ba3'],
        [1260, 390, '#d96f73'],
      ].map(([cx, cy, fill], i) => (
        <circle key={i} cx={cx} cy={cy} r="10" fill={fill} opacity="0.9" />
      ))}

      <rect x="0" y="458" width="1440" height="62" fill="#e8d2b2" />
      <rect x="0" y="454" width="1440" height="10" fill="#cfa977" />
    </svg>
  )
}

export function RoyalElephantLotusPondScene() {
  return (
    <svg className="elephant-pond-svg" viewBox="0 0 1440 620" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf4e8" />
          <stop offset="45%" stopColor="#f5dec0" />
          <stop offset="100%" stopColor="#ebbf8c" />
        </linearGradient>
        <linearGradient id="pondWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9c6a3" />
          <stop offset="50%" stopColor="#b0b49d" />
          <stop offset="100%" stopColor="#8f9e8d" />
        </linearGradient>
        <linearGradient id="chhatriStone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8c79b" />
          <stop offset="100%" stopColor="#be8f5b" />
        </linearGradient>
      </defs>

      <rect width="1440" height="620" fill="url(#sunsetSky)" />

      {/* Warm Sunset Halo */}
      <circle cx="710" cy="285" r="145" fill="#fff2cb" opacity="0.65" />

      {/* Distant Shri Ram Mandir / Palace Domes on Horizon */}
      <g opacity="0.55" fill="#d3a673">
        <path d="M520 350 L560 225 L600 350 Z" />
        <path d="M635 350 L690 195 L745 350 Z" />
        <path d="M775 350 L820 235 L865 350 Z" />
        <rect x="490" y="310" width="410" height="45" />
      </g>

      {/* Shimmering Lotus Pond Water */}
      <rect x="0" y="350" width="1440" height="270" fill="url(#pondWater)" />
      {/* Sunlit water reflection ripples */}
      {[375, 405, 440, 480, 525].map((y, idx) => (
        <ellipse
          key={idx}
          cx={690 + (idx % 2 === 0 ? -15 : 15)}
          cy={y}
          rx={190 - idx * 18}
          ry="3"
          fill="#fff0c9"
          opacity="0.45"
        />
      ))}

      {/* Left Sandstone Gazebo Chhatri */}
      <g transform="translate(80, 140)">
        <rect x="45" y="210" width="190" height="22" fill="#cfa26f" />
        {[65, 110, 170, 215].map((x) => (
          <rect key={x} x={x} y="95" width="12" height="115" fill="url(#chhatriStone)" />
        ))}
        <path d="M38 95 Q140 15 242 95 Z" fill="#d9ae79" stroke="#a67948" strokeWidth="2" />
        <line x1="140" y1="36" x2="140" y2="14" stroke="#c6a15b" strokeWidth="3" />
        <circle cx="140" cy="24" r="5" fill="#e2b659" />
      </g>

      {/* Blooming Pink Lotuses & Lily Pads across Pond */}
      {[
        [150, 495, 1.2],
        [275, 535, 1.35],
        [430, 465, 0.95],
        [560, 560, 1.15],
        [820, 520, 1.05],
        [1240, 545, 1.25],
      ].map(([x, y, s], idx) => (
        <g key={idx} transform={`translate(${x}, ${y}) scale(${s})`}>
          <ellipse cx="0" cy="18" rx="44" ry="11" fill="#5e7f54" opacity="0.88" />
          <path d="M0 -18 C-7 -4 -7 8 0 16 C7 8 7 -4 0 -18Z" fill="#ea8d98" />
          <path d="M0 16 C-16 12 -22 2 -22 -8 C-12 -5 -5 4 0 16Z" fill="#f4b1b9" />
          <path d="M0 16 C16 12 22 2 22 -8 C12 -5 5 4 0 16Z" fill="#f4b1b9" />
        </g>
      ))}

      {/* Right Bank Royal Ceremonial Elephant Lifting a Blooming Pink Lotus */}
      <g transform="translate(880, 195)">
        {/* Standing stone bank */}
        <ellipse cx="220" cy="310" rx="230" ry="38" fill="#828d6b" opacity="0.72" />

        {/* Elephant Legs */}
        <rect x="135" y="195" width="44" height="108" rx="14" fill="#7c7570" />
        <rect x="200" y="198" width="42" height="105" rx="14" fill="#6d6661" />
        <rect x="275" y="195" width="44" height="108" rx="14" fill="#7c7570" />
        <rect x="335" y="198" width="42" height="104" rx="14" fill="#6d6661" />

        {/* Golden Anklets */}
        {[135, 200, 275, 335].map((lx) => (
          <rect key={lx} x={lx - 2} y="286" width="46" height="8" rx="4" fill="#d9af59" />
        ))}

        {/* Elephant Body */}
        <ellipse cx="255" cy="155" rx="135" ry="90" fill="#8a827d" />

        {/* Ceremonial Embroidered Crimson & Gold Jhool Blanket */}
        <path
          d="M170 76 Q260 55 355 86 L345 205 Q260 225 165 198 Z"
          fill="#8c2330"
          stroke="#e2ba64"
          strokeWidth="4"
        />
        <path
          d="M190 105 Q260 92 332 110 L324 182 Q260 198 185 178 Z"
          fill="none"
          stroke="#f0cf88"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        <circle cx="258" cy="144" r="22" fill="#c6a15b" opacity="0.7" />

        {/* Elephant Head & Decorative Crown */}
        <ellipse cx="132" cy="126" rx="58" ry="54" fill="#8e8681" />
        <ellipse cx="176" cy="134" rx="34" ry="44" fill="#7c746f" />
        <path d="M98 92 Q132 70 164 95" stroke="#e2ba64" strokeWidth="7" strokeLinecap="round" />
        <circle cx="106" cy="116" r="4.2" fill="#2e2420" />
        {/* White Ivory Tusk */}
        <path d="M104 148 Q72 152 56 130" stroke="#fff7e6" strokeWidth="8" strokeLinecap="round" />

        {/* Raised Trunk Holding Blooming Pink Lotus */}
        <g className="elephant-trunk-lotus">
          <path
            d="M84 134 Q36 136 22 90 Q14 54 34 26"
            stroke="#8e8681"
            strokeWidth="24"
            strokeLinecap="round"
            fill="none"
          />
          <g transform="translate(36, 12)">
            <path d="M0 -30 C-9 -12 -9 4 0 16 C9 4 9 -12 0 -30Z" fill="#ea8895" />
            <path d="M0 16 C-20 10 -28 -2 -26 -16 C-14 -12 -6 0 0 16Z" fill="#f5b3bc" />
            <path d="M0 16 C20 10 28 -2 26 -16 C14 -12 6 0 0 16Z" fill="#f5b3bc" />
          </g>
        </g>
      </g>
    </svg>
  )
}
