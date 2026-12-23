/* Essays, in the original English. Light markup: ## heading, > pull quote, ~~~ code, ~inline~, ^ caption, 1. list, | table row */
const ARTICLES=[
{id:'agent-or-not',date:'2026.08',min:7,title:"Your agent probably isn't an agent",zh:'你的 Agent，多半不是 Agent',
dek:'I built something autonomous, then had to decide whether to call it an AI agent. The honest answer took a 2×2 and one uncomfortable test.',zdek:'我做了一个会自己跑的东西，却不确定该不该叫它 AI Agent。最后靠一张四格图和一个问题想清楚了。',
md:String.raw`I was writing a line for my résumé and got stuck on one word. The thing I wanted to describe wakes itself up every three hours, signs back into a university system, works out what has changed since last time, fetches it, turns lecture recordings into text, and files the results. Nobody starts it. Nobody watches it. It has been doing this for months.

Is that an AI agent? It calls a language model. It runs on its own. Every instinct said yes, write “AI agent,” that is what the word is for. And then I imagined the interview question that follows — tell me about your agent architecture — and realised I did not have a good answer, because the honest one is that the model does almost nothing.

## Where the model actually sits

The system uses a language model in exactly two places. It writes a summary on top of each transcript. And when the transcript source blocks our IP address, it asks a model to read the video from the provider’s side instead, because that request comes from their servers rather than ours.

That is the whole of it. The model never decides what to fetch. It never decides whether a section is week 4 or week 11, whether a file has changed, whether a failure is worth retrying, or when to run. Those are all deterministic decisions in code I wrote. If you deleted every model call tomorrow, the system would lose its summaries and one fallback path — and would go on waking up, crawling, deciding and acting exactly as before.

> The autonomy was never coming from the model. It was coming from the loop.

## Two questions, not one

The word “agent” is being asked to carry two independent properties at once, and that is why it has stopped meaning anything. The properties are: who starts the work, and who owns the control flow. They vary independently.

| | Control flow is code | Control flow is a model
| Starts itself | Autonomous, deterministic. Industrial automation, a monitoring system, the thing I built. Decides for itself, but every decision is one someone wrote down. | Autonomous, model-driven. A scheduled job that hands a goal to a model and lets it plan its own steps. This is the thing most people mean.
| You start it | A script. You run it, it does exactly what it says. | A chat assistant, a copilot, most products currently described as AI. Smart, but it does not act until you ask.

Current usage has collapsed all four boxes into the top-right one and then quietly redefined the word so that the presence of a model is what makes something an agent. That gets it backwards. A model in the control flow is one implementation choice. Autonomy is the property that actually changes how a system behaves, how it fails, and what it costs you to operate.

## The test I ended up using

Here is the question that settled it for me, and I think it generalises:

> If you removed the language model, would it stop being autonomous — or would it just stop being clever?

If the answer is it stops running, the model is your control flow and you have built a model-driven agent. Say so; it is a real and difficult thing to build well. If the answer is it keeps running, just dumber, then the model is a tool your system calls, in the same category as an HTTP client or a PDF parser. It is a very good tool. It is not the thing that makes the system an agent.

Mine fails the second way. So I describe it as an autonomous agent, and I do not describe it as an AI agent. That costs me the fashionable phrase and buys me an answer I can defend for as long as anyone wants to push on it.

## Why the distinction earns its keep

This is not vocabulary policing. The two kinds of system fail in ways that have nothing in common, and if you have mislabelled yours you will go looking for the wrong failures.

A model-driven agent fails by being **confidently wrong**. It takes a plausible-looking action that was never correct, and the trouble is that the reasoning reads fine. You defend against that with constrained tools, approval gates, and evaluation sets.

A deterministic autonomous system fails by being **confidently silent**. It runs perfectly and quietly does less than you think. Mine did exactly this: for weeks it reported a whole class of recoverable failures as permanent, and because it never crashed and never logged anything alarming, there was nothing to notice. You defend against that with honest failure reporting and by checking that every state your code can describe is a state it can actually reach.

Those are different disciplines. Calling both of them “agents” does not just blur a word — it points you at the wrong defence.

## What I would keep

I am not arguing that nobody should say “AI agent.” If a model is genuinely deciding what happens next, that is precisely the right phrase and the interesting engineering is in the parts nobody puts on a slide: what the model is allowed to call, what happens when it picks wrong, how you know it picked wrong.

What I am arguing is that the phrase should cost something to use. Right now it is free — attach a model to anything and the label comes with it. When a word applies to everything, it stops telling anyone anything, including the person writing it on their own résumé. It took me a 2×2 and one honest test to work out which half of the phrase I had actually earned.

I earned “autonomous.” I did not earn “AI.” Being able to say which is which turned out to be worth more than the buzzword.`},
{id:'lecture-cost',date:'2026.08',min:8,title:'What one lecture recording costs',zh:'处理一节录播课，要花多少钱',
dek:'Doing the token arithmetic before writing the feature decided the architecture — and the number was small enough to change what I was allowed to build.',zdek:'动手之前先算 token 账。算出来的数字小到足以改变整个架构。',
md:String.raw`The feature was easy to describe: every lecture transcript gets a summary on top of it, thorough enough to revise from. The obvious next question, and the one I have watched a lot of projects skip, is what that costs the person using it.

I did the multiplication before writing any of it. It took about ten minutes and it decided the architecture.

## The arithmetic

Four units in a semester. Each publishes something like two recordings a week across a twelve-week teaching period, so call it a hundred recordings a semester. A forty-five minute lecture transcribes to roughly seven thousand words, which is somewhere around nine thousand tokens going in. The summary coming back is maybe two thousand.

~~~
100 recordings × 9,000 tokens in  = ~900,000 input tokens
100 recordings × 2,000 tokens out = ~200,000 output tokens

at $0.10 / M input   → $0.09
at $0.40 / M output  → $0.08
                       ------
                       ~$0.17
~~~
^ Per semester, for one student with a full load.

About twenty cents. For a whole semester, for everything a student is enrolled in.

## The number is not “cheap.” It is negligible

That distinction matters more than it looks, because the two lead to different systems.

If the answer had been twenty dollars a semester, I would have had to build an entirely different product: usage metering, a way to cap spend, probably a paid tier, and a backend to hold my own API key so I could charge for it. All of that is real work, and all of it is work about billing rather than about the thing the tool is for.

At twenty cents, none of that is worth building. And once you know it is not worth building, a set of decisions that would otherwise be hard becomes obvious.

> The arithmetic did not tell me what the feature would cost. It told me which architectures I was allowed to have.

## What twenty cents bought

1. **The user brings their own key.** Not mine. That means no backend, no billing, no shared rate-limit pool to manage, and no position where I am holding someone else’s spend. At a higher number this would be a hard sell; at this one it is a rounding error to whoever pays.
1. **The feature is optional and off by default.** The tool does everything else — crawling, filing, transcribing — with no key at all and nothing leaving the machine. Adding a model is something the user opts into, not a dependency they inherit.
1. **Free tier first.** A hundred calls spread over a semester, paced six seconds apart, sits comfortably inside the default provider’s free allowance. The paid number above is what it costs if you choose to pay. Most people never will.
1. **Eight providers behind one interface.** If the user brings the key, the user picks the vendor — including a local model, where the cost is zero and nothing leaves the machine at all.

## What the arithmetic did not cover

Cost per call is the easy half. The half that actually bit me was what happens when you hit a limit that is not about money.

Free tiers are rationed per minute and per day. A first sync on a fresh install has a semester of backlog to get through, so it is exactly the run most likely to hit the daily wall — and the naive behaviour is vicious. Every remaining item makes its request, gets refused, waits out its backoff, retries, gets refused again, and fails. A hundred items each politely waiting sixty seconds turns a broken run into an hour of a laptop fan.

So the allowance needs a circuit breaker. Once a quota error is final, stop asking for the rest of the run. Whatever is left gets picked up on a later sync, because a transcript that is missing its summary is retried by design. The user sees a run that finished, not a run that hung.

## The bug in my own circuit breaker

I built that, shipped it, and it was still wrong — because I had assumed the only signal for “out of quota” is 429.

On a throttled free tier, the refusal often arrives as 403. And a 403 is genuinely ambiguous: it is also what you get for a key that is wrong, or a key that lacks permission. My code treated it as the second thing, raised an ordinary error, and never tripped the breaker. So the protection I had specifically built to prevent an hour of backoff did not engage in the most common case that causes one.

The fix is small and the reasoning is the interesting part. A 403 that arrives once might be a bad key. A 403 that survives every retry, with backoff, is not a key problem — a bad key fails identically forever and there is nothing to wait for either way. By the time retries are exhausted, both readings point at the same action: stop asking.

~~~
# before — only 429 counted, so a throttled free tier
# paid the full backoff on every remaining item
if e.code == 429 or "RESOURCE_EXHAUSTED" in body:
    raise QuotaExhausted(message)

# after
if e.code in (403, 429) or "RESOURCE_EXHAUSTED" in body:
    raise QuotaExhausted(message)
~~~
^ Retries already ran and already failed by this point.

## The part I would tell someone starting out

Token spend is a design constraint, not a line item you discover in month two. It belongs in the same conversation as your database choice, because it constrains the architecture just as hard.

And you can nearly always work it out up front. You know roughly how much text goes in, roughly how much comes back, and roughly how often. Three numbers you can estimate in ten minutes will tell you whether you are building a feature or a business — whether you need metering, tiering, a backend and a support burden, or whether you need a text field where somebody pastes their own key.

I got to skip all of the first list. Not because I was clever about it, but because I multiplied three numbers together before I started typing.`},
{id:'dead-state',date:'2026.08',min:7,title:'A failure state nobody could reach',zh:'一个谁也到不了的失败状态',
dek:'It was defined, documented, listed as retryable, and shipped. No code path could produce it. Every failure of that kind was reported to users as permanent.',zdek:'它有定义、有文档、标着“可重试”，也上线了，却没有一行代码能真正产生它。',
md:String.raw`The tool I maintain has a rule it is fairly proud of: when it cannot turn a lecture recording into text, it says so, by name, and it says whether waiting will help. Silent skipping is how a whole class of breakage stays invisible, so every failure has to declare itself and declare its own prognosis.

There were five outcomes. One final, four worth retrying.

~~~
NONE     = "none"          # genuinely has no captions
BLOCKED  = "blocked"       # the platform is rate-limiting us
ERROR    = "error"         # network or platform failure
SIGNIN   = "needs-signin"  # the platform wants a human to authenticate
DEFERRED = "deferred"      # held back on purpose

RETRYABLE = {BLOCKED, ERROR, SIGNIN, DEFERRED}
~~~

Each had user-facing wording. Each appeared in a table in the README. Two of them appeared on a page of my portfolio site. The set was covered by tests.

> And SIGNIN had never once been produced by any line of code in the project.

## How that is even possible

The function that fetches a transcript from the video platform returned either a result or nothing:

~~~
def transcript(self, host, guid) -> tuple[str, str] | None:
    if host not in self.ready and not self._sign_in(host):
        return None            # sign-in did not complete
    ...
    if not deliv.get("HasCaptions"):
        return None            # genuinely no captions
    ...
    return None                # asked for captions, got nothing back
~~~

Three different situations, one return value. And the caller, having no other information to go on, did the only thing it could:

~~~
got = panopto.transcript(*ids)
if not got:
    no_captions[week].append((label, url, captions.NONE))
    continue
~~~

~NONE~. The final one. The one whose user-facing text is “no captions published” and whose meaning is do not bother waiting, this will never work.

An expired sign-on, a network blip, and a genuinely caption-less recording were indistinguishable from the outside — and all three were reported as permanent.

This is the exact failure the five-state design existed to prevent. The design was right. The implementation quietly collapsed it back to one bit, and left the vocabulary standing on top as decoration.

## Why nothing caught it

What unsettles me about this bug is how healthy it looked from every angle anyone normally checks.

1. **The constant existed.** Grep for ~SIGNIN~ and you get hits: the definition, the retryable set, the message table. It looks thoroughly wired in.
1. **The type checker was satisfied.** ~tuple[str, str] | None~ is a perfectly reasonable signature. Nothing about it is a type error. The bug lives entirely in what the ~None~ was allowed to mean.
1. **The documentation agreed with itself.** README, code comments and portfolio page all described five states with four retryable. Every artefact was internally consistent — and every one of them was describing a system that did not exist.
1. **The tests passed.** Because the tests checked what the code did. The code did something coherent. It just was not the thing the design promised.

There was no failing signal anywhere. The only way to find it was to ask a question nobody thinks to ask: not is this state handled, but can this state actually happen.

## Producers, not consumers

Here is the check that would have caught it in about thirty seconds, and it is the thing I would want someone to take away.

When you grep for a status constant, you overwhelmingly find its consumers — the places that check for it, render it, or route on it. Consumers are cheap to write and they accumulate. Their presence is what makes a dead state look alive.

So search for producers instead. For each state your system can describe, find the line that assigns it. If there isn’t one, you have a lie in your documentation.

~~~
$ grep -rn "captions\.\(NONE\|BLOCKED\|ERROR\|SIGNIN\|DEFERRED\)" --include=*.py .

captions.py:35:  RETRYABLE = {BLOCKED, ERROR, SIGNIN, DEFERRED}   ← definition
captions.py:244: return None, BLOCKED                             ← producer
captions.py:246: return None, NONE                                ← producer
captions.py:247: return None, ERROR                               ← producer
main.py:463:     (label, url, captions.NONE)                      ← producer
main.py:472:     (label, url, captions.DEFERRED)                  ← producer
~~~
^ Every reason except one had a producer. The odd one out took ten seconds to spot.

> Five states. Four producers. SIGNIN appears exactly once, in its own definition.

## The fix, and the shape of it

The repair was to stop overloading the return value. The function now hands back a reason alongside the result, so the caller is structurally incapable of flattening three situations into one:

~~~
def transcript(self, host, guid) -> tuple[tuple[str, str] | None, str]:
    if host not in self.ready and not self._sign_in(host):
        return None, SIGNIN
    ...
    if not deliv.get("HasCaptions"):
        return None, NONE
    ...
    return None, ERROR
~~~

That is the general shape of the fix, and it is worth more than the specific bug. ~None~ is a single bit, and a single bit cannot carry a reason. If a function has more ways to fail than to succeed, the failure needs a type of its own — otherwise every caller is forced to guess, and callers guess the same wrong way every time.

## What went into the test suite

The check I added is almost embarrassingly simple, and it would have failed on the shipped code:

~~~
check("a Panopto sign-in failure is retryable, not 'no captions'",
      captions.SIGNIN in captions.RETRYABLE)

result, why = captions.PanoptoClient(_FakeSess()).transcript("x", "guid")
check("an unfinished sign-in reports needs-signin",
      result is None and why == captions.SIGNIN, why)
~~~

The second one is the real one. It fakes a browser session that never gets past the login page — the exact situation that used to be reported as permanent — and asserts on the reason that comes back.

Writing it took three minutes. It sat unwritten for weeks because the feature looked finished, and looking finished is the specific condition under which nobody writes the test.

## The family this belongs to

I have since found a second bug in the same family, and I now think of it as a category rather than an incident: defects that are invisible to every tool that reads your code as code.

The other one was an em dash in a source file that had been saved double-encoded. In every editor it renders as an ordinary dash. The type checker has no opinion about the contents of a string literal. But every note the program generated carried the mangled bytes into Word, plain text and Markdown alike, for weeks, in front of the user.

Both bugs share a property: the code is valid, the tools are content, and the thing that is wrong is a mismatch between what the program means and what it does. So two of the checks in my suite deliberately read the source as text rather than importing it — one scans the bytes for double-encoded punctuation, the other confirms a particular cleanup routine is still wired into startup.

That feels like a hack, and I keep expecting to be talked out of it. I have not been yet. Some invariants are simply not visible from inside the program, and a test that reads the file is the honest way to hold them.

## What I would say to my past self

Enumerating your states is the enjoyable half. You name the outcomes, you write the messages, you build the table, and it feels like design.

The other half is proving each one is reachable — and it is unglamorous enough that it is easy to skip, precisely because the first half already produced something that looks complete. A state with no producer is not an unused feature. It is a promise your documentation is making on behalf of code that cannot keep it.`}
];
