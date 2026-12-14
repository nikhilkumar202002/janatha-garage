import Layout from '../components/layout/Layout.jsx'
import { Icon } from '../components/common/Icon.jsx'
import { btn } from '../components/common/ui.jsx'
import { CONTACT, PATHS, servicePath, SERVICES, tel } from '../data.js'

// 404 page (404.html). Most hosts show it automatically for unknown URLs.
export default function NotFoundPage() {
  return (
    <Layout page="404">
      <section data-tone="light" className="px-[max(5vw,16px)] py-[clamp(64px,10vw,140px)]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-2">
          <div data-a="left">
            <p className="m-0 text-[clamp(96px,16vw,200px)] leading-none font-black tracking-[-.04em] text-brand [font-stretch:125%]">404</p>
            <h1 className="mt-4 text-[clamp(30px,4vw,48px)]">This page took a wrong turn</h1>
            <p className="mt-4 text-mute">The page you're looking for has moved or doesn't exist. Try one of these instead, or call us on {CONTACT.phones[0]}.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className={btn.accent} href={PATHS.home}>Back to home <Icon name="arrow" /></a>
              <a className={`${btn.ghost} text-ink`} href={tel(CONTACT.breakdown)}>24h breakdown</a>
            </div>
          </div>
          <ul className="m-0 grid list-none gap-2.5 p-0" data-a="right">
            {SERVICES.map((s) => (
              <li key={s.k}>
                <a href={servicePath(s)} className="flex items-center gap-3 rounded-2xl border border-line px-4 py-3.5 no-underline transition hover:border-brand hover:text-brand">
                  <Icon name={s.icon} className="text-brand" />{s.t}<Icon name="arrow" className="ml-auto size-4!" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  )
}
