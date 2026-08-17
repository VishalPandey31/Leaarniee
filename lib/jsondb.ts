import fs from 'fs';
import path from 'path';

// Vercel pe filesystem read-only hai — /tmp use karo production mein
const IS_PROD = process.env.NODE_ENV === 'production';
const DATA_DIR = IS_PROD ? '/tmp' : path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');


type User = { id: number; name: string; email: string; password: string; created_at: string; };
type Course = { id: number; name: string; subject: string; grade: number; price: number; teacher_name: string; teacher_rating: number; description: string; image_url: string; };
type DB = { users: User[]; courses: Course[]; };

// ── Read / Write ──────────────────────────────────────────────────────────────
function readDb(): DB {
    if (!fs.existsSync(DB_PATH)) initDb();
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function writeDb(data: DB): void {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

function initDb(): void {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
    writeDb({ users: [], courses: SEED_COURSES });
}

// ── User Operations ───────────────────────────────────────────────────────────
export function findUserByEmail(email: string): User | undefined {
    return readDb().users.find(u => u.email === email);
}

export function createUser(name: string, email: string, password: string): number {
    const db = readDb();
    const id = db.users.length > 0 ? Math.max(...db.users.map(u => u.id)) + 1 : 1;
    db.users.push({ id, name, email, password, created_at: new Date().toISOString() });
    writeDb(db);
    return id;
}

// ── Course Search ─────────────────────────────────────────────────────────────
type SearchOptions = {
    q?: string; grade?: string; subject?: string;
    minPrice?: string; maxPrice?: string; minRating?: string;
    sortBy?: string; page?: number; limit?: number;
};

export function searchCourses(opts: SearchOptions) {
    const db = readDb();
    let courses = [...db.courses];

    if (opts.q) {
        const q = opts.q.toLowerCase();
        courses = courses.filter(c => c.name.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q));
    }
    if (opts.grade) courses = courses.filter(c => c.grade === parseInt(opts.grade!));
    if (opts.subject) courses = courses.filter(c => c.subject === opts.subject);
    if (opts.minPrice) courses = courses.filter(c => c.price >= parseFloat(opts.minPrice!));
    if (opts.maxPrice) courses = courses.filter(c => c.price <= parseFloat(opts.maxPrice!));
    if (opts.minRating) courses = courses.filter(c => c.teacher_rating >= parseFloat(opts.minRating!));

    if (opts.sortBy === 'price_asc') courses.sort((a, b) => a.price - b.price);
    if (opts.sortBy === 'price_desc') courses.sort((a, b) => b.price - a.price);
    if (opts.sortBy === 'rating_desc') courses.sort((a, b) => b.teacher_rating - a.teacher_rating);
    if (opts.sortBy === 'rating_asc') courses.sort((a, b) => a.teacher_rating - b.teacher_rating);

    const total = courses.length;
    const limit = opts.limit || 9;
    const page = opts.page || 1;
    const offset = (page - 1) * limit;
    const paged = courses.slice(offset, offset + limit);

    return { courses: paged, total, page, totalPages: Math.ceil(total / limit), hasMore: offset + paged.length < total };
}

// ── Seed Data ─────────────────────────────────────────────────────────────────
const SEED_COURSES: Course[] = [
    { id: 1, name: 'Class 5 Mathematics Mastery', subject: 'Math', grade: 5, price: 1500, teacher_name: 'Rajesh Kumar', teacher_rating: 4.8, description: 'Complete math curriculum for Grade 5 covering fractions, decimals and geometry.', image_url: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400' },
    { id: 2, name: 'English Grammar & Writing', subject: 'English', grade: 6, price: 1200, teacher_name: 'Priya Sharma', teacher_rating: 4.6, description: 'Build strong English foundation with grammar rules and creative writing.', image_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400' },
    { id: 3, name: 'Science Explorers Grade 7', subject: 'Science', grade: 7, price: 1800, teacher_name: 'Dr. Amit Verma', teacher_rating: 4.9, description: 'Hands-on science experiments covering physics, chemistry and biology.', image_url: 'https://images.unsplash.com/photo-1532094349884-543559373897?w=400' },
    { id: 4, name: 'Coding with Python — Beginners', subject: 'Coding', grade: 8, price: 2500, teacher_name: 'Arjun Mehta', teacher_rating: 4.7, description: 'Learn Python from scratch. Variables, loops, functions and mini projects.', image_url: 'https://images.unsplash.com/photo-1526379095098-d3b20609e776?w=400' },
    { id: 5, name: 'Art & Creativity Workshop', subject: 'Art', grade: 3, price: 800, teacher_name: 'Sunita Rao', teacher_rating: 4.5, description: 'Explore drawing, painting and craft through fun creative projects.', image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400' },
    { id: 6, name: 'Class 10 Board Prep — Math', subject: 'Math', grade: 10, price: 3500, teacher_name: 'Ramesh Gupta', teacher_rating: 4.9, description: 'Complete CBSE Class 10 Math preparation with mock tests and PYQs.', image_url: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400' },
    { id: 7, name: 'Hindi Language & Literature', subject: 'Hindi', grade: 6, price: 900, teacher_name: 'Kavita Mishra', teacher_rating: 4.3, description: 'Strengthen Hindi reading, writing and comprehension skills.', image_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400' },
    { id: 8, name: 'Junior Science Lab — Grade 4', subject: 'Science', grade: 4, price: 1100, teacher_name: 'Dr. Neha Singh', teacher_rating: 4.6, description: 'Fun experiments to build scientific curiosity in young learners.', image_url: 'https://images.unsplash.com/photo-1532094349884-543559373897?w=400' },
    { id: 9, name: 'Web Development for Teens', subject: 'Coding', grade: 9, price: 3000, teacher_name: 'Arjun Mehta', teacher_rating: 4.8, description: 'Build real websites with HTML, CSS and JavaScript.', image_url: 'https://images.unsplash.com/photo-1526379095098-d3b20609e776?w=400' },
    { id: 10, name: 'Class 12 Physics — JEE Foundation', subject: 'Science', grade: 12, price: 5000, teacher_name: 'Dr. Amit Verma', teacher_rating: 4.9, description: 'Build JEE-level physics concepts from Class 12 NCERT and beyond.', image_url: 'https://images.unsplash.com/photo-1532094349884-543559373897?w=400' },
    { id: 11, name: 'Spoken English for Kids', subject: 'English', grade: 2, price: 700, teacher_name: 'Priya Sharma', teacher_rating: 4.4, description: 'Build confidence in spoken English through activities and conversations.', image_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400' },
    { id: 12, name: 'Algebra Fundamentals Grade 8', subject: 'Math', grade: 8, price: 2000, teacher_name: 'Rajesh Kumar', teacher_rating: 4.7, description: 'Master algebra — equations, inequalities and graphs step by step.', image_url: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400' },
    { id: 13, name: 'Music for Young Learners', subject: 'Art', grade: 1, price: 600, teacher_name: 'Vijay Bhatt', teacher_rating: 4.2, description: 'Introduction to rhythm, beats and basic music theory for kids.', image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400' },
    { id: 14, name: 'Social Studies — India & World', subject: 'Social Studies', grade: 7, price: 1000, teacher_name: 'Meera Joshi', teacher_rating: 4.1, description: 'Explore Indian history, geography and civics in an engaging format.', image_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400' },
    { id: 15, name: 'Class 11 Chemistry Basics', subject: 'Science', grade: 11, price: 4000, teacher_name: 'Dr. Neha Singh', teacher_rating: 4.8, description: 'Build strong chemistry fundamentals for Class 11 students.', image_url: 'https://images.unsplash.com/photo-1532094349884-543559373897?w=400' },
    { id: 16, name: 'Mental Math Champions', subject: 'Math', grade: 3, price: 850, teacher_name: 'Ramesh Gupta', teacher_rating: 4.5, description: 'Speed math techniques — multiplication tables and mental calculations.', image_url: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400' },
    { id: 17, name: 'Creative Writing Workshop', subject: 'English', grade: 9, price: 1600, teacher_name: 'Kavita Mishra', teacher_rating: 4.6, description: 'Develop storytelling skills, character building and narrative writing.', image_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400' },
    { id: 18, name: 'Scratch Programming for Kids', subject: 'Coding', grade: 4, price: 1200, teacher_name: 'Arjun Mehta', teacher_rating: 4.4, description: 'Learn programming logic through Scratch — drag and drop coding fun.', image_url: 'https://images.unsplash.com/photo-1526379095098-d3b20609e776?w=400' },
    { id: 19, name: 'Class 6 Complete Science', subject: 'Science', grade: 6, price: 1300, teacher_name: 'Dr. Amit Verma', teacher_rating: 4.7, description: 'Full NCERT Science coverage for Grade 6 with visual explanations.', image_url: 'https://images.unsplash.com/photo-1532094349884-543559373897?w=400' },
    { id: 20, name: 'Dance & Movement for Kids', subject: 'Art', grade: 2, price: 750, teacher_name: 'Sunita Rao', teacher_rating: 4.3, description: 'Fun dance sessions to build coordination, rhythm and expression.', image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400' },
];
