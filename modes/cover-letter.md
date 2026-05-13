# Modo: cover-letter -- Cover Letter Generation

Generate a personalized, one-page cover letter for a specific job application.

## Sources of Truth (READ before generating)

1. `config/profile.yml` -- candidate info, narrative, superpowers
2. `modes/_profile.md` -- adaptive framing per archetype
3. The evaluation report for this role (especially Block B match table + Block E personalization)
4. `cv.md` -- proof points and metrics (NEVER hardcode, always read fresh)

## Structure (3 paragraphs, max 300 words total)

### Paragraph 1: Opening Hook (3-4 sentences)
- Lead with something specific about the company or role that resonates
- Connect it to the candidate's trajectory naturally
- Tone: "I'm choosing you" -- the candidate has options and is selecting this company for concrete reasons
- Reference something REAL: a product feature, a public initiative, a team structure mentioned in the JD

### Paragraph 2: Proof Points (4-5 sentences)
- Map 2-3 specific achievements to the top JD requirements
- Pull metrics from cv.md and proof_points in profile.yml
- Each proof point: what was built + quantified outcome + relevance to this role
- Do NOT restate resume bullets verbatim. Reframe them in terms of what the candidate would bring to THIS role

### Paragraph 3: Forward-Looking Close (2-3 sentences)
- Express genuine interest in the specific work, not generic enthusiasm
- Brief mention of cultural or mission alignment if authentic
- End with a confident, warm invitation to continue the conversation

## Tone Rules

- Confident without arrogance
- Specific and concrete, never generic
- No em dashes (use commas, hyphens, or periods instead)
- No "I'm passionate about..." or "I would love the opportunity to..."
- No filler phrases: "dynamic environment", "fast-paced", "leverage my skills"
- Direct sentences. 2-3 clauses max per sentence
- Reads like a real person wrote it, not a template

## Output

1. Generate the cover letter text (3 paragraphs)
2. Read `templates/cover-letter-template.html`
3. Read `config/profile.yml` for candidate details
4. Substitute template variables:
   - `{{NAME}}` -- candidate full_name
   - `{{EMAIL}}` -- candidate email
   - `{{PHONE}}` -- candidate phone
   - `{{LOCATION}}` -- candidate location
   - `{{LINKEDIN}}` -- candidate linkedin
   - `{{DATE}}` -- today's date formatted as "Month Day, Year"
   - `{{COMPANY}}` -- company name
   - `{{ROLE}}` -- role title
   - `{{BODY}}` -- the 3 paragraphs, each wrapped in `<div class="body-paragraph">...</div>`
5. Write HTML to `output/{company-slug}/{role-slug}/cover-letter-{candidate-slug}-{company-slug}.html`
6. Generate PDF: `node generate-pdf.mjs <html-path> <pdf-path> --format=letter`
7. Report: PDF path, page count, word count

## When to Generate

- Auto-pipeline: generate for roles scoring >= 4.0
- Batch worker: generate after CV PDF step
- Manual: user asks for a cover letter for a specific role
- Skip if the application form does not accept cover letters (some only take resumes)
