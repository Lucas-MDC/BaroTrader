<a id="navigation-accessibility"></a>
### Accessibility

<a id="nav-a11y-001"></a>
#### NAV-A11Y-001: language attribute
Source: Added
Conditions:
- Home and account pages include lang="en" on the html element.

<a id="nav-a11y-002"></a>
#### NAV-A11Y-002: button accessible names
Source: Added
Conditions:
- Login and Logout buttons have visible text labels.
- Buttons are focusable via keyboard.

<a id="nav-a11y-003"></a>
#### NAV-A11Y-003: retired account navigation semantics
Retired: The account page no longer renders the navigation list described by this plan.

<a id="nav-a11y-004"></a>
#### NAV-A11Y-004: profile details semantics
Source: Added
Conditions:
- The profile details section is labelled by its visible heading.
- The account creation date is presented in a semantic `<time>` element with a machine-readable `datetime` value.
- The visible label identifies the timestamp as the account creation date ("Member since").

