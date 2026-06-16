# Implementation Plan - Branding Update & Local Result Tracking

Update founder branding and implement a client-side tracking system using `localStorage` to store self-check results. This allows the admin to view responses submitted on the device and fulfills the branding requirements.

Note: Since Supabase is opted out, data is stored locally in the browser. Admin results will only be visible on the device where they were submitted.

## Scope Summary
- **Content Update:** Change "Dr. Mwijage-Mshauri Mkuu wa Afya" to "Avitus Mwijage-CEO & Afyapink Founder".
- **Data Persistence:** Store all 10 self-check answers + customer lead info in `localStorage`.
- **Admin Dashboard:** Implement/Update `AdminLeads.tsx` to display records from `localStorage`.
- **Branding cleanup:** Remove "10+ Years Experience", keep "100% Trust".

## Affected Areas
- `src/App.tsx`: Branding text update and route for Admin.
- `src/components/Assessment.tsx`: Capture and pass all 10 answers.
- `src/components/LeadForm.tsx`: Save results to `localStorage`.
- `src/components/AdminLeads.tsx`: Display results from `localStorage`.

## Phases

### Phase 1: Branding & Content (Quick Fix)
- Update "Dr. Mwijage" -> "Avitus Mwijage".
- Update "Mshauri Mkuu wa Afya" -> "CEO & Afyapink Founder".
- Remove "10+ Miaka ya Uzoefu" card.
- Keep "100% Uaminifu".
- **Owner:** `quick_fix_engineer`

### Phase 2: Local Storage & Result Tracking (Frontend)
- Update `Assessment.tsx` to emit all 10 boolean answers.
- Update `LeadForm.tsx` to save the submission (name, phone, region, results) into a `localStorage` array (e.g., `afyapink_leads`).
- Create/Update `AdminLeads.tsx` to read from `localStorage` and display a table of results.
- Add a way to access the Admin view (e.g., a hidden link or specific route `/admin`).
- **Owner:** `frontend_engineer`
