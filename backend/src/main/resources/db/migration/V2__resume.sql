delete from project;
alter table project add column period varchar(40) not null default '';
insert into project(id,title,period,summary,stack) values
(1,'ExamGuard','Aug 2026 - Oct 2026','Exam paper leak detection: content extraction, text preprocessing, similarity matching and risk scoring to flag leaked or highly similar content and raise alerts.','Python, FastAPI, NLP, OCR, Sentence Transformers, MongoDB, Telegram API, REST APIs, React, Git'),
(2,'MailOps','June 2026 - July 2026','AI-powered email assistant that writes replies from the email content and a chosen tone, with a browser extension for Gmail.','Java, Spring Boot, Spring AI, Google Gemini API, React.js, Git'),
(3,'CampusConnect','Jan 2026 - May 2026','Campus management app with QR-based attendance, OCR-based scanning and automated email notifications.','React Native, Expo, Express.js, Node.js, MongoDB, Git'),
(4,'SmartCode','July 2025 - Nov 2025','Coding assistance tool that builds problem-solving skills through step-by-step hints.','TypeScript, PostgreSQL, React.js, Express.js, Node.js, MongoDB, Git');

create table experience (id int primary key, role varchar(80) not null, org varchar(120) not null, period varchar(40) not null, detail varchar(500) not null);
insert into experience values
(1,'Front-end Developer','Quickyearning Private Limited, Mumbai','June 2025 - Sep 2025','Contributed to frontend development with Next.js while improving SEO and performance; researched 10+ freelance platforms and created a 15-page internal reference guide.'),
(2,'Web Developer','Suvidha Foundation, Nagpur','Feb 2025 - Mar 2025','Built responsive interfaces for CareerConnect, a recruitment platform connecting students, TPOs and employers, with job search, application and dashboard workflows.'),
(3,'Technical Executive','Computer Society of India, SFIT','July 2024 - June 2025','Helped plan and run technical activities, including an interactive Tech Fest game played by 100+ students.');

create table skill (id int primary key, category varchar(60) not null, items varchar(300) not null);
insert into skill values
(1,'Languages','Java, Python, JavaScript, C, C++, SQL'),
(2,'Web and Frameworks','HTML, CSS, React.js, Next.js, Node.js, Express.js, TypeScript, Flask, PHP'),
(3,'Databases and Tools','MySQL, MongoDB, PostgreSQL, Git, GitHub, Docker'),
(4,'Concepts','OOP, DBMS, REST APIs, Data Structures and Algorithms, NLP');
