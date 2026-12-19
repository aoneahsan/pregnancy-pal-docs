---
title: "Verifying a Pregnancy Pal licence"
description: "Check that a pregnancy app run by your clinic or employer is licensed from us, by its address or its key, and what each of the seven answers means."
sidebar_position: 5
last_update:
  date: 2026-12-20
---

# Verifying a licence

If a clinic or an employer gives you a pregnancy app under its own name, you can check that it's really licensed from us. So can the clinic, and so can anyone else. Use the [verify page](https://pregnancypal.aoneahsan.com/verify-license). The check is run by our licensing service.

## Two ways to check

- **By domain.** Enter the address the app runs on, such as `app.yourclinic.com`. We read the licence file it serves at `/.well-known/pregnancypal-white-label-license.json`, over https. This is the one to use if you're a patient or an employee, because you don't need a key.
- **By key.** Paste the licence key from the licence email. It starts with `PREGNANCYPAL-WL-`.

## What the answers mean

| Answer | Meaning | What to do |
| --- | --- | --- |
| Valid | The key belongs to an active licence. | Nothing. |
| Being set up | The licence is paid for and its deployment is being set up. | Check the domain again once it's live. |
| Licensed | The domain serves a valid licence that covers it. | Nothing. |
| Not this domain | The licence file names a licence for a different domain. | Ask whoever runs the app which address is theirs. |
| No licence file | The domain doesn't serve a Pregnancy Pal licence file. | Check the spelling of the address, then ask them. |
| Revoked | The licence no longer covers any deployment. | Ask them before you write anything more in it. |
| Not found | No licence carries that key. | Paste the key again, whole. |

A check shows only the organization's name, its domains, its platforms and its dates. It never shows an email or a price.

## What a valid licence doesn't tell you

It says the organization may run Pregnancy Pal. It doesn't say the app is clinically approved. Pregnancy Pal holds no clinical certification, and [approvals belong to the organization that offers it](./index.md#your-approvals-stay-with-you). For what happens to your record there, read that organization's own privacy policy.

If a site uses the Pregnancy Pal name without a valid licence, [tell us](https://pregnancypal.aoneahsan.com/contact).
