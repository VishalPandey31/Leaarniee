'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) { setError(data.error || 'Login failed'); return; }
            window.location.href = '/dashboard';
        } catch {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>

            {/* ── Left Panel — Branding ── */}
            <div style={{
                flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                padding: '48px', background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4c1d95 100%)',
                position: 'relative', overflow: 'hidden',
            }} className="hidden-mobile">
                {/* Background orbs */}
                <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(139,92,246,0.3)', filter: 'blur(60px)' }} />
                <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '250px', height: '250px', borderRadius: '50%', background: 'rgba(99,102,241,0.3)', filter: 'blur(50px)' }} />

                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', position: 'relative', zIndex: 1 }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>📚</div>
                    <span style={{ color: '#fff', fontWeight: 700, fontSize: '18px', letterSpacing: '-0.3px' }}>Learniee</span>
                </div>

                {/* Center content */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '100px', padding: '6px 16px', marginBottom: '24px' }}>
                        <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '13px', fontWeight: 500 }}>🎓 Ed-Tech Platform</span>
                    </div>
                    <h1 style={{ color: '#fff', fontSize: '40px', fontWeight: 800, lineHeight: 1.2, marginBottom: '16px', letterSpacing: '-1px' }}>
                        Find the perfect<br />course for your<br />child
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '16px', lineHeight: 1.6, maxWidth: '320px' }}>
                        Browse 20+ carefully curated courses across 7 subjects for Grade 1–12.
                    </p>

                    {/* Stats */}
                    <div style={{ display: 'flex', gap: '24px', marginTop: '40px' }}>
                        {[['20+', 'Courses'], ['7', 'Subjects'], ['8', 'Teachers']].map(([val, label]) => (
                            <div key={label}>
                                <div style={{ color: '#fff', fontSize: '24px', fontWeight: 700 }}>{val}</div>
                                <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '13px' }}>{label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Testimonial */}
                <div style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '16px', padding: '20px', position: 'relative', zIndex: 1 }}>
                    <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '14px', lineHeight: 1.6, marginBottom: '12px' }}>
                        &ldquo;My daughter&apos;s math scores improved dramatically after joining. Highly recommend!&rdquo;
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg,#f59e0b,#ef4444)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '13px', fontWeight: 700 }}>P</div>
                        <div>
                            <div style={{ color: '#fff', fontSize: '13px', fontWeight: 600 }}>Priya Sharma</div>
                            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Parent, Grade 7</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Right Panel — Form ── */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 40px', background: '#0f0f13', minWidth: '420px' }}>
                <div style={{ width: '100%', maxWidth: '400px' }}>

                    {/* Mobile logo */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '40px' }}>
                        <span style={{ fontSize: '20px' }}>📚</span>
                        <span style={{ color: '#fff', fontWeight: 700, fontSize: '18px' }}>Learniee</span>
                    </div>

                    <h2 style={{ color: '#fff', fontSize: '28px', fontWeight: 700, marginBottom: '8px', letterSpacing: '-0.5px' }}>Welcome back</h2>
                    <p style={{ color: '#6b7280', fontSize: '15px', marginBottom: '32px' }}>
                        New here?{' '}
                        <Link href="/signup" style={{ color: '#818cf8', textDecoration: 'none', fontWeight: 500 }}>
                            Create an account
                        </Link>
                    </p>

                    {/* Error */}
                    {error && (
                        <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '10px', padding: '12px 16px', marginBottom: '24px', color: '#f87171', fontSize: '14px' }}>
                            ⚠️ {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Email */}
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', color: '#9ca3af', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Email address</label>
                            <input
                                type="email" name="email" value={form.email} onChange={handleChange}
                                placeholder="you@example.com" required
                                style={{ width: '100%', background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '10px', padding: '13px 16px', color: '#fff', fontSize: '14px', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                                onFocus={e => e.target.style.borderColor = '#6366f1'}
                                onBlur={e => e.target.style.borderColor = '#2d2d44'}
                            />
                        </div>

                        {/* Password */}
                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'block', color: '#9ca3af', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Password</label>
                            <input
                                type="password" name="password" value={form.password} onChange={handleChange}
                                placeholder="Enter your password" required
                                style={{ width: '100%', background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '10px', padding: '13px 16px', color: '#fff', fontSize: '14px', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                                onFocus={e => e.target.style.borderColor = '#6366f1'}
                                onBlur={e => e.target.style.borderColor = '#2d2d44'}
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit" disabled={loading}
                            style={{ width: '100%', padding: '14px', borderRadius: '10px', border: 'none', background: loading ? '#4f46e5' : 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', fontSize: '15px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.8 : 1, transition: 'opacity 0.2s' }}
                        >
                            {loading ? (
                                <>
                                    <svg style={{ animation: 'spin 1s linear infinite', width: '16px', height: '16px' }} viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                                        <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                    </svg>
                                    Signing in...
                                </>
                            ) : 'Sign In →'}
                        </button>
                    </form>

                    <p style={{ color: '#374151', fontSize: '13px', textAlign: 'center', marginTop: '32px' }}>
                        By signing in, you agree to our Terms of Service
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
