import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import CategoryIcon from '@/components/CategoryIcon'

export const dynamic = 'force-dynamic'

const order = ['course', 'professor', 'dormitory', 'food', 'schoolevent', 'amenities', 'grocery', 'toilet']

export default async function HomePage() {
  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase.from('categories').select('*').order('id'),
    supabase.from('items').select('category_id').eq('is_hidden', false),
  ])
  const counts: Record<number, number> = {}
  for (const item of items || []) counts[item.category_id] = (counts[item.category_id] || 0) + 1
  const sorted = [...(categories || [])].sort((a, b) => (order.indexOf(a.slug) < 0 ? 99 : order.indexOf(a.slug)) - (order.indexOf(b.slug) < 0 ? 99 : order.indexOf(b.slug)))

  const academic = sorted.filter(cat => ['course', 'professor'].includes(cat.slug))
  const life = sorted.filter(cat => !['course', 'professor'].includes(cat.slug))

  return <div className="fade-in home-directory">
    <div className="directory-heading"><h1>校园指南</h1></div>
    <section aria-labelledby="academic-title" className="directory-section">
      <h2 id="academic-title" className="directory-label">学业</h2>
      <div className="academic-grid">{academic.map(cat => <Link key={cat.id} href={`/${cat.slug}`} className="academic-entry">
        <span className="academic-icon"><CategoryIcon slug={cat.slug} /></span>
        <div><h3>{cat.name}</h3><span>{counts[cat.id] || 0} 个条目</span></div>
        <span className="entry-arrow" aria-hidden="true">↗</span>
      </Link>)}</div>
    </section>
    <section aria-labelledby="life-title" className="directory-section">
      <h2 id="life-title" className="directory-label">校园生活</h2>
      <div className="life-grid">{life.map(cat => <Link key={cat.id} href={`/${cat.slug}`} className="life-entry">
        <span className={`life-icon life-icon-${cat.slug}`}><CategoryIcon slug={cat.slug} /></span>
        <h3>{cat.name}</h3><span className="entry-count">{counts[cat.id] || 0}</span><span className="entry-chevron" aria-hidden="true">›</span>
      </Link>)}</div>
      {sorted.length === 0 && <p className="p-8 text-sm text-slate-500">暂时无法加载板块，请稍后刷新。</p>}
    </section>
    <Link href="/forum" className="forum-entry"><span className="life-icon"><CategoryIcon slug="forum" /></span><h2>论坛</h2><span className="entry-arrow" aria-hidden="true">↗</span></Link>
    <section className="community-note" aria-label="社区说明"><h2>一点小约定</h2><div><p>本站内容均为用户匿名提交，不代表任何官方立场^ ^</p><p>课程、教授评价因人而异，仅供参考。不要把任何一面之词当作确凿的真理。</p><p>请文明，认真发言，共同维护良好的社区环境。</p><p>如发现不实或不当内容，或有任何建议（例如想新开某个板块），请<Link href="/contact">联系管理员</Link>。</p></div></section>
  </div>
}
