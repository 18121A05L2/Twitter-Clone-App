# Claude.md - Project Tracking

## 📝 Objective
Modernize and enhance the UI of the Twitter Clone application.

## 🎯 Scope
- Changes are strictly limited to the `frontend` folder.
- Redesign the "old UI" to a premium, modern experience.

## 🛠️ Technology Stack
- **Framework**: Next.js
- **Styling**: Tailwind CSS
- **State Management**: Redux
- **API Client**: Axios

## 🔍 UI/UX Audit
- **SignIn Page**: Currently features a basic vertical layout with large heading text (`text-[4rem]`). Uses a mix of custom RGB and hex colors (`#4FD8E0`).
- **Layout Structure**: 9-column grid layout (2-sidebar, 5-content, 2-widgets).
- **Sidebar**: Standard navigation with hardcoded button colors.
- **Components**: Components use a mix of `rounded-full` and `rounded-2xl` without a clear system.

## 🚀 Modernization Strategy
1.  **Color Palette**: Move away from ad-hoc hex colors. Implement a premium dark mode using `bg-black` or `bg-slate-950` with slate/zinc accents.
2.  **Glassmorphism**: Apply subtle backdrop blurs and semi-transparent borders to modals and sidebars.
3.  **Typography**: Standardize font sizes and weights for a more professional look.
4.  **Animations**: Introduce micro-animations for hover states and page transitions (e.g., scale-105, shadow-xl).
5.  **Interactivity**: Polish the "Connect Wallet" and "Tweet" buttons with better gradients and hover effects.

## 📅 Progress Tracker
- [x] Project structure assessment.
- [x] Initial UI/UX audit.
- [x] Creation of `claude.md` for point-by-point tracking.
- [ ] Redesigning `SignIn.tsx` (Pending User Input).
