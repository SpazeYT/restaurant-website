# Restaurant Website QA Defects Log

## Legend
| Symbol | Meaning |
|--------|---------|
| 🔴 | Critical — Blocks release |
| 🟠 | High — Major usability impact |
| 🟡 | Minor — Visual polish / performance |
| 🟢 | Fixed |
| 🟤 | Suggestion — Enhancement / backlog |

## Defects

| ID | Severity | Component | Title | Status | Last Updated |
|----|----------|-----------|-------|--------|--------------|
| QA-001 | — | — | *Awaiting integration* | Pending | — |

## Example Entry

### QA-001 🔴 **Navigation** — Mobile menu focus trap broken on Escape

**Steps to Reproduce**:
1. Navigate to `/`
2. Set viewport `375x740`
3. Click burger menu
4. Press `Escape`
5. Observe focus does not return to burger

**Expected**: Focus returns to burger, `aria-expanded="false"`, body scroll restored
**Actual**: Focus stuck on last menu item, body scroll still locked

**Evidence**:
- Screenshot: `tests/visual-screenshots/defect-QA-001.jpg`
- Console: `No errors`
- Network: `N/A`

**WCAG Reference**: 2.1.2 No Keyboard Trap

**Proposed Fix**: Update `Nav.tsx` focus trap logic to restore focus on `Escape`.

**Status**: 🟠 Open

---

*Log updated $(date '+%Y-%m-%d %H:%M:%S')*