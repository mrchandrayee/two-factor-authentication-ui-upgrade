# Two-Factor Authentication UI Upgrade

A complete runnable HTML/CSS/JavaScript reconstruction of the uploaded 14.5-second video.

## Video content inspected and recreated

- Heading: TWO-FACTOR AUTHENTICATION UI UPGRADE
- Subtitle: HTML | CSS | JS
- Side-by-side examples: BASIC 2FA UI and PREMIUM 2FA UI
- Both cards titled “Two-Factor Authentication”
- Instruction: “Enter the 6-digit code from your authentication app.”
- Six separate one-digit OTP inputs.
- Basic: green Verify button, “Didn't receive the code? Resend”, and “Verification Successful” state.
- Premium: top back arrow and shield, blue lock badge, expiry timer, gradient “Verify & Continue” button, “Use another method”, “Scan QR Code”, and “Text Message”.
- Premium success view with check mark and “Verification Successful”.
- The code panels preserve the readable HTML structure, CSS input dimensions/colors/focus animation and gradient button, and the JavaScript invalid-length shake snippet visible in the video.

## Working interactions
- OTP fields accept digits, auto-advance, backspace, left/right arrows, and six-digit paste.
- Both verification forms validate a six-digit code.
- Demo verification code is `123456`.
- Basic resend resets the fields and displays the demo code hint.
- Premium countdown starts at 00:30 and expires.
- Premium alternate-method buttons display a UI-only selection message.
- Premium successful verification switches to the success screen.
- Restart returns to the verification form.
- Responsive design and reduced-motion support.

## Run locally
No dependencies or build step:
```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Important security note
This is a front-end UI demo. The code `123456` is hardcoded for demonstration. It does not generate TOTP codes, connect to an authenticator app, send SMS, scan real QR codes, or perform server-side identity verification. Production 2FA requires a secure backend and proper TOTP/SMS provider integration.
