This change updates `frontend/src/components/admin/Settings.jsx` to:

- Fetch users dynamically from backend (`GET /api/V1/user`).
- Support admin create / update / delete using backend endpoints:
  - Create: `POST /api/V1/register`
  - Update: `PUT /api/V1/users/{id}`
  - Delete: `DELETE /api/V1/users/{id}`

Notes:

- `UserAuthResource` only returns `id`, `name`, `email` (no password).
- Password inputs are used only for create/update requests.
