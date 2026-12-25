create table project (
  id bigint primary key,
  title varchar(120) not null,
  summary varchar(500) not null,
  stack varchar(200) not null
);
insert into project values
 (1,'IntelTrace','A digital forensics platform.','Details coming soon'),
 (2,'Phishing Detection','Flags suspicious mails and URLs and keeps a copy as evidence.','Details coming soon'),
 (3,'AI Hospital Triage','An AI-assisted triage system.','LangGraph, Groq'),
 (4,'Smart Waste Management','Big data analysis of waste management data.','Hadoop, PySpark');
