# Supabase Policies

Phase 8 defines the first P0 schema in `supabase/migrations/001_initial_schema.sql`.

## Tables

- `profiles`: one row per authenticated user.
- `resumes`: the canonical saved Resume JSON for each user.
- `resume_versions`: job-specific copies of a saved resume.
- `diagnosis_reports`: structured diagnosis metadata and suggestions only.
- `export_records`: export attempts and PDF status metadata.
- `events`: sanitized analytics events.

## RLS Rules

- RLS is enabled on every table.
- `profiles`: authenticated users can select, insert, and update only their own profile row.
- `resumes`: authenticated users can select, insert, update, and delete only rows where `user_id = auth.uid()`.
- `resume_versions`: authenticated users can select, update, and delete only their own rows. Inserts and updates also require the parent resume to belong to the same user.
- `diagnosis_reports`: authenticated users can select, insert, and delete only their own reports. Inserts require the parent resume to belong to the same user.
- `export_records`: authenticated users can select, insert, and delete only their own records. Inserts require the parent resume to belong to the same user.
- `events`: anonymous and authenticated clients can insert sanitized events. Authenticated users can select only their own events.

## Privacy Constraints

- `events.payload` rejects keys that could contain full resume text, full contact data, or raw error stacks: `resumeText`, `rawResume`, `fullResume`, `fullContact`, `phone`, `email`, `errorStack`, `stack`.
- `diagnosis_reports` stores scores, issues, suggestions, `prompt_version`, and `model`; it does not store full pasted resume text.
- Deleting a resume cascades related versions, diagnosis reports, and export records.

## Phase 8 Validation

Local RLS execution requires a configured Supabase project. In this repository phase, RLS was validated by reviewing:

- `alter table ... enable row level security` exists for every P0 table.
- Every user-owned table has `auth.uid()` ownership checks.
- Version, diagnosis, and export inserts verify parent resume ownership.
- Analytics events have both policy-level ownership checks and a database-level sensitive-key constraint.
