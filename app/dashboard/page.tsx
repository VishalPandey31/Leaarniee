import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import CourseSearch from '@/components/CourseSearch';
import DashboardNav from '@/components/DashboardNav';

export default async function DashboardPage() {
    const user = await getCurrentUser();
    if (!user) redirect('/login');

    const initials = user.name
        .split(' ')
        .map((w: string) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

    return (
        <div className="min-h-screen bg-mesh">

            {/* ── Navbar (Client Component — needs event handlers) ── */}
            <DashboardNav name={user.name} email={user.email} initials={initials} />

            {/* ── Main Content ───────────────────────────────────────────── */}
            <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px 80px' }}>

                {/* ── Hero Welcome Strip ─────────────────────────────────── */}
                <div style={{
                    background: 'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.08) 50%, rgba(8,8,16,0) 100%)',
                    border: '1px solid rgba(99,102,241,0.15)',
                    borderRadius: '20px', padding: '32px 36px', marginBottom: '32px',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    animation: 'fadeInUp 0.5s ease both', position: 'relative', overflow: 'hidden'
                }}>
                    {/* Decorative orb */}
                    <div style={{
                        position: 'absolute', top: '-40px', right: '60px',
                        width: '180px', height: '180px', borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
                        pointerEvents: 'none'
                    }} />

                    <div>
                        <p style={{ color: '#6b7280', fontSize: '13px', fontWeight: 500, marginBottom: '6px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                            {greeting} 👋
                        </p>
                        <h1 style={{ fontSize: '30px', fontWeight: 800, color: '#f1f1f5', letterSpacing: '-0.7px', marginBottom: '8px' }}>
                            Welcome back, <span className="text-gradient">{user.name.split(' ')[0]}!</span>
                        </h1>
                        <p style={{ color: '#6b7280', fontSize: '14px' }}>
                            Discover the best courses for your child — curated just for you.
                        </p>
                    </div>

                    {/* Quick action */}
                    <div className="hidden md:block" style={{ flexShrink: 0 }}>
                        <div style={{
                            background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)',
                            borderRadius: '16px', padding: '20px 28px', textAlign: 'center'
                        }}>
                            <div style={{ fontSize: '28px', marginBottom: '4px' }}>🎓</div>
                            <p style={{ color: '#a78bfa', fontWeight: 700, fontSize: '20px' }}>20+</p>
                            <p style={{ color: '#6b7280', fontSize: '12px' }}>Courses Available</p>
                        </div>
                    </div>
                </div>

                {/* ── Stats Row ──────────────────────────────────────────── */}
                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '16px', marginBottom: '48px', animation: 'fadeInUp 0.5s 0.1s ease both', opacity: 0,
                    animationFillMode: 'forwards'
                }}>
                    {[
                        { icon: '📚', value: '20+', label: 'Total Courses', color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
                        { icon: '🎯', value: '7', label: 'Subjects', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
                        { icon: '👨‍🏫', value: '8', label: 'Expert Teachers', color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
                        { icon: '🏆', value: '1–12', label: 'Grades Covered', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
                    ].map((stat, i) => (
                        <div key={stat.label} className="stat-card" style={{
                            borderRadius: '16px', padding: '22px 24px',
                            animationDelay: `${0.1 + i * 0.07}s`
                        }}>
                            <div style={{
                                width: '44px', height: '44px', borderRadius: '12px',
                                background: stat.bg, display: 'flex', alignItems: 'center',
                                justifyContent: 'center', fontSize: '22px', marginBottom: '14px'
                            }}>{stat.icon}</div>
                            <p style={{ color: stat.color, fontSize: '26px', fontWeight: 800, letterSpacing: '-0.5px', lineHeight: 1 }}>
                                {stat.value}
                            </p>
                            <p style={{ color: '#4b5563', fontSize: '12px', marginTop: '4px', fontWeight: 500 }}>
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* ── Course Browser Section ─────────────────────────────── */}
                <div style={{ animation: 'fadeInUp 0.5s 0.3s ease both', opacity: 0, animationFillMode: 'forwards' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '24px' }}>
                        <div>
                            <p style={{ color: '#6366f1', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '6px' }}>
                                Course Catalogue
                            </p>
                            <h2 style={{ color: '#f1f1f5', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.4px' }}>
                                Browse All Courses
                            </h2>
                            <p style={{ color: '#4b5563', fontSize: '13px', marginTop: '4px' }}>
                                Search, filter and find the right course for your child
                            </p>
                        </div>
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '6px',
                            background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)',
                            borderRadius: '99px', padding: '5px 14px'
                        }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', animation: 'pulse-ring 2s infinite' }} />
                            <span style={{ color: '#22c55e', fontSize: '12px', fontWeight: 600 }}>Live</span>
                        </div>
                    </div>

                    <CourseSearch />
                </div>
            </main>
        </div>
    );
}
