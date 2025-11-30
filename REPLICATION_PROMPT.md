# AI Replication Prompt for Wistia Zapier Integration

Use this prompt to guide an AI assistant in creating a complete Zapier integration project from scratch.

---

## Main Prompt

```
I need you to create a complete Zapier Platform CLI integration project using TypeScript and Node.js that integrates with the Wistia API. Follow these requirements step by step:

## Project Requirements

### 1. Environment Setup
- Use Node.js v25.2.1 (or latest stable via nvm)
- Initialize a new Zapier integration project
- Configure TypeScript with proper compilation settings
- Set up proper project structure with src/, dist/, and organized subdirectories

### 2. Wistia API Integration
- API Documentation: https://docs.wistia.com/docs/making-api-requests
- API Base URL: https://api.wistia.com/v1/
- Authentication: Bearer token authentication (API token in Authorization header)
- Rate Limit: 600 requests per minute

### 3. Authentication Implementation
- Type: Custom authentication with API token field
- Field: apiToken (string, required)
- Test endpoint: GET https://api.wistia.com/v1/account.json
- Use beforeRequest hook to add Bearer token to all requests automatically
- Connection label should use account.name from test response

### 4. Trigger: New Media
- Key: newMedia
- Noun: Media
- Display: "New Media" - "Triggers when a new media file is uploaded to Wistia"
- Endpoint: GET https://api.wistia.com/v1/medias.json
- Parameters:
  - sort_by: 'created'
  - sort_direction: 'desc'
  - per_page: 100 (or from bundle.meta.page if available)
- Return: response.data (array of media objects)
- Sample data structure:
  {
    id: 123456,
    name: 'Sample Video',
    type: 'Video',
    created: '2024-01-01T00:00:00+00:00',
    updated: '2024-01-01T00:00:00+00:00',
    duration: 120.5,
    hashed_id: 'abc123',
    description: 'Sample video description',
    progress: 100,
    status: 'ready',
    thumbnail: { url: 'https://embed.wistia.com/deliveries/abc123.jpg' }
  }
- Output fields: id, name, type, created, updated, duration, hashed_id, description, progress, status

### 5. Action: Update Media
- Key: updateMedia
- Noun: Media
- Display: "Update Media" - "Updates an existing media file in Wistia"
- Endpoint: PUT https://api.wistia.com/v1/medias/{hashed_id}.json
- Input fields:
  - hashed_id (string, required): Media Hashed ID (e.g., abc123)
  - name (string, optional): New name for the media file
  - description (string, optional): New description for the media file
- Request format: URL-encoded form data (application/x-www-form-urlencoded)
- Only include fields in request body if they have values
- Return: response.data (updated media object)
- Sample response same as trigger sample
- Output fields: Same as trigger

### 6. TypeScript Configuration
- Use TypeScript 5.3+ with strict mode
- Target: ES2020, Module: CommonJS
- Source directory: src/
- Output directory: dist/
- Include proper type checking but use 'any' for Zapier-specific objects (z, bundle) since Zapier Platform Core doesn't export TypeScript types
- Use 'as const' for string literal types in field definitions

### 7. Project Structure
```
project-root/
├── src/
│   ├── index.ts              # Main app definition
│   ├── authentication.ts     # Auth configuration
│   ├── triggers/
│   │   └── newMedia.ts       # Trigger implementation
│   └── creates/
│       └── updateMedia.ts    # Action implementation
├── dist/                     # Compiled output (gitignored)
├── package.json
├── tsconfig.json
├── .gitignore                # Must exclude .zapierrc, node_modules, dist
└── README.md
```

### 8. Package Configuration
- Main entry: dist/index.js
- Dependencies: zapier-platform-core@15.0.0
- Dev dependencies: typescript@^5.3.3, @types/node@^20.10.0
- Scripts:
  - build: tsc
  - validate: zapier validate
  - push: zapier push
  - test: zapier test

### 9. Validation Requirements
- Must pass `zapier validate` without structural errors
- No invalid properties in display objects (e.g., 'important' is not allowed)
- All required fields must be properly typed
- Authentication test must be configured

### 10. Security & Best Practices
- Never commit .zapierrc file (add to .gitignore)
- Never hardcode API tokens
- Use environment variables or Zapier's secure storage for credentials
- Document known vulnerabilities in dependencies (zapier-platform-core@15.0.0 has transitive dependency vulnerabilities)

### 11. Documentation Requirements
Create a comprehensive README.md with:
- High-level description of Wistia API and supported use cases
- Tradeoffs made during development
- Assumptions that affected the solution
- AI tools used (if any) and example prompts
- Setup instructions
- Project structure
- Security notes
- Known limitations
- Future enhancement ideas

### 12. Code Quality
- Use async/await for all API calls
- Proper error handling through Zapier's built-in mechanisms
- Clean, readable code with comments where necessary
- Follow Zapier Platform best practices
- Use descriptive variable names

## Implementation Steps

1. Create project structure and configuration files (package.json, tsconfig.json, .gitignore)
2. Set up TypeScript compilation
3. Implement authentication module
4. Implement trigger module
5. Implement action module
6. Create main index.ts that exports the app definition
7. Build and validate the integration
8. Create comprehensive README
9. Test compilation and validation

## Important Notes

- Zapier Platform Core doesn't export TypeScript types, so use plain objects with 'any' types for z and bundle parameters
- The beforeRequest hook should handle authentication headers automatically
- PUT requests to Wistia API require URL-encoded form data
- Use 'as const' for string literal types in field type definitions
- Ensure all display objects follow Zapier's schema (no extra properties)
- The trigger should return an array, the action should return a single object

## Expected Deliverables

1. Complete working Zapier integration
2. TypeScript source code that compiles without errors
3. Integration that passes zapier validate
4. Comprehensive README.md
5. Proper .gitignore file
6. All configuration files (package.json, tsconfig.json)

Please implement this step by step, ensuring each component works before moving to the next. Test compilation and validation at each stage.
```

---

## Additional Guidance for AI Assistant

When implementing this prompt, the AI should:

1. **Start with Structure**: Create all configuration files first (package.json, tsconfig.json, .gitignore)

2. **Build Incrementally**: 
   - Start with authentication
   - Then add trigger
   - Then add action
   - Finally wire everything together in index.ts

3. **Validate Frequently**: Run `npm run build` and `zapier validate` after each major component

4. **Handle TypeScript Carefully**: 
   - Don't try to import non-existent types from zapier-platform-core
   - Use `any` for Zapier-specific parameters (z, bundle)
   - Use `as const` for string literal types

5. **Follow Zapier Patterns**:
   - Use z.request() for all HTTP calls
   - Return response.data from API calls
   - Use proper field types ('string', 'integer', 'datetime', etc.)
   - Include sample data and outputFields

6. **Test Assumptions**:
   - Verify API endpoint formats match Wistia documentation
   - Ensure authentication headers are properly formatted
   - Check that PUT request body format matches API requirements

7. **Document Everything**: Include comprehensive comments and README documentation

## Common Pitfalls to Avoid

- Don't use TypeScript types that don't exist (Authentication, Trigger, Create, App)
- Don't add invalid properties to display objects
- Don't forget to add .zapierrc to .gitignore
- Don't hardcode API tokens
- Don't forget to compile TypeScript before validating
- Don't use incorrect HTTP methods or content types for API calls
- Don't forget to handle optional fields properly in actions

## Success Criteria

The integration is complete when:
- ✅ TypeScript compiles without errors
- ✅ `zapier validate` passes without structural errors
- ✅ Authentication is properly configured
- ✅ Trigger returns array of media objects
- ✅ Action updates media and returns updated object
- ✅ README is comprehensive and accurate
- ✅ All files are properly structured and organized

