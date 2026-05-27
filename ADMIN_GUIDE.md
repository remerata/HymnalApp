# Admin Panel Guide - HymnalApp

## Overview

The Admin Panel is a password-protected interface for managing hymns in the HymnalApp library. Admins can **create, edit, and delete** hymns. All hymns added by admins are automatically visible to users in the home screen in real-time.

## Access

### Login
1. Go to Settings tab (⚙️)
2. Scroll to "About" section
3. Tap **"Access Admin Panel"** button
4. Enter admin password: `HymnalAdmin123`

### Logout
Once authenticated, tap the **"Logout"** button in the top-right corner to exit admin panel.

## Three Admin Tabs

### 1. **Add Hymn** (➕ Add Tab)

Create new hymns that will appear for all users.

#### Required Fields:
- **Hymn Title** - Name of the hymn (e.g., "Amazing Grace")
- **Hymn Number** - Unique numeric identifier (e.g., 31)
  - Must be unique - system prevents duplicate numbers
- **Category** - Select one: Praise, Worship, Opening, or Closing
- **First Line** - Opening line used as preview in lists
- **Verses** - Hymn lyrics
  - Separate each verse with a blank line
  - Example format:
    ```
    Amazing grace, how sweet the sound
    That saved a wretch like me
    
    'Twas grace that taught my heart to fear
    And grace my fears relieved
    ```

#### Optional Fields:
- **Chorus** - Repeated section (if applicable)
- **Bridge** - Additional section (if applicable)

#### Submission
1. Fill all required fields
2. Tap **"Add Hymn to Library"** button
3. Success alert confirms hymn was added
4. Form resets for next entry
5. Hymn appears in home screen immediately (real-time Firebase sync)

#### Form Validation
- All required fields are checked
- Hymn numbers must be unique
- Clear error messages guide corrections

---

### 2. **Manage Hymns** (✏️ Manage Tab)

View and manage all admin-added hymns with edit and delete capabilities.

#### Features:
- **List View** shows:
  - Hymn number (gold text)
  - Hymn title
  - Category tag
  - First line preview
  
- **Edit Button** (✏️)
  - Opens modal with fields:
    - Title
    - First line
    - Category selector
  - Does not allow editing hymn number (prevents ID conflicts)
  - Changes save to Firestore immediately

- **Delete Button** (🗑️)
  - Shows confirmation alert
  - "Delete" button in red confirms irreversible deletion
  - Removes hymn from library for all users

#### Empty State
"No admin hymns yet" message with prompt to use Add tab.

---

### 3. **View Hymns** (👁️ View Tab)

Read-only view of all admin-added hymns with detailed content display.

#### Features:
- **Hymn Cards** show:
  - Hymn number
  - Title
  - Category
  - First line preview

- **Tap any hymn** to open detail modal showing:
  - Hymn number
  - Category
  - First line
  - All verses (fully formatted)
  - Chorus (if present)
  - Bridge (if present)

- **Use Case**: Verify content before editing/deleting or reference hymn details

---

## Real-Time Sync Architecture

### User Experience:
1. Admin adds hymn in Admin Panel
2. Hymn saved to Firestore with `addedByAdmin: true`
3. **Within 1-2 seconds**, hymn appears in:
   - Home screen (hymn list)
   - Search results
   - New Playlist songs
   - All user screens with real-time listener

### Technical Details:
- Uses Firestore real-time listener (`onSnapshot`)
- Hook: `useHymns()` fetches all hymns (seed + admin-added)
- No app refresh required - automatic updates
- Firestore collections:
  - `hymns` - All hymns (seed + admin-added)
  - Each admin-added hymn has `addedByAdmin: true` flag

---

## Security Notes

### Password Management
- Default password: `HymnalAdmin123`
- **Change before production deployment**
- Edit in [app/admin.tsx](app/admin.tsx) line 26:
  ```typescript
  const ADMIN_PASSWORD = 'YOUR_SECURE_PASSWORD_HERE';
  ```
- Consider environment variables for production

### Database Security
- Firebase currently in test mode (public read/write)
- For production, implement:
  - User authentication
  - Firestore security rules
  - Role-based access control

---

## Hymn Data Structure

All hymns (seed + admin-added) follow this structure:

```typescript
{
  id: number,                    // Unique identifier
  number: number,                // Display number
  title: string,                 // Hymn name
  category: 'Praise' | 'Worship' | 'Opening' | 'Closing',
  firstLine: string,             // Preview text
  lyrics: {
    verses: string[],            // Array of verses
    chorus?: string,             // Optional chorus
    bridge?: string              // Optional bridge
  },
  createdAt: timestamp,          // Firestore timestamp
  addedByAdmin: boolean         // true for admin-added hymns
}
```

---

## Common Tasks

### How to Add a Hymn
1. Go to Admin Panel → Add tab
2. Enter hymn details
3. Tap "Add Hymn to Library"
4. Confirm success alert

### How to Edit a Hymn
1. Go to Admin Panel → Manage tab
2. Find hymn in list
3. Tap ✏️ button
4. Edit title, first line, or category
5. Tap "Save Changes"
6. Changes appear immediately

### How to Delete a Hymn
1. Go to Admin Panel → Manage tab
2. Find hymn in list
3. Tap 🗑️ button
4. Confirm in alert ("Delete" red button)
5. Hymn removed from all user views

### How to Verify a Hymn
1. Go to Admin Panel → View tab
2. Find hymn in list
3. Tap card to open detail
4. Review full content

---

## Troubleshooting

### Issue: "Cannot access admin panel"
- **Solution**: Ensure you've tapped "Access Admin Panel" in Settings
- Check internet connection (Firebase requires online)

### Issue: "Invalid admin password"
- **Solution**: Default is `HymnalAdmin123` (case-sensitive)
- Verify no extra spaces
- Check if password was changed from default

### Issue: "Hymn #X already exists"
- **Solution**: Choose a different hymn number
- Each hymn number must be unique
- Check existing hymns in Manage tab

### Issue: "New hymn doesn't appear in home screen"
- **Solution**: 
  - Wait 1-2 seconds for real-time sync
  - Refresh home screen (pull down)
  - Check Firebase console to verify document creation
  - Ensure Firestore is running and accessible

### Issue: Cannot edit/delete hymn
- **Solution**:
  - Check admin authentication (Logout and re-login)
  - Verify Firestore permissions allow write access
  - Try refreshing Admin Panel (logout/login)

---

## Firebase Setup (For First-Time Use)

If hymns aren't syncing with users:

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Create new project
   - Enable Firestore Database

2. **Configure `.env` file**
   ```
   EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

3. **Seed Initial Hymns** (Optional - seed data included)
   ```bash
   npx ts-node scripts/seedFirebase.ts
   ```

4. **Set Firestore Rules** (Test Mode for development)
   - Firestore → Rules
   - Ensure read/write allowed for testing

---

## Admin Panel File Structure

- **Main File**: [app/admin.tsx](app/admin.tsx)
  - Password authentication
  - Add/Edit/Delete logic
  - Three tabs interface
  - Firebase integration
  - 700+ lines of production-ready code

- **Related Hooks**:
  - [hooks/useHymns.ts](hooks/useHymns.ts) - Real-time hymn fetching
  - [config/firebase.ts](config/firebase.ts) - Firebase initialization

- **Related Screens**:
  - [app/(tabs)/settings.tsx](app/(tabs)/settings.tsx) - Admin access button
  - [app/(tabs)/index.tsx](app/(tabs)/index.tsx) - User home screen (shows admin hymns)

---

## Future Enhancements

Potential features for future versions:

1. **Bulk Upload**
   - Import multiple hymns via CSV

2. **Hymn History**
   - Track changes/edits per hymn
   - Revert to previous versions

3. **User Permissions**
   - Multiple admin accounts with different roles
   - Owner/Editor/Viewer permissions

4. **Hymn Analytics**
   - Track most-favorited hymns
   - Usage statistics

5. **Backup/Export**
   - Export hymn library as JSON
   - Scheduled automatic backups

---

## Contact & Support

For issues or feature requests:
- Check troubleshooting section above
- Review Firebase console for error logs
- Verify `.env` credentials are correct
- Ensure Firestore rules allow write operations

---

**Version**: 1.0  
**Last Updated**: 2024  
**Admin Panel Status**: ✅ Full CRUD - Create, Read, Update, Delete
