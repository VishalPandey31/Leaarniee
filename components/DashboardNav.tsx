'use client';

type Props = {
    name: string;
    email: string;
    initials: string;
};

export default function DashboardNav({ name, email, initials }: Props) {
    return (
        <nav style={{
            position: 'sticky', top: 0, zIndex: 50,
            background: 'rgba(8,8,16,0.85)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
            <div style={{
                maxWidth: '1280px', margin: '0 auto',
                padding: '0 24px', height: '64px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between'
            }}>
                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                        width: '36px', height: '36px', borderRadius: '10px',
                        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '18px', boxShadow: '0 4px 14px rgba(99,102,241,0.4)'
                    }}>📚</div>
                    <span style={{ color: '#fff', fontWeight: 800, fontSize: '18px', letterSpacing: '-0.4px' }}>Learniee</span>
                    <span style={{
                        fontSize: '11px', fontWeight: 600, color: '#818cf8',
                        background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)',
                        padding: '2px 8px', borderRadius: '99px'
                    }}>Beta</span>
                </div>

                {/* Right */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {/* Notification bell */}
                    <button
                        style={{
                            width: '38px', height: '38px', borderRadius: '10px',
                            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', color: '#6b7280', fontSize: '16px',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                            e.currentTarget.style.color = '#fff';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                            e.currentTarget.style.color = '#6b7280';
                        }}
                    >🔔</button>

                    <div style={{ width: '1px', height: '28px', background: 'rgba(255,255,255,0.08)' }} />

                    {/* User info */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                            width: '36px', height: '36px', borderRadius: '50%',
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontSize: '13px', fontWeight: 700,
                            boxShadow: '0 0 0 2px rgba(99,102,241,0.4)', flexShrink: 0,
                        }}>{initials}</div>
                        <div>
                            <p style={{ color: '#f1f1f5', fontSize: '13px', fontWeight: 600, lineHeight: 1.2 }}>{name}</p>
                            <p style={{ color: '#4b5563', fontSize: '11px' }}>{email}</p>
                        </div>
                    </div>

                    {/* Logout */}
                    <form action="/api/auth/logout" method="POST">
                        <button
                            type="submit"
                            style={{
                                padding: '8px 16px', borderRadius: '10px', fontSize: '13px',
                                fontWeight: 500, cursor: 'pointer',
                                border: '1px solid rgba(255,255,255,0.08)',
                                background: 'rgba(255,255,255,0.04)', color: '#6b7280',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = 'rgba(239,68,68,0.1)';
                                e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)';
                                e.currentTarget.style.color = '#f87171';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                                e.currentTarget.style.color = '#6b7280';
                            }}
                        >
                            Sign out
                        </button>
                    </form>
                </div>
            </div>
        </nav>
    );
}
