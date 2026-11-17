import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

const details: Record<string, { label: string; description: string; icon: string }> = {
  course: { label: 'COURSES', description: '课业量、课堂体验、选课建议', icon: '01' },
  professor: { label: 'PROFESSORS', description: '教学风格、评分方式、真实感受', icon: '02' },
  dormitory: { label: 'DORM LIFE', description: '找到适合你的校园小窝', icon: '03' },
  food: { label: 'FOOD & DRINK', description: '校园周边，值得吃的那一家', icon: '04' },
  schoolevent: { label: 'CAMPUS EVENTS', description: '课堂之外，还有这些值得参与', icon: '05' },
  amenities: { label: 'CAMPUS SPACES', description: '学习、运动与日常生活的去处', icon: '06' },
  grocery: { label: 'GROCERIES', description: '日常补给与采购心得', icon: '07' },
  toilet: { label: 'THE ESSENTIALS', description: '校园生活里的实用小细节', icon: '08' },
}
const order = Object.keys(details)

export default async function HomePage() {
  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase.from('categories').select('*').order('id'),
    supabase.from('items').select('category_id').eq('is_hidden', false),
  ])
  const counts: Record<number, number> = {}
  for (const item of items || []) counts[item.category_id] = (counts[item.category_id] || 0) + 1
  const sorted = [...(categories || [])].sort((a, b) => (order.indexOf(a.slug) < 0 ? 99 : order.indexOf(a.slug)) - (order.indexOf(b.slug) < 0 ? 99 : order.indexOf(b.slug)))

  return <div className="fade-in">
    <section className="home-hero">
      <div className="hero-copy"><p className="eyebrow"><span /> THE UNOFFICIAL OXFORD GUIDE</p><h1>在 Oxford，<br />听听<span className="hero-emphasis">过来人</span>怎么说。</h1><p className="hero-description">选课、选教授、选宿舍。<br className="sm:hidden" /> 把大家的亲身体验，变成你的生活指南。</p><Link href="/course" className="btn-primary hero-button">去选一门好课 <span aria-hidden="true">↗</span></Link></div>
      <div className="hero-art" aria-hidden="true"><div className="art-orbit" /><div className="art-word">Ox<span>ford.</span></div><div className="art-caption">A LITTLE KNOWLEDGE.<br />A BETTER CAMPUS LIFE.</div><span className="art-star">✳</span><span className="art-est">GEORGIA · EST. 1836</span></div>
    </section>
    <section className="explore-section" aria-labelledby="explore-title"><div className="section-heading"><div><p className="small-label">FIND YOUR WAY</p><h2 id="explore-title">从这里开始探索</h2></div><span>{sorted.length} 个板块 · 各种校园日常</span></div>
      <div className="category-grid">{sorted.map(cat => {
        const detail = details[cat.slug]
        return <Link key={cat.id} href={`/${cat.slug}`} className={`category-card${cat.slug === 'course' ? ' category-featured' : ''}`}><div className="category-top"><span className="category-number">{detail?.icon || '↗'}</span><span className="category-count">{counts[cat.id] || 0} 个条目</span></div><div><span className="small-label">{detail?.label || 'EXPLORE'}</span><h3>{cat.name}<span aria-hidden="true">↗</span></h3><p>{detail?.description || '看看大家的真实体验'}</p></div></Link>
      })}</div>
      {sorted.length === 0 && <p className="card p-8 text-sm text-slate-500">暂时无法加载板块，请稍后刷新。</p>}
    </section>
    <Link href="/forum" className="forum-banner"><span className="forum-symbol" aria-hidden="true">“</span><div><p className="small-label">THE COMMON ROOM</p><h2>没找到答案？来论坛聊聊。</h2><p>Tips、问题、随便聊。这里有你的同学。</p></div><span className="forum-arrow" aria-hidden="true">↗</span></Link>
    <section className="community-note" aria-label="社区说明"><h2>一点小约定</h2><div><p>本站内容均为用户匿名提交，不代表任何官方立场^ ^</p><p>课程、教授评价因人而异，仅供参考。不要把任何一面之词当作确凿的真理。</p><p>请文明，认真发言，共同维护良好的社区环境。</p><p>如发现不实或不当内容，或有任何建议（例如想新开某个板块），请<Link href="/contact">联系管理员</Link>。</p></div></section>
  </div>
}
