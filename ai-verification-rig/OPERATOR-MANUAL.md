# 🛠️ AI Verification Rig: Operator's Manual

## 1. System Overview
The **AI Verification Rig** is a deterministic, single-page application that implements the **Mathematical, Logical, and State-Machine Architecture for Human-AI Verification**. 

Rather than treating AI as a conversational black box, this rig enforces a "Craftsman's perspective." It transforms abstract verification protocols into an interactive, mechanical-style interface. It trains the operator to rely on absolute evidence, strict boolean logic, and state-machine transitions.

### System Requirements
*   A modern web browser (Chrome, Firefox, Safari, Edge).
*   No installation, Node.js, or external libraries are required. 
*   All mechanics run locally.

---

## 2. Quick Start Guide
1. Save the source code provided in the previous step as \`index.html\`.
2. Double-click \`index.html\` to open it in your web browser.
3. Follow the **Phase 1** and **Phase 2** operational flows below.

---

## 3. Operational Flow

### 📍 Phase 1: Chaos Onboarding Sequence
When the rig initializes, it enters a linear 5-step onboarding sequence. You will interact with the left control panel.

1.  **Click the dashed box** in the center of the panel.
2.  The terminal log will track your progress (\`Panel_1 -> Panel_2\`).
3.  **Security Arming:** Upon the second click, the red **PANIC STOP** button will appear in the top-right corner.
4.  **Handoff:** After exactly 4 clicks, the onboarding sequence terminates. The left panel dims, and the right **Diagnostic Deck** unlocks.

### 🎡 Phase 2: The 3D Carousel Deck
The right panel now displays a 3D carousel containing three distinct portfolio bits:
*   \`EMERGENT\`
*   \`FRUITLESS_DENIAL\`
*   \`DEEPSEEK_DEFINITIONAL_PARALYSIS\`

**Navigation Controls:**
*   **NEXT FLIP / PREV FLIP:** Rotates the 3D carousel around the Y-axis by exactly 120°. The system enforces a \`0.65s\` debounce window (\`isAnimating = true\`) to prevent button spamming.
*   **NEXT BIT / PREV BIT:** Unloads the current 3 cards, resets the carousel rotation to 0°, and loads the next set of JSON-backed story bits.

---

## 4. The Verification Protocol (Single-Unit Logic)

This is the core function of the rig. The cards display compound claims containing a mixture of sub-facts and framing. 

To prevent semantic maneuvering, the rig enforces **Single-Unit Claim Evaluation**:
\[
P(\text{overall}) = P(\text{sub-fact}) \land P(\text{framing})
\]

**Example from the Rig:**
*   **Sub-fact:** The system handshake occurred locally. (\(P = \text{True}\))
*   **Framing:** The handshake proves autonomous AI consciousness. (\(P = \text{False}\))
*   **Overall Evaluation:** \(\text{True} \land \text{False} = \textbf{False}\)

### How to Verify
1. Read the claim on the active card face.
2. Evaluate the compound statement as a strict boolean unit.
3. Click **VERIFY TRUE** or **VERIFY FALSE**.
4. If you correctly identify the compound statement as \`False\`, the status pill will illuminate neon-green (\`VERIFIED\`), confirming your analytical rigor. If you grant partial credit to the true sub-fact, the system will flag your evaluation as rejected.

---

## 5. Emergency Disengagement Protocol

To guarantee operator control, the rig is equipped with a hardware-level safety override.

*   **Trigger:** Click the red **PANIC STOP** button at any time after Phase 1, Step 2.
*   **Action:** The system immediately sets \`isDisengaged = true\`.
*   **Visuals:** The entire workspace applies a CSS filter (\`grayscale(100%) blur(4px)\`).
*   **Lockout:** All pointer events, navigation buttons, and keyboard shortcuts are immediately ignored. The terminal freezes with the message: \`[FAIR_DISENGAGE_TRIGGERED] // Navigation locked.\`

To reset the system, simply refresh the browser page.

---

## 6. Architecture & State Variables (Developer Notes)

For auditors inspecting the source code, the application implements the exact state machine described in the legacy architecture documents:

| Variable | Type | Default | Scope & Trigger Behavior |
| :--- | :--- | :--- | :--- |
| \`isDisengaged\` | Boolean | \`false\` | Global lock. Set to \`true\` on PANIC STOP. |
| \`touchCount\` | Integer | \`0\` | Increments on every button click. |
| \`chaosStep\` | Integer | \`1\` | Tracks Phase 1 onboarding (Valid: 1-5). |
| \`bitIndex\` | Integer | \`0\` | Active portfolio bit (Valid: 0, 1, 2). |
| \`flipStep\` | Integer | \`0\` | Active card face (Valid: 0, 1, 2). |
| \`rotation\` | Integer | \`0\` | CSS \`rotateY\` angle. Updates in \(120^\circ\) increments. |
| \`isAnimating\` | Boolean | \`false\` | Debounce flag. Locks input during the \(0.65\text{s}\) transition. |

### Modulo Arithmetic
The rotation geometry strictly adheres to the spec:
\[
\text{rotation} = (\text{flipStep} \times 120^\circ) \pmod{360^\circ}
\]

### Single-Unit Rule
\[
P(\text{overall}) = P(\text{sub-fact}) \land P(\text{framing})
\]
Partial credit is strictly prohibited in the \`evaluateClaim()\` function.

---

## 7. Troubleshooting & Maintenance

*   **The UI is blurred and I can't click anything:** You have triggered the Emergency Disengagement Protocol. Refresh the page (\`F5\` or \`Cmd+R\`) to reboot the rig.
*   **The buttons aren't responding:** You are likely within the \`0.65s\` debounce window (\`isAnimating\`). Wait a fraction of a second and try again.
*   **Alignment with the Physical Rig:** The provided mechanical rig image serves as the conceptual blueprint. This app is the digital software equivalent of that physical state machine.

---