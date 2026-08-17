'use client';

type Course = {
  id: number;
  name: string;
  subject: string;
  grade: number;
  price: number;
  teacher_name: string;
  teacher_rating: number;
  description: string;
  image_url: string;
};

const SUBJECT_META: Record<string, { color: string; bg: string; border: string; icon: string }> = {
  Math: { color: '#60a5fa', bg: 'rgba(96,165,250,0.1)', border: 'rgba(96,165,250,0.25)', icon: '📐' },
  Science: { color: '#34d399', bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.25)', icon: '🔬' },
  English: { color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.25)', icon: '📖' },
  Coding: { color: '#fb923c', bg: 'rgba(251,146,60,0.1)', border: 'rgba(251,146,60,0.25)', icon: '💻' },
  Art: { color: '#f472b6', bg: 'rgba(244,114,182,0.1)', border: 'rgba(244,114,182,0.25)', icon: '🎨' },
  Hindi: { color: '#f87171', bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.25)', icon: '📝' },
  'Social Studies': { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.25)', icon: '🌍' },
};

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
      {[1, 2, 3, 4, 5].map(i => {
        const filled = i <= full || (i === full + 1 && hasHalf);
        return (
          <svg key={i} width="12" height="12" viewBox="0 0 24 24"
            fill={filled ? '#f59e0b' : 'rgba(255,255,255,0.1)'}
            stroke={filled ? '#f59e0b' : 'rgba(255,255,255,0.15)'}
            strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.562.562 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
        );
      })}
      <span style={{ color: '#f59e0b', fontSize: '12px', fontWeight: 600, marginLeft: '3px' }}>
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export default function CourseCard({ course }: { course: Course }) {
  const meta = SUBJECT_META[course.subject] ?? { color: '#9ca3af', bg: 'rgba(156,163,175,0.1)', border: 'rgba(156,163,175,0.2)', icon: '📚' };

  return (
    <div className="course-card" style={{
      background: 'rgba(18,18,31,0.8)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '20px', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
    }}>

      {/* Image */}
      <div style={{ height: '168px', overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
        <img
          src={course.image_url}
          alt={course.name}
          className="card-img"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          onError={e => {
            const el = e.target as HTMLImageElement;
            el.style.display = 'none';
            el.parentElement!.style.background = `linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.2))`;
          }}
        />
        {/* Dark overlay at bottom for readability */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(12,12,24,0.7) 0%, transparent 60%)'
        }} />

        {/* Grade badge */}
        <div style={{
          position: 'absolute', top: '12px', right: '12px',
          background: 'rgba(8,8,16,0.75)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.12)',
          color: '#e5e7eb', fontSize: '11px', fontWeight: 600,
          padding: '4px 10px', borderRadius: '8px', letterSpacing: '0.03em'
        }}>
          Grade {course.grade}
        </div>

        {/* Subject badge (bottom left inside image) */}
        <div style={{
          position: 'absolute', bottom: '12px', left: '12px',
          background: meta.bg, border: `1px solid ${meta.border}`,
          color: meta.color, fontSize: '11px', fontWeight: 600,
          padding: '4px 10px', borderRadius: '8px',
          display: 'flex', alignItems: 'center', gap: '5px',
          backdropFilter: 'blur(8px)'
        }}>
          <span style={{ fontSize: '12px' }}>{meta.icon}</span>
          {course.subject}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1, gap: '10px' }}>

        {/* Title */}
        <h3 style={{
          color: '#f1f1f5', fontWeight: 700, fontSize: '14px',
          lineHeight: 1.45, letterSpacing: '-0.2px',
          display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical', overflow: 'hidden'
        }}>
          {course.name}
        </h3>

        {/* Description */}
        <p style={{
          color: '#4b5563', fontSize: '12px', lineHeight: 1.65,
          display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1
        }}>
          {course.description}
        </p>

        {/* Teacher row */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 0', borderTop: '1px solid rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: meta.bg, border: `1px solid ${meta.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '13px', fontWeight: 700, color: meta.color, flexShrink: 0
            }}>
              {course.teacher_name.charAt(0)}
            </div>
            <div>
              <p style={{ color: '#9ca3af', fontSize: '11px', fontWeight: 500 }}>
                {course.teacher_name}
              </p>
              <StarRating rating={course.teacher_rating} />
            </div>
          </div>
        </div>

        {/* Price row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div>
            <p style={{ color: '#4b5563', fontSize: '10px', fontWeight: 500, marginBottom: '1px' }}>Course Fee</p>
            <p style={{ color: '#f1f1f5', fontSize: '20px', fontWeight: 800, letterSpacing: '-0.5px' }}>
              ₹{course.price.toLocaleString('en-IN')}
            </p>
          </div>
          <button className="enroll-btn" style={{
            padding: '10px 20px', borderRadius: '12px',
            fontSize: '13px', fontWeight: 600, color: '#fff',
            border: 'none', cursor: 'pointer',
            letterSpacing: '-0.1px'
          }}>
            Enroll Now →
          </button>
        </div>
      </div>
    </div>
  );
}
