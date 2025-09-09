## Brief overview

Project-specific guidelines for JWT authentication development, focusing on secure coding practices, modern tech stack preferences, and development workflow for authentication systems.

## Tech stack preferences

- **Backend**: Node.js with Express.js or Fastify for API development
- **Database**: PostgreSQL or MongoDB with proper indexing for user management
- **JWT Library**: jsonwebtoken (Node.js) or jose for more modern implementations
- **Validation**: joi, zod, or express-validator for request validation
- **Security**: bcrypt or argon2 for password hashing, helmet for security headers
- **Testing**: Jest or Vitest for unit tests, supertest for API testing

## Security best practices

- Always hash passwords using bcrypt with minimum 12 salt rounds or argon2
- Implement proper JWT token expiration (15-30 minutes for access tokens)
- Use refresh tokens with longer expiration and secure storage
- Validate and sanitize all inputs before processing
- Implement rate limiting for authentication endpoints
- Use HTTPS in production and secure cookie settings
- Store sensitive configuration in environment variables
- Implement proper error handling without exposing sensitive information

## Coding conventions

- Use TypeScript for type safety in authentication flows
- Follow RESTful API design for authentication endpoints (/auth/login, /auth/register, /auth/refresh)
- Implement middleware pattern for JWT verification
- Use async/await over promises for cleaner error handling
- Keep authentication logic modular and testable
- Use meaningful variable names (accessToken, refreshToken, hashedPassword)
- Implement proper logging for security events without exposing sensitive data

## Development workflow

- Start with security requirements and threat modeling
- Implement authentication middleware before protected routes
- Write tests for both success and failure scenarios
- Test token expiration and refresh mechanisms
- Validate JWT payload structure and required claims
- Use environment-specific configurations for development and production
- Implement proper database connection handling and cleanup

## Error handling and validation

- Return consistent error responses with appropriate HTTP status codes
- Implement input validation before authentication attempts
- Handle JWT parsing and verification errors gracefully
- Provide clear but non-revealing error messages for security
- Log authentication failures for monitoring
- Implement account lockout mechanisms for repeated failures

## Testing strategy

- Unit tests for authentication utilities and middleware
- Integration tests for complete authentication flows
- Test edge cases like expired tokens and malformed requests
- Mock external dependencies in tests
- Test both successful authentication and failure scenarios
- Validate token generation and verification processes