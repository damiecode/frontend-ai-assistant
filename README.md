# Frontend UI Assistant

An AI assistant for junior frontend developers. Learners ask questions about HTML, CSS, JavaScript, React, Next.js or Tailwind, or paste their own code, and get beginner-friendly explanations with examples.

**Live demo:** https://frontend-ai-assistant-alpha.vercel.app (access code required; contact me for one)

## Why I built it

I teach frontend engineering to cohorts of learners at Lilac Africa. Learners often had questions when I wasn't available to answer them, so I built this prototype to give them guidance in between sessions. The assistant is prompted to respond like a patient senior engineer helping a junior developer.

## What it raised

Building and testing it raised the questions I now want to study:

- **It gives answers.** The current prompt tells the model to always provide working code examples. That makes it useful, but it can also let a learner copy a solution without understanding it.
- **How much help is the right amount?** When should a tutor give a hint, ask a guiding question, or step back, rather than supply the answer?
- **How do we know learning happened?** A learner getting working code is not the same as a learner being able to solve the next problem alone.
- **Where does the teacher fit?** An AI tutor should help teachers see where learners are struggling, not replace them.

This prototype has not yet been evaluated with learners. A small pilot with Lilac learners is the next step.

## Planned next steps

- A **hint mode** that guides learners through a problem instead of solving it for them
- A short **pilot study** with learners, collecting feedback on whether the assistant helped them understand rather than just finish tasks
- A simple **teacher view** summarising the topics learners ask about most

## Tech stack

- [Next.js](https://nextjs.org) (App Router), React, TypeScript
- Tailwind CSS and shadcn/ui
- [Groq](https://groq.com) API running `openai/gpt-oss-120b`
- Hosted on Vercel

## Running it locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```
   GROQ_API_KEY=your_groq_api_key
   ACCESS_CODE=any_code_you_choose   # optional; leave out to disable the access check
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000.

## Author

Mosopefoluwa Damilola Ale, frontend engineer and tutor, interested in human-centred AI for learning.
