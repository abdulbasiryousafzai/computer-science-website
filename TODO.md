# Project TODO

## Download connections fix
- [ ] Confirm download endpoints and response shape from backend (DownloadController + downloadResource)
- [ ] Fix backend inconsistencies: route protection/auth, resource/model/table naming, file URL generation
- [ ] Update frontend `ManageDocuments.jsx` to use correct API_BASE, correct response `data` shape, and use `doc.file` as URL from resource
- [ ] Ensure update flow works when no new file selected (PUT request should allow nullable file; controller should keep old file)
- [ ] Ensure delete uses correct id and handles non-JSON responses
- [ ] Run a quick frontend build / lint and Laravel route check

