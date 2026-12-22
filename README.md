# ApplyFlow — Job Application Tracker

A full-stack job application tracker built with **Java 17, Spring Boot 3, Spring Data JPA, MySQL, HTML, CSS, and JavaScript**.

## Features

- Add, view, edit, and delete job applications
- Track statuses: Applied, Interview, Offer, and Rejected
- Save company, role, location, job type, salary/CTC, date applied, recruiter details, job URL, and notes
- Search by company or role and filter by application status
- Dashboard cards showing total applications, applied, interviews, and offers
- Responsive desktop and mobile interface
- REST API backed by MySQL

## Tech stack

| Layer | Technology |
| --- | --- |
| Backend | Java 17, Spring Boot 3 |
| API | Spring Web REST |
| Persistence | Spring Data JPA, Hibernate |
| Database | MySQL 8 |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Build | Maven |

## Requirements

- JDK 17 or newer
- Maven 3.8+
- MySQL 8+

## Run locally

1. Clone the repository.
2. Create a MySQL database (or allow the configured URL to create it):

   `CREATE DATABASE job_tracker;`

3. Configure database credentials. Defaults are username `root` and an empty password. You can override them with environment variables:

   - `DB_URL` — defaults to `jdbc:mysql://localhost:3306/job_tracker?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC`
   - `DB_USERNAME`
   - `DB_PASSWORD`

4. Start the application from the project root:

   `mvn spring-boot:run`

5. Open [http://localhost:8080](http://localhost:8080).

The frontend is served by Spring Boot from `src/main/resources/static`.

## REST API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/applications` | List applications |
| GET | `/api/applications?search=java` | Search company or role |
| GET | `/api/applications?status=Interview` | Filter by status |
| GET | `/api/applications/{id}` | Get one application |
| POST | `/api/applications` | Create application |
| PUT | `/api/applications/{id}` | Update application |
| DELETE | `/api/applications/{id}` | Delete application |
| GET | `/api/applications/stats` | Dashboard counts |

### Example create request

```json
{
  "company": "Infosys",
  "role": "Java Developer",
  "location": "Pune",
  "jobType": "Full-time",
  "salary": "4–6 LPA",
  "status": "Applied",
  "appliedDate": "2026-12-22",
  "recruiterName": "",
  "recruiterEmail": "",
  "jobUrl": "",
  "notes": "Applied through company careers page"
}
```

## Project structure

```text
src/
├── main/
│   ├── java/com/ashu/jobtracker/
│   │   ├── JobTrackerApplication.java
│   │   ├── controller/JobApplicationController.java
│   │   ├── model/JobApplication.java
│   │   └── repository/JobApplicationRepository.java
│   └── resources/
│       ├── application.properties
│       └── static/
│           ├── index.html
│           ├── styles.css
│           └── app.js
└── test/
```

## Notes

This project is intended as a learning and portfolio application. The default Hibernate schema update setting is convenient for local development; use database migrations, authentication/authorization, HTTPS, and managed secrets before deploying it for real users.

## License

No license has been added. All rights reserved by the repository owner unless a license is added.
