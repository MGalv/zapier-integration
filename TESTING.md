# Testing Guide for Wistia Zapier Integration

This guide covers multiple ways to test your Zapier integration.

## Prerequisites

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Login to Zapier** (if not already logged in):
   ```bash
   zapier login
   ```
   Use credentials: `galaviz.lm@gmail.com` / `Vanalen.gku1069`

3. **Have your Wistia API token ready**:
   ```
   49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f
   ```

---

## Method 1: Local Testing with `zapier invoke` (Recommended for Quick Tests)

This method allows you to test triggers and actions locally without pushing to Zapier.

### Test Authentication

```bash
zapier invoke authentication test \
  --authData '{"apiToken": "49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f"}'
```

Expected: Should return account information from Wistia.

### Test Trigger (New Media)

```bash
zapier invoke trigger newMedia \
  --authData '{"apiToken": "49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f"}'
```

Expected: Should return an array of media objects from your Wistia account.

### Test Action (Update Media)

First, get a `hashed_id` from your Wistia account (you can get this from the trigger test above or from your Wistia dashboard).

```bash
zapier invoke create updateMedia \
  --authData '{"apiToken": "49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f"}' \
  --inputData '{"hashed_id": "YOUR_HASHED_ID_HERE", "name": "Updated Name", "description": "Updated Description"}'
```

Replace `YOUR_HASHED_ID_HERE` with an actual hashed_id from your Wistia account.

Expected: Should return the updated media object.

---

## Method 2: Push to Zapier and Test in UI (Recommended for Full Testing)

This is the most realistic way to test, as it simulates how users will interact with your integration.

### Step 1: Push to Zapier

```bash
zapier push
```

This will:
- Upload your integration to Zapier
- Create/update your integration in the Zapier platform
- Give you a URL to your integration (e.g., `https://developer.zapier.com/app/1234`)

### Step 2: Test Authentication

1. Go to https://developer.zapier.com
2. Find your integration in the list
3. Click on it to open
4. Go to the **Authentication** tab
5. Click **Connect a New Account**
6. Enter your Wistia API token: `49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f`
7. Click **Yes, Continue**
8. Expected: Should show "Connected" with your account name

### Step 3: Test Trigger

1. Go to https://zapier.com/apps
2. Search for your integration (it may be under "My Apps" or have a custom name)
3. Click **Create Zap**
4. Select your integration as the trigger app
5. Choose **New Media** trigger
6. Click **Continue**
7. Connect your account (if not already connected)
8. Click **Test trigger**
9. Expected: Should show a list of media files from your Wistia account

### Step 4: Test Action

1. In the same Zap (or create a new one)
2. Add an action step
3. Select your integration
4. Choose **Update Media** action
5. Click **Continue**
6. Fill in the fields:
   - **Media Hashed ID**: Get this from a media file in your Wistia account
   - **Name**: (optional) New name for the media
   - **Description**: (optional) New description
7. Click **Test action**
8. Expected: Should return the updated media object
9. Verify in your Wistia account that the media was actually updated

---

## Method 3: Unit Testing with Jest (Optional)

For more comprehensive testing, you can create unit tests. Create a `test` directory and test files:

### Example Test File: `test/triggers.test.js`

```javascript
const zapier = require('zapier-platform-core');
const App = require('../dist/index').default;
const appTester = zapier.createAppTester(App);

describe('triggers', () => {
  test('newMedia trigger', async () => {
    const bundle = {
      authData: {
        apiToken: process.env.WISTIA_API_TOKEN || '49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f'
      }
    };
    
    const results = await appTester(App.triggers.newMedia.operation.perform, bundle);
    expect(Array.isArray(results)).toBe(true);
    if (results.length > 0) {
      expect(results[0]).toHaveProperty('id');
      expect(results[0]).toHaveProperty('name');
      expect(results[0]).toHaveProperty('hashed_id');
    }
  });
});
```

### Example Test File: `test/creates.test.js`

```javascript
const zapier = require('zapier-platform-core');
const App = require('../dist/index').default;
const appTester = zapier.createAppTester(App);

describe('creates', () => {
  test('updateMedia action', async () => {
    const bundle = {
      authData: {
        apiToken: process.env.WISTIA_API_TOKEN || '49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f'
      },
      inputData: {
        hashed_id: 'YOUR_HASHED_ID_HERE', // Replace with actual hashed_id
        name: 'Test Updated Name',
        description: 'Test Updated Description'
      }
    };
    
    const result = await appTester(App.creates.updateMedia.operation.perform, bundle);
    expect(result).toHaveProperty('id');
    expect(result).toHaveProperty('name');
    expect(result.name).toBe('Test Updated Name');
  });
});
```

### Run Tests

```bash
npm test
# or
zapier test
```

---

## Method 4: Manual API Testing (Debugging)

If you want to test the Wistia API directly to verify it works:

### Test Authentication

```bash
curl -H "Authorization: Bearer 49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f" \
  https://api.wistia.com/v1/account.json
```

### Test List Media

```bash
curl -H "Authorization: Bearer 49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f" \
  "https://api.wistia.com/v1/medias.json?sort_by=created&sort_direction=desc&per_page=5"
```

### Test Update Media

```bash
curl -X PUT \
  -H "Authorization: Bearer 49e10c1e4b34b350215c902463659f5306e2950980e6d0750623ea4b65642d1f" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "name=Test+Name&description=Test+Description" \
  https://api.wistia.com/v1/medias/YOUR_HASHED_ID_HERE.json
```

---

## Troubleshooting

### Issue: "Authentication failed"
- Verify your API token is correct
- Check that the token has proper permissions in Wistia
- Ensure you're using Bearer token format

### Issue: "Trigger returns no results"
- Check if your Wistia account has media files
- Verify the API token has read permissions
- Check the API response format matches expectations

### Issue: "Action fails to update"
- Verify the `hashed_id` is correct (not the numeric `id`)
- Check that the API token has write permissions
- Ensure at least one field (name or description) is provided

### Issue: "zapier invoke" command not found
- Make sure you've built the project: `npm run build`
- Verify zapier CLI is installed: `zapier --version`
- Check that you're in the project root directory

### Issue: "Validation errors"
- Run `npm run build` first
- Run `zapier validate` to see specific errors
- Check that all required fields are properly configured

---

## Quick Test Checklist

- [ ] Project builds successfully (`npm run build`)
- [ ] Integration validates (`zapier validate`)
- [ ] Authentication test passes (`zapier invoke authentication test`)
- [ ] Trigger returns media list (`zapier invoke trigger newMedia`)
- [ ] Action updates media successfully (`zapier invoke create updateMedia`)
- [ ] Integration pushes to Zapier (`zapier push`)
- [ ] Can connect account in Zapier UI
- [ ] Can test trigger in Zapier UI
- [ ] Can test action in Zapier UI
- [ ] Can create a full Zap workflow

---

## Next Steps After Testing

1. **Fix any issues** found during testing
2. **Update documentation** if needed
3. **Test edge cases** (empty results, invalid IDs, etc.)
4. **Consider adding error handling** for common failure scenarios
5. **Submit for review** if building a public integration

