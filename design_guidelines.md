# Digiskills Membership Portal - Design Guidelines

## Design Approach
**Reference-Based with Brand Integration**: Drawing inspiration from modern form applications like Typeform and Notion forms, combined with Digiskills' official brand identity. Focus on clarity, progress indication, and bilingual accessibility.

## Typography

**Arabic Font**: 'Tajawal' or 'Cairo' from Google Fonts (RTL-optimized, modern Arabic typeface)
**English Font**: 'Inter' from Google Fonts (clean, professional, pairs well with Arabic fonts)

**Hierarchy**:
- Page Headers: 2xl/3xl font-weight-700
- Section Headers: xl/2xl font-weight-600
- Form Labels: base/lg font-weight-500
- Helper Text: sm font-weight-400
- Body Text: base font-weight-400

## Color System (Digiskills Brand)

**Primary Colors**:
- Light Blue: `#00abd6` - Primary CTAs, active states, links
- Primary Blue: `#0179da` - Interactive elements, progress indicators
- Navy: `#023141` - Headers, emphasis text, footer

**Supporting Colors**:
- Background: `#FAFBFC` - Page background
- White: `#FFFFFF` - Cards, form fields
- Gray Scale: `#F5F5F5`, `#E0E0E0`, `#9E9E9E`, `#616161` - Borders, disabled states, secondary text
- Success: `#10B981` - Confirmation, success states
- Error: `#EF4444` - Validation errors
- Warning: `#F59E0B` - Important notices

## Layout System

**Spacing Units**: Tailwind units of 2, 3, 4, 6, 8, 12, 16, 20
- Form field spacing: `space-y-6`
- Section padding: `py-12` mobile, `py-16` desktop
- Card padding: `p-6` mobile, `p-8` desktop
- Container max-width: `max-w-4xl` for optimal form readability

**Grid Structure**:
- Single column for form fields (optimal for RTL/LTR switching)
- Two-column grid for membership type cards
- Three-column grid for checkbox groups (experience areas)

## Component Library

### Navigation Header
- Digiskills logo (top-left per brand guidelines)
- Language toggle (AR/EN) with flag icons
- Minimal, fixed header with subtle shadow

### Progress Indicator
- Multi-step bar showing: Personal Info → Experience → Documents → Review → Submit
- Active step highlighted in Primary Blue (#0179da)
- Completed steps with checkmark in Light Blue (#00abd6)

### Form Cards
- White background with subtle shadow (`shadow-md`)
- Rounded corners (`rounded-xl`)
- Clear section headers with Navy color
- Generous padding for readability

### Input Fields
- Full-width with clear labels above
- Border color: `#E0E0E0` default, Primary Blue on focus
- Height: `h-12` for text inputs
- Placeholder text in `#9E9E9E`
- Error states with red border and helper text below

### Membership Type Selection
- Large cards (2-column grid on desktop, stack on mobile)
- Icon at top (use Heroicons: user-group for Active, hand-raised for Supporting)
- Radio button selection with visual active state (blue border, light blue background tint)
- Fee breakdown clearly displayed within each card

### Checkbox Groups
- Clean checkbox design with Primary Blue check color
- Labels in Navy with adequate spacing between options
- "Other" option includes text input that appears on selection

### Document Upload
- Drag-and-drop zone with dashed border
- Icon: Heroicons document-arrow-up
- File preview after upload with remove option
- Accepted formats clearly stated (PDF, JPG, PNG - max 5MB)

### Signature Canvas
- White canvas area with thin border
- Clear/Reset button (text-only, Light Blue color)
- Instruction text in both languages above canvas
- Dimensions: Full width, 200px height on mobile, 250px on desktop

### Fee Display
- Bordered info box with light gray background
- Two-column layout: fee type | amount
- Total highlighted in Primary Blue
- Note about payment timing in smaller text below

### Commitment Agreement
- Checkbox with full text displayed
- Text in both Arabic and English
- Link to bylaws document (opens in new tab)
- Must be checked to enable signature/submission

### Buttons
- Primary CTA: Background `#0179da`, white text, `rounded-lg`, `px-8 py-3`
- Secondary: White background, Primary Blue border and text
- Disabled state: Gray background, reduced opacity
- Hover: Slightly darker shade with smooth transition

### Review Page
- Clean summary layout with edit buttons per section
- Data displayed in labeled rows
- Signature preview shown as image
- Uploaded document shown with filename and download link

### Confirmation Screen
- Large checkmark icon (Heroicons check-circle) in Success green
- Reference number in large, bold Navy text
- Next steps clearly outlined
- Contact information for questions

## Bilingual & RTL Support
- Entire layout flips for Arabic (RTL)
- Form labels, placeholders, buttons all translated
- Consistent spacing and alignment in both directions
- Logo remains top-left in both layouts per brand guidelines

## Accessibility
- All form inputs have associated labels
- Clear focus states with keyboard navigation
- Error messages linked to fields via aria-describedby
- Color contrast meets WCAG AA standards
- Touch targets minimum 44x44px for mobile

## Images
**No hero image required** - This is a form-focused application. Use iconography instead:
- Heroicons throughout for consistency
- Digiskills logo as primary brand element
- Small decorative arrow icons echoing brand's "progress" theme in section headers

## Animations
Minimal, purposeful animations only:
- Smooth transitions between form steps (fade)
- Progress bar fill animation
- Success checkmark animation on submission
- Input focus transitions (150ms ease)