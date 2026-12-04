# Wireframe: Patron Sign In (`/login`) & Registration (`/register`)

## Layout Rationale
Authentication is a high-focus, single-intent task where peripheral navigation or promotional clutter lowers completion. Centering a compact `448px` card over the quiet lavender canvas keeps visual attention on the form fields, error feedback, and account-switching link.

## Default State: Sign In (`/login`)

```text
+--------------------------------------------------------------------------------------------------+
| [Logo: PresentPerfect]   Collection | Curated Ateliers v | Concierge | Orders   [Search] [In][Box] |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|                               +------------------------------------+                             |
|                               |            [ Gift Icon ]           |                             |
|                               |           PATRON PORTAL            |                             |
|                               |            Welcome Back            |                             |
|                               | Sign in to manage consignments &   |                             |
|                               | private atelier allocations.       |                             |
|                               |                                    |                             |
|                               | USERNAME / EMAIL                   |                             |
|                               | [ e.g. patron@domain.com         ] |                             |
|                               |                                    |                             |
|                               | PASSWORD                 Forgot?   | ①                           |
|                               | [ ••••••••••                     ] |                             |
|                               |                                    |                             |
|                               | [   Lock: Sign In to Atelier     ] |                             |
|                               | ---------------------------------- |                             |
|                               | New to the Atelier? Create Account | ②                           |
|                               +------------------------------------+                             |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
```

## Default State: Registration (`/register`)

```text
+--------------------------------------------------------------------------------------------------+
|                               +------------------------------------+                             |
|                               |            [ Gift Icon ]           |                             |
|                               |         PATRON MEMBERSHIP          |                             |
|                               |         Create an Account          |                             |
|                               | Unlock bespoke gift curation and   |                             |
|                               | complimentary calligraphy access.  |                             |
|                               |                                    |                             |
|                               | USERNAME                           |                             |
|                               | [ e.g. vivienne_m                ] |                             |
|                               | EMAIL ADDRESS                      |                             |
|                               | [ patron@domain.com              ] |                             |
|                               | PASSWORD                           |                             |
|                               | [ ••••••••••                     ] |                             |
|                               |                                    |                             |
|                               | [ User+: Join Atelier Circle     ] |                             |
|                               | ---------------------------------- |                             |
|                               | Already have an account? Sign In   |                             |
|                               +------------------------------------+                             |
+--------------------------------------------------------------------------------------------------+
```

### Annotations
- ① Password field supports standard paste and password-manager autofill; recovery flow (`Forgot?`) opens password reset guidance when implemented.
- ② Cross-navigation links directly toggle between `/login` and `/register` without losing browser history.

## Mobile Reflow (`< 640px`)
- Card occupies full container width with `24px` outer page padding and `32px` internal card padding; tap targets remain `>= 44px` tall.

## Edge & System States

### Empty State
*(Not applicable as a separate data list; initial form state shows clean labeled inputs with neutral placeholder examples.)*

### Loading / Submitting State
```text
+------------------------------------+
| [  Wait: Authenticating...       ] |  (Submit button disabled; prevents duplicate requests)
+------------------------------------+
```

### Error State (Invalid Credentials / Duplicate Username / Network Error)
```text
+------------------------------------+
| [Alert] Invalid username or        |
| password. Verify credentials and   |
| try again.                         |
+------------------------------------+
(Rendered with role="alert", error border + error icon; clears on next input edit.)
```
