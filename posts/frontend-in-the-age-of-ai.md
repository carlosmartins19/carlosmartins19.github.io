---
title: Frontend engineering in the age of AI
date: 2026-12-13
category: Frontend & AI
excerpt: AI is changing how we build interfaces. Clear requirements, sound architecture and careful validation matter more when code is faster to produce.
---
Frontend development has always involved learning new tools. We have moved through libraries, frameworks, component systems and different ways to render a page. AI changes another part of the process: how much of the implementation we write ourselves.

An assistant can propose a component, explain unfamiliar code or help investigate a failing test. An agent can edit several files and run checks. That creates room to try ideas sooner, but it also raises a question: how do we judge the result when producing code takes less effort?

I think the answer starts with the responsibilities we already have as frontend engineers.

## The work starts before the prompt

Consider a request to build a searchable customer table. Generating the JSX is only part of the task. We still need to decide what happens when there are no results, whether filtering happens on the server, and how selection behaves across pages.

Without those decisions, an assistant has to fill in the gaps. The result can look complete while implementing the wrong behaviour.

A useful request describes the user's goal, the existing components to reuse, the data contract and the states the interface must support. Giving the assistant access to the relevant code helps it follow the project's conventions.

This emphasis on context also appears in [Stack Overflow's 2026 Developer Survey](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/), which identifies project requirements, code and documentation as trusted sources for AI-assisted work.

## A convincing interface still needs engineering

A screenshot tells us little about how a product behaves.

The customer table might look right with ten rows and fail with ten thousand. A filter might leave the user on a page that no longer exists. A custom dropdown might work with a mouse but be impossible to use with a keyboard.

These problems need explicit checks. Types help us describe valid data. Component tests check specific interactions. Browser tests exercise the journey across the application. Keyboard testing and accessibility checks help us assess whether people can actually use it.

AI can help write and run those checks, but a passing test only supports the behaviour it exercises. We still have to ask whether we checked the right things.

## Architecture becomes a daily decision

When adding code becomes easier, it becomes easier to add unnecessary code too.

For the same table, an assistant might introduce a state library, create a second set of form controls or duplicate an API client. Each choice can seem reasonable in isolation and still make the application harder to maintain.

Before accepting a change, I would ask where the data belongs, which component owns the interaction and what existing code can solve the problem. A smaller implementation that fits the project is easier to review and change later.

The developer reviewing the change needs to understand its behaviour well enough to explain it without asking the assistant.

## Learning needs deliberate practice

There is value in asking AI to explain an unfamiliar component or compare two approaches. There is also value in working through a problem before reading a proposed solution.

For someone learning frontend, I would keep practising semantic HTML, CSS layout, JavaScript and browser behaviour. Those foundations help you recognise an incorrect answer and ask a better follow-up question.

One useful exercise is to ask the assistant why it made a decision, then check the explanation against the code and documentation. Another is to make a small change yourself and predict which tests should fail.

## When writing code becomes easier

AI is changing how much code developers write and how they review it. Agents can propose an implementation, inspect the diff and run tests before a developer opens the result.

That makes the quality of our requirements and checks more important. An implementation and its tests can agree with each other while both misunderstanding what the user needs.

For frontend work, I still want to see the interface in a browser. Can someone complete the task? Does it work with a keyboard? What happens when the request fails?

I expect to spend less time checking syntax and more time checking those decisions. I remain responsible for what reaches the user.
