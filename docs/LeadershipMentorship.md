# Leadership & Mentorship

## 1. Onboarding a Junior Engineer

To onboard a junior engineer, I would start with a structured walkthrough of the project architecture (Express + PostgreSQL + Docker).
I'd pair program with them to set up the environment locally, run the tests, and make their first small contribution (e.g., adding a new seed restaurant). I'd also provide clear documentation (README + API examples) and assign progressively more complex tasks, with frequent check-ins to answer questions. The goal is to build confidence and give them ownership of small features early.

## 2. Coding Standards & PR Review Practices

I would enforce TypeScript strict mode, Prettier for formatting, and ESLint for consistent coding style. Each PR should include unit tests where applicable and clear commit messages.
In code reviews, I'd emphasize readability, maintainability, and separation of concerns (controller vs. service vs. model). I would encourage constructive feedback focused on improving the code rather than criticizing the individual. Reviews would also be an opportunity to teach — for example, explaining why a query should be optimized or why error handling matters.

## 3. Dividing Responsibilities with 2 More Engineers

With a team of three, I would divide responsibilities as follows:

- **Engineer A (Backend APIs):** Focus on Express routes, validation, and service logic.  
- **Engineer B (Database & Queries):** Own PostgreSQL schema design, indexing, query optimization, and seeding.  
- **Engineer C (Infra & Integration):** Handle Docker setup, CI/CD pipelines, environment configuration, and observability (logging, monitoring).  

Collaboration would be encouraged via shared code reviews and occasional pair programming, but clear ownership ensures accountability and efficiency.
