---
title: "Setting up a white-label deployment"
description: "From a Wise transfer to a pregnancy record on your own domain: the six steps, what to have ready, and how to try it the way a patient would."
sidebar_position: 3
last_update:
  date: 2026-12-20
---

# Setting up your deployment

Here's what happens after you pay, in the order it happens.

1. **Your transfer is confirmed.** You pay by Wise transfer from our payment page and send us the transfer reference. We check it against our account before anything else is sent.
2. **Your licence email.** It carries your licence key and a link to your licence certificate. Keep it: you'll need the key to renew.
3. **We agree the details.** We write to settle your domain (for example `app.yourclinic.com`), your name, your logo and your colours.
4. **Your domain.** You point the domain at us, and we connect it and keep its certificate current.
5. **Your branding.** Your name replaces ours on every screen and email, and the rings take your colours.
6. **It goes live.** We deploy it, put each release live afterwards and keep an eye on errors.

## Have these ready

- The domain, and whoever at your organization can change its DNS.
- The name exactly as it should appear, because it goes on every screen and email.
- Your logo as an SVG if you have one, and your main colours.
- For the mobile app, your own Google Play account. For iOS, an Apple developer account, or the funds for one.
- The number your people should call when something is urgent. Pregnancy Pal tells them to call their doctor or midwife, so they need to know how to reach you.

## Try it the way a patient would

Before you tell anyone about it, open your new address on a phone and go through one real day:

1. Sign in and set a due date.
2. Add an appointment and a question for it.
3. Count a few kicks, then switch the phone to airplane mode and count a few more.
4. Open the visit report and hand it to a colleague who sees patients.

The last step is the useful one. They'll tell you what they would want on it, and if it isn't something Pregnancy Pal does today, that's [custom work](https://pregnancypal.aoneahsan.com/white-label/custom-work).

Still deciding? [Questions about licensing](./faq.md) covers iPhones, royalties and approvals.

## The licence file

Every deployment serves a licence file at `/.well-known/pregnancypal-white-label-license.json` and a copy of the certificate beside it. We add both when we deploy, so there's nothing for you to upload. Anyone can then [check your domain](./verify.md).
