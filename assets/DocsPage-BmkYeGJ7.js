import{R as A,w as E,r as x,j as e,N as I,x as S,y,e as l,b as c,z as h,A as b,D as j,E as N,F as f,G as T}from"./index-86m-F-47.js";import{k as C,p as F,A as g}from"./marked.esm-BjcdK3Cr.js";const O=`# Candidate guide

How to sign in, practise, submit each answer, and look up your results afterwards.

You do not need an account. Everything you need is on the slip you are given.

## Before you start

Your slip has the **exam code** and your **candidate code**. You also need your **ID**, the one your organization uses for you (it may be called a roll number).

## Sign in

1. On the exam computer, choose **Start exam**.
2. Enter the exam code, your candidate code, your name and your ID.
3. Read the notice. It says what is recorded about you and why: your name, ID, answers, typing history and flags, used only to run and grade this exam.

After you sign in, your candidate code belongs to your ID.

If the exam has not started yet, you wait in the waiting room. It shows the start time and a countdown, and opens by itself.

## During the exam

- Pick a question. Each one shows its state.
- Choose a language if the question allows more than one.
- Write your code, then use **Run public tests** or **Your input** as often as you like. Your code runs on this computer.
- The clock shows your time left, including any extra time.
- Your work is kept on the computer as you type and saved to the server about every 30 seconds. If the connection drops, keep working and testing. Saving resumes when it returns.
- Announcements from the proctor appear on screen.

## Submit

Each answer is submitted once. Choose **Submit** and confirm. After that you cannot change it. If you submitted by mistake, raise your hand: a proctor can reopen it.

When time is up, every answer you have not submitted is submitted from its last saved copy. You then see what was submitted.

## If something goes wrong

Raise your hand. A proctor can help with each of these.

| You see | What it means |
|---|---|
| Connection lost | Keep working. Your work saves again when the connection returns |
| Exam browser check failed | The computer's exam browser setup was not accepted |
| Wrong network | The computer is not on the room's network |
| Exam not open yet | It is too early to sign in. The sign-in page keeps trying by itself every 15 seconds; choose Change details if you need to correct something |
| Already signed in on another machine | Your code is in use on another computer |
| Answer already submitted | That question was submitted |
| Locked by the proctor | Wait for the proctor |

## Your results

Results appear only after your organization releases them.

1. On any normal browser, open the [results page](#/results).
2. Enter the exam code, your candidate code and your ID.

You see your scores and which tests passed. Hidden test inputs and outputs are never shown.
`,_=`# Organizer guide

Set up your organization, connect grading, write questions, run an exam, then grade it and release results.

A sample mock exam can be graded within 15 minutes of signing up. Preparing a real room with Safe Exam Browser takes about an hour the first time. Proctors use [the proctor guide](proctor.md), IT staff use [venue and IT setup](venue-setup.md), and candidates use [the candidate guide](candidate.md).

## Create your organization

1. Sign up with Google, GitHub or email.
2. Enter the organization's **name**, **type** and **web address**. The types are College or university, Department, Lab or exam center, School, and Other.

An organization can be a whole institution, one department or a single class section. Organizations are separate: one does not see another's exams. You can belong to several and switch between them from the organization switcher.

Setup has three steps: organization, grading and first exam. You can skip a step and come back to it. Until everything is done, **Overview** shows a setup checklist.

## Roles

| Role | Can do |
|---|---|
| Owner | Everything, including managing owners and admins and deleting the organization |
| Admin | People, the grading connection and settings, plus everything faculty can do |
| Faculty | Questions, exams, venues, courses, grading and results |
| Invigilator (proctor) | The live room and results. Cannot see questions, tests or reference solutions |

## Invite colleagues

Lydian sends no email. You copy an invite link and share it yourself.

1. Open **People** and create an invite link.
2. Pick the role. You can lock the link to one email address (the colleague must sign in with Google or GitHub on that address).
3. Copy the link. It is shown once and is valid for 7 days.

When your colleague opens it, they sign in and join. If the page says the link expired or was already used, create a new one. If it says the link is meant for another email, they signed in with a different address. If they are already a member, there is nothing to do. You can revoke a link that has not been used.

## Let colleagues join by email domain

In **People**, set the organization's allowed email domain, for example \`college.edu\`. Anyone whose verified email is on that domain can request to join. Verified means the address was confirmed by a Google or GitHub sign-in; email sign-up sends no confirmation, so it does not count. An owner or admin approves the request and picks the role. The person sees their request as pending, approved or not eligible.

## Connect grading

Hidden tests and grading live in a private repository your GitHub organization owns. Connect it in the setup step or under **Settings**, grading connection.

1. Install Lydian's GitHub app on your GitHub organization.
2. When it can, Lydian creates the private grading repository for you. Otherwise it guides you to create the repository and add it.

| State | What it means | What to do |
|---|---|---|
| Not connected | No GitHub app yet | Install the app |
| Connecting | GitHub is finishing the install | Wait a few seconds |
| Needs repository | The app is installed, the repository is missing | Follow the guided step to create and add it |
| Ready | Grading works | Nothing |
| Error | Lydian could not reach the repository | Read the message, fix it on GitHub, then check again |
| App removed | Someone removed the app on GitHub | Install it again |

An advanced option connects with a token instead of the app.

You can skip this step and still build exams and run a mock exam. A real exam cannot be opened, and **Grade** stays disabled, until the connection is ready.

## Add venues

A venue is an exam room: its location, number of computers, the networks candidates may connect from, and the exam browser keys accepted there. See [venue and IT setup](venue-setup.md).

## Write questions

Open **Question bank**. Write a question, or import one from the sample set.

A question has a title, topic, difficulty and statement; the allowed languages (one or more of Python, C and C++, and the candidate picks among them); a run-time limit; starter code for each language; public tests; hidden tests; and a reference solution. Hidden tests carry the points.

- Save the question, then press **Validate**. It runs everything in your browser to prove that the tests and the reference solution agree.
- Once Validate passes, **Push hidden tests** sends the hidden tests to your grading repository. They are not stored on Lydian's servers. Editing the question later loads them back from there.

## Courses

Group exams into courses with a code, a name and a term. Archive a course when the term ends.

## Create an exam

Give the exam a title, a course, a start and end time, its questions and venues, whether the exam browser is required, and how many candidate codes to generate.

- There is no candidate list to upload. Each candidate types their name and ID at sign-in, and the code is then bound to that ID.
- Print the code slips and hand one to each candidate. You can remove codes that were not used.
- Under **Candidates and access** you find the exam browser settings file with its quit password, and the allowed networks. See [Safe Exam Browser setup](safe-exam-browser.md).

## Run a mock exam

A mock exam is a rehearsal. It starts immediately, lasts about an hour and does not need the exam browser. Open it as a candidate in another browser tab and try it yourself. Grading it needs the grading connection.

## On exam day

Open the exam. Candidates start Safe Exam Browser and sign in. You and your proctors watch the live room: see [the proctor guide](proctor.md).

When time is up, every unsubmitted answer is submitted from its last saved copy.

## Grade

Press **Grade** on a closed exam. Hidden tests run on every submission in your grading repository, in a sandbox with no network. Grading gives each test twice the run time it had in practice, so slow machines are not penalised. Grading runs in up to three rounds, each picking up what the last one left. A run with no news for 30 minutes counts as failed; press **Grade** again. The grading section shows progress, rounds and failures.

| Verdict | Meaning |
|---|---|
| Accepted | Every hidden test passed |
| Partial | Some hidden tests passed |
| Failed | No hidden test passed |
| Compile error | The program did not compile |
| Error | The program could not be run |

A test that ran out of time shows "timed out" as the reason. The score of an answer is the points of the hidden tests it passed. The exam total is the sum.

## Review and release results

**Results** shows candidates by questions, with scores and verdicts. Open a candidate to see the evidence: tests passed and failed, typing history, flags and a timeline. Flags never change a score by themselves.

- Override a score with a written reason.
- Export a spreadsheet of results plus every candidate's code.
- Release results. Candidates then look them up on the [results page](#/results) with their exam code, candidate code and ID. They see scores and which tests passed, never the hidden inputs or outputs.

## Export and delete

Export an exam's results spreadsheet and every candidate's code from its **Results**, or from **Settings**, data and privacy. An exam that is not scheduled or live can be deleted from the same place. As an owner you can also delete the whole organization there.
`,L=`# Proctor guide

Run the live room on exam day: what you see, what each action does, and what to do when something goes wrong.

As a proctor (an invigilator in the app) you see the live room and results. You never see questions, tests or reference solutions. Several proctors can work in the same live room at the same time.

## Before candidates arrive

1. Sign in and open the exam's **Live** section.
2. Check the exam clock. It shows the time left and previews the next event, for example "auto-submit in 2:00".
3. Keep spare code slips at hand in case a computer fails.

## Reading the room

The live room shows every candidate at once. Only what needs attention is lit up, so a quiet room looks quiet.

Filter by **All**, **Needs attention**, **Online**, **Offline**, **Not signed in**, **Submitted** and **Flagged**. Search by name, ID or network address.

| Candidate state | Meaning |
|---|---|
| Not signed in | The code has not been used yet |
| Online | Signed in and saving |
| Offline | No contact for a while; work keeps saving when they reconnect |
| Submitted | Every answer is in |
| Locked | A proctor locked the candidate |
| Flagged | Something is worth a look after the exam |

Each candidate also shows the exam browser check as OK, failed or exempt.

## Actions

Open a candidate to act on them.

| Action | What it does |
|---|---|
| Lock / unlock | Stops the candidate working until you unlock them |
| Move to another machine | Frees the candidate's code so they can sign in again on another computer |
| Reset an answer | Reopens one submitted question. A reason is required and recorded |
| Change time | Adds or removes minutes for one candidate, or for everyone |
| Post an announcement | Shows a message to every candidate in the exam |

Closing the exam early, which submits everything, and reopening a closed exam are for owners, admins and faculty, not invigilators.

## When something goes wrong

**A computer crashed.** Seat the candidate at a spare computer, open them in the live room and choose **Move to another machine**. They sign in again with the same code and continue from their last saved work.

**A candidate submitted by mistake.** Choose **Reset an answer** for that question and write the reason.

**The exam browser check failed.** Failures are grouped by key. If a whole room fails with the same key, the computers run a different exam browser setup than expected: confirm it is the room's real setup, then choose **accept this key**. You can accept only a key a computer has already sent. For a single computer you can exempt that machine.

**Wrong network.** The computer is not on a network the exam allows. Only owners, admins and faculty can add a network, so ask one of them to add the room's network to the exam or its venue. From a computer on the room's network they can also choose **Use this room's network** in the live room.

**The candidate is signed in elsewhere.** A code works on one computer at a time. Use **Move to another machine** once you are sure it is the same candidate.

## Time up

When time is up, every unsubmitted answer is submitted from its last saved copy, and each candidate sees what was submitted.

## Flags

Flags appear live and on results. They never change a score by themselves. An exam browser check failure is shown live in the room, not kept as a flag.

- Similar to another candidate's answer
- Pasted text
- Sudden burst of typing
- Long idle, then a full solution
- Signed in again
- Wrong network
`,q=`# Safe Exam Browser setup

Install Safe Exam Browser on the exam computers and start each exam with the settings file Lydian makes for it.

## What it does

Safe Exam Browser is a free, locked-down browser. While the exam is open it blocks other apps, websites and AI tools, and it opens Lydian's start page, which has one button: **Start exam**.

Whether an exam requires the exam browser is a setting of the exam. Mock exams do not need it.

## Install it

1. Download Safe Exam Browser 3.4 or newer for Windows from [safeexambrowser.org](https://safeexambrowser.org).
2. Install it on every exam computer, and on one spare.
3. Use the same version on every computer in a room, so every computer behaves the same.

## Get the exam's settings file

1. Open the exam and go to **Candidates and access**.
2. Choose a quit password and download the exam browser settings file. Lydian does not show the password again (only a hash goes in the file), so note it and keep it with staff only.

## Start the exam on a computer

1. Copy the settings file to the computer, for example to the desktop.
2. Open the file. Safe Exam Browser starts in its locked mode and opens Lydian's start page.
3. The candidate chooses **Start exam** and signs in.

To leave Safe Exam Browser after the exam, use the quit password.

## Keys

With every request, Safe Exam Browser sends a key that comes from the exam's settings file and start page. Lydian accepts the keys listed for the venue and the exam. If a computer runs a different setup, the live room shows "exam browser check failed", grouped by key.

- If a whole room shows the same new key and you have confirmed that the room's setup is right, a proctor can choose **accept this key** (only for a key a computer has already sent).
- For a single computer, a proctor can exempt that machine.

Run the [Lab check](venue-setup.md) on each computer before exam day to catch key problems early.
`,z=`# Venue and IT setup

Prepare the exam computers: add the room as a venue, allow its network, and run the Lab check on every computer.

## What a venue is

A venue is an exam room. It has a name, a location, the number of computers, the networks candidates may connect from, and the exam browser keys accepted from that room. An exam lists the venues it runs in.

When an exam sets allowed networks and requires the exam browser, every candidate request must come from one of those networks and from an accepted exam browser. Anything else is refused and shows up in the live room.

## Add a venue

1. Open **Venues** and add a venue.
2. Enter the room's name, location and number of computers.
3. Add the room's allowed networks. The Lab check shows each computer's network address, so run it first if you are not sure.
4. Add the exam browser keys accepted from this room, or record them from the Lab check.

## Prepare the computers

Exam computers are desktops, mostly Windows, with a screen from 1280x800 up. On each one:

1. Install Safe Exam Browser. See [Safe Exam Browser setup](safe-exam-browser.md).
2. Open the Lab check.
3. Fix anything marked as failed, then run it again.

## Lab check

IT staff need no account. Open the Lab check from the small **Lab check (staff only)** link on the start page that Safe Exam Browser opens, or from the link the organizer shares.

It checks, with pass or fail for each item:

- the exam browser key of this computer;
- that a test program compiles and runs in each language, with timings;
- the computer's network address.

To save the result to a venue, an organizer signs in on that computer and opens the Lab check from the venue, then chooses **Record for this venue**. The venue shows its last check; owners and admins also see earlier checks. Without an account, the Lab check can still record this computer's exam browser key for one exam, using a capture token from the exam (valid 30 minutes).

## Network

Candidates' code runs on their own computers, so a shared internet connection is enough. Work is kept on the computer as candidates type and saved to the server about every 30 seconds. If the connection drops, candidates keep working and testing, and saving resumes when it returns.

## The day before

- Every computer passed the Lab check.
- The room's networks are allowed in the venue.
- The exam lists this venue.
- The exam browser settings file is on each computer, and its quit password is with the organizer, not the candidates.
- Spare computers are ready in case one fails.
`,G=Object.assign({"./pages/guides/candidate.md":O,"./pages/guides/organizer.md":_,"./pages/guides/proctor.md":L,"./pages/guides/safe-exam-browser.md":q,"./pages/guides/venue-setup.md":z}),w=["organizer","proctor","venue-setup","safe-exam-browser","candidate"],m={organizer:"owners, admins and faculty",proctor:"proctors","venue-setup":"organizers and IT staff","safe-exam-browser":"IT staff",candidate:"candidates"},R={faculty:"organizer",invigilator:"proctor","lab-setup":"venue-setup",student:"candidate"};function W(n,t){return/^#\s+(.+)$/m.exec(n)?.[1]?.trim()||t.replace(/-/g," ").replace(/^\w/,a=>a.toUpperCase())}function D(n){return(n.replace(/^#\s+.+$/m,"").split(/\n\s*\n/).map(a=>a.trim()).find(a=>a&&!a.startsWith("#")&&!a.startsWith("|")&&!a.startsWith("```"))??"").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/[*_`]/g,"").replace(/\s+/g," ").slice(0,220)}function P(n=G){return Object.entries(n).map(([t,s])=>{const a=t.replace(/^.*\//,"").replace(/\.md$/,"");return{slug:a,title:W(s,a),summary:D(s),markdown:s}}).filter(t=>/^[a-z0-9-]+$/.test(t.slug)).sort((t,s)=>{const a=w.indexOf(t.slug),i=w.indexOf(s.slug);return a!==-1||i!==-1?(a===-1?99:a)-(i===-1?99:i):t.slug.localeCompare(s.slug)})}const v=P(),Y=/^https?:\/\/(?:www\.)?github\.com\/[^/]+\/(?:lydian|gradbot-exam)(?:[/?#]|$)/i;function H(n){const t=n.toLowerCase(),s=A.toLowerCase();return Y.test(n)||t===s||t.startsWith(`${s}/`)}function B(n,t){if(/^(https?:|mailto:)/i.test(n))return H(n)?null:n;if(n.startsWith("#"))return n;const s=/^(?:\.\/)?([a-z0-9-]+)\.md(#.*)?$/.exec(n);return s&&t.includes(s[1])?`#/docs/${s[1]}`:null}function k(n){return`doc-${n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}`}function $(n){return Array.from(n.matchAll(/^##\s+(.+)$/gm),t=>{const s=t[1].replace(/[*_`]/g,"").trim();return{id:k(s),text:s}})}function M(n,t){const s=n.replace(/^#\s+.+\n?/m,""),a=C.parse(s,{async:!1,gfm:!0}),i=new DOMParser().parseFromString(F.sanitize(a,{USE_PROFILES:{html:!0}}),"text/html");for(const r of Array.from(i.querySelectorAll("a[href]"))){const u=r.getAttribute("href")??"",d=B(u,t);if(d===null){r.removeAttribute("href");continue}r.setAttribute("href",d),/^https?:/i.test(d)&&(r.setAttribute("target","_blank"),r.setAttribute("rel","noreferrer noopener"))}for(const r of Array.from(i.querySelectorAll("h2")))r.id=k(r.textContent??"");for(const r of Array.from(i.querySelectorAll('a[href^="#"]:not([href^="#/"])')))r.removeAttribute("href");return i.body.innerHTML}function Q({guides:n=v}){return e.jsxs(y,{title:"Guides",children:[e.jsx(j,{title:"Guides.",lead:"Step by step, for each person in the exam: organizers, proctors, IT staff and candidates."}),e.jsx(N,{className:"pt-0",children:n.length===0?e.jsxs(f,{className:"max-w-[640px] p-8",children:[e.jsx("h2",{className:"text-[22px] font-semibold tracking-[-0.02em]",children:"The guides are not bundled in this build"}),e.jsx("p",{className:"mt-2 text-[#4A5650]",children:"This copy of the site was built without them. The FAQ answers the most common questions in the meantime."}),e.jsx("div",{className:"mt-5",children:e.jsx(T,{to:"/faq",children:"Read the FAQ"})})]}):e.jsx(f,{children:e.jsx("ul",{className:"divide-y divide-[#DCE3DF]",children:n.map(t=>e.jsx("li",{children:e.jsxs(l,{to:`/docs/${t.slug}`,className:c("group grid gap-x-10 gap-y-2 rounded-[12px] px-[clamp(20px,3vw,36px)] py-6 transition-colors hover:bg-[#F4F7F5] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)_auto] md:items-center",h),children:[e.jsxs("span",{children:[e.jsx("span",{className:"block text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] group-hover:text-[#1A7F37]",children:t.title}),m[t.slug]&&e.jsxs("span",{className:"mt-1 block text-[15px] text-[#4A5650]",children:["For ",m[t.slug]]})]}),e.jsx("span",{className:"max-w-[620px] text-[17px] leading-[1.5] text-[#26302B]",children:t.summary}),e.jsx(b,{className:"hidden size-5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 md:block","aria-hidden":"true"})]})},t.slug))})})})]})}function U(n){const t=document.getElementById(n);if(!t)return;const s=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollIntoView({behavior:s?"auto":"smooth",block:"start"})}function J({guides:n=v}){const{slug:t=""}=E(),s=n.findIndex(o=>o.slug===t),a=s===-1?void 0:n[s],i=x.useMemo(()=>a?M(a.markdown,n.map(o=>o.slug)):"",[a,n]),r=x.useMemo(()=>a?$(a.markdown):[],[a]),u=R[t];if(!a&&u&&n.some(o=>o.slug===u))return e.jsx(I,{to:`/docs/${u}`,replace:!0});if(!a)return e.jsx(S,{});const d=n[s-1],p=n[s+1];return e.jsx(y,{className:"bg-white",ground:"white",title:a.title,children:e.jsx("div",{className:"px-[clamp(20px,4vw,56px)] pt-[clamp(40px,5vw,72px)] pb-[clamp(56px,7vw,104px)]",children:e.jsxs("div",{className:"mx-auto grid w-full max-w-[1328px] gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[240px_minmax(0,760px)_220px]",children:[e.jsx("aside",{className:"hidden lg:block",children:e.jsxs("nav",{"aria-label":"Guides",className:"sticky top-24",children:[e.jsxs(l,{to:"/docs",className:c("mb-4 inline-flex items-center gap-1.5 rounded-[6px] text-[15px] text-[#4A5650] hover:text-[#0A0A0A]",h),children:[e.jsx(g,{className:"size-4","aria-hidden":"true"})," All guides"]}),e.jsx("ul",{className:"space-y-0.5 text-[15px]",children:n.map(o=>e.jsx("li",{children:e.jsx(l,{to:`/docs/${o.slug}`,"aria-current":o.slug===a.slug?"page":void 0,className:c("block rounded-[8px] px-3 py-2 text-[#4A5650] transition-colors hover:bg-[#EEF2EF] hover:text-[#0A0A0A] aria-[current=page]:bg-[#EEF2EF] aria-[current=page]:font-semibold aria-[current=page]:text-[#0A0A0A]",h),children:o.title})},o.slug))})]})}),e.jsxs("article",{className:"min-w-0",children:[e.jsxs(l,{to:"/docs",className:c("inline-flex items-center gap-1.5 rounded-[6px] text-[15px] text-[#4A5650] hover:text-[#0A0A0A] lg:hidden",h),children:[e.jsx(g,{className:"size-4","aria-hidden":"true"})," All guides"]}),e.jsx("h1",{className:"mt-4 text-[length:clamp(40px,4.6vw,64px)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance lg:mt-0",children:a.title}),m[a.slug]&&e.jsxs("p",{className:"mt-4 text-[17px] text-[#4A5650]",children:["For ",m[a.slug]]}),e.jsx("div",{className:"lyd-doc mt-10",dangerouslySetInnerHTML:{__html:i}}),e.jsxs("nav",{"aria-label":"Next and previous guides",className:"mt-16 grid gap-4 border-t border-[#DCE3DF] pt-8 sm:grid-cols-2",children:[d?e.jsxs(l,{to:`/docs/${d.slug}`,className:c("group rounded-[12px] border border-[#DCE3DF] px-5 py-4 transition-colors hover:border-[#C4D0CA] hover:bg-[#F4F7F5]",h),children:[e.jsx("span",{className:"block text-[14px] text-[#4A5650]",children:"Previous"}),e.jsxs("span",{className:"mt-0.5 flex items-center gap-1.5 text-[18px] font-semibold group-hover:text-[#1A7F37]",children:[e.jsx(g,{className:"size-4","aria-hidden":"true"})," ",d.title]})]}):e.jsx("span",{className:"hidden sm:block"}),p&&e.jsxs(l,{to:`/docs/${p.slug}`,className:c("group rounded-[12px] border border-[#DCE3DF] px-5 py-4 text-right transition-colors hover:border-[#C4D0CA] hover:bg-[#F4F7F5]",h),children:[e.jsx("span",{className:"block text-[14px] text-[#4A5650]",children:"Next"}),e.jsxs("span",{className:"mt-0.5 flex items-center justify-end gap-1.5 text-[18px] font-semibold group-hover:text-[#1A7F37]",children:[p.title," ",e.jsx(b,{className:"size-4","aria-hidden":"true"})]})]})]})]}),r.length>1&&e.jsx("aside",{className:"hidden xl:block",children:e.jsxs("nav",{"aria-label":"On this page",className:"sticky top-24",children:[e.jsx("p",{className:"px-3 pb-2 text-[14px] font-semibold",children:"On this page"}),e.jsx("ul",{className:"space-y-0.5 text-[14px]",children:r.map(o=>e.jsx("li",{children:e.jsx("button",{type:"button",onClick:()=>U(o.id),className:c("w-full rounded-[6px] px-3 py-1.5 text-left text-[#4A5650] transition-colors hover:bg-[#EEF2EF] hover:text-[#0A0A0A]",h),children:o.text})},o.id))})]})})]})})})}export{J as DocPage,Q as DocsIndex};
