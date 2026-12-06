---
title: Get a server key
description: Sign in, pick a plan and create the key that links your BeamMP server to BeamVoice.
---

Each BeamMP server that runs BeamVoice needs its own key: if two servers use the same key, the one that connected first loses the voice chat. You create your keys on [beamvoice.net](https://beamvoice.net).

## Create a key

1. On [beamvoice.net](https://beamvoice.net), click **Sign in with Discord**.
2. Pick a plan in the **Pricing** section.
3. In the dashboard, open **Server keys** and click **New key**. Give it a name, such as the name of your server.
4. Copy the key. You will paste it into the plugin config when you [install the plugin](/server/install/).

Your keys stop working when your plan ends, or about 2 days after a failed payment that is still unpaid. [`voice doctor`](/server/commands/#voice-doctor) then shows *invalid or inactive key*. Once your plan is active again, save the config or run `voice reauth` on your server.

:::caution[Keep your key private]
Anyone who has your key can run BeamVoice on your plan. If it leaks, click **Regenerate**: the old key stops working right away, so paste the new one on your server.
:::

## Plans

Plans start at 2 € per month, billed monthly or yearly, and you can cancel at any time. Current prices are on [beamvoice.net](https://beamvoice.net/#pricing).

| Plan | Servers | Players per server | Group chats | Audio effects and radio sounds | Custom style |
|---|---|---|---|---|---|
| Starter | 1 | 6 | No | No | No |
| Essential | 2 | 8 | No | No | No |
| Plus | 3 | 12 | 1 | Yes | No |
| Pro | 10 | 16 | 3 | Yes | No |
| Custom | 1 or more | 16 or more | Unlimited | Yes | Yes |

- **Group chats** is the number of groups that can exist at the same time on a server. Groups are created by server plugins, see the [Lua API](/api/).
- Boosting the [BeamVoice Discord server](https://discord.gg/R2cKkmrVFA) unlocks the Essential plan for free.
- On the Custom plan, our team creates your keys. Contact us to add or change one.

## Share your keys with your staff

On the Pro and Custom plans, the **Team** page of the dashboard lets other staff members manage your keys without sharing your account.

- Send a single-use invite link, valid 7 days, or add someone by Discord username, which only works if they have signed in on beamvoice.net once.
- Members can view, copy, rename, regenerate and create your keys, and edit the theme on Custom.
- They can't delete keys, see your billing or manage the team.

## Custom style

On the Custom plan, each key has a theme for the voice page your players see: accent color, background image, background brightness and blur. Edit it from **Server keys** in the dashboard.
