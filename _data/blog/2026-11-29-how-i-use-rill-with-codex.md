---
template: BlogPost
topics: [Working with Codex]
path: /how-i-use-rill-with-codex
date: 2026-11-29T10:25:44.000Z
title: How I use Rill with Codex
thumbnail: /assets/rill-codex-cover.jpg
hideFeaturedImage: true
metaDescription: How I use Rill to record browser checks with Codex, explain bugs, and share replays in pull requests.
---

Say you’ve just made a change with Codex and you’re about to open the app to see how it behaves. That’s usually when I ask Codex to try it in the browser and record it with Rill. I get a replay link back in the chat.

I often come back to the same part of an app a few times. I might try it while I’m making a change, show it to someone in a pull request, and check it again once it’s live.

## While I’m working on a change

On one pull request, I wanted to see if a saved image stayed open when I refreshed the page. I’d ask for something like this.

> Open a saved image from History on the preview, then refresh the page. Check if the same image is still open. Record it with Rill and send me the replay.

I signed in to the preview myself and Codex took it from there. The image opened fine, then the refresh sent us back to the list. After the fix, we tried the same steps again. This time the image reopened.

If I’m testing locally, I’ll often have Codex start the app in Rex first. I did that for a checkout fix, then asked it to record what someone would see if they retried a failed payment in Stripe’s sandbox.

I wrote about [Rex here](https://edwardsmoses.com/how-i-use-rex-with-codex/).

## When I already have a recording

Sometimes I start by pasting a Rill link into Codex. I once sent it a gallery recording and asked it to watch how long the thumbnails took to load as someone clicked through the templates.

I could point out another thing in the same message. The editor kept its generic title after a template was picked. The fix loaded thumbnails first and used the selected template’s name in the editor.

## When someone else needs to see it

I once asked Codex to hover over the same card before and after a change to video previews. Side by side, I could see the old preview jump as it began playing and the new one start closer to the still image.

I put replays like that in the pull request with a short note. For the preview, I’d write “watch what happens when the still image switches to video.” That gives the reviewer a place to start.

I go back to the links after a release, too. For a pricing fix, I sent the replays from the pull request to the Codex chat watching the rollout, along with the version we were shipping. That gave it the earlier flow to compare with the live site.

For setup, see [Rill’s guide to recording a browser check with Codex](https://userill.dev/docs/agent-quickstart).
