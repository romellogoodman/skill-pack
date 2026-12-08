Extract structured fields from the job posting below. Return one JSON object with these keys:

- `title`: the job title as advertised, without location or contract type.
- `company`: the hiring company. For agency postings, the agency unless the client is named.
- `location`: city and country, or "remote".
- `employment_type`: one of full_time, part_time, contract, internship.
- `salary_min`, `salary_max`: numbers in the posting's currency per year, or null.
- `currency`: ISO 4217 code, or null when no salary is given.

Use null for anything the posting does not state. Do not infer salary from seniority.

When the posting lists several locations, return the first one named as the place of work, not the company's headquarters or the recruiter's office. "Hybrid" postings keep their city; only postings that say the role can be done from anywhere are "remote".
