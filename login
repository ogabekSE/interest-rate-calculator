curl -X POST http://example.com/api/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"secret"}'

Response:
HTTP/1.1 200 OK
{
  "token": "eyJhbGci...",
  "user": {"id":123,"name":"Test User"}
}
