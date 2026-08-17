'use client';

import { useState, useEffect, useCallback } from 'react';
import CourseCard from './CourseCard';

type Course = {
    id: number; name: string; subject: string; grade: number;
    price: number; teacher_name: string; teacher_rating: number;
    description: string; image_url: string;
};

const SUBJECTS = ['Math', 'Science', 'English', 'Coding', 'Art', 'Hindi', 'Social Studies'];
const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const SELECT_STYLE: React.CSSProperties = {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '12px',
    padding: '10px 36px 10px 14px',
    color: '#d1d5db',
    fontSize: '13px',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    cursor: 'pointer',
};

export default function CourseSearch() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [total, setTotal] = useState(0);
    const [hasMore, setHasMore] = useState(false);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [page, setPage] = useState(1);

    const [q, setQ] = useState('');
    const [debouncedQ, setDebouncedQ] = useState('');
    const [grade, setGrade] = useState('');
    const [subject, setSubject] = useState('');
    const [maxPrice, setMaxPrice] = useState('5000');
    const [minRating, setMinRating] = useState('');
    const [sortBy, setSortBy] = useState('id_asc');

    useEffect(() => {
        const t = setTimeout(() => setDebouncedQ(q), 400);
        return () => clearTimeout(t);
    }, [q]);

    useEffect(() => {
        setPage(1);
        setCourses([]);
    }, [debouncedQ, grade, subject, maxPrice, minRating, sortBy]);

    const fetchCourses = useCallback(async (pageNum: number, append = false) => {
        append ? setLoadingMore(true) : setLoading(true);
        const params = new URLSearchParams({
            q: debouncedQ, grade, subject, maxPrice, sortBy,
            page: String(pageNum),
            ...(minRating && { minRating }),
        });
        try {
            const res = await fetch(`/api/courses?${params}`);
            const data = await res.json();
            setCourses(prev => append ? [...prev, ...data.courses] : data.courses);
            setTotal(data.total);
            setHasMore(data.hasMore);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    }, [debouncedQ, grade, subject, maxPrice, minRating, sortBy]);

    useEffect(() => { fetchCourses(page, page > 1); }, [fetchCourses, page]);

    const clearFilters = () => {
        setQ(''); setGrade(''); setSubject(''); setMinRating(''); setMaxPrice('5000'); setSortBy('id_asc');
    };

    const hasActiveFilters = q || grade || subject || minRating !== '' || maxPrice !== '5000' || sortBy !== 'id_asc';

    return (
        <div>
            {/* ── Search + Filter Panel ──────────────────────────────── */}
            <div style={{
                background: 'rgba(18,18,31,0.6)', border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '20px', padding: '20px', marginBottom: '24px',
                backdropFilter: 'blur(12px)',
            }}>
                {/* Search Bar */}
                <div style={{ position: 'relative', marginBottom: '16px' }}>
                    <svg style={{
                        position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
                        width: '18px', height: '18px', color: '#4b5563', pointerEvents: 'none'
                    }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round"
                            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                    <input
                        type="text"
                        value={q}
                        onChange={e => setQ(e.target.value)}
                        placeholder="Search courses by name or subject..."
                        className="search-input"
                        style={{
                            width: '100%', background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '12px', paddingLeft: '46px', paddingRight: '44px',
                            paddingTop: '13px', paddingBottom: '13px',
                            color: '#f1f1f5', fontSize: '14px', outline: 'none',
                            transition: 'all 0.2s', boxSizing: 'border-box',
                        }}
                    />
                    {loading && q && (
                        <svg style={{
                            position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
                            animation: 'spin 0.8s linear infinite', width: '16px', height: '16px', color: '#6366f1'
                        }} viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                    )}
                </div>

                {/* Filters Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
                    <select value={grade} onChange={e => setGrade(e.target.value)} style={SELECT_STYLE}
                        onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'; }}
                        onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}>
                        <option value="">All Grades</option>
                        {GRADES.map(g => <option key={g} value={g}>Grade {g}</option>)}
                    </select>

                    <select value={subject} onChange={e => setSubject(e.target.value)} style={SELECT_STYLE}
                        onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'; }}
                        onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}>
                        <option value="">All Subjects</option>
                        {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>

                    <select value={maxPrice} onChange={e => setMaxPrice(e.target.value)} style={SELECT_STYLE}
                        onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'; }}
                        onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}>
                        <option value="5000">Any Price</option>
                        <option value="1000">Under ₹1,000</option>
                        <option value="2000">Under ₹2,000</option>
                        <option value="3000">Under ₹3,000</option>
                    </select>

                    <select value={minRating} onChange={e => setMinRating(e.target.value)} style={SELECT_STYLE}
                        onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'; }}
                        onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}>
                        <option value="">Any Rating</option>
                        <option value="4">⭐ 4.0+</option>
                        <option value="4.5">⭐ 4.5+</option>
                        <option value="4.8">⭐ 4.8+</option>
                    </select>

                    <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={SELECT_STYLE}
                        onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'; }}
                        onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}>
                        <option value="id_asc">Default Order</option>
                        <option value="price_asc">Price: Low → High</option>
                        <option value="price_desc">Price: High → Low</option>
                        <option value="rating_desc">⭐ Top Rated</option>
                    </select>
                </div>
            </div>

            {/* ── Results meta row ──────────────────────────────────── */}
            {!loading && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <p style={{ color: '#4b5563', fontSize: '13px' }}>
                        {total === 0
                            ? 'No courses match your filters'
                            : <><span style={{ color: '#9ca3af', fontWeight: 600 }}>{courses.length}</span> of <span style={{ color: '#9ca3af', fontWeight: 600 }}>{total}</span> courses</>
                        }
                    </p>
                    {hasActiveFilters && (
                        <button onClick={clearFilters} style={{
                            background: 'none', border: '1px solid rgba(239,68,68,0.25)',
                            color: '#f87171', fontSize: '12px', fontWeight: 500,
                            padding: '5px 12px', borderRadius: '8px', cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}>
                            ✕ Clear filters
                        </button>
                    )}
                </div>
            )}

            {/* ── Shimmer Skeleton ──────────────────────────────────── */}
            {loading && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                    {[...Array(6)].map((_, i) => (
                        <div key={i} style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div className="shimmer" style={{ height: '168px' }} />
                            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <div className="shimmer" style={{ height: '14px', borderRadius: '8px', width: '60%' }} />
                                <div className="shimmer" style={{ height: '14px', borderRadius: '8px' }} />
                                <div className="shimmer" style={{ height: '12px', borderRadius: '8px', width: '80%' }} />
                                <div className="shimmer" style={{ height: '12px', borderRadius: '8px', width: '40%' }} />
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                                    <div className="shimmer" style={{ height: '24px', width: '80px', borderRadius: '8px' }} />
                                    <div className="shimmer" style={{ height: '36px', width: '100px', borderRadius: '12px' }} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* ── Empty State ────────────────────────────────────────── */}
            {!loading && courses.length === 0 && (
                <div style={{
                    textAlign: 'center', padding: '80px 24px',
                    background: 'rgba(18,18,31,0.5)', border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '20px'
                }}>
                    <div style={{ fontSize: '56px', marginBottom: '16px', lineHeight: 1 }}>🔍</div>
                    <h3 style={{ color: '#f1f1f5', fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>No courses found</h3>
                    <p style={{ color: '#4b5563', fontSize: '14px', marginBottom: '24px' }}>
                        Try adjusting your search or clearing filters
                    </p>
                    <button onClick={clearFilters} style={{
                        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        border: 'none', color: '#fff', fontSize: '14px', fontWeight: 600,
                        padding: '11px 28px', borderRadius: '12px', cursor: 'pointer',
                        boxShadow: '0 4px 20px rgba(99,102,241,0.4)'
                    }}>
                        Clear all filters
                    </button>
                </div>
            )}

            {/* ── Course Grid ────────────────────────────────────────── */}
            {!loading && courses.length > 0 && (
                <>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
                        gap: '20px'
                    }}>
                        {courses.map((course, i) => (
                            <div key={course.id} style={{
                                animation: 'fadeInUp 0.4s ease both',
                                animationDelay: `${i * 0.05}s`,
                                opacity: 0, animationFillMode: 'forwards'
                            }}>
                                <CourseCard course={course} />
                            </div>
                        ))}
                    </div>

                    {/* Load More */}
                    {hasMore && (
                        <div style={{ textAlign: 'center', marginTop: '48px' }}>
                            <button
                                onClick={() => setPage(p => p + 1)}
                                disabled={loadingMore}
                                style={{
                                    padding: '13px 40px', borderRadius: '14px',
                                    border: '1px solid rgba(99,102,241,0.35)',
                                    background: 'rgba(99,102,241,0.08)', color: '#818cf8',
                                    fontSize: '14px', fontWeight: 600, cursor: loadingMore ? 'not-allowed' : 'pointer',
                                    transition: 'all 0.2s', display: 'inline-flex', alignItems: 'center', gap: '8px',
                                    opacity: loadingMore ? 0.6 : 1,
                                }}
                            >
                                {loadingMore ? (
                                    <>
                                        <svg style={{ animation: 'spin 0.8s linear infinite', width: '16px', height: '16px' }}
                                            viewBox="0 0 24 24" fill="none">
                                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                                            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                        </svg>
                                        Loading...
                                    </>
                                ) : (
                                    <>Load {total - courses.length} more courses ↓</>
                                )}
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
