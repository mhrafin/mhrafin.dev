---
title: "Read Code Like a Local: Field Notes for New Codebases"
description: "A practical method for becoming productive in an unfamiliar codebase without drowning in files."
publishedAt: 2026-08-03
area: "software-engineering"
tags: ["code-reading", "onboarding", "craftsmanship"]
author: "mhr"
quote: "You cannot navigate a city by memorizing every street. You learn the landmarks, then the routes, then the shortcuts."
heroImage: ../../assets/writing-covers/test-software-engineering.jpg
heroAlt: "Close-up of colorful programming code on a dark computer screen"
heroCredit: "Photo by Nemuel Sereti on Pexels (https://www.pexels.com/photo/computer-coding-on-a-computer-screen-6424589)"
---

Every developer eventually faces the same wall: a new codebase with tens of thousands of lines, no reliable map, and a ticket that assumes you already understand how it all fits together. The instinct is to start reading from the top, file by file, as if comprehension were a matter of coverage. It is not. Reading a codebase front to back is like trying to learn a city by walking every street in order. You will be exhausted, lost, and no closer to finding the market. Codebases are learned the way cities are learned: landmarks first, then routes, then shortcuts, and only ever the districts you actually need.

The first landmark is always the entry point. Every program has a place where execution begins, a main function, a route table, an index file, a framework convention that says requests land here. Find it before you read anything else. From the entry point, follow one real request or one real user action end to end, and write down every file it touches, in order. This single trace teaches you more than a week of browsing, because it shows you the architecture as it behaves rather than as it is organized. Folder structures lie, or at least they describe aspirations from three refactors ago. A running request never lies about what actually happens.

Resist the urge to understand everything on that first trace. Your goal is a skeleton, not a body. Note the layers the request passes through, the names of the big modules, where data changes shape, and where it touches the outside world. Skip the helpers, skip the utilities, skip anything with a reassuringly boring name. You can return to all of it later. On day one, you want the five-to-ten files that form the spine of the system, and you want to be able to draw them on a whiteboard from memory. If you cannot sketch it, you do not know it yet, no matter how many files you have opened.

## Follow the data, not the folders

Once you have the spine, deepen your understanding by following data instead of directories. Pick one important entity in the system, an order, a post, a payment, a user session, and trace its entire lifecycle. Where is it created? Who validates it? Where does it sleep in the database, and what does that schema actually enforce versus merely suggest? Who reads it back, transforms it, caches it, or deletes it? Data lifecycles cut across folder boundaries and reveal the real coupling in a system, the dependencies that matter when something breaks at two in the morning.

This is also how you find the tests worth reading. Most large codebases contain three kinds of tests: the load-bearing ones that guard real behavior, the ceremonial ones that assert the obvious, and the fossilized ones that nobody trusts and nobody deletes. You cannot tell them apart by file name. But when you trace an entity's lifecycle and find the tests that exercise its critical transitions, you have found the load-bearing ones. Read those carefully. They are executable documentation of what the system promises, and when they disagree with the comments, trust the tests, then verify by running them.

Keep a personal glossary as you go, because every codebase invents its own dialect. The same word means different things in different systems: a "job" here is a background task, there it is a database row, somewhere else it is a customer order. Write down what each term means in this codebase, with a file and line number as evidence. This glossary becomes your fastest onboarding artifact, and sharing it with the next newcomer is one of the highest-leverage kindnesses in software engineering. Teams rarely document their dialect because natives forget they have an accent.

## Make small, safe contact early

Reading without touching creates an illusion of understanding that collapses on first contact. So make contact early, but make it safe. Your first week should include at least one tiny change that goes through the full pipeline: a log line, a typo fix in a message, a small test addition, something you can ship, observe, and if necessary revert without drama. This exercises the entire development loop, the setup, the build, the test suite, the review process, the deployment, and each of those contains traps that reading alone will never reveal. A codebase you have successfully changed, however slightly, is a codebase you have begun to own.

Use the debugger and the logs as reading aids, not just as bug tools. Set a breakpoint at the entry point and step through that first request you traced, watching the data change shape in real time. Add temporary logging at layer boundaries to confirm your mental model of what flows where. Every surprise is valuable: each one marks a place where the code differs from your assumption, and assumptions are where production incidents are born. Write each surprise down. After a month, that list of surprises is a map of the codebase's sharp edges, worth more than any architecture diagram.

Ask questions that show your traces, because good questions get good answers and vague questions get folklore. Never ask "how does payments work?" Ask "I traced a refund from the API handler through the ledger writer, and I expected a reversal entry but found a status flag instead. Is that the intended design, or a shortcut someone meant to revisit?" The first question burdens the answerer with teaching a course. The second invites them to confirm or correct a specific model, which takes minutes and often surfaces the history behind a decision. Senior engineers love these questions, because they show the work.

## Leave maps for the next traveler

The final stage of reading a codebase is writing about it, because knowledge you cannot explain is knowledge you do not yet have. After your first month, write the onboarding note you wish you had received: the entry points, the request trace, the data lifecycles, the dialect glossary, the sharp edges, the tests that matter. Keep it short enough to read in one sitting and concrete enough to act on in one afternoon. Link to files, not to memories. Future you, returning to this code after six months elsewhere, will be grateful. So will every newcomer after you.

Update the maps when the territory changes, and expect it to change constantly. A codebase is a living record of every tradeoff its team has made under pressure, and your reading of it is a snapshot, not a scripture. The landmarks move. New routes appear. Shortcuts become dead ends after refactors. The skill is not memorizing the city once but relearning it continuously, cheaply, without drama. Developers who read code like locals share a habit: they never assume, they always trace, they write down what they learn, and they touch the system gently and often. Do that, and no codebase stays foreign for long.
