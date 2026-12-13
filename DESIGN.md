# Design tokens

Every token has a reason tied to this clinic. Change the reason before the value.

| Token | Value | Why |
|---|---|---|
| `--brand` | `#02B4D6` | The cyan of the logo. It is 2.5:1 on white, so it never carries text. Only the logo and thin markers use it. |
| `--accent` | `#00677E` | The logo cyan darkened in OKLCH (hue 218). White text on it is 6.5:1, so it carries buttons and links. |
| `--accent-strong` | `#005164` | Hover and pressed state of the accent, 8.9:1 on white. |
| `--tint` | `#EBF8FC` | Today's row in the opening hours. Same hue, so it reads as the brand, not as a warning. |
| `--page`, `--surface` | `#F5F8F9`, white | White panels on a grey of the brand hue, so a panel separates from the page without a heavy shadow. |
| `--ink`, `--muted` | `#101D21`, `#49585D` | Body text 17:1 and secondary text 7.4:1. Patients skew older and many come in because they see worse. |
| Type | Lexend, root 18px | Lexend was made for reading fluency. 18px root because of the same patients. Tabular figures on hours and prices so columns line up. |
| Radius | 10px controls, 16px panels and tiles | One soft scale for the whole site. Rounded enough to feel calm, not enough to look like a phone app. |
| Theme | Light only | The clinic's signs and print are white and cyan, and nobody books an eye exam at 2 am. |
| Motion | 150ms colour changes, 200ms menus, hero text rises once on load, sections rise as they scroll in | The load and scroll motion only shows the reading order. It is CSS only, never hides the hero photo, and is off when the system asks for reduced motion. |

The hero is the two door plates of the offices: name, address, today's hours and the phone number. Those are the first four things a patient looks for.
