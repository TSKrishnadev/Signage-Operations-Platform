# Quick Start: Testing Your Integration

## 5-Minute Integration Test

### Step 1: Verify Environment Variables (1 min)

1. Go to v0 Sidebar → **Vars**
2. Check these are set:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. If missing, get from: https://supabase.com/dashboard → Settings → API

**Status:** ✅ Ready if both are set

### Step 2: Test Create (2 min)

1. Open your app and go to `/customers`
2. Click the "Add Customer" button
3. Fill the form:
   ```
   Name: "Test Integration"
   Email: "test-integration@example.com"
   Phone: "555-0123"
   City: "San Francisco"
   ```
4. Click Submit
5. Wait 2-3 seconds for dialog to close

**Expected Result:** Dialog closes, page refreshes, new customer appears in table

### Step 3: Verify in Supabase (1 min)

1. Open https://supabase.com/dashboard
2. Select your project
3. Go to **SQL Editor**
4. Run:
   ```sql
   SELECT id, name, email FROM customers 
   WHERE email = 'test-integration@example.com'
   LIMIT 1;
   ```

**Expected Result:** Your test customer appears in results

### Step 4: Check for Errors (1 min)

1. Press `F12` to open DevTools
2. Go to **Console** tab
3. Look for any red error messages
4. If you see errors, note them and check Troubleshooting section

---

## Using the Integration Test Component

Add to any page to automatically test everything:

```typescript
// app/test/page.tsx
import { IntegrationTest } from '@/components/integration-test'

export default function TestPage() {
  return (
    <div className="p-8">
      <h1 className="mb-6 text-2xl font-bold">Integration Tests</h1>
      <IntegrationTest />
    </div>
  )
}
```

Then visit `/test` and click "Run Tests"

---

## What's Working ✅

Your integration includes:

### Forms (Frontend)
- CustomerForm
- ProjectForm
- InstallationForm
- MaintenanceForm

### Server Actions
- Create, Update, Delete for all entities
- Automatic cache invalidation
- Error handling with user feedback

### API Layer
- Full CRUD operations
- Supabase integration
- Type safety with TypeScript

### Database
- Customers table
- Projects table
- Installations table
- And 6 more...

---

## Common Tasks

### Add a New Customer
```
1. Go to /customers
2. Click "Add Customer" button
3. Fill name, email (required)
4. Click Submit
5. Check table for new entry
```

### Add a New Project
```
1. Go to /projects
2. Click "Add Project" button
3. Select customer
4. Fill project details
5. Click Submit
```

### Add Installation
```
1. Go to /installations
2. Click "Add Installation" button
3. Fill location, scheduled date
4. Click Submit
```

### Create Maintenance Request
```
1. Go to /maintenance
2. Click "New Request" button
3. Fill issue type, priority
4. Click Submit
```

---

## Monitoring Submissions

### In Browser Console (F12)

Look for success logs:
```
[v0] Form submission started
[v0] Server action called
[v0] Data received from database
```

Look for error logs:
```
[v0] Form submission error: [error message]
```

### In Network Tab (F12 → Network)

You won't see direct API calls because we use Next.js Server Actions.
Instead, check the **Console** tab for logs.

### In Supabase Dashboard

1. Go to your Supabase project
2. Click **Table Editor**
3. Select the table (e.g., 'customers')
4. New records appear immediately

---

## Troubleshooting

### "Form doesn't submit"
- Check all required fields are filled
- Look at console (F12) for errors
- Verify environment variables are set

### "Error message appears"
- Read the error message carefully
- Check if email already exists
- Verify Supabase is running (status.supabase.com)

### "Data not saving"
- Manually refresh page (F5)
- Check Supabase dashboard directly
- Look at console for details

### "Environment variables missing"
- Go to v0 Vars (sidebar)
- Add NEXT_PUBLIC_SUPABASE_URL
- Add NEXT_PUBLIC_SUPABASE_ANON_KEY
- Get values from Supabase Dashboard → Settings

---

## Testing Checklist

```
☐ Environment variables set
☐ Can open /customers page
☐ "Add Customer" button visible
☐ Dialog opens when clicked
☐ Form fields render
☐ Can fill form without errors
☐ Submit button works
☐ Dialog closes after submit
☐ New data appears in table
☐ Data exists in Supabase dashboard
☐ No errors in console
☐ Can create customers/projects/etc
```

If all checked ✅, integration is **fully functional**!

---

## Files to Review

For more details, see:

- **INTEGRATION_TESTING_GUIDE.md** - Comprehensive testing guide
- **INTEGRATION_VERIFICATION.md** - Detailed verification report
- **/app/actions.ts** - Server action implementations
- **/lib/api.ts** - API layer functions
- **/components/forms/** - Form components
- **/components/dialogs/** - Dialog components

---

## Getting Help

If something doesn't work:

1. **Check console** (F12) - Look for error messages
2. **Read the error** - Usually tells you what's wrong
3. **Check Supabase status** - https://status.supabase.com
4. **Review INTEGRATION_TESTING_GUIDE.md** - Has troubleshooting section
5. **Check environment variables** - Must be set in v0 Vars

Your integration is **ready to use** right now! 🚀
