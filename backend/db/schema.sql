-- PTU Event Management System Database Schema

-- Drop tables if they exist (for clean setup)
DROP TABLE IF EXISTS registrations CASCADE;
DROP TABLE IF EXISTS events CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('admin', 'student')),
  department VARCHAR(255),
  student_id VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Events table
CREATE TABLE events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  date TIMESTAMP NOT NULL,
  venue VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  capacity INTEGER DEFAULT 100,
  organizer VARCHAR(255),
  status VARCHAR(20) DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'ongoing', 'completed', 'cancelled')),
  created_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Registrations table
CREATE TABLE registrations (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  event_id INTEGER REFERENCES events(id) ON DELETE CASCADE,
  registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'waitlisted')),
  UNIQUE(user_id, event_id)
);

-- Seed admin user (password: admin123)
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@ptu.edu.in', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Seed sample students (password: student123)
INSERT INTO users (name, email, password, role, department, student_id) VALUES
('Arun Kumar', 'arun@ptu.edu.in', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'student', 'Computer Science', 'CS2021001'),
('Priya Sharma', 'priya@ptu.edu.in', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'student', 'Electronics', 'EC2021002'),
('Rahul Verma', 'rahul@ptu.edu.in', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'student', 'Mechanical', 'ME2021003');

-- Seed sample events
INSERT INTO events (title, description, date, venue, category, capacity, organizer, status, created_by) VALUES
('Guest Lecture: Industry Insights on Cloud Computing', 'Join us for an insightful session by industry experts on the latest trends in cloud computing and its applications in modern software development.', '2026-04-06 10:00:00', 'Lecture Hall 1, Academic Block', 'Lecture', 150, 'Department of CSE', 'upcoming', 1),
('Workshop on AI & Machine Learning', 'A hands-on workshop covering fundamentals of AI and ML with practical exercises using Python and TensorFlow.', '2026-04-08 09:00:00', 'Seminar Hall - Block B', 'Workshop', 80, 'AI Research Club', 'upcoming', 1),
('Cultural Fest - Techno Utsav 2026', 'Annual cultural festival featuring music, dance, drama, and technical exhibitions. Open to all students.', '2026-04-15 09:00:00', 'University Auditorium', 'Cultural', 500, 'Student Council', 'upcoming', 1),
('Hackathon 2026', '24-hour coding competition where teams build innovative solutions to real-world problems.', '2026-04-20 08:00:00', 'Innovation Lab, Block C', 'Competition', 200, 'Computer Science Association', 'upcoming', 1),
('Sports Day - Annual Athletics Meet', 'Annual sports meet featuring track and field events, team sports, and individual competitions.', '2026-04-25 07:00:00', 'University Sports Ground', 'Sports', 300, 'Sports Committee', 'upcoming', 1),
('Seminar on Cybersecurity', 'Expert panel discussion on cybersecurity threats and defense strategies in 2026.', '2026-04-30 11:00:00', 'Conference Hall - Admin Block', 'Seminar', 100, 'Information Security Club', 'upcoming', 1);

-- Sample registrations
INSERT INTO registrations (user_id, event_id, status) VALUES
(2, 1, 'confirmed'),
(2, 2, 'confirmed'),
(3, 1, 'confirmed'),
(3, 3, 'confirmed'),
(4, 2, 'confirmed');
