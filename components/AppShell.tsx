'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import NotificationBell from './NotificationBell'

const links = [
  ['/', '首页', '⌂'], ['/course', '课程', '01'], ['/professor', '教授', '02'],
  ['/dormitory', '宿舍', '03'], ['/food', '周边美食', '04'],
  ['/schoolevent', '校内活动', '05'], ['/amenities', '学校设施', '06'],
  ['/grocery', '超市', '07'], ['/toilet', '厕所', '08'], ['/forum', '论坛', '↗'],
]

export default function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  const active = (href: string) => href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)
  const narrow = path.split('/').filter(Boolean).length > 1 || path === '/contact' || path === '/admin'
  return <>
    <a className="skip-link" href="#main-content">跳至正文</a>
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Oxpedia 首页"><span className="brand-mark">Ox<span>°</span></span><span className="brand-name">Oxpedia<span>OXFORD, THROUGH OUR EYES</span></span></Link>
        <nav className="top-nav" aria-label="主导航">{[['/', '发现'], ['/course', '选课'], ['/forum', '论坛']].map(([href, label]) => <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined}>{label}</Link>)}</nav>
        <NotificationBell />
      </div>
    </header>
    <div className="site-layout">
      <aside className="site-sidebar">
        <p className="nav-caption">探索 OXFORD</p>
        <nav aria-label="板块导航">{links.map(([href, label, symbol]) => <Link key={href} href={href} className={active(href) ? 'side-link is-active' : 'side-link'} aria-current={active(href) ? 'page' : undefined}><span aria-hidden="true">{symbol}</span>{label}{active(href) && <i />}</Link>)}</nav>
        <div className="sidebar-note"><span className="small-label">BY STUDENTS, FOR STUDENTS</span><p>一些亲身体验，<br />帮你少走一点弯路。</p><Link href="/contact">联系管理员 ↗</Link></div>
      </aside>
      <main id="main-content" className={`site-main${narrow ? ' site-main-narrow' : ''}`}>{children}</main>
    </div>
    <footer className="site-footer"><span>Oxpedia · Oxford College 学生社区</span><span>匿名分享，理性参考。<Link href="/contact">联系管理员 ↗</Link></span></footer>
  </>
}
