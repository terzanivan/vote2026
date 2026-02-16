# Wireframes: Vote 2026 Website

This document outlines the wireframes for the Vote 2026 website, translating the content from `docs/pages/` into actionable UI components.

## 1. Global Layout

### Header (Sticky)

- **Left**: Logo (Vote 2026)
- **Right (Desktop)**:
  - [Home]
  - [Why Vote] (`/why-vote`)
  - [How to Vote]
  - [About Us]
  - [Get Involved] (Primary Button style)
- **Right (Mobile)**: Hamburger Menu icon

### Footer

- **Columns**:
  - **Brand**: Logo + Tagline ("National non-partisan campaign...")
  - **Quick Links**: Home, Why Vote, How to Vote, About, Get Involved
  - **Legal**: Privacy Policy, Terms of Use
  - **Social**: Icons (FB, Insta, TikTok)
  - **Contact**: `hey@vote2026.bg`

---

## 2. Home Page (Index)

**Concept**: A landing page funnel. Synthesizes key messages and drives users to specific sections.

### Hero Section

- **Background**: Dynamic/Engaging visual (e.g., crowd, voting urn abstract).
- **Headline**: "We Will Vote" (Ние ще гласуваме)
- **Subheadline**: "The voice that brought down a government must now fill the ballot boxes."
- **CTA Primary**: [I Promise to Vote] (Anchor to Pledge section in 'Get Involved')
- **CTA Secondary**: [How Do I Vote?] (Link to 'How to Vote')

### Key Value Props (Grid of 3)

1.  **Impact**: "Your vote decides the future." -> [Learn Why]
2.  **Simplicity**: "It takes 5 minutes." -> [See How]
3.  **Community**: "Join thousands of others." -> [Join Us]

---

## 3. Why Vote Page (`/why-vote`)

**Source**: `docs/pages/the_importance_of_voting.md`

### Section 1: The Silent Majority (Chart)

- **Headline**: "The Silent Majority"
- **Content**: Text explaining that non-voters often outnumber the supporters of the winning party.
- **Component**: `TurnoutChart.vue` (Vue Chart.js)
  - **Type**: Bar or Pie chart.
  - **Data**: Historical turnout data vs non-voters.
  - **Legend**: Clear distinction between "Voted" and "Did Not Vote".

### Section 2: What We Lose (Flip Cards - Red Tint)

- **Headline**: "What do we lose by not voting?"
- **Layout**: Grid of Cards.
- **Interaction**: Hover triggers a "flip" or "expand" animation to reveal details.
- **Cards**:
  1.  **Front**: "Lose our voice" | **Back**: "Others decide for us..."
  2.  **Front**: "Minority rule" | **Back**: "Small groups dictate policy..."
  3.  **Front**: "No Accountability" | **Back**: "Politicians feel safe..."
  4.  **Front**: "Eroded Trust" | **Back**: "System feels broken..."
  5.  **Front**: "Change is Harder" | **Back**: "Passive majority = status quo."

### Section 3: What We Gain (Flip Cards - Green Tint)

- **Headline**: "What do we gain?"
- **Layout**: Grid of Cards.
- **Interaction**: Same as above.
- **Cards**:
  1.  **Front**: "Control Future" | **Back**: "Your vision for families/children..."
  2.  **Front**: "Accountability" | **Back**: "Politicians fear losing jobs..."
  3.  **Front**: "Protect Rights" | **Back**: "Rights are taken, not given..."
  4.  **Front**: "Real Change" | **Back**: "1990, 2013, 2025... 2026?"

### Section 4: Common Excuses (Accordion)

- **Headline**: "Reasons people don't vote (and why they should)"
- **Component**: Accordion/Expansion Panels.
- **Items**:
  - "Everyone is the same" -> [Expand for rebuttal: "10% difference matters..."]
  - "Nothing changes" -> [Expand: "Consistency is key..."]
  - "I don't understand politics" -> [Expand: "Focus on what matters to you..."]
  - "No one to vote for" -> [Expand: "Choose the least bad or vote against..."]
  - "My vote doesn't count" -> [Expand: "Math of 100k votes..."]

---

## 4. How to Vote Page

**Source**: `docs/pages/all_about_the_elections.md`

### Intro

- **Headline**: "Everything about the Elections"

### Tabs Navigation

- **[Voting In Bulgaria]** (Active by default)
- **[Voting Abroad]**

### Tab Content: Voting In Bulgaria

- **Headline**: "Step-by-Step Guide"
- **Component**: Vertical Stepper.
  - **Step 1**: Go to section. (Check address link). Bring ID.
  - **Step 2**: Show ID to commission. Sign list.
  - **Step 3**: Choose Method (Machine vs Paper).
  - **Step 4**: Vote! (Machine: Print & Fold. Paper: Mark X).
  - **Step 5**: Cast Ballot in Urn.
- **Note**: "Voting takes 5-10 minutes."

### Tab Content: Voting Abroad

- **Headline**: "You CAN vote abroad!"
- **Layout**: Two Columns or Cards.
  - **Option 1 (Recommended)**: Submit Application.
    - **Link**: `cik.bg`
    - **Deadline**: [Date placeholder]
  - **Option 2**: Vote on the day.
    - **Action**: Check map on `mfa.bg`.
    - **Bring**: ID/Passport. Fill declaration.

### Special Section: Unable to reach section?

- **Headline**: "Mobile Ballot Box"
- **Content**: For health issues/disabilities.
- **Action**: Contact municipality deadline info.

### FAQ Section

- **Component**: Simple Accordion.
- **Items**:
  - Preference voting?
  - "I don't support anyone"?
  - Made a mistake?
  - Is it secret?
  - Vote for family member?

---

## 5. Get Involved Page (`take_action.md`)

**Source**: `docs/pages/take_action.md`

### Hero / Action Grid

- **Headline**: "Join Us. It Depends on Us."
- **Subhead**: "Choose how you want to help."
- **Component**: 6 Clickable Icon Cards (Anchors to sections below).
  1.  [Pledge]
  2.  [Volunteer]
  3.  [Share]
  4.  [Resources]
  5.  [Partner]

### Section 1: Pledge to Vote

- **Headline**: "I Promise to Vote"
- **Split Screen Layout**:
  - **Left**:
    - **Counter**: "2,547 people have promised so far." (Animated counter)
    - **Benefits**: "Get reminders, share pledge, join movement."
  - **Right (Form)**:
    - Name (Input)
    - Email (Input)
    - City (Input/Select)
    - "I will vote because..." (Textarea - Optional)
    - [Submit Pledge Button]

### Section 2: Volunteer

- **Headline**: "Become a Volunteer"
- **Content**: "We need experts and ambassadors."
- **CTA**: `mailto:hey@vote2026.bg` or Link to Form.

### Section 3: Share

- **Headline**: "Spread the Word"
- **Social Buttons**: Large, colorful buttons for FB, Insta, TikTok.
- **Copy Link**: Button to copy URL.
- **Hashtag**: #НиеЩеГласуваме

### Section 4: Downloads

- **Headline**: "Resources"
- **Grid**: Thumbnail previews of banners/guides.
- **Action**: [Download PDF/JPG] icons on hover.

### Section 5: Partners

- **Headline**: "For Organizations"
- **Form**:
  - Organization Name
  - Type
  - Contact Person
  - Email/Phone
  - How to help?
- **Disclaimer**: "We are non-partisan. No political parties."

---

## 6. About Us Page

**Source**: `docs/pages/org_presentation.md`

### Mission Section

- **Headline**: "We Will Vote"
- **Text**: "National non-partisan campaign..."
- **Core Values**: Trust, Turnout, Active Participation.
- **The Boxing Tip**: "NOT a party. NOT telling you WHO. TELLING you TO vote."

### The Team

- **Headline**: "Who are we?"
- **Grid**: 6 Profile Cards (Photo + Name + Role/Text).
  - Martin Atanasov, Vasilena Kiara Dimitrova, etc.

### Activities

- **List/Timeline**:
  1.  Digital Campaign
  2.  National Tour (Focus on small towns)
  3.  Partnerships
  4.  Transparency

### Transparency Section (Crucial)

- **Headline**: "Who is behind us?"
- **Answer**: "No one. Just citizens."
- **Points**:
  - 100% Volunteer based.
  - No foreign/party interests.
  - Transparent funding (Public reports).

---

## 7. Contact Page

**Source**: `docs/pages/contact_us.md`

### Content

- **Headline**: "Contact Us"
- **Grid**:
  - **Left**: Contact Form (Name, Phone, Email, Message).
  - **Right**:
    - General Email: `hey@vote2026.bg`
    - Press Email: `press@vote2026.bg`
    - Social Media Links.
