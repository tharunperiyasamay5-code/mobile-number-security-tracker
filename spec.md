# Mobile Number Security Tracker

## Current State
New project. No existing backend or frontend code.

## Requested Changes (Diff)

### Add
- User authentication (login/logout) so only the owner can access their data
- Ability to add and manage multiple phone numbers
- Registration tracker: log which websites, apps, or services a phone number is registered with
- Each registration entry has: service name, category (Social Media, Banking, Shopping, Email, Unknown, Other), date added, notes, and a risk level (Safe, Suspicious, Malware/Virus)
- Security alerts: visually highlight entries marked as Suspicious or Malware/Virus with warnings
- Safe folder: secure private vault per user storing personal info (name, primary number, bio/notes)
- History/timeline view: chronological list of all registration entries per phone number
- Dashboard: overview of all tracked numbers with alert counts

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend (Motoko):
   - User profile store: save name, primary number, notes per authenticated user
   - Phone number store: CRUD for multiple phone numbers per user
   - Registration entry store: CRUD for registration entries linked to a phone number
   - Fields: service name, category, date, notes, risk level (Safe/Suspicious/Malware)
   - Query functions: get all numbers for a user, get all entries for a number, get entries by risk level

2. Frontend (React):
   - Login page (Internet Identity)
   - Dashboard: list of tracked phone numbers with summary badges (total entries, alert count)
   - Add/edit phone number modal
   - Registration list view per phone number with timeline layout
   - Add/edit registration entry form (service name, category, date, notes, risk level)
   - Alert indicators: red badge for Malware, orange for Suspicious entries
   - Safe folder page: view/edit personal profile info
   - Navigation: Dashboard, Safe Folder, Logout
