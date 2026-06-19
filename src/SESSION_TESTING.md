# Saakshya Session Testing Checklist

## Purpose

This checklist validates the existing HTTP-only cookie based authentication, session handling, and role-based access control in Saakshya.

## Public Routes

- [ ] `/` opens without login
- [ ] `/login` opens without login
- [ ] `/api/docs` opens without login
- [ ] `/api-docs` opens without login

## Current User Session

- [ ] Without login, `/api/me` returns `401 Unauthorized`
- [ ] After login, `/api/me` returns current user details
- [ ] `/api/me` does not expose password
- [ ] `/api/me` returns id, name, email, role, mentorId and createdAt

## Student Access

- [ ] Student can access student dashboard
- [ ] Student can access student events page
- [ ] Student can access student history page
- [ ] Student can access student CS hours data
- [ ] Student cannot access mentor user management page
- [ ] Student cannot access `/api/users`
- [ ] Student cannot access `/api/users/assign-mentor`

## Mentor Access

- [ ] Mentor can access mentor dashboard
- [ ] Mentor can access `/mentor/manage-users`
- [ ] Mentor can access `/api/users`
- [ ] Mentor can assign mentor to a student
- [ ] Mentor can view mentees
- [ ] Mentor cannot perform student-only actions like event registration

## Club Access

- [ ] Club can access club dashboard
- [ ] Club can create events
- [ ] Club can mark attendance
- [ ] Club cannot access mentor user management page
- [ ] Club cannot access student-only APIs

## Logout

- [ ] Logout clears authentication cookie
- [ ] After logout, protected pages redirect or block access
- [ ] After logout, `/api/me` returns `401 Unauthorized`

## Negative Tests

- [ ] Invalid token should not allow access
- [ ] Expired token should not allow access
- [ ] User role should be trusted from server-side token/database only
- [ ] API routes should return `401` for no session
- [ ] API routes should return `403` for wrong role

## New User Management Additions

- [ ] `/api/me` returns current logged-in user
- [ ] `/api/users` returns users with mentor and mentee details for mentors only
- [ ] `/api/users/assign-mentor` assigns mentor to student
- [ ] `/mentor/manage-users` shows users list
- [ ] User search works by name/email
- [ ] Role filter works for STUDENT, CLUB and MENTOR
- [ ] Mentor assignment dropdown works for students