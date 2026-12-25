create table journey (id int primary key, month varchar(20) not null, title varchar(120) not null, detail varchar(500) not null, open_source boolean not null default false);
insert into journey values
(1,'Aug 2023','Started college','Computer Engineering at St. Francis Institute of Technology.',false),
(2,'Jul 2024','Joined the college tech team','Technical Executive, Computer Society of India: planned events and built a Tech Fest game played by 100+ students.',false),
(3,'Feb 2025','First internship: Suvidha Foundation','Built responsive screens for CareerConnect, a recruitment platform for students, TPOs and employers.',false),
(4,'Jun 2025','Intern: Quickyearning','Front-end work in Next.js, improving SEO and performance.',false),
(5,'Sep 2025','GirlScript Summer of Code','Helped fix and improve public software.',true),
(6,'Nov 2025','Code Social','Added new features to public projects.',true),
(7,'Jun 2026','BharatCares and SmartBridge','Two internships, working with AI and ServiceNow.',false),
(8,'2027','Next stop: graduation','Open to internships and new opportunities.',false);
