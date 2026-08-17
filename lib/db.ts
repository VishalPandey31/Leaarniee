import Database from 'better-sqlite3';
import path from 'path';

// Database file ka path — project root mein learniee.db file banegi
const DB_PATH = path.join(process.cwd(), 'learniee.db');

// Singleton pattern — ek hi database connection puri app mein
let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    
    // Performance optimization
    db.pragma('journal_mode = WAL');
    
    // Tables create karo (agar pehle se exist nahi karte)
    initializeTables();
  }
  return db;
}

function initializeTables() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT NOT NULL,
      email      TEXT NOT NULL UNIQUE,
      password   TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    )
  `);

  // Courses table
  db.exec(`
    CREATE TABLE IF NOT EXISTS courses (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      name           TEXT NOT NULL,
      subject        TEXT NOT NULL,
      grade          INTEGER NOT NULL,
      price          REAL NOT NULL,
      teacher_name   TEXT NOT NULL,
      teacher_rating REAL NOT NULL,
      description    TEXT NOT NULL,
      image_url      TEXT NOT NULL
    )
  `);

  // Seed karo sirf agar courses table empty hai
  const count = db.prepare('SELECT COUNT(*) as c FROM courses').get() as { c: number };
  if (count.c === 0) {
    seedCourses();
  }
}

function seedCourses() {
  const insert = db.prepare(`
    INSERT INTO courses (name, subject, grade, price, teacher_name, teacher_rating, description, image_url)
    VALUES (@name, @subject, @grade, @price, @teacher_name, @teacher_rating, @description, @image_url)
  `);

  const courses = [
    {
      name: 'Class 5 Mathematics Mastery',
      subject: 'Math',
      grade: 5,
      price: 1500,
      teacher_name: 'Rajesh Kumar',
      teacher_rating: 4.8,
      description: 'Complete math curriculum for Grade 5 covering fractions, decimals and geometry.',
      image_url: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400',
    },
    {
      name: 'English Grammar & Writing',
      subject: 'English',
      grade: 6,
      price: 1200,
      teacher_name: 'Priya Sharma',
      teacher_rating: 4.6,
      description: 'Build strong English foundation with grammar rules and creative writing.',
      image_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400',
    },
    {
      name: 'Science Explorers Grade 7',
      subject: 'Science',
      grade: 7,
      price: 1800,
      teacher_name: 'Dr. Amit Verma',
      teacher_rating: 4.9,
      description: 'Hands-on science experiments covering physics, chemistry and biology.',
      image_url: 'https://images.unsplash.com/photo-1532094349884-543559373-543559373897?w=400',
    },
    {
      name: 'Coding with Python — Beginners',
      subject: 'Coding',
      grade: 8,
      price: 2500,
      teacher_name: 'Arjun Mehta',
      teacher_rating: 4.7,
      description: 'Learn Python from scratch. Variables, loops, functions and mini projects.',
      image_url: 'https://images.unsplash.com/photo-1526379095098-d3b20609e776?w=400',
    },
    {
      name: 'Art & Creativity Workshop',
      subject: 'Art',
      grade: 3,
      price: 800,
      teacher_name: 'Sunita Rao',
      teacher_rating: 4.5,
      description: 'Explore drawing, painting and craft through fun creative projects.',
      image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
    },
    {
      name: 'Class 10 Board Prep — Math',
      subject: 'Math',
      grade: 10,
      price: 3500,
      teacher_name: 'Ramesh Gupta',
      teacher_rating: 4.9,
      description: 'Complete CBSE Class 10 Math preparation with mock tests and PYQs.',
      image_url: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400',
    },
    {
      name: 'Hindi Language & Literature',
      subject: 'Hindi',
      grade: 6,
      price: 900,
      teacher_name: 'Kavita Mishra',
      teacher_rating: 4.3,
      description: 'Strengthen Hindi reading, writing and comprehension skills.',
      image_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400',
    },
    {
      name: 'Junior Science Lab — Grade 4',
      subject: 'Science',
      grade: 4,
      price: 1100,
      teacher_name: 'Dr. Neha Singh',
      teacher_rating: 4.6,
      description: 'Fun experiments to build scientific curiosity in young learners.',
      image_url: 'https://images.unsplash.com/photo-1532094349884-543559373897?w=400',
    },
    {
      name: 'Web Development for Teens',
      subject: 'Coding',
      grade: 9,
      price: 3000,
      teacher_name: 'Arjun Mehta',
      teacher_rating: 4.8,
      description: 'Build real websites with HTML, CSS and JavaScript.',
      image_url: 'https://images.unsplash.com/photo-1526379095098-d3b20609e776?w=400',
    },
    {
      name: 'Class 12 Physics — JEE Foundation',
      subject: 'Science',
      grade: 12,
      price: 5000,
      teacher_name: 'Dr. Amit Verma',
      teacher_rating: 4.9,
      description: 'Build JEE-level physics concepts from Class 12 NCERT and beyond.',
      image_url: 'https://images.unsplash.com/photo-1532094349884-543559373897?w=400',
    },
    {
      name: 'Spoken English for Kids',
      subject: 'English',
      grade: 2,
      price: 700,
      teacher_name: 'Priya Sharma',
      teacher_rating: 4.4,
      description: 'Build confidence in spoken English through activities and conversations.',
      image_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400',
    },
    {
      name: 'Algebra Fundamentals Grade 8',
      subject: 'Math',
      grade: 8,
      price: 2000,
      teacher_name: 'Rajesh Kumar',
      teacher_rating: 4.7,
      description: 'Master algebra — equations, inequalities and graphs step by step.',
      image_url: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400',
    },
    {
      name: 'Music for Young Learners',
      subject: 'Art',
      grade: 1,
      price: 600,
      teacher_name: 'Vijay Bhatt',
      teacher_rating: 4.2,
      description: 'Introduction to rhythm, beats and basic music theory for kids.',
      image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
    },
    {
      name: 'Social Studies — India & World',
      subject: 'Social Studies',
      grade: 7,
      price: 1000,
      teacher_name: 'Meera Joshi',
      teacher_rating: 4.1,
      description: 'Explore Indian history, geography and civics in an engaging format.',
      image_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400',
    },
    {
      name: 'Class 11 Chemistry Basics',
      subject: 'Science',
      grade: 11,
      price: 4000,
      teacher_name: 'Dr. Neha Singh',
      teacher_rating: 4.8,
      description: 'Build strong chemistry fundamentals for Class 11 students.',
      image_url: 'https://images.unsplash.com/photo-1532094349884-543559373897?w=400',
    },
    {
      name: 'Mental Math Champions',
      subject: 'Math',
      grade: 3,
      price: 850,
      teacher_name: 'Ramesh Gupta',
      teacher_rating: 4.5,
      description: 'Speed math techniques — multiplication tables and mental calculations.',
      image_url: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400',
    },
    {
      name: 'Creative Writing Workshop',
      subject: 'English',
      grade: 9,
      price: 1600,
      teacher_name: 'Kavita Mishra',
      teacher_rating: 4.6,
      description: 'Develop storytelling skills, character building and narrative writing.',
      image_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400',
    },
    {
      name: 'Scratch Programming for Kids',
      subject: 'Coding',
      grade: 4,
      price: 1200,
      teacher_name: 'Arjun Mehta',
      teacher_rating: 4.4,
      description: 'Learn programming logic through Scratch — drag and drop coding fun.',
      image_url: 'https://images.unsplash.com/photo-1526379095098-d3b20609e776?w=400',
    },
    {
      name: 'Class 6 Complete Science',
      subject: 'Science',
      grade: 6,
      price: 1300,
      teacher_name: 'Dr. Amit Verma',
      teacher_rating: 4.7,
      description: 'Full NCERT Science coverage for Grade 6 with visual explanations.',
      image_url: 'https://images.unsplash.com/photo-1532094349884-543559373897?w=400',
    },
    {
      name: 'Dance & Movement for Kids',
      subject: 'Art',
      grade: 2,
      price: 750,
      teacher_name: 'Sunita Rao',
      teacher_rating: 4.3,
      description: 'Fun dance sessions to build coordination, rhythm and expression.',
      image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
    },
  ];

  // Transaction use karo — ya toh sab insert ho ya koi nahi
  const insertMany = db.transaction((items: typeof courses) => {
    for (const course of items) {
      insert.run(course);
    }
  });

  insertMany(courses);
  console.log('✅ Database seeded with 20 courses!');
}

