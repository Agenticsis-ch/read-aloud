# Read Aloud -- Design Spec

## 1. Tool Overview

- **What it does:** Reads text aloud using the browser's Web Speech API with real-time word-level highlighting.
- **Target user:** Anyone who wants to listen to text content -- students, writers proofing their work, people with reading difficulties, professionals multitasking.
- **Key differentiator:** Zero friction (no API key, no account, no cost), with a polished reading experience that highlights each word as it is spoken.
- **Content type (for data notice):** "text"

---

## 2. Layout

### Desktop (lg+)

```
+----------------------------------------------------------+
| [Header] Volume2 icon + "Read Aloud"                     |
+----------------------------------------------------------+
| [DataNotice] dismissible info banner                     |
+----------------------------------------------------------+
|                          |                                |
|   TEXT INPUT PANEL       |   PLAYBACK PANEL               |
|   (40% width)           |   (60% width)                  |
|                          |                                |
|   +------------------+  |   Voice: [dropdown]             |
|   |                  |  |   Speed: [---o------] 1.0x      |
|   |   textarea       |  |                                |
|   |                  |  |   [Play] [Pause] [Stop] [Copy]  |
|   |                  |  |                                |
|   +------------------+  |   +-------------------------+   |
|   1,247 characters  [X] |   |  Text with word-level   |   |
|                          |   |  **highlighting** as    |   |
|                          |   |  speech progresses      |   |
|                          |   +-------------------------+   |
|                          |                                |
+----------------------------------------------------------+
| [FooterCTA]                                              |
+----------------------------------------------------------+
```

### Mobile (< lg)

Panels stack vertically: TextInput on top, PlaybackPanel below. Controls are full-width. TextDisplay scrolls independently.

### Responsive Behavior

- **lg+ (1024px):** Two-panel side by side, 40/60 split
- **< lg:** Single column, stacked. TextInput collapses to ~200px min-height, PlaybackPanel fills remaining space

---

## 3. Component Specs

### Header

- **Position:** Fixed top, h-14, z-50
- **Left:** Violet-tinted icon container (Volume2, 20px) + "Read Aloud" (text-lg, font-semibold, #F5F5F5)
- **Right:** No settings gear needed (no API key). Show a lime "Ready" pill when speechSynthesis is available, or muted "Unsupported" pill if not.
- **Background:** #0A0A0A, border-bottom #262626

### DataNotice

- **Position:** Fixed below header (top-14), z-40
- **Dismissible** (X button)
- **Copy:** "This app has no database. Your text lives only in this browser tab. Refreshing or closing will erase everything."
- **Style:** bg-[#262626], text-[#A3A3A3], Info icon in violet

### TextInput

- **Textarea:** Full width, flex-grow, bg-[#141414], border #262626, rounded-lg, p-4
- **Placeholder:** "Paste or type your text here..."
- **Font:** Inter, 14px, #F5F5F5
- **Below textarea:** Character count (text-[12px], #A3A3A3, e.g. "1,247 characters") and Clear button (X icon, appears only when text is present, #A3A3A3 hover:#F5F5F5)

### VoiceSelector

- **Type:** Dropdown / select
- **Label:** "Voice" (text-[12px], #A3A3A3, font-semibold, uppercase tracking-wide)
- **Style:** bg-[#141414], border #262626, rounded-lg, text-[14px], #F5F5F5
- **Content:** Populated from speechSynthesis.getVoices(), grouped by language if possible
- **Default:** First voice matching user's browser language, or first available

### SpeedControl

- **Label:** "Speed" (same style as VoiceSelector label)
- **Type:** Range slider, min 0.5, max 3.0, step 0.1
- **Display:** Current value shown as badge (e.g., "1.0x"), bg-[#262626], text-[#F5F5F5], rounded-full, text-[12px]
- **Slider track:** bg-[#262626], thumb and filled portion bg-[#8b5cf6]
- **Default:** 1.0

### PlaybackControls

- **Layout:** Row of buttons, gap-3
- **Play button:** bg-[#8b5cf6], hover:bg-[#7c3aed], text-white, rounded-lg, px-5 py-2.5, font-semibold. Icon: Play (when stopped/paused) or Pause (when playing). Label: "Play" / "Pause"
- **Stop button:** bg-[#262626], hover:bg-[#404040], text-[#F5F5F5], rounded-lg, px-4 py-2.5. Icon: Square. Disabled when not playing (opacity-50)
- **Copy button:** bg-[#262626], hover:bg-[#404040], text-[#F5F5F5], rounded-lg, px-4 py-2.5. Icon: Copy. Shows "Copied!" feedback for 2s after click (text switches to lime #84cc16)

### TextDisplay

- **Position:** Below controls in the playback panel
- **Style:** bg-[#141414], border #262626, rounded-lg, p-4, overflow-y-auto, flex-1
- **Text:** 16px, leading-relaxed (1.75), #F5F5F5
- **Word highlighting:** Current word gets bg-[#8b5cf6]/30 rounded px-0.5 transition. Auto-scrolls to keep highlighted word in view (scrollIntoView smooth, block center)
- **Empty state:** Shows nothing (controlled by parent -- when no text, the EmptyState component shows instead)

### EmptyState

- **Position:** Centered in the playback panel area when no text is entered
- **Icon:** Volume2 (32px) in violet-tinted container (w-16 h-16, rounded-2xl, bg-[#8b5cf6]/10)
- **Heading:** "Read any text aloud" (text-[22px], font-bold, #F5F5F5)
- **Subtext:** "Paste or type text on the left, then press Play. Words highlight as they are spoken." (text-[14px], #A3A3A3, max-w-md)
- **No CTA button** (no API key setup needed)

### FooterCTA

- **Position:** Fixed bottom, h-12, z-50
- **Copy:** "Want this tool for your brand? info@agenticsis.top -- we build AI-powered tools for your business."
- **Style:** text-[13px], #A3A3A3. Email in violet (#8b5cf6), mailto: link
- **Background:** #0A0A0A, border-top #262626

---

## 4. Required Blocks

### API Key Input Block
**Not applicable.** This tool uses the browser's Web Speech API which requires no API key.

### Data Notice Block
- **Position:** Fixed banner below header
- **Copy:** "This app has no database. Your text lives only in this browser tab. Refreshing or closing will erase everything."

### Token + Cost Counter
**Not applicable.** No API calls are made. The Web Speech API is free and built into the browser.

### Footer CTA
- **Position:** Fixed bottom bar
- **Copy:** "Want this tool for your brand? info@agenticsis.top -- we build AI-powered tools for your business."
- **Style:** Muted, subtle. Email in violet as mailto: link.

---

## 5. Color & Typography Application

| Element | Color | Font |
|---------|-------|------|
| Page background | #0A0A0A | -- |
| Surface (textarea, text display) | #141414 | -- |
| Borders | #262626 | -- |
| Primary text | #F5F5F5 | Inter 400 |
| Muted text / labels | #A3A3A3 | Inter 400-600 |
| Primary button (Play) | #8b5cf6 bg, white text | Inter 600 |
| Secondary buttons | #262626 bg, #F5F5F5 text | Inter 500 |
| Word highlight | #8b5cf6/30 bg | -- |
| Success feedback (Copied!) | #84cc16 | Inter 500 |
| Error text | #ef4444 | Inter 400 |
| Headings | #F5F5F5 | Inter 600-700 |
| Body / textarea | #F5F5F5 | Inter 400, 14-16px |
| Labels (Voice, Speed) | #A3A3A3 | Inter 600, 12px, uppercase |

---

## 6. Empty State + Error State

### Empty State
Shown when no text has been entered. Centered in the main content area with the Volume2 icon, heading, and subtext described above.

### Error States
- **Browser unsupported:** Full-page message replacing empty state. Icon: AlertTriangle (violet). Heading: "Speech not supported". Subtext: "Your browser does not support text-to-speech. Try Chrome, Edge, or Safari." Style: same as empty state but with warning icon.
- **Speech interrupted:** Inline toast/banner at top of playback panel. bg-[#ef4444]/10, border-[#ef4444]/30, text-[#ef4444], text-[13px]. Auto-dismisses after 5s.
- **No voices available:** VoiceSelector shows "No voices available" as disabled option. Play button disabled.

---

## 7. Interaction Summary

1. User lands on tool. Sees EmptyState with instructions.
2. User pastes or types text in TextInput.
3. TextDisplay populates with the same text, formatted for reading.
4. User optionally selects a voice and adjusts speed.
5. User clicks Play. Speech begins. Words highlight in sequence in TextDisplay.
6. User can Pause (speech pauses, resumes from same position) or Stop (resets to beginning).
7. User can copy text to clipboard via Copy button.
8. Changing text while playing stops playback and resets.

### Keyboard Shortcuts (P2)
- Space: Play/Pause toggle (when textarea not focused)
- Escape: Stop

---

Design complete. Spec saved to tools/read-aloud/design-spec.md.
