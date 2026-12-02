// Small shared building blocks.


const BTN = 'inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-[26px] text-base font-semibold no-underline transition duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 cursor-pointer border-0'

export const btn = {
  // Follows the section colour: red on white/black, black on red.
  accent: `${BTN} bg-acc text-on-acc hover:shadow-[0_12px_26px_-12px_var(--acc)]`,
  red: `${BTN} w-full bg-brand text-white hover:shadow-[0_12px_26px_-12px_#e84058]`,
  ghost: `${BTN} bg-transparent text-inherit shadow-[inset_0_0_0_1.5px_currentColor]`,
}

export const Band = ({ as: Tag = 'section', className = '', children, ...rest }) => (
  <Tag className={`px-[max(5vw,16px)] py-[clamp(64px,9vw,128px)] ${className}`} {...rest}>{children}</Tag>
)

export const Wrap = ({ className = '', children }) => (
  <div className={`mx-auto max-w-[1240px] ${className}`}>{children}</div>
)

export const Kicker = ({ children }) => (
  <span className="mb-3.5 inline-flex items-center gap-2.5 font-semibold text-acc before:h-0.5 before:w-7 before:bg-current before:content-[''] in-data-[tone=red]:text-white">
    {children}
  </span>
)

// Heading that slides up from behind a mask when it scrolls into view.
export const MaskTitle = ({ children }) => (
  <h2><span className="mask" data-a="mask"><span>{children}</span></span></h2>
)

export const SectionHead = ({ kick, title, note, children }) => (
  <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
    <div><Kicker>{kick}</Kicker><MaskTitle>{title}</MaskTitle></div>
    {note && <p className="m-0 max-w-[46ch] text-mute" data-a="up">{note}</p>}
    {children}
  </div>
)

// Two-column section grid (columns set per section).
export const twoCol = 'grid gap-[clamp(32px,5vw,72px)]'
