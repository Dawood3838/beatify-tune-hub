# Beatify - Music Streaming Platform Test Cases

## Project Overview
**Beatify** is a modern music streaming platform built with React, TypeScript, and Supabase. It allows users to stream music, browse podcasts, create playlists, view real-time lyrics, and includes special features for artists and administrators.

**Technology Stack:**
- Frontend: React 18.3.1, TypeScript
- UI Framework: Shadcn/ui with Radix UI components
- Styling: Tailwind CSS
- State Management: React Context API, TanStack Query
- Backend: Supabase (PostgreSQL)
- Build Tool: Vite

---

## Test Cases Documentation

### 1. AUTHENTICATION TESTING

#### TC-AUTH-001: User Sign Up with Valid Credentials
- **Objective:** Verify that a new user can successfully create an account
- **Precondition:** User is on the Auth page, no existing account
- **Steps:**
  1. Click on "Sign Up" tab
  2. Enter valid email (e.g., test@example.com)
  3. Enter password with minimum 6 characters
  4. Click "Sign Up" button
- **Expected Result:** 
  - Account is created successfully
  - User is navigated to home page (/)
  - Toast notification displays "Account created successfully!"
- **Test Data:** 
  - Email: newuser@beatify.com
  - Password: Test@1234

#### TC-AUTH-002: User Sign Up with Invalid Email
- **Objective:** Verify validation rejects invalid email formats
- **Precondition:** User is on Auth page Sign Up tab
- **Steps:**
  1. Enter email: "invalidemail"
  2. Enter password: Test@1234
  3. Click Sign Up
- **Expected Result:**
  - Toast error: "Invalid email address"
  - Form does not submit
  - User remains on Auth page

#### TC-AUTH-003: User Sign Up with Short Password
- **Objective:** Verify password minimum length validation
- **Precondition:** User is on Auth page Sign Up tab
- **Steps:**
  1. Enter valid email: test@beatify.com
  2. Enter password: "Test"
  3. Click Sign Up
- **Expected Result:**
  - Toast error: "Password must be at least 6 characters"
  - Form does not submit

#### TC-AUTH-004: User Sign In with Valid Credentials
- **Objective:** Verify existing user can log in successfully
- **Precondition:** User account exists in Supabase
- **Steps:**
  1. Click on "Sign In" tab
  2. Enter registered email
  3. Enter correct password
  4. Click "Sign In" button
- **Expected Result:**
  - User is authenticated
  - User navigates to home page (/)
  - Toast displays "Welcome back!"

#### TC-AUTH-005: User Sign In with Wrong Password
- **Objective:** Verify incorrect credentials are rejected
- **Precondition:** Valid user account exists
- **Steps:**
  1. Enter correct email
  2. Enter wrong password
  3. Click Sign In
- **Expected Result:**
  - Toast error: "Invalid credentials"
  - User remains on Auth page
  - No navigation occurs

#### TC-AUTH-006: User Logout
- **Objective:** Verify user can securely log out
- **Precondition:** User is logged in and on any authenticated page
- **Steps:**
  1. Look for logout option in sidebar menu
  2. Click logout
- **Expected Result:**
  - User session is cleared
  - User is redirected to /auth page
  - All user data is cleared from local state

---

### 2. MUSIC PLAYER TESTING

#### TC-PLAYER-001: Play Song
- **Objective:** Verify user can play a song
- **Precondition:** User is logged in, on home page with songs displayed
- **Steps:**
  1. Click play icon on any song in the list
  2. Observe the player at bottom of screen
- **Expected Result:**
  - Song starts playing
  - Play icon changes to Pause icon
  - Song info (title, artist) displayed in player
  - Progress bar starts updating

#### TC-PLAYER-002: Pause Song
- **Objective:** Verify user can pause playing song
- **Precondition:** Song is currently playing
- **Steps:**
  1. Click the Pause button in player
- **Expected Result:**
  - Audio playback stops
  - Pause icon changes to Play icon
  - Progress bar stops updating
  - Current time is maintained

#### TC-PLAYER-003: Skip to Next Song
- **Objective:** Verify next song in queue plays
- **Precondition:** Song is playing, queue has songs
- **Steps:**
  1. Click "Skip Forward" button (next arrow)
- **Expected Result:**
  - Current song stops
  - Next song in queue starts playing
  - Song info updates in player
  - Duration resets to 0

#### TC-PLAYER-004: Skip to Previous Song
- **Objective:** Verify previous song in queue plays
- **Precondition:** At least 2 songs played in sequence
- **Steps:**
  1. Click "Skip Back" button (previous arrow)
- **Expected Result:**
  - Previous song starts playing
  - Song info updates
  - Progress resets to 0

#### TC-PLAYER-005: Seek to Specific Time
- **Objective:** Verify user can seek to any position in song
- **Precondition:** Song is playing
- **Steps:**
  1. Click on progress bar at 50% mark
- **Expected Result:**
  - Playback jumps to that time
  - Time display updates immediately
  - Audio plays from new position

#### TC-PLAYER-006: Volume Control
- **Objective:** Verify user can adjust volume
- **Precondition:** Song is playing
- **Steps:**
  1. Adjust volume slider from 100% to 50%
- **Expected Result:**
  - Volume decreases audibly
  - Volume display shows current percentage
  - Volume persists during playback

#### TC-PLAYER-007: Mute/Unmute
- **Objective:** Verify mute functionality works
- **Precondition:** Song is playing with volume enabled
- **Steps:**
  1. Click Volume icon
- **Expected Result:**
  - Volume changes to 0
  - Icon changes to muted icon (X)
  2. Click muted icon again
- **Expected Result:**
  - Volume restores to previous level (70%)
  - Icon changes back to speaker icon

#### TC-PLAYER-008: Shuffle Toggle
- **Objective:** Verify shuffle mode randomizes queue order
- **Precondition:** Multiple songs in queue
- **Steps:**
  1. Click Shuffle button
  2. Skip to next song multiple times
- **Expected Result:**
  - Shuffle button becomes highlighted/active
  - Songs play in random order (not sequential)
  - Different order on each play session

#### TC-PLAYER-009: Song Auto-Plays Next in Queue
- **Objective:** Verify automatic queue progression
- **Precondition:** Song near end of duration, queue populated
- **Steps:**
  1. Let current song play until end
- **Expected Result:**
  - Next song automatically starts playing
  - No pause between songs
  - Queue index advances

#### TC-PLAYER-010: Time Formatting Display
- **Objective:** Verify time displays correctly
- **Precondition:** Song is playing
- **Steps:**
  1. Observe time format in player (current / total)
- **Expected Result:**
  - Format is MM:SS (e.g., 2:45)
  - Current time updates smoothly
  - Total duration is accurate

---

### 3. SEARCH AND FILTER TESTING

#### TC-SEARCH-001: Search by Song Title
- **Objective:** Verify search filters songs by title
- **Precondition:** User is on Search page
- **Steps:**
  1. Enter "Midnight" in search box
- **Expected Result:**
  - Only songs with "Midnight" in title appear
  - Results show "Midnight Dreams" and similar titles
  - Irrelevant songs are filtered out

#### TC-SEARCH-002: Search by Artist Name
- **Objective:** Verify search filters by artist
- **Precondition:** User is on Search page
- **Steps:**
  1. Enter "Luna Sky" in search box
- **Expected Result:**
  - All songs by Luna Sky artist are displayed
  - Other artist songs are hidden
  - Results count is accurate

#### TC-SEARCH-003: Search by Album Name
- **Objective:** Verify search filters by album
- **Precondition:** User is on Search page
- **Steps:**
  1. Enter "Nocturnal Waves" in search box
- **Expected Result:**
  - All songs from that album display
  - Other albums filtered out

#### TC-SEARCH-004: Search Case Insensitive
- **Objective:** Verify search is not case-sensitive
- **Precondition:** User is on Search page
- **Steps:**
  1. Enter "midnight dreams" (lowercase)
  2. Compare with searching "MIDNIGHT DREAMS" (uppercase)
- **Expected Result:**
  - Both searches return identical results
  - Filtering works regardless of case

#### TC-SEARCH-005: Filter by Genre
- **Objective:** Verify genre filter works
- **Precondition:** User is on Search page
- **Steps:**
  1. Select genre dropdown
  2. Select "Jazz"
- **Expected Result:**
  - Only jazz songs display
  - Genre filter applies with search simultaneously

#### TC-SEARCH-006: Combined Search and Genre Filter
- **Objective:** Verify both filters work together
- **Precondition:** User is on Search page
- **Steps:**
  1. Enter search term: "Soul"
  2. Select genre: "Acoustic"
- **Expected Result:**
  - Only songs matching both criteria display
  - Results intersection is correct

#### TC-SEARCH-007: No Results Found
- **Objective:** Verify appropriate message when no results
- **Precondition:** User is on Search page
- **Steps:**
  1. Enter search term: "XYZ12345"
- **Expected Result:**
  - Message displays: "No songs found matching your search"
  - Empty results UI shows
  - No errors occur

#### TC-SEARCH-008: Clear Search
- **Objective:** Verify search can be reset
- **Precondition:** Search results are displayed
- **Steps:**
  1. Clear search box
- **Expected Result:**
  - All songs reappear
  - Results reset to full list

---

### 4. LIBRARY TESTING

#### TC-LIB-001: View All Songs in Library
- **Objective:** Verify library displays all songs
- **Precondition:** User is logged in, on Library page
- **Steps:**
  1. Navigate to Library page
  2. Verify songs are displayed
- **Expected Result:**
  - All available songs display in list format
  - Each song shows: track number, title, album, genre, duration
  - No errors or broken data

#### TC-LIB-002: Filter Library by Genre
- **Objective:** Verify genre filter in library works
- **Precondition:** User is on Library page
- **Steps:**
  1. Open genre dropdown
  2. Select "Electronic"
- **Expected Result:**
  - Only electronic songs display
  - Filter updates in real-time
  - Song count matches filtered results

#### TC-LIB-003: Play Song from Library
- **Objective:** Verify songs can be played from library
- **Precondition:** User is on Library page
- **Steps:**
  1. Click play icon on any song
- **Expected Result:**
  - Song plays in bottom player
  - Player UI updates with song info

#### TC-LIB-004: Genre Filter Reset
- **Objective:** Verify filtering can be reset
- **Precondition:** Genre filter is applied
- **Steps:**
  1. Change genre to "All Genres"
- **Expected Result:**
  - All songs reappear
  - Filter reverts to full collection

---

### 5. HOME PAGE (EXPLORE) TESTING

#### TC-HOME-001: Display Albums
- **Objective:** Verify albums display on home page
- **Precondition:** User is logged in, on home page
- **Steps:**
  1. Navigate to home page (/)
- **Expected Result:**
  - "Explore Albums" section shows album cards
  - Each album displays: cover image, title, artist
  - Albums are arranged in grid layout

#### TC-HOME-002: Display All Songs
- **Objective:** Verify song list displays on home page
- **Precondition:** User is on home page
- **Steps:**
  1. Scroll to "All Songs" section
- **Expected Result:**
  - All songs display in table format
  - Columns show: #, Title, Album, Genre, Duration
  - All 15 mock songs are present

#### TC-HOME-003: Play Album
- **Objective:** Verify album playback queues all songs
- **Precondition:** User is on home page
- **Steps:**
  1. Click play button on any album card
- **Expected Result:**
  - First song in album starts playing
  - All album songs are added to queue
  - Player shows first song info

#### TC-HOME-004: Responsive Layout
- **Objective:** Verify page layout adapts to screen size
- **Precondition:** User is on home page
- **Steps:**
  1. Resize browser to mobile width (375px)
  2. Observe album grid
- **Expected Result:**
  - Album grid shows 2 columns on mobile
  - 3-4 columns on tablet
  - 6 columns on desktop
  - All content remains accessible

---

### 6. LYRICS PANEL TESTING

#### TC-LYRICS-001: Show Lyrics Panel
- **Objective:** Verify lyrics panel opens
- **Precondition:** Song with lyrics is playing
- **Steps:**
  1. Click lyrics/list icon in player
- **Expected Result:**
  - Lyrics panel slides open on right side
  - Song lyrics display with timestamps
  - Panel is readable and formatted well

#### TC-LYRICS-002: Close Lyrics Panel
- **Objective:** Verify lyrics panel can close
- **Precondition:** Lyrics panel is open
- **Steps:**
  1. Click close button on lyrics panel
- **Expected Result:**
  - Panel slides closed
  - Main content visible again

#### TC-LYRICS-003: Synchronized Lyrics Display
- **Objective:** Verify lyrics sync with playback
- **Precondition:** Song with lyrics playing, lyrics panel open
- **Steps:**
  1. Play song and observe lyrics
  2. Seek to different timestamp
- **Expected Result:**
  - Correct lyric line highlights at each timestamp
  - Lyrics update as song progresses

#### TC-LYRICS-004: No Lyrics Fallback
- **Objective:** Verify behavior when song has no lyrics
- **Precondition:** Song without lyrics is playing
- **Steps:**
  1. Click lyrics icon
- **Expected Result:**
  - Panel shows "No lyrics available" message
  - No errors occur
  - Panel can still close normally

---

### 7. ARTIST DASHBOARD TESTING

#### TC-ARTIST-001: Access Artist Dashboard
- **Objective:** Verify only artists can access dashboard
- **Precondition:** User with artist role is logged in
- **Steps:**
  1. Navigate to /artist-dashboard
- **Expected Result:**
  - Dashboard loads successfully
  - Navigation is allowed
  - Artist profile info displays

#### TC-ARTIST-002: Non-Artist Access Denied
- **Objective:** Verify regular users cannot access
- **Precondition:** User with no artist role is logged in
- **Steps:**
  1. Try to navigate to /artist-dashboard
- **Expected Result:**
  - Toast error: "You need artist access to view this page"
  - Redirect to home page (/)
  - Dashboard does not load

#### TC-ARTIST-003: View Upload Tab
- **Objective:** Verify music upload section displays
- **Precondition:** Artist is on dashboard
- **Steps:**
  1. Click "Upload Music" tab
- **Expected Result:**
  - Upload form displays
  - Fields for song details appear

#### TC-ARTIST-004: View Analytics Tab
- **Objective:** Verify analytics section displays
- **Precondition:** Artist is on dashboard
- **Steps:**
  1. Click "Analytics" tab
- **Expected Result:**
  - Analytics charts/stats display
  - No errors in rendering

#### TC-ARTIST-005: View Income Tab
- **Objective:** Verify income tracking displays
- **Precondition:** Artist is on dashboard
- **Steps:**
  1. Click "Income" tab
- **Expected Result:**
  - Income information displays
  - Earnings data shows correctly

---

### 8. ADMIN DASHBOARD TESTING

#### TC-ADMIN-001: Access Admin Dashboard
- **Objective:** Verify only admins can access
- **Precondition:** User with admin role is logged in
- **Steps:**
  1. Navigate to /admin-dashboard
- **Expected Result:**
  - Dashboard loads successfully
  - All admin tabs are visible

#### TC-ADMIN-002: Non-Admin Access Denied
- **Objective:** Verify regular users cannot access
- **Precondition:** Regular user is logged in
- **Steps:**
  1. Try to navigate to /admin-dashboard
- **Expected Result:**
  - Toast: "You don't have admin privileges"
  - Redirect to home page
  - Dashboard not accessible

#### TC-ADMIN-003: View Users Tab
- **Objective:** Verify user management interface
- **Precondition:** Admin is on dashboard
- **Steps:**
  1. Click "Users" tab
- **Expected Result:**
  - User list displays
  - User management options available

#### TC-ADMIN-004: View Roles Tab
- **Objective:** Verify role management interface
- **Precondition:** Admin is on dashboard
- **Steps:**
  1. Click "Roles" tab
- **Expected Result:**
  - Role management UI displays
  - Ability to assign roles shown

#### TC-ADMIN-005: View Podcasts Tab
- **Objective:** Verify podcast management
- **Precondition:** Admin is on dashboard
- **Steps:**
  1. Click "Podcasts" tab
- **Expected Result:**
  - Podcast management interface displays

#### TC-ADMIN-006: View Statistics Tab
- **Objective:** Verify platform statistics
- **Precondition:** Admin is on dashboard
- **Steps:**
  1. Click "Statistics" tab
- **Expected Result:**
  - Platform stats and top artists display
  - Charts render correctly

#### TC-ADMIN-007: View Complaints Tab
- **Objective:** Verify complaint board
- **Precondition:** Admin is on dashboard
- **Steps:**
  1. Click "Complaints" tab
- **Expected Result:**
  - User complaints display
  - Admin response options available

---

### 9. PODCASTS TESTING

#### TC-PODCAST-001: Browse Podcasts
- **Objective:** Verify podcast list displays
- **Precondition:** User is on Podcasts page
- **Steps:**
  1. Navigate to /podcasts
- **Expected Result:**
  - Podcast cards display in grid
  - Categories section shows
  - Browse interface loads

#### TC-PODCAST-002: Search Podcasts
- **Objective:** Verify podcast search works
- **Precondition:** User is on Podcasts page
- **Steps:**
  1. Enter search term in search box
- **Expected Result:**
  - Matching podcasts and episodes display
  - Search results filter correctly

#### TC-PODCAST-003: Filter by Category
- **Objective:** Verify category filtering
- **Precondition:** User is on Podcasts page
- **Steps:**
  1. Click on a category card
- **Expected Result:**
  - Podcasts in that category display
  - URL updates with category parameter
  - Only relevant podcasts shown

#### TC-PODCAST-004: Follow Podcast
- **Objective:** Verify user can follow podcasts
- **Precondition:** User is on podcast detail
- **Steps:**
  1. Click "Follow" button
- **Expected Result:**
  - Follow button changes to "Unfollow"
  - Podcast added to "Following" list
  - Toast confirmation shows

#### TC-PODCAST-005: View Following Tab
- **Objective:** Verify followed podcasts list
- **Precondition:** User has followed podcasts
- **Steps:**
  1. Click "Following" tab
- **Expected Result:**
  - Only followed podcasts display
  - Empty state if no follows

#### TC-PODCAST-006: Play Episode
- **Objective:** Verify episode playback
- **Precondition:** User is on episode details
- **Steps:**
  1. Click play button on episode
- **Expected Result:**
  - Episode audio plays
  - Player info updates
  - Episode marked as played

#### TC-PODCAST-007: Recently Played Tab
- **Objective:** Verify playback history
- **Precondition:** Episodes have been played
- **Steps:**
  1. Click "Recently Played" tab
- **Expected Result:**
  - Recently played episodes display
  - Ordered by date
  - Can click to replay

---

### 10. COMPLAINTS & SUPPORT TESTING

#### TC-COMPLAINT-001: Submit Complaint
- **Objective:** Verify user can submit complaint
- **Precondition:** User is on Complaints page
- **Steps:**
  1. Fill out complaint form with details
  2. Click "Submit"
- **Expected Result:**
  - Complaint is saved
  - Toast confirmation shows
  - Form may clear

#### TC-COMPLAINT-002: View Complaint History
- **Objective:** Verify submitted complaints list
- **Precondition:** User has submitted complaints
- **Steps:**
  1. Navigate to complaints page
- **Expected Result:**
  - User's complaints display
  - Status shown for each

#### TC-ADMIN-COMPLAINT-001: View All Complaints
- **Objective:** Verify admin can see all complaints
- **Precondition:** Admin is on complaint board
- **Steps:**
  1. View complaint board in admin dashboard
- **Expected Result:**
  - All user complaints display
  - Admin details available

#### TC-ADMIN-COMPLAINT-002: Respond to Complaint
- **Objective:** Verify admin can respond
- **Precondition:** Complaint is visible in board
- **Steps:**
  1. Click complaint to expand
  2. Enter response
  3. Click "Reply"
- **Expected Result:**
  - Response saved
  - User receives notification

---

### 11. SIDEBAR & NAVIGATION TESTING

#### TC-NAV-001: Sidebar Menu Items
- **Objective:** Verify all navigation items present
- **Precondition:** User is logged in
- **Steps:**
  1. Check sidebar for menu items
- **Expected Result:**
  - Home link present
  - Search link present
  - Library link present
  - Podcasts link present
  - Complaints link present
  - Inbox link present
  - Artist/Admin options if applicable

#### TC-NAV-002: Sidebar Toggle
- **Objective:** Verify sidebar can collapse
- **Precondition:** User is on any page
- **Steps:**
  1. Click sidebar toggle button
- **Expected Result:**
  - Sidebar collapses on mobile
  - Main content expands
  - Can expand again

#### TC-NAV-003: Navigation Links
- **Objective:** Verify all links navigate correctly
- **Precondition:** User is on home page
- **Steps:**
  1. Click "Search" in sidebar
  2. Verify page changes to /search
  3. Repeat for each nav item
- **Expected Result:**
  - Each link navigates to correct page
  - URL updates correctly
  - Content loads appropriate to page

#### TC-NAV-004: Active State Indicator
- **Objective:** Verify current page highlighted
- **Precondition:** User navigates between pages
- **Steps:**
  1. Navigate to Search
  2. Observe sidebar highlighting
- **Expected Result:**
  - Current page link is highlighted
  - Highlighting updates when navigating

---

### 12. RESPONSIVE DESIGN TESTING

#### TC-RESPONSIVE-001: Mobile View (375px)
- **Objective:** Verify layout on mobile devices
- **Precondition:** Browser is 375px width
- **Steps:**
  1. View all main pages
- **Expected Result:**
  - All content readable
  - No horizontal scroll
  - Touch-friendly buttons
  - Sidebar collapses by default

#### TC-RESPONSIVE-002: Tablet View (768px)
- **Objective:** Verify layout on tablets
- **Precondition:** Browser is 768px width
- **Steps:**
  1. View all main pages
- **Expected Result:**
  - Optimal tablet layout
  - 2-3 column grids
  - Proper spacing

#### TC-RESPONSIVE-003: Desktop View (1920px)
- **Objective:** Verify layout on large screens
- **Precondition:** Browser is 1920px width
- **Steps:**
  1. View all main pages
- **Expected Result:**
  - Full grid layouts (6 columns for albums)
  - Proper content spacing
  - Nothing squished

#### TC-RESPONSIVE-004: Player Responsive
- **Objective:** Verify player adapts to screen size
- **Precondition:** Song is playing
- **Steps:**
  1. Resize browser to different widths
- **Expected Result:**
  - Player controls always visible
  - No content overflow
  - Mobile: controls stack vertically if needed

---

### 13. PERFORMANCE & LOADING TESTING

#### TC-PERF-001: Initial Page Load
- **Objective:** Verify page load time acceptable
- **Precondition:** User navigates to home page
- **Steps:**
  1. Open DevTools Network tab
  2. Load page
  3. Check load time
- **Expected Result:**
  - Page loads within 3 seconds
  - No console errors
  - All images load

#### TC-PERF-002: Search Performance
- **Objective:** Verify search is responsive
- **Precondition:** User is on search page
- **Steps:**
  1. Type search query character by character
- **Expected Result:**
  - Results filter instantly
  - No lag or delay
  - UI responsive

#### TC-PERF-003: Image Lazy Loading
- **Objective:** Verify images load efficiently
- **Precondition:** User is on page with many images
- **Steps:**
  1. Scroll down page slowly
- **Expected Result:**
  - Images load as they come into view
  - No unnecessary image requests
  - Performance remains good

#### TC-PERF-004: Audio Loading
- **Objective:** Verify audio loads without issues
- **Precondition:** User plays a song
- **Steps:**
  1. Check network for audio request
  2. Verify audio plays after buffer
- **Expected Result:**
  - Audio loads efficiently
  - Minimal buffer time
  - Streaming works smoothly

---

### 14. ERROR HANDLING TESTING

#### TC-ERROR-001: Network Error Handling
- **Objective:** Verify graceful error handling
- **Precondition:** Network is disconnected/slow
- **Steps:**
  1. Disconnect network
  2. Try to load page/play song
- **Expected Result:**
  - Error message displays
  - App doesn't crash
  - User can retry

#### TC-ERROR-002: Invalid Route Handling
- **Objective:** Verify 404 page appears
- **Precondition:** User navigates to non-existent route
- **Steps:**
  1. Navigate to /invalid-page-123
- **Expected Result:**
  - NotFound page displays
  - 404 message shown
  - Link to home provided

#### TC-ERROR-003: Audio Loading Error
- **Objective:** Verify audio error handling
- **Precondition:** Audio URL is broken
- **Steps:**
  1. Try to play song with invalid URL
- **Expected Result:**
  - Error logged to console
  - Song skips to next
  - Player doesn't freeze

#### TC-ERROR-004: API Error Handling
- **Objective:** Verify API errors handled
- **Precondition:** Supabase returns error
- **Steps:**
  1. Simulate API error (network tab)
  2. Perform action that calls API
- **Expected Result:**
  - User-friendly error toast
  - No console errors
  - App recovers gracefully

---

### 15. DATA VALIDATION TESTING

#### TC-DATA-001: Email Validation
- **Objective:** Verify email format validation
- **Precondition:** User is on auth form
- **Steps:**
  1. Test invalid emails: "test", "test@", "@example.com"
- **Expected Result:**
  - Each rejects with error
  - Valid emails accept

#### TC-DATA-002: Password Validation
- **Objective:** Verify password requirements
- **Precondition:** User is on sign up form
- **Steps:**
  1. Test password: "123", "12345"
  2. Test password: "123456"
- **Expected Result:**
  - First two rejected (too short)
  - Third accepted

#### TC-DATA-003: Form Input Sanitization
- **Objective:** Verify inputs are sanitized
- **Precondition:** User is on form
- **Steps:**
  1. Try to enter script tags or HTML
- **Expected Result:**
  - Input is escaped/sanitized
  - No code injection possible
  - Display safe

#### TC-DATA-004: Duplicate Email Prevention
- **Objective:** Verify no duplicate accounts
- **Precondition:** Email already registered
- **Steps:**
  1. Try to sign up with existing email
- **Expected Result:**
  - Signup fails with error
  - Error message: account exists or similar

---

### 16. STATE MANAGEMENT TESTING

#### TC-STATE-001: Queue Persistence
- **Objective:** Verify queue maintained during session
- **Precondition:** Multiple songs added to queue
- **Steps:**
  1. Add songs to queue
  2. Navigate to different page
  3. Return to player
- **Expected Result:**
  - Queue intact
  - Same songs present
  - Order maintained

#### TC-STATE-002: Player State on Navigation
- **Objective:** Verify player state persists
- **Precondition:** Song is playing
- **Steps:**
  1. Song playing
  2. Navigate to search page
  3. Go back to home
- **Expected Result:**
  - Song still playing
  - Same position in song
  - No interruption

#### TC-STATE-003: Volume State Persistence
- **Objective:** Verify volume setting maintained
- **Precondition:** Volume set to 50%
- **Steps:**
  1. Change volume to 50%
  2. Play different song
  3. Navigate pages
- **Expected Result:**
  - Volume stays at 50%
  - Setting persists across songs

#### TC-STATE-004: Shuffle State Toggle
- **Objective:** Verify shuffle state maintained
- **Precondition:** Shuffle is toggled on
- **Steps:**
  1. Enable shuffle
  2. Navigate pages
  3. Check shuffle button
- **Expected Result:**
  - Shuffle remains on
  - Button shows active state

---

### 17. ACCESSIBILITY TESTING

#### TC-A11Y-001: Keyboard Navigation
- **Objective:** Verify page navigable via keyboard
- **Precondition:** User on home page
- **Steps:**
  1. Use Tab to navigate through buttons
  2. Use Enter to activate buttons
- **Expected Result:**
  - All interactive elements reachable
  - Visual focus indicator visible
  - No elements skipped

#### TC-A11Y-002: Screen Reader Compatibility
- **Objective:** Verify screen reader support
- **Precondition:** Screen reader enabled
- **Steps:**
  1. Navigate with screen reader
- **Expected Result:**
  - Text read correctly
  - Button purposes clear
  - Alt text on images present

#### TC-A11Y-003: Color Contrast
- **Objective:** Verify sufficient color contrast
- **Precondition:** Page loaded
- **Steps:**
  1. Use contrast checker tool
- **Expected Result:**
  - All text meets WCAG AA standard
  - Minimum 4.5:1 contrast ratio

#### TC-A11Y-004: Focus Indicators
- **Objective:** Verify focus states visible
- **Precondition:** User tabs through elements
- **Steps:**
  1. Tab through form elements
- **Expected Result:**
  - Focus ring visible on all elements
  - Clear which element focused

---

### 18. SECURITY TESTING

#### TC-SEC-001: SQL Injection Prevention
- **Objective:** Verify no SQL injection possible
- **Precondition:** User on search form
- **Steps:**
  1. Enter: "'; DROP TABLE songs; --"
- **Expected Result:**
  - Input treated as text
  - No database damage
  - Displays as search term

#### TC-SEC-002: XSS Prevention
- **Objective:** Verify no cross-site scripting
- **Precondition:** User on form
- **Steps:**
  1. Enter: "<script>alert('XSS')</script>"
- **Expected Result:**
  - Script not executed
  - Text displayed as-is
  - No alerts appear

#### TC-SEC-003: Authentication Token Security
- **Objective:** Verify secure token handling
- **Precondition:** User logged in
- **Steps:**
  1. Check browser storage
- **Expected Result:**
  - Tokens not in localStorage
  - HttpOnly cookie used if applicable
  - HTTPS enforced

#### TC-SEC-004: Session Hijacking Prevention
- **Objective:** Verify session tokens secure
- **Precondition:** User logged in
- **Steps:**
  1. Note session token
  2. Create new tab with same session
- **Expected Result:**
  - Both tabs work
  3. Sign out in one tab
- **Expected Result:**
  - Both tabs logged out
  - Token invalidated

---

## Test Execution Summary

### Test Categories and Count:
1. **Authentication:** 6 test cases
2. **Music Player:** 10 test cases
3. **Search & Filter:** 8 test cases
4. **Library:** 4 test cases
5. **Home Page:** 4 test cases
6. **Lyrics Panel:** 4 test cases
7. **Artist Dashboard:** 5 test cases
8. **Admin Dashboard:** 7 test cases
9. **Podcasts:** 7 test cases
10. **Complaints:** 4 test cases
11. **Navigation:** 4 test cases
12. **Responsive Design:** 4 test cases
13. **Performance:** 4 test cases
14. **Error Handling:** 4 test cases
15. **Data Validation:** 4 test cases
16. **State Management:** 4 test cases
17. **Accessibility:** 4 test cases
18. **Security:** 4 test cases

**Total: 102 Test Cases**

---

## Testing Tools Recommended:

1. **Functional Testing:** Selenium, Cypress, Playwright
2. **Unit Testing:** Jest, Vitest
3. **Integration Testing:** React Testing Library
4. **E2E Testing:** Cypress, Playwright
5. **Performance:** Lighthouse, WebPageTest
6. **Accessibility:** WAVE, Axe DevTools
7. **Security:** OWASP ZAP, Burp Suite
8. **Load Testing:** JMeter, LoadRunner

---

## Entry/Exit Criteria:

### Entry Criteria:
- Build deployed and accessible
- All components rendered
- Database connected
- No critical console errors
- Test data available

### Exit Criteria:
- 80% test cases passed
- No critical bugs remaining
- Performance acceptable
- Security baseline met
- Accessibility standards met

---

## Notes for SE Project Report:
- Include selected test cases based on project scope
- Document actual test results
- Attach screenshots of test execution
- Include bug reports with severity levels
- Document lessons learned
- Include test coverage metrics
- Reference this document in your testing section
