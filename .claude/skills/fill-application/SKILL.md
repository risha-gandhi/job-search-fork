---
name: fill-application
description: "Automated application form filler for high-scoring job roles. Use this skill whenever the user wants to fill out job applications, apply to roles from the tracker, or says things like 'fill applications', 'apply to roles above X score', 'start applying', or 'fill forms for top roles'. Also triggers on dispatch commands like 'fill apps' or 'apply to ready roles'. This skill reads evaluation reports, opens job URLs in Chrome MCP, fills application forms using profile data, uploads tailored PDFs and cover letters, drafts custom question answers, and STOPS before Submit for human review."
---

# Skill: fill-application — Automated Application Form Filler

Fill job application forms for roles that scored above threshold, using evaluation reports, tailored CVs, and cover letters. Always stops before Submit for human approval.

## When This Runs

- User triggers from dispatch: "fill applications", "apply to ready roles", "fill apps >= 3.5"
- User asks to apply to a specific role
- Scheduled task triggers it after a pipeline run surfaces high-scoring roles

## Prerequisites

Before filling any application, verify these exist:
1. Evaluation report in `reports/` for the role
2. Tailored PDF in `output/{company}/{role}/` or `output/` root
3. Cover letter PDF (generate if missing using `modes/cover-letter.md`)
4. `config/profile.yml` loaded with candidate data
5. `cv.md` available for custom question context

## Phase 1: Identify Candidates

```
1. Read data/applications.md
2. Filter for roles where:
   - Score >= threshold (default 3.5, configurable via ">= X.X" in prompt)
   - Status is NOT: Applied, Form Ready, SKIP, Rejected, Discarded
   - Status IS: Evaluated (or similar active states)
3. Sort by score descending
4. Present list to user for confirmation before proceeding
```

## Phase 2: Prepare Materials (per role)

For each role to fill:

```
1. Read the evaluation report (reports/{num}-{slug}.md)
2. Locate the tailored PDF:
   - Check output/{company-slug}/{role-slug}/*.pdf
   - Fallback: output/cv-risha-gandhi-{company}-*.pdf
3. Check for cover letter:
   - If missing -> generate using modes/cover-letter.md workflow
   - Read templates/cover-letter-template.html
   - Generate 3-paragraph letter from report Blocks B + E
   - Render HTML -> PDF via generate-pdf.mjs
4. Compile answers context from report Blocks B (match) + F (interview stories)
```

## Phase 3: Fill Application Form

Use Chrome MCP tools (`mcp__Claude_in_Chrome__*`) for all browser interaction:

```
1. Navigate to the job URL from the report header
2. Verify posting is still active (has Apply button / form visible)
   - If closed -> update tracker to "Discarded", skip, report to user
3. Click Apply / Start Application
4. Fill standard fields from config/profile.yml:
   - Full name: candidate.full_name
   - Email: candidate.email
   - Phone: candidate.phone
   - Location: candidate.location (or location.city + location.country)
   - LinkedIn: candidate.linkedin
   - Current company: from cv.md most recent role
   - Current title: from cv.md most recent role
5. Handle work authorization / visa questions:
   - "Will you now or in the future require sponsorship?" -> Yes
   - "Are you authorized to work in the US?" -> Yes (H-1B is valid work auth)
   - Visa status: H-1B
6. Upload resume PDF (use file_upload tool with the tailored PDF path)
7. Upload cover letter PDF if the form has a field for it
8. Handle education fields:
   - Degree 1: MS Business Analytics, University of Texas at Dallas, 2021
   - Degree 2: BBA Finance, University of Mumbai, 2019
   - Add additional degrees if form allows
9. Handle work experience fields (from cv.md, most recent 3):
   - Job 1: iCapital -- current role
   - Job 2: Warner Music Group -- previous role
   - Job 3: LMI -- earlier role
```

## Phase 4: Custom Questions

For open-text questions (why this role, additional info, etc.):

```
1. Read the question carefully
2. Draft answer using:
   - Report Block B (CV match analysis) for "why you're qualified"
   - Report Block F (STAR stories) for behavioral questions
   - Report Block E (personalization plan) for "why this company"
   - Profile narrative.superpowers for "what's unique about you"
3. Keep answers concise (150-250 words for long-form, 1-2 sentences for short)
4. Tone: confident, specific, no filler phrases
5. Reference concrete metrics from cv.md proof points
```

### Common question patterns:

| Question Pattern | Source |
|-----------------|--------|
| "Why this role/company?" | Report intro + Block E company-specific framing |
| "Describe relevant experience" | Block B top 3 strongest matches |
| "Salary expectations" | profile.yml compensation.target_range |
| "How did you hear about us?" | "Job board" or specific portal from scan |
| "Are you willing to relocate?" | Check report Block A location field; answer accordingly |
| "Additional information" | Brief career-ops narrative + key differentiator |

## Phase 5: STOP Before Submit

**CRITICAL: NEVER click Submit/Send/Apply.**

```
1. Take a screenshot of the completed form (use computer screenshot tool)
2. Present summary to user:
   - Company + Role
   - Fields filled
   - Custom answers drafted
   - Files uploaded
   - Any fields left blank or uncertain
3. Update applications.md status to "Form Ready"
4. Wait for user approval
5. ONLY if user explicitly says "submit" / "send it" / "go ahead":
   - Click Submit
   - Update applications.md status to "Applied"
   - Suggest: run /career-ops contacto for LinkedIn outreach
```

## ATS-Specific Tips

### Greenhouse (job-boards.greenhouse.io)
- Standard form, fields are usually straightforward
- Resume upload accepts PDF
- Custom questions appear below standard fields
- "Submit Application" button at bottom

### Netflix (explore.jobs.netflix.net)
- May redirect to Workday or internal ATS
- Sometimes requires account creation (STOP and tell user)
- Custom questions often about content industry experience

### iCIMS (many large companies)
- Cross-origin iframe: access via `document.getElementById('icims_content_iframe').contentDocument`
- Comboboxes need jQuery: `$(input).val(text).trigger('input').trigger('keyup')` then click `<li>`
- Multi-step forms -- navigate all pages before stopping
- File upload may need the iframe's file input ref

### Lever (jobs.lever.co)
- Simple single-page form
- Resume + optional cover letter upload
- Custom questions inline

### Ashby (jobs.ashbyhq.com)
- Modern React forms -- fields may need click -> type -> blur sequence
- File upload is drag-and-drop style, use file_upload tool

## Error Handling

- **Posting closed**: Update tracker to "Discarded", report to user, move to next
- **Requires account creation**: STOP, tell user to create account manually, resume after
- **CAPTCHA / bot detection**: STOP, tell user to complete manually, resume after
- **Form validation errors**: Screenshot the error, adjust field, retry once
- **File upload fails**: Try alternative upload method, or tell user to upload manually

## Output

After completing all roles:

```
## Application Fill Summary

| # | Company | Role | Score | Status | Notes |
|---|---------|------|-------|--------|-------|
| X | Company | Role | X.X/5 | Form Ready | All fields filled, awaiting review |
| Y | Company | Role | X.X/5 | Discarded | Posting closed |

Files generated:
- output/{company}/{role}/cover-letter-*.pdf (if new)

Next steps:
- Review each "Form Ready" application and approve submission
- Run /career-ops contacto for LinkedIn outreach on submitted apps
```
