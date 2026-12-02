import { Icon } from '../../common/Icon.jsx'

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function PostCard({ post, i }) {
  return (
    <a href={post.url || '#'} data-a="up" style={{ '--d': `${(i % 3) * 0.08}s` }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line no-underline transition duration-400 hover:-translate-y-1 hover:border-blk">
      {post.image && (
        <div className="aspect-[16/10] overflow-hidden">
          <img src={post.image} alt="" loading="lazy" className="size-full object-cover transition duration-900 group-hover:scale-105" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <time className="text-sm text-mute" dateTime={post.date}>{fmt(post.date)}</time>
        <h3 className="mt-2 mb-2 text-xl">{post.title}</h3>
        <p className="m-0 text-[15px] text-mute">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand">Read article <Icon name="arrow" className="size-4!" /></span>
      </div>
    </a>
  )
}
