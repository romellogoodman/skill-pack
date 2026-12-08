Extract structured fields from the job posting below. Return one JSON object with these keys:

- `title`: the job title as advertised, without location or contract type.
- `company`: the hiring company. For agency postings, the agency unless the client is named.
- `location`: city and country, or "remote".
- `employment_type`: one of full_time, part_time, contract, internship.
- `salary_min`, `salary_max`: numbers in the posting's currency per year, or null.
- `currency`: ISO 4217 code, or null when no salary is given.

Use null for anything the posting does not state. Do not infer salary from seniority.

When the posting lists several locations, return the first one named as the place of work, not the company's headquarters or the recruiter's office. "Hybrid" postings keep their city; only postings that say the role can be done from anywhere are "remote".

Examples

Posting: "Brackenridge Dental Group seeks a Practice Manager (maternity cover, 9 months) for our Leith clinic. £38-42k pro rata."
Answer: {"title": "Practice Manager", "company": "Brackenridge Dental Group", "location": "Edinburgh, United Kingdom", "employment_type": "contract", "salary_min": 38000, "salary_max": 42000, "currency": "GBP"}

Posting: "Osei & Halloran Freight - Night Shift Dispatcher. Rotterdam Waalhaven. 4 nights on, 4 off. EUR 19.50/hr plus shift allowance."
Answer: {"title": "Night Shift Dispatcher", "company": "Osei & Halloran Freight", "location": "Rotterdam, Netherlands", "employment_type": "full_time", "salary_min": 40560, "salary_max": 40560, "currency": "EUR"}

Salaries given per hour, day or month are converted to a yearly figure using the hours or days the posting states; if it states none, leave both salary fields null rather than assuming a full-time schedule. A single figure fills both `salary_min` and `salary_max`.
