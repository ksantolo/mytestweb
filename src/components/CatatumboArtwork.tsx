/**
 * Vector SVG reproduction of the official Catatumbo mark (no circular background):
 * - Top open arc with layered left crust/arepa ribs & diagonal grill marks + dots
 * - Bold geometric CATATUMBO lettering with the first T shaped as a lightning bolt
 * - Bottom curved bowl/smile arc
 */

export function CatatumboWordmark({
  className = 'h-7 w-auto',
  boltColor = '#EB6B1D',
}: {
  className?: string;
  boltColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 250 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="CATATUMBO"
    >
      {/* C */}
      <path
        d="M27.5 13.8C25.3 11.7 22.6 10.6 19.6 10.6C13.7 10.6 9.5 14.9 9.5 21C9.5 27.1 13.7 31.4 19.6 31.4C22.7 31.4 25.4 30.2 27.6 28L31.4 31.7C28.3 34.8 24.3 36.4 19.4 36.4C10.5 36.4 4 29.8 4 21C4 12.2 10.5 5.6 19.4 5.6C24.2 5.6 28.2 7.2 31.2 10.2L27.5 13.8Z"
        fill="currentColor"
      />
      {/* A */}
      <path
        d="M44.5 6H50.5L62.2 35.8H56.2L53.7 29.2H41.3L38.8 35.8H32.8L44.5 6ZM43.1 24.2H51.9L47.5 12.6L43.1 24.2Z"
        fill="currentColor"
      />
      {/* First T shaped as Lightning Bolt (wide tilted cap + jagged bolt stem) */}
      <path
        d="M59.5 8.5L83.2 5.2L82.2 10.8L73.5 11.8L70.2 19.4L76.4 18.8L68.4 31.2L73.2 30.6L61.2 41.4L65.4 27.2L60.2 27.8L66.2 12.8L59 13.6L59.5 8.5Z"
        fill={boltColor}
      />
      {/* A */}
      <path
        d="M87.2 6H93.2L104.9 35.8H98.9L96.4 29.2H84L81.5 35.8H75.5L87.2 6ZM85.8 24.2H94.6L90.2 12.6L85.8 24.2Z"
        fill="currentColor"
      />
      {/* T */}
      <path
        d="M104.5 6H128.5V11.2H119.3V35.8H113.7V11.2H104.5V6Z"
        fill="currentColor"
      />
      {/* U */}
      <path
        d="M132.5 6H138.1V23.8C138.1 28.5 140.8 31.4 145.1 31.4C149.4 31.4 152.1 28.5 152.1 23.8V6H157.7V24C157.7 31.7 152.6 36.4 145.1 36.4C137.6 36.4 132.5 31.7 132.5 24V6Z"
        fill="currentColor"
      />
      {/* M */}
      <path
        d="M164.2 6H170.3L179.5 22.8L188.7 6H194.8V35.8H189.3V15.4L180.9 30.5H178.1L169.7 15.4V35.8H164.2V6Z"
        fill="currentColor"
      />
      {/* B */}
      <path
        d="M201.8 6H213.6C219.4 6 223.1 9.1 223.1 13.7C223.1 16.8 221.3 19.2 218.4 20.2C222 21.1 224.2 23.9 224.2 27.6C224.2 32.7 220.2 35.8 213.9 35.8H201.8V6ZM207.4 18.4H212.9C215.9 18.4 217.6 16.9 217.6 14.5C217.6 12.1 215.9 10.8 212.9 10.8H207.4V18.4ZM207.4 31H213.5C216.9 31 218.7 29.5 218.7 26.8C218.7 24.1 216.8 22.7 213.5 22.7H207.4V31Z"
        fill="currentColor"
      />
      {/* O */}
      <path
        d="M236.8 5.6C244.6 5.6 250 11.9 250 21C250 30.1 244.6 36.4 236.8 36.4C229 36.4 223.6 30.1 223.6 21C223.6 11.9 229 5.6 236.8 5.6ZM236.8 10.6C232.1 10.6 229.1 14.9 229.1 21C229.1 27.1 232.1 31.4 236.8 31.4C241.5 31.4 244.5 27.1 244.5 21C244.5 14.9 241.5 10.6 236.8 10.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CatatumboHeroEmblem({ className = 'w-64 sm:w-72 h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Emblema oficial CATATUMBO"
    >
      {/* Top scalloped crust / layered folds on upper-left */}
      <path
        d="M92 67C108 32 141 18 176 23C191 25 204 31 212 38"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M99 69C116 39 148 26 180 31C194 33 204 38 210 43"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M107 72C125 46 155 34 185 38"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Left edge folded pleats */}
      <path
        d="M97 59C86 58 78 63 75 72C82 74 88 73 93 70"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M89 72C77 73 70 79 69 87C77 88 84 86 90 83"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M84 86C74 89 69 94 70 101C77 101 84 99 89 96"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Small upper-right clasp */}
      <path
        d="M204 29C209 24 217 25 220 31C221 35 218 39 213 40"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Main upper bowl/arepa arc */}
      <path
        d="M89 98C93 58 126 36 164 36C205 36 235 64 236 102"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Inner diagonal grill marks & seasoning dots */}
      <path
        d="M116 86C125 77 132 69 138 60"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M138 92C151 79 162 66 171 53"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M167 93C179 81 190 69 198 58"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M192 92C201 84 208 76 213 69"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M113 66C116 62 119 59 122 57"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M142 68C145 64 148 61 151 58"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Seasoning dots */}
      <circle cx="111" cy="77" r="2.2" fill="currentColor" />
      <circle cx="131" cy="83" r="2" fill="currentColor" />
      <circle cx="159" cy="84" r="2.2" fill="currentColor" />
      <circle cx="183" cy="65" r="1.9" fill="currentColor" />
      <circle cx="206" cy="91" r="2.3" fill="currentColor" />
      <circle cx="177" cy="91" r="1.8" fill="currentColor" />

      {/* Detailed CATATUMBO wordmark with lightning first T */}
      <g transform="translate(34, 102)">
        {/* C */}
        <path
          d="M27.5 13.8C25.3 11.7 22.6 10.6 19.6 10.6C13.7 10.6 9.5 14.9 9.5 21C9.5 27.1 13.7 31.4 19.6 31.4C22.7 31.4 25.4 30.2 27.6 28L31.4 31.7C28.3 34.8 24.3 36.4 19.4 36.4C10.5 36.4 4 29.8 4 21C4 12.2 10.5 5.6 19.4 5.6C24.2 5.6 28.2 7.2 31.2 10.2L27.5 13.8Z"
          fill="currentColor"
        />
        {/* A */}
        <path
          d="M44.5 6H50.5L62.2 35.8H56.2L53.7 29.2H41.3L38.8 35.8H32.8L44.5 6ZM43.1 24.2H51.9L47.5 12.6L43.1 24.2Z"
          fill="currentColor"
        />
        {/* First T shaped as Lightning Bolt */}
        <path
          d="M59.5 8.5L83.2 5.2L82.2 10.8L73.5 11.8L70.2 19.4L76.4 18.8L68.4 31.2L73.2 30.6L61.2 41.4L65.4 27.2L60.2 27.8L66.2 12.8L59 13.6L59.5 8.5Z"
          fill="#EB6B1D"
        />
        {/* A */}
        <path
          d="M87.2 6H93.2L104.9 35.8H98.9L96.4 29.2H84L81.5 35.8H75.5L87.2 6ZM85.8 24.2H94.6L90.2 12.6L85.8 24.2Z"
          fill="currentColor"
        />
        {/* T */}
        <path
          d="M104.5 6H128.5V11.2H119.3V35.8H113.7V11.2H104.5V6Z"
          fill="currentColor"
        />
        {/* U */}
        <path
          d="M132.5 6H138.1V23.8C138.1 28.5 140.8 31.4 145.1 31.4C149.4 31.4 152.1 28.5 152.1 23.8V6H157.7V24C157.7 31.7 152.6 36.4 145.1 36.4C137.6 36.4 132.5 31.7 132.5 24V6Z"
          fill="currentColor"
        />
        {/* M */}
        <path
          d="M164.2 6H170.3L179.5 22.8L188.7 6H194.8V35.8H189.3V15.4L180.9 30.5H178.1L169.7 15.4V35.8H164.2V6Z"
          fill="currentColor"
        />
        {/* B */}
        <path
          d="M201.8 6H213.6C219.4 6 223.1 9.1 223.1 13.7C223.1 16.8 221.3 19.2 218.4 20.2C222 21.1 224.2 23.9 224.2 27.6C224.2 32.7 220.2 35.8 213.9 35.8H201.8V6ZM207.4 18.4H212.9C215.9 18.4 217.6 16.9 217.6 14.5C217.6 12.1 215.9 10.8 212.9 10.8H207.4V18.4ZM207.4 31H213.5C216.9 31 218.7 29.5 218.7 26.8C218.7 24.1 216.8 22.7 213.5 22.7H207.4V31Z"
          fill="currentColor"
        />
        {/* O */}
        <path
          d="M236.8 5.6C244.6 5.6 250 11.9 250 21C250 30.1 244.6 36.4 236.8 36.4C229 36.4 223.6 30.1 223.6 21C223.6 11.9 229 5.6 236.8 5.6ZM236.8 10.6C232.1 10.6 229.1 14.9 229.1 21C229.1 27.1 232.1 31.4 236.8 31.4C241.5 31.4 244.5 27.1 244.5 21C244.5 14.9 241.5 10.6 236.8 10.6Z"
          fill="currentColor"
        />
      </g>

      {/* Bottom curved arc */}
      <path
        d="M111 153C126 166 144 173 163 173C183 173 201 166 216 153"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
