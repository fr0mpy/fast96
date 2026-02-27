# fast96.health - Product Requirements Document

## Document Info
| Field | Value |
|-------|-------|
| Version | 1.0 |
| Created | 2026-02-27 |
| Status | Draft |

---

## 1. Executive Summary

**fast96.health** is a mobile application that guides users through a progressive 96-hour fasting protocol with scientific education, real-time metabolic visualizations, and community accountability.

### Vision Statement
Empower users to safely complete extended fasts by combining scientific education, interactive visualizations, and social motivation.

### Problem Statement
Extended fasting (72-96 hours) offers significant health benefits (autophagy, stem cell regeneration, metabolic reset) but is challenging to complete safely without:
- Understanding what's happening in your body
- Motivation during difficult periods
- Proper hydration and electrolyte management
- Community support and accountability

### Solution
A mobile app that:
1. Educates users before they commit (value-first onboarding)
2. Visualizes internal body processes in real-time (3D/WebGL)
3. Provides progressive protocols to build fasting capacity
4. Connects users with a live fasting community
5. Delivers timely reminders for health and safety

---

## 2. Target Users

### Primary Persona: "Health Optimizer"
- Age: 28-45
- Already practices intermittent fasting (16:8)
- Interested in longevity, autophagy, metabolic health
- Motivated by science and data
- Has attempted longer fasts but struggled to complete

### Secondary Persona: "Curious Beginner"
- Age: 25-55
- Heard about fasting benefits
- Wants to learn before committing
- Needs education and reassurance
- Values community support

---

## 3. Core Features

### 3.1 Progressive Fasting Protocol

**Description**: Users build up to 96 hours through incremental fasts.

| Stage | Duration | Metabolic Milestone |
|-------|----------|---------------------|
| Level 1 | 24 hours | Fat burning, early ketosis |
| Level 2 | 48 hours | Deep ketosis, autophagy begins |
| Level 3 | 72 hours | Stem cell regeneration |
| Level 4 | 96 hours | Deep autophagy, full protocol |

**Requirements**:
- [ ] Timer with pause/resume functionality
- [ ] Progress visualization through 8 metabolic stages
- [ ] Stage completion celebrations/achievements
- [ ] History of completed fasts

---

### 3.2 Metabolic Stage Tracking

**8 Metabolic Stages**:

| Stage | Hours | Color | Key Process |
|-------|-------|-------|-------------|
| Fed | 0-4 | Blue | Digestion, insulin high |
| Early Fasting | 4-8 | Amber | Glucose depleting |
| Fat Burning | 8-12 | Orange | Switching to fat metabolism |
| Ketosis | 12-18 | Green | Ketone production begins |
| Deep Ketosis | 18-24 | Teal | Full fat adaptation |
| Autophagy | 24-48 | Purple | Cellular cleanup |
| Stem Cell | 48-72 | Yellow | Regeneration phase |
| Deep Autophagy | 72-96 | Pink | Maximum benefits |

**Requirements**:
- [ ] Visual progress indicator showing current stage
- [ ] Educational content for each stage
- [ ] Push notification at stage transitions
- [ ] Scientific references/sources

---

### 3.3 Motivation System

#### 3.3.1 Personal "Why"
**Description**: Users set their initial motivation before starting a fast. Can be read back during difficult moments.

**Requirements**:
- [ ] Text input for personal motivation (max 500 chars)
- [ ] Voice recording option
- [ ] "Read My Why" button accessible during fast
- [ ] Optional daily motivation reminders

#### 3.3.2 Refeed Meal
**Description**: Users set their planned first meal as visual motivation.

**Requirements**:
- [ ] Photo upload or selection from meal gallery
- [ ] Meal description text
- [ ] Displayed prominently during final hours
- [ ] Optional recipe link

---

### 3.4 Health & Safety Reminders

**Philosophy**: Notifications should be **minimal and not annoying**. Focus on celebrating major milestones and essential health reminders.

#### 3.4.1 Water Reminders
**Requirements**:
- [ ] **User chooses frequency** during onboarding (1h, 2h, 3h, or off)
- [ ] Daily water intake goal tracking
- [ ] Push notifications with gentle prompts
- [ ] Customizable quiet hours

#### 3.4.2 Electrolyte Reminders
**Requirements**:
- [ ] **Only during extended fasts (48h+)** when electrolytes become critical
- [ ] Reminders for sodium, potassium, magnesium
- [ ] Educational content on why electrolytes matter
- [ ] 2-3x daily during extended fast period
- [ ] Links to recommended products

#### 3.4.3 Notification Settings
| Type | Default | Configurable |
|------|---------|--------------|
| Water reminders | User chooses at setup | Yes, in settings |
| Electrolyte reminders | On (48h+ fasts only) | Yes |
| Stage transitions | Major stages only | Yes, per stage |
| Daily facts | Off | Yes |
| Quiet hours | 11pm - 7am | Yes, custom times |

**Major Stage Notifications (Default On)**:
- Ketosis (12h) - "You've entered ketosis!"
- Autophagy (24h) - "Autophagy activated!"
- Stem Cell (48h) - "Stem cell regeneration begins!"
- Protocol Complete (96h) - "You did it!"

**Minor Stage Notifications (Default Off)**:
- Fed → Early (4h)
- Early → Fat Burning (8h)
- Ketosis → Deep Ketosis (18h)
- Stem Cell → Deep Autophagy (72h)

---

### 3.5 Interactive 3D Visualizations (WebGL)

**Description**: Real-time visualizations showing what's happening inside the body.

**Visualization Types**:

| Visualization | Description | Tech |
|---------------|-------------|------|
| Insulin/Ketone Curves | Interactive graphs showing metabolic shift | Skia/Canvas |
| Cellular Map | Zoom into organs, see activity changes | Three.js/R3F |
| Autophagy Animation | Cells consuming damaged components | Three.js/R3F |
| Cancer Cell Vulnerability | Reduced glucose feeding tumors | Three.js/R3F |
| Stem Cell Regeneration | New cell generation visuals | Three.js/R3F |

**Requirements**:
- [ ] Smooth 60fps animations
- [ ] Educational tooltips on tap
- [ ] Tied to current fasting stage
- [ ] Offline capable (bundled assets)
- [ ] Performance optimized for older devices

**Tech Stack Available**:
- Three.js + React Three Fiber
- React Native Skia
- React Native Reanimated

---

### 3.6 AI-Powered FAQ System

**Description**: Instead of static FAQ answers, users select questions and open them in their LLM of choice.

**User Flow**:
1. Browse FAQ categories (Safety, Science, Tips, etc.)
2. Tap a question
3. See pre-crafted prompt + LLM options
4. Choose: Claude | Gemini | ChatGPT
5. Opens LLM with prompt, user gets personalized answer

**Requirements**:
- [ ] Curated question library (50+ questions)
- [ ] Categories: Safety, Science, Benefits, Tips, Troubleshooting
- [ ] Deep link integration for Claude, Gemini, ChatGPT apps
- [ ] Web fallback URLs
- [ ] Prompt templates optimized for each LLM
- [ ] Track popular questions (anonymous analytics)

**Example Questions**:
- "Is it safe to exercise while fasting?"
- "What breaks a fast?"
- "How do I handle hunger pangs?"
- "What are the benefits of autophagy?"
- "When should I stop a fast early?"

---

### 3.7 Community Features

#### 3.7.1 User Profiles
**Requirements**:
- [ ] Display name and avatar
- [ ] Fasting statistics (total hours, completed fasts, streaks)
- [ ] Achievement badges
- [ ] Privacy settings (public/private profile)

#### 3.7.2 Community Chat / Live Feed
**Description**: See other users currently fasting and their progress.

**Requirements**:
- [ ] Live feed of active fasters (opt-in)
- [ ] Show: username, current stage, hours completed
- [ ] Encouragement reactions (emoji support)
- [ ] Optional milestone announcements
- [ ] Moderation/reporting system
- [ ] Block/mute users

**Privacy Considerations**:
- Opt-in only for visibility
- No personal health data shared
- Anonymized usernames option

---

### 3.8 Home Screen Widget

**Description**: Glanceable fasting progress without opening the app.

**Widget Types**:

| Size | Content |
|------|---------|
| Small | Timer + current stage icon |
| Medium | Timer + stage + progress bar |
| Large | Timer + stage + next milestone + motivation |

**Requirements**:
- [ ] iOS Widget (WidgetKit via expo-widgets or custom)
- [ ] Android Widget (native module or expo plugin)
- [ ] Real-time updates
- [ ] Tap to open app
- [ ] Dark/light mode support

---

### 3.9 Heart Rate Monitor (PPG via Camera)

**Description**: Measure heart rate using phone camera + flash (photoplethysmography). User places fingertip over camera, app detects blood flow color changes to calculate BPM.

**Why It Matters**: Heart rate variability (HRV) and resting heart rate change during fasting. Tracking provides:
- Biofeedback on body's stress response
- Warning signs if something is wrong
- Motivating data on cardiovascular improvements

**Technical Options**:
| Option | Package | Platforms | Notes |
|--------|---------|-----------|-------|
| Custom Build | Expo Camera + frame analysis | iOS + Android | **Recommended** - Full control |
| rn-heart-rate-monitor | [npm](https://www.npmjs.com/package/rn-heart-rate-monitor) | Android only | Not cross-platform |
| Web-based | [heart-rate-monitor](https://github.com/richrd/heart-rate-monitor) | Both (WebView) | Fallback option |

**Recommended Approach**: Custom implementation using Expo Camera API with frame-by-frame analysis of red channel intensity. This ensures cross-platform compatibility and full control over the UX.

**Requirements**:
- [ ] Fingertip + flash detection mode
- [ ] 10-30 second measurement
- [ ] BPM display with confidence indicator
- [ ] Historical tracking during fast
- [ ] Guidance on optimal measurement times
- [ ] Warning if readings seem abnormal

---

### 3.10 Social Sharing & Achievements

**Description**: Share fasting milestones to social media and display achievements on profile.

#### 3.10.1 Achievement System
**Badges**:
| Badge | Criteria |
|-------|----------|
| First Fast | Complete any fast |
| Day Warrior | Complete 24h fast |
| Autophagy Activator | Reach 24h (autophagy stage) |
| Stem Cell Superstar | Complete 72h fast |
| Protocol Master | Complete full 96h |
| Streak Runner | 3 fasts in 30 days |
| Community Champion | 10 encouragements given |

**Requirements**:
- [ ] Badge unlock animations
- [ ] Achievement history
- [ ] Display on profile (selectable showcase)
- [ ] Push notification on unlock

#### 3.10.2 Social Sharing
**Shareable Content**:
- Milestone cards (reached 24h, 48h, etc.)
- Fast completion summaries
- Achievement badges
- Progress screenshots

**Platforms**:
- [ ] Instagram Stories
- [ ] Twitter/X
- [ ] Facebook
- [ ] Copy link / generic share

**Requirements**:
- [ ] Beautiful share card generator
- [ ] Customizable privacy (hide real name option)
- [ ] Deep link back to app
- [ ] Track shares (anonymous analytics)

---

### 3.11 Pre-Fast Health Checklist

**Description**: Safety screening before starting extended fasts to identify contraindications.

**Checklist Questions**:
1. Are you pregnant or breastfeeding?
2. Do you have diabetes (Type 1 or Type 2)?
3. Are you taking prescription medications?
4. Do you have a history of eating disorders?
5. Are you under 18 or over 70?
6. Have you consulted a healthcare provider about fasting?

**Logic**:
| Answer | Action |
|--------|--------|
| All clear | Proceed to fast |
| Any concern | Show warning + educational content |
| High risk | Strong recommendation to consult doctor first |

**Requirements**:
- [ ] One-time setup (remembered for user)
- [ ] Option to update health status
- [ ] Educational links for each condition
- [ ] Does NOT block users (informed consent)
- [ ] Medical disclaimer prominent

---

### 3.12 Emergency Guidance

**Description**: Clear guidance on when and how to safely break a fast early.

**Warning Signs to Monitor**:
- Severe dizziness or fainting
- Heart palpitations
- Extreme weakness
- Confusion or disorientation
- Severe nausea/vomiting
- Chest pain

**Emergency Actions**:
1. **Stop Fast Immediately** - One-tap button
2. **How to Break Fast Safely** - Gradual refeed guidance
3. **When to Seek Medical Help** - Clear criteria
4. **Emergency Contacts** - Option to call/text emergency contact

**Requirements**:
- [ ] Always-visible "End Fast Safely" button
- [ ] Refeed protocol (bone broth → soft foods → normal)
- [ ] Warning sign checklist
- [ ] Emergency contact feature
- [ ] Link to local emergency services

---

### 3.13 Daily Fasting Facts

**Description**: Push notifications with educational fasting science facts.

**Content Categories**:
- Autophagy science
- Ketone benefits
- Historical fasting practices
- Celebrity/athlete fasting stories
- Research study highlights
- Motivational quotes

**Delivery**:
- [ ] Once daily (configurable time)
- [ ] Context-aware (relevant to current stage if fasting)
- [ ] Save favorites
- [ ] Share to social
- [ ] Link to AI FAQ for deeper learning

**Example Facts**:
- "At 24 hours, your cells begin autophagy - literally 'self-eating' - recycling damaged components."
- "Yoshinori Ohsumi won the 2016 Nobel Prize for discovering autophagy mechanisms."
- "Your body produces ketones for brain fuel, which many describe as 'mental clarity.'"

---

### 3.14 Internationalization (i18n)

**Description**: Full multi-language support for global audience.

**Tech Stack** (already configured):
- react-i18next
- expo-localization (detect device language)
- JSON translation files

**Requirements**:
- [ ] All user-facing text via translation keys (no hardcoded strings)
- [ ] Date/time formatting per locale
- [ ] Number formatting (decimal separators, etc.)
- [ ] RTL support for Arabic, Hebrew, etc.
- [ ] Language switcher in settings
- [ ] Persist language preference

**Status**: i18n infrastructure already configured in codebase with language switcher in settings.

**Launch Languages (Top 5)**:
| Language | Code | Status |
|----------|------|--------|
| English | en | Primary |
| Spanish | es | Launch |
| French | fr | Launch |
| German | de | Launch |
| Portuguese | pt | Launch |

**Future Languages**:
| Language | Code | Notes |
|----------|------|-------|
| Italian | it | Post-launch |
| Japanese | ja | Post-launch |
| Korean | ko | Post-launch |
| Arabic | ar | Requires RTL support |
| Chinese (Simplified) | zh | Post-launch |

**Content to Translate**:
- UI strings (buttons, labels, navigation)
- Metabolic stage descriptions
- FAQ questions (prompts for LLMs)
- Daily fasting facts
- Achievement names/descriptions
- Push notifications
- Error messages

---

### 3.15 Authentication & Onboarding

**Philosophy**: Value-first, registration-later.

#### Unauthenticated Access (Explore Mode)
Users can freely access:
- [ ] All educational content
- [ ] FAQ system
- [ ] 3D visualizations
- [ ] Protocol information
- [ ] Community feed (read-only)

#### Authentication Gate
Required only when user wants to:
- [ ] Start a fast
- [ ] Save progress
- [ ] Join community
- [ ] Set reminders

**Auth Methods**:
- [ ] Email + password
- [ ] Apple Sign In
- [ ] Google Sign In
- [ ] Biometric unlock (after initial auth)

---

## 4. Technical Architecture

### 4.1 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React Native 0.83.2 + Expo SDK 55 |
| Platforms | **iOS + Android** (all packages must support both) |
| Language | TypeScript |
| Styling | NativeWind v4 (Tailwind) |
| Navigation | Expo Router (file-based) |
| State (Client) | Zustand |
| State (Server) | React Query |
| Animations | Reanimated 4.x, Gesture Handler |
| 3D Graphics | Three.js, React Three Fiber, Skia |
| i18n | react-i18next + expo-localization |
| Storage | AsyncStorage (prefs), SecureStore (auth) |
| Backend | **Supabase** (PostgreSQL, real-time, auth) |
| Testing | Jest, RNTL, Detox |

### 4.2 Data Storage

| Data Type | Storage | Sync |
|-----------|---------|------|
| Auth tokens | SecureStore | - |
| User preferences | AsyncStorage | Cloud backup |
| Fasting history | AsyncStorage + Cloud | Bidirectional |
| Motivation/refeed | AsyncStorage + Cloud | Bidirectional |
| Community data | Cloud only | Real-time |

### 4.3 Performance Targets

| Metric | Target |
|--------|--------|
| Cold Start | < 2s |
| JS Bundle | < 5MB |
| 3D Render | 60fps |
| Widget Update | < 1s |

---

## 5. User Flows

### 5.1 First-Time User (Explore → Convert)

```
App Launch
    │
    ▼
Welcome Screen (no auth required)
    │
    ├─► Browse Education → 3D Visualizations
    │
    ├─► Read FAQs → Open in LLM
    │
    ├─► View Protocols → Learn about 96h
    │
    ├─► Preview Community → See live fasters
    │
    └─► "Start My Fast" ──► Auth Gate
                               │
                               ▼
                          Registration
                               │
                               ▼
                        Set Motivation
                               │
                               ▼
                        Set Refeed Meal
                               │
                               ▼
                        Choose Protocol
                               │
                               ▼
                         Begin Fast
```

### 5.2 Active Fasting Flow

```
Fast Started
    │
    ├─► Timer Running ◄──────────────┐
    │       │                        │
    │       ├─► Stage Transition ────┤
    │       │       │                │
    │       │       └─► Push Notification
    │       │       └─► Update Widget
    │       │       └─► Update Community
    │       │                        │
    │       ├─► Water Reminder ──────┤
    │       │                        │
    │       ├─► Electrolyte Reminder ┤
    │       │                        │
    │       └─► "Read My Why" ───────┘
    │
    ├─► Pause/Resume
    │
    ├─► View Body Visualization
    │
    ├─► Check Community
    │
    └─► End Fast ──► Summary ──► Save to History
```

---

## 6. Success Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Activation | Users who start first fast | 30% of installs |
| Completion Rate | Fasts finished vs started | 60% |
| Retention D7 | Users active 7 days later | 40% |
| Progression | Users who advance to next level | 50% |
| Community Opt-in | Users visible in community | 25% |
| Widget Adoption | Users with widget installed | 20% |

---

## 7. Phases / Roadmap

### Phase 1: MVP (Core Fasting)
- [ ] Progressive timer (24/48/72/96h)
- [ ] 8 metabolic stages with education
- [ ] Motivation & refeed meal
- [ ] Water/electrolyte reminders
- [ ] Pre-fast health checklist
- [ ] Emergency guidance & safe refeed
- [ ] Basic authentication
- [ ] Local storage (no cloud)

### Phase 2: Visualization & Health
- [ ] 3D body visualizations
- [ ] Interactive insulin/ketone curves
- [ ] Autophagy animations
- [ ] Heart rate monitor (PPG via camera)
- [ ] Performance optimization

### Phase 3: Community & Social
- [ ] User profiles
- [ ] Live fasting feed
- [ ] Reactions/encouragement
- [ ] Achievement badges system
- [ ] Social sharing (Instagram, Twitter, etc.)
- [ ] Cloud sync

### Phase 4: Polish & Engagement
- [ ] Home screen widgets (iOS + Android)
- [ ] AI-powered FAQ system
- [ ] Daily fasting facts (push notifications)
- [ ] Advanced analytics

---

## 8. Constraints

| Constraint | Requirement |
|------------|-------------|
| **Platform Support** | All features must work on iOS AND Android |
| **Package Selection** | Only use packages with cross-platform support |
| **Performance** | 60fps animations, <2s cold start, <5MB bundle |
| **Accessibility** | VoiceOver (iOS) and TalkBack (Android) support |
| **Offline** | Core fasting timer must work offline |
| **Internationalization** | All user-facing text via i18n, support multiple languages |

---

## 9. Decisions Made

| Question | Decision | Notes |
|----------|----------|-------|
| **Backend** | Supabase | PostgreSQL, real-time, auth built-in, open source |
| **Monetization** | Growth first | Future: ads + third-party products. No monetization at launch. |
| **Moderation** | Minimal (block only) | Users can block others, no active moderation |
| **Legal** | Prominent disclaimers | Clear "not medical advice" warnings, consult doctor prompts |

---

## 10. Remaining Open Questions

1. **Heart Rate**: Build custom PPG implementation (recommended for cross-platform) or find library?
2. **Third-party products**: What products to potentially sell in future? (electrolytes, fasting aids, etc.)

---

## 11. References

- [Mobile App Requirements Document Best Practices](https://themindstudios.com/blog/mobile-app-requirements-document/)
- [PRD Template Guide](https://productschool.com/blog/product-strategy/product-template-requirements-document-prd)
- [PRD Examples from Top Tech Companies](https://pmprompt.com/blog/prd-examples)

---

## 12. Appendix

### A. Existing Codebase Structure
```
fast96.health/
├── app/                    # Expo Router screens
├── src/
│   ├── components/ui/      # Shared UI components
│   ├── hooks/              # Custom hooks (useFastingStats, useAchievements)
│   ├── services/           # API services
│   ├── stores/             # Zustand (useFastingTimerStore, useUserProfileStore)
│   ├── utils/              # Utilities
│   ├── constants/          # App constants
│   └── types/              # TypeScript types
├── assets/                 # Images, fonts
└── [config files]
```

### B. Existing Stores (from codebase)
- `useFastingTimerStore`: Manages active session, pause/resume, history
- `useUserProfileStore`: Manages profile, preferences, auth state

### C. Existing Components (from codebase)
- `StemCellCounter`
- `CancerProtectionScore`
- `MetabolicGauge`
- `CellularMap`
- `ProtocolCard`, `FeaturedProtocol`, `ProtocolGrid`
