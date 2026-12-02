import Layout from '../components/layout/Layout.jsx'
import PageBanner, { Accent } from '../components/common/PageBanner.jsx'
import { Band, SectionHead, Wrap } from '../components/common/ui.jsx'
import ComingSoon from '../components/sections/blog/ComingSoon.jsx'
import PostCard from '../components/sections/blog/PostCard.jsx'
import VisitUs from '../components/sections/shared/VisitUs.jsx'
import { POSTS } from '../data.js'
import { bookLink } from '../routes.js'

const PAGE = 'blog'

// Blog page (/blog/)
export default function BlogPage() {
  const posts = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1))
  return (
    <Layout page={PAGE}>
      <PageBanner
        crumbs={[['Blog']]}
        title={<>Car care <Accent>notes</Accent></>}
        intro="Maintenance tips, seasonal checks and news from the Janatha Garage workshop in Ajman."
      />
      <Band data-tone="light">
        <Wrap>
          {posts.length > 0 ? (
            <>
              <SectionHead kick="Latest articles" title="From the workshop" />
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((p, i) => <PostCard key={p.slug} post={p} i={i} />)}
              </div>
            </>
          ) : <ComingSoon />}
        </Wrap>
      </Band>
      <VisitUs bookHref={bookLink(PAGE)} />
    </Layout>
  )
}
