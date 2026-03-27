# BAM Mobile App – Information Architecture

---

## App Structure Overview

```
BAM Mobile App
├── Account Entry (0.0)
│   ├── Sign On Screen (0.1)
│   └── New Account Flow (0.2)
│       ├── Invite Code Input Screen (0.2.1)
│       └── Profile Creation Screens (0.2.2)
├── Home (1.0)
│   ├── Welcome/Onboarding Popups (1.1)
│   └── Home Screen (1.2)
├── Train (2.0)
│   ├── Select Exercises Screen (2.1)
│   ├── Organize Exercises Screen (2.2)
│   └── Log Exercises/Workout Screen (2.3)
│       ├── Log Tab (2.3.1)
│       ├── Post-Completion Celebration (2.3.2)
│       ├── History Tab (2.3.3)
│       └── Information Tab (2.3.4)
├── Track (3.0)
│   ├── Progress Tab (3.1)
│   └── Journey Tab (3.2)
├── Profile & Settings (4.0)
│   ├── Profile Overview (4.1)
│   ├── Preferences (4.2)
│   ├── Notifications (4.3)
│   ├── Contact & Support (4.4)
│   ├── About Us (4.5)
│   └── FAQs (4.6)
└── Alerts (5.0)
    └── Messages Inbox (5.1)
        └── View Message (5.1.1)
```

---

## Section Index

| ID | Screen | Parent |
|----|--------|--------|
| 0.0 | Account Entry | — |
| 0.1 | Sign On Screen | 0.0 |
| 0.2 | New Account Flow | 0.0 |
| 0.2.1 | Invite Code Input Screen | 0.2 |
| 0.2.2 | Profile Creation Screens | 0.2 |
| 1.0 | Home | — |
| 1.1 | Welcome/Onboarding Popups | 1.0 |
| 1.2 | Home Screen | 1.0 |
| 2.0 | Train | — |
| 2.1 | Select Exercises Screen | 2.0 |
| 2.2 | Organize Exercises Screen | 2.0 |
| 2.3 | Log Exercises/Workout Screen | 2.0 |
| 2.3.1 | Log Tab | 2.3 |
| 2.3.2 | Post-Completion Celebration | 2.3 |
| 2.3.3 | History Tab | 2.3 |
| 2.3.4 | Information Tab | 2.3 |
| 3.0 | Track | — |
| 3.1 | Progress Tab | 3.0 |
| 3.2 | Journey Tab | 3.0 |
| 4.0 | Profile & Settings | — |
| 4.1 | Profile Overview | 4.0 |
| 4.2 | Preferences | 4.0 |
| 4.3 | Notifications | 4.0 |
| 4.4 | Contact & Support | 4.0 |
| 4.5 | About Us | 4.0 |
| 4.6 | FAQs | 4.0 |
| 5.0 | Alerts | — |
| 5.1 | Messages Inbox | 5.0 |
| 5.1.1 | View Message | 5.1 |

---

## Account Entry (0.0) Content

### Sign On Screen 0.1

| Component | Content / Requirements |
|-----------|------------------------|
| Email Input | • Text field for email address |
| OTP Verification | • 6-digit code input after email submission |
| Email Fallback | • Alternative email-based verification flow |

### New Account Flow 0.2

#### Invite Code Input Screen 0.2.1

| Component | Content / Requirements |
|-----------|------------------------|
| Invite Code Input | • Field to enter invite/referral code |

#### Profile Creation Screens 0.2.2

| Component | Content / Requirements |
|-----------|------------------------|
| Name | • Text input for user's name |
| Photo (optional) | • Profile photo upload |
| Age (optional) | • Age input field |
| Weight (optional) | • Weight input field |
| Gender (optional) | • Gender selection |
| Workout Goal | • Select primary workout goal |
| Workout Reminders (optional) | • Set workout reminder preferences |
| Waiver Form | • Legal waiver acceptance |

---

## Home (1.0) Content

### Welcome/Onboarding Popups 1.1

| Component | Content / Requirements |
|-----------|------------------------|
| Motivational Brand Imagery | • Brand imagery / hero visual |
| Welcome/Onboarding Popups | • First-time user walkthrough screens |

### Home Screen 1.2

| Component | Content / Requirements |
|-----------|------------------------|
| Motivational Brand Imagery | • Brand hero image or banner |
| Progress Summary Card | • Quick view of user's progress stats |
| Start Workout CTA | • Primary call-to-action button → Train 2.0 |

---

## Train (2.0) Content

*Formerly "Workout Tab"*

### Select Exercises Screen 2.1

| Component | Content / Requirements |
|-----------|------------------------|
| Search Input Box (+ Cancel Search) | • Search field with cancel action |
| Filter List Buttons | • Filter exercises by category |
| List of Exercises (Alphabetized) | • Full exercise list, sorted A-Z |
| Shows Search Results in List | • Dynamic results as user types |
| Recent Exercises Section | • Previously used exercises for quick access |
| Muscle Group Sections | • Exercises organized by muscle group |
| Favorite/Recommended Exercise | • Starred or recommended exercises |
| Custom Exercises | • User-created custom exercises |
| Select Exercise | • Tap to select an exercise |
| Select Multiple Exercise Checkboxes | • Multi-select mode for batch selection |
| Selected Exercises Count | • Counter showing number of selected exercises |
| Button Proceeds with Selection | • Confirm selection and advance to next step |

### Organize Exercises Screen 2.2

| Component | Content / Requirements |
|-----------|------------------------|
| Drag Exercises to Reorder | • Drag handle to change exercise order |
| Pair Exercises into Supersets | • Group two exercises as a superset |
| Selected Exercises Count | • Counter showing total exercises |
| Selected Supersets Count | • Counter showing superset groupings |
| Button Proceeds with Order/Supersets | • Confirm order and proceed to workout |
| Back Button | • Navigate back to Select Exercises |

### Log Exercises/Workout Screen 2.3

#### Log Tab 2.3.1

| Component | Content / Requirements |
|-----------|------------------------|
| Workout Timer | • Elapsed workout timer display |
| Pause/Start Timer | • Toggle timer on/off |
| Rest Timer | • Countdown rest timer between sets |
| See Exercise Name | • Current exercise name displayed |
| Reps/Weight Input Fields | • Input for reps and weight per set |
| Complete Exercise Button | • Mark current exercise as done |
| Workout Progress | • "Exercise X of Y" progress indicator |
| Edit Workout Order Popup | • Reorder exercises mid-workout |
| Add/Remove Exercises Popup | • Modify exercise list mid-workout |
| Complete Workout Button (at end of workout) | • Finish and log the workout |

#### Post-Completion Celebration 2.3.2

| Component | Content / Requirements |
|-----------|------------------------|
| Post-Completion Celebration | • Animated celebration / congratulations screen |
| Button to Track Tab | • Navigate to Track to view stats |

#### History Tab 2.3.3

| Component | Content / Requirements |
|-----------|------------------------|
| Recent Log Data | • Recent workout log entries |
| Personal Best Data | • Personal records for the exercise |

#### Information Tab 2.3.4

| Component | Content / Requirements |
|-----------|------------------------|
| Exercise Instructions | • How-to text and guidance for the exercise |

---

## Track (3.0) Content

*Formerly "Data Tracking Tab"*

### Progress Tab 3.1

| Component | Content / Requirements |
|-----------|------------------------|
| Milestone Stats | • Key milestones achieved |
| Stats Per Exercise | • Per-exercise performance data |
| Exercise Selection | • Dropdown/picker to view stats for a specific exercise |
| Weight Gains Chart | • Visual chart of weight progression |
| Personal Records Table | • Table of personal bests |
| Year Calendar | • Yearly calendar heatmap of activity |
| Share To Socials | • Share progress to social media |
| Stats Visualization | • Charts and graphs for overall stats |
| ShareSheet Button | • Native share sheet trigger |
| Session History | • List of past workout sessions |

### Journey Tab 3.2

| Component | Content / Requirements |
|-----------|------------------------|
| Calendar View of Workout Days | • Calendar highlighting workout days |
| Week View | • Weekly view of activity |
| Month+ View | • Monthly or longer time range view |
| Days Worked Out Highlight | • Visual emphasis on active days |
| Goal Progress Bar | • Progress toward weekly/monthly goals |
| List of Workout Summaries | • Scrollable list of workout summaries |
| Start Workout Button | • Quick-start a new workout from this tab |
| Workout Date | • Date for each workout entry |
| Workout Total Time | • Duration of each workout |
| Workout New Records | • Records broken in each workout |
| Workout Total Volume | • Total volume (sets × reps × weight) |
| Workout Exercises | • List of exercises per workout |
| Sets x Exercise Name | • Set count per exercise |
| Exercise Top Weight Set | • Heaviest set per exercise |
| Supersets | • Superset pairings shown |

---

## Profile & Settings (4.0) Content

This area is accessed from the profile photo in the app header and combines personal account details with settings-related options on the same destination.

### Profile Overview 4.1

| Component | Content / Requirements |
|-----------|------------------------|
| Name | • User's display name |
| Photo (optional) | • Profile photo |
| Age (optional) | • User's age |
| Weight (optional) | • User's weight |
| Gender (optional) | • User's gender |
| Weekly Workout Goals | • Weekly workout frequency goal |
| Workout Reminders | • Reminder schedule settings |
| User History | • Summary of workout history |
| Streaks & Goals | • Current streaks and goal progress |

### Preferences 4.2

| Component | Content / Requirements |
|-----------|------------------------|
| Unit (Metric/Imperial) | • Toggle between metric and imperial units |
| Language (Dropdown) | • Language selection dropdown |

### Notifications 4.3

| Component | Content / Requirements |
|-----------|------------------------|
| Notifications | • Notification preferences and toggles |

### Contact & Support 4.4

| Component | Content / Requirements |
|-----------|------------------------|
| Contact & Support | • Contact form or support information |
| Feedback Form | • Submit feedback to the team |

### About Us 4.5 (later)

| Component | Content / Requirements |
|-----------|------------------------|
| About Us | • Company / app information |
| Our Philosophy | • Brand philosophy statement |
| Visit our Website | • Link to external website |

### FAQs 4.6 (later)

| Component | Content / Requirements |
|-----------|------------------------|
| FAQs | • Frequently asked questions list (accordion style) |

---

## Alerts (5.0) Content

### Messages Inbox 5.1

| Component | Content / Requirements |
|-----------|------------------------|
| Messages Inbox | • Combined read/unread message list |

#### View Message 5.1.1

| Component | Content / Requirements |
|-----------|------------------------|
| View Message | • Full message content view |
| Delete Message | • Delete action for the message |

---

## Navigation Model

### Primary Navigation (Bottom Tab Bar)

| Tab | Screen | Position |
|-----|--------|----------|
| Track | Track 3.0 | Left |
| Home | Home 1.0 | Center |
| Train | Train 2.0 | Right |

### Secondary Navigation (Header)

| Button | Screen | Position |
|--------|--------|----------|
| Alerts | Alerts 5.0 | Right |
| Profile Photo / Avatar | Profile & Settings 4.0 | Right |

---

## Annotations Appendix

### Color Legend (from Feature Hierarchy)

| Color | Meaning |
|-------|---------|
| Green | Must Have — current phase, mobile app |
| Yellow | iPad Features — separate iPad app, future work |
| Blue | "Next" Phase features — future work |
| Gray | Backlog / TBD |

### iPad Features (Yellow) — Future Reference

| Feature | Parent Section |
|---------|---------------|
| QR Code Scan (iPad Only) | Sign On Screen 0.1 |
| Inactive Screen animation (iPad Only) | Sign On Screen 0.1 |
| Select Superset Exercises (iPad Only) | Select Exercises Screen 2.1 |
| Button Proceeds with Superset (iPad Only) | Select Exercises Screen 2.1 |
| Post-Completion Screen (iPad Only) | Log Exercises/Workout Screen 2.3 |
| iPad "Advertisement" | Home Screen 1.2 |

### Next Phase Features (Blue) — Future Reference

| Feature | Parent Section |
|---------|---------------|
| Motivational Brand Imagery (header) | Top-level / Branding |
| Email Fallback (header) | Top-level / Auth |
| Routines? | Top-level / TBD |
| SSO OAuth Logins | Sign On Screen 0.1 |
| Phone Input | Sign On Screen 0.1 |
| Biometric Login | Sign On Screen 0.1 |

### Notes

- "Routines?" appears in the feature hierarchy as a question/placeholder — flagged here for future discussion
- Header-level items ("Now Phase", "Next Phase", "iPad Feature") are metadata labels from the Feature Hierarchy, not screens
- Items marked "(optional)" in Profile Creation and Profile Overview indicate fields that are not required during onboarding

---

## Legal & System Content (Profile & Settings 4.0)

These items appear under About Us 4.5 within Profile & Settings 4.0 as static/system content:

| Content | Location |
|---------|----------|
| Terms of Service Link | About Us 4.5 |
| Privacy Policy Link | About Us 4.5 |
| Copyright Notice | About Us 4.5 |
| App Version No. | About Us 4.5 |

---

*Version: 1.0 | Last Updated: March 2026*
