'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignupPage() {
    const router = useRouter();
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
        setLoading(true);
        setError('');
        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) { setError(data.error || 'Signup failed'); return; }
            window.location.href = '/login';
        } catch {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
    const strengthColor = ['#2d2d44', '#ef4444', '#f59e0b', '#22c55e'][strength];
    const strengthLabel = ['', 'Weak', 'Fair', 'Strong'][strength];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>

            {/* ── Left Panel ── */}
            <div style={{
                flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                padding: '48px', background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)',
                position: 'relative', overflow: 'hidden',
            }} className="hidden-mobile">
                <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '350px', height: '350px', borderRadius: '50%', background: 'rgba(139,92,246,0.25)', filter: 'blur(70px)' }} />
                <div style={{ position: 'absolute', bottom: '-80px', left: '50px', width: '280px', height: '280px', borderRadius: '50%', background: 'rgba(99,102,241,0.2)', filter: 'blur(60px)' }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', position: 'relative', zIndex: 1 }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>📚</div>
                    <span style={{ color: '#fff', fontWeight: 700, fontSize: '18px' }}>Learniee</span>
                </div>

                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h1 style={{ color: '#fff', fontSize: '38px', fontWeight: 800, lineHeight: 1.2, marginBottom: '16px', letterSpacing: '-1px' }}>
                        Start your child&apos;s<br />learning journey<br />today
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '15px', lineHeight: 1.7 }}>
                        Join thousands of parents who trust Learniee to find the best courses for their children.
                    </p>

                    {/* Feature list */}
                    <div style={{ marginTop: '36px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        {[
                            ['✅', 'Search & filter 20+ courses by grade, subject, price'],
                            ['✅', 'Verified teachers with real ratings'],
                            ['✅', 'Free account — no credit card required'],
                        ].map(([icon, text]) => (
                            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontSize: '16px' }}>{icon}</span>
                                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '14px' }}>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', gap: '2px', marginBottom: '12px' }}>
                        {[1, 2, 3, 4, 5].map(i => <span key={i} style={{ fontSize: '14px' }}>⭐</span>)}
                    </div>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', lineHeight: 1.6, marginBottom: '12px' }}>
                        &ldquo;Found the perfect coding course for my son in minutes. The filters are incredibly helpful!&rdquo;
                    </p>
                    <div style={{ color: '#a78bfa', fontSize: '13px', fontWeight: 600 }}>— Rahul Verma, Parent</div>
                </div>
            </div>

            {/* ── Right Panel — Form ── */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 40px', background: '#0f0f13', minWidth: '420px' }}>
                <div style={{ width: '100%', maxWidth: '400px' }}>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '40px' }}>
                        <span style={{ fontSize: '20px' }}>📚</span>
                        <span style={{ color: '#fff', fontWeight: 700, fontSize: '18px' }}>Learniee</span>
                    </div>

                    <h2 style={{ color: '#fff', fontSize: '28px', fontWeight: 700, marginBottom: '8px', letterSpacing: '-0.5px' }}>Create account</h2>
                    <p style={{ color: '#6b7280', fontSize: '15px', marginBottom: '32px' }}>
                        Already have an account?{' '}
                        <Link href="/login" style={{ color: '#818cf8', textDecoration: 'none', fontWeight: 500 }}>Sign in</Link>
                    </p>

                    {error && (
                        <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '10px', padding: '12px 16px', marginBottom: '24px', color: '#f87171', fontSize: '14px' }}>
                            ⚠️ {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Name */}
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', color: '#9ca3af', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Full name</label>
                            <input
                                type="text" name="name" value={form.name} onChange={handleChange}
                                placeholder="Vishal Pandey" required
                                style={{ width: '100%', background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '10px', padding: '13px 16px', color: '#fff', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                                onFocus={e => e.target.style.borderColor = '#6366f1'}
                                onBlur={e => e.target.style.borderColor = '#2d2d44'}
                            />
                        </div>

                        {/* Email */}
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', color: '#9ca3af', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Email address</label>
                            <input
                                type="email" name="email" value={form.email} onChange={handleChange}
                                placeholder="you@example.com" required
                                style={{ width: '100%', background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '10px', padding: '13px 16px', color: '#fff', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                                onFocus={e => e.target.style.borderColor = '#6366f1'}
                                onBlur={e => e.target.style.borderColor = '#2d2d44'}
                            />
                        </div>

                        {/* Password */}
                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'block', color: '#9ca3af', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Password</label>
                            <input
                                type="password" name="password" value={form.password} onChange={handleChange}
                                placeholder="Min. 6 characters" required
                                style={{ width: '100%', background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '10px', padding: '13px 16px', color: '#fff', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                                onFocus={e => e.target.style.borderColor = '#6366f1'}
                                onBlur={e => e.target.style.borderColor = '#2d2d44'}
                            />
                            {/* Strength bar */}
                            {form.password.length > 0 && (
                                <div style={{ marginTop: '8px' }}>
                                    <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
                                        {[1, 2, 3].map(i => (
                                            <div key={i} style={{ height: '3px', flex: 1, borderRadius: '4px', background: i <= strength ? strengthColor : '#2d2d44', transition: 'background 0.3s' }} />
                                        ))}
                                    </div>
                                    {strengthLabel && <span style={{ fontSize: '12px', color: strengthColor }}>{strengthLabel}</span>}
                                </div>
                            )}
                        </div>

                        <button
                            type="submit" disabled={loading}
                            style={{ width: '100%', padding: '14px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', fontSize: '15px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.8 : 1 }}
                        >
                            {loading ? (
                                <>
                                    <svg style={{ animation: 'spin 1s linear infinite', width: '16px', height: '16px' }} viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                                        <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                    </svg>
                                    Creating account...
                                </>
                            ) : 'Create Account →'}
                        </button>
                    </form>

                    <p style={{ color: '#374151', fontSize: '12px', textAlign: 'center', marginTop: '24px', lineHeight: 1.5 }}>
                        By creating an account, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </div>

            <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } }
      `}</style>
        </div>
    );
}
