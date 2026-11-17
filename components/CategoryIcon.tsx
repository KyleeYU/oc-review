// A consistent 24px outline set; each symbol uses the same weight and grid.
const paths: Record<string, string> = {
  home: 'm3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8',
  course: 'M4 3h6a2 2 0 0 1 2 2v16a3 3 0 0 0-3-3H3V3Zm8 2a2 2 0 0 1 2-2h7v15h-6a3 3 0 0 0-3 3',
  professor: 'm2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7',
  dormitory: 'M3 18v-7h18v7M3 15h18M5 11V5h14v6M8 8h2m4 0h2M3 18v3m18-3v3',
  food: 'M4 3v5a3 3 0 0 0 6 0V3M7 3v18M20 3c-4 1-5 6-5 9h5m0-9v18',
  schoolevent: 'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 10h2m4 0h2m-8 4h2',
  amenities: 'M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5M9 8h.01M15 8h.01M9 12h.01M15 12h.01',
  grocery: 'M6 8h12l2 13H4L6 8Zm3 0V6a3 3 0 0 1 6 0v2',
  toilet: 'M9 4a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm-4 6h6M7 8v7m2-7v7M7 15v6m2-6v6m7-17h4m-2 0v17M15 8h6',
  forum: 'M5 3h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8l-5 3V5a2 2 0 0 1 2-2Zm2 5h10M7 12h7',
}
export default function CategoryIcon({ slug, className }: { slug: string; className?: string }) {
  return <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[slug] || paths.home} /></svg>
}
