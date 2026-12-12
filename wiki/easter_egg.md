# Easter Egg

[← Documentation index](index.md)

## Konami Code Terminal

The site includes a hidden interactive terminal triggered by the **Konami code**.

### How to Activate

Press these keys in sequence anywhere on the page while the terminal is closed:

```text
↑ ↑ ↓ ↓ ← → ← → B A
```

The key listener lowercases single-character keys, so `B`/`b` and `A`/`a` both match (Shift and Caps Lock are fine). Activation is **strictly keyboard-only**; the footer hint is non-interactive (`<kbd>` keycaps, not a button).

### Terminal Features

- Native modal `<dialog>` opened with `showModal()`: the browser contains focus inside the dialog, makes the page behind it inert, and restores focus when it closes
- Greeting banner (`CCO · OPERATIONS CONTROL CONSOLE · JONATHAN.SH`) on open
- Command history with arrow up/down
- Single-prefix `Tab` autocomplete across all static and dynamic commands (completes when exactly one command matches the typed prefix)
- Bottom quick-command toolbar (`role="toolbar"`, `aria-label="Quick commands"`) with one-click dispatch chips (`help`, `about`, `stack`, `lines`, `git log`, `neofetch`, `contact`, `sudo hire me`, `clear`) that execute the command and return focus to the input
- IME-safe `Enter` handling (`!event.isComposing`)
- `:focus-within` cue (`3px` yellow Line 6 left accent bar on `.terminal-input-row`) and high-contrast yellow `--focus-ring` (`#ffd94d`) on dark controls
- Ctrl+L or `clear` clears the terminal
- Escape (`[ESC]` cue in titlebar), `exit`, `quit`, or the `Close` button closes the terminal
- Clicking the backdrop closes the terminal
- Clicking inside the terminal body refocuses the input unless text is selected
- Jumps to the newest terminal output (no smooth-scroll animation)

### Available Commands

| Command | Description |
|---|---|
| `help` | Lists supported commands |
| `about` | Short Jonathan Peris profile summary |
| `stack` | All six `SKILL_GROUPS` (backend runtime, architecture, delivery, data, languages + `exploring` languages, interface) |
| `lines` / `status` | SP Metrô line status table (`TERMINUS: DERIVATIVE PATH`) listing all 8 lines with `MAP` / `GUIDE` scope, `GOOD SERVICE`, and kind |
| `contact` | GitHub, LinkedIn, and email |
| `neofetch` | ASCII "JP" logo with "Astro 7 / static HTML" runtime, years of experience, and country |
| `git log` | Five most recent career roles as commit-style rows, plus a derived count of earlier roles |
| `ls` | Lists faux terminal files/directories |
| `cat availability.txt` | Prints current availability text from `AVAILABILITY.full` |
| `whoami` | Current user/profile summary |
| `pwd` | Faux current directory |
| `date` | Current browser date/time |
| `sudo hire me` | Fake recruiter-auth flow |
| `echo <text>` | Echoes text back |
| `clear` | Clears terminal output |
| `exit` / `quit` | Closes the terminal |

### Hint

The footer (`SiteFooter.astro`) displays a subtle, non-interactive keyboard hint using `<kbd>` keycap chips (`aria-label="Up Up Down Down Left Right Left Right B A"`):

```text
Hidden service: ↑ ↑ ↓ ↓ ← → ← → B A
```

### Appearance

The dialog is styled as a metro CCO (Operations Control Center) console: a 4px 5-color top stripe (`--color-line-1` through `--color-line-5`), titlebar with a green live dot (`--color-line-5`), `Control room · jonathan.sh`, `[ESC]` mono cue, and `Close` button; black sign background (`#161616`), ink border with a Line 1 red offset shadow, yellow (`--color-line-6`) `cco@sp-metro:~$` prompt with a `:focus-within` yellow left accent, responsive body height (`min(24rem, 58dvh)`), and a `#1c1c1a` bottom toolbar of quick-command chips that invert to yellow on hover. Output uses the system monospace stack rather than Overpass Mono, because the `neofetch` art needs box-drawing glyphs that Overpass Mono lacks. Shared dialog styles live in [`src/styles/globals.css`](../src/styles/globals.css) and console-specific styles live in [`src/components/Terminal.astro`](../src/components/Terminal.astro).

### Implementation

- Markup, scoped styles, and client script live in [`src/components/Terminal.astro`](../src/components/Terminal.astro). The Konami listener tracks the last 10 keys while the dialog is closed and compares them with the target sequence.
- Static command output is built at **build time** by `buildCommandTable()` in [`src/lib/terminal-commands.ts`](../src/lib/terminal-commands.ts), derived from `PROFILE`, `SKILLS`/`SKILL_GROUPS`, `EXPLORING_LANGUAGES`, `EXPERIENCES`, `AVAILABILITY`, and `YEARS_OF_EXPERIENCE` in `data.ts`, plus `LINES`, `MAP_LINES`, and `TERMINUS` in `metro.ts` (for `lines` / `status`). The table is embedded in the page as `<script type="application/json" id="terminal-commands">` (with `<` escaped).
- At runtime, `runCommand()` in [`src/lib/terminal.ts`](../src/lib/terminal.ts) lowercases and trims input, looks it up with `Object.hasOwn` (so `constructor`, `__proto__`, and similar names are reported as unknown commands), and handles the dynamic commands `date`, `echo`, `clear`, and `exit`/`quit`.
- Output lines are rendered with `textContent`, so command input and data are never parsed as HTML.

The terminal is an in-page command simulation; it does not execute operating-system commands. Opening it has no custom analytics event. Browser keyboard and screen-reader validation remains separate from these source-level behaviors.
