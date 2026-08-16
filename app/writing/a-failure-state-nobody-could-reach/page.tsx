"use client";

import { Article, C, H2, P, Pre, Pull, Title, UL } from "../../_design/article";

export default function Post() {
  return (
    <Article>
      <Title
        dek="It was defined, documented, listed as retryable, and shipped. No code path could produce it. Every failure of that kind was reported to users as permanent."
        date="August 2026"
        read="7 min"
      >
        A failure state nobody could reach
      </Title>

      <P>
        The tool I maintain has a rule it is fairly proud of: when it cannot turn a
        lecture recording into text, it says so, by name, and it says whether
        waiting will help. Silent skipping is how a whole class of breakage stays
        invisible, so every failure has to declare itself and declare its own
        prognosis.
      </P>

      <P>
        There were five outcomes. One final, four worth retrying.
      </P>

      <Pre>{`  NONE      = "none"            # genuinely has no captions
  BLOCKED   = "blocked"         # the platform is rate-limiting us
  ERROR     = "error"           # network or platform failure
  SIGNIN    = "needs-signin"    # the platform wants a human to authenticate
  DEFERRED  = "deferred"        # held back on purpose

  RETRYABLE = {BLOCKED, ERROR, SIGNIN, DEFERRED}`}</Pre>

      <P>
        Each had user-facing wording. Each appeared in a table in the README. Two of
        them appeared on a page of my portfolio site. The set was covered by tests.
      </P>

      <P>
        And <C>SIGNIN</C> had never once been produced by any line of code in the
        project.
      </P>

      <H2>How that is even possible</H2>

      <P>
        The function that fetches a transcript from the video platform returned
        either a result or nothing:
      </P>

      <Pre>{`  def transcript(self, host, guid) -> tuple[str, str] | None:
      if host not in self.ready and not self._sign_in(host):
          return None          # sign-in did not complete
      ...
      if not deliv.get("HasCaptions"):
          return None          # genuinely no captions
      ...
      return None              # asked for captions, got nothing back`}</Pre>

      <P>
        Three different situations, one return value. And the caller, having no
        other information to go on, did the only thing it could:
      </P>

      <Pre>{`  got = panopto.transcript(*ids)
  if not got:
      no_captions[week].append((label, url, captions.NONE))
      continue`}</Pre>

      <P>
        <C>NONE</C>. The final one. The one whose user-facing text is{" "}
        <em>&ldquo;no captions published&rdquo;</em> and whose meaning is{" "}
        <em>do not bother waiting, this will never work.</em>
      </P>

      <Pull>
        An expired sign-on, a network blip, and a genuinely caption-less recording
        were indistinguishable from the outside — and all three were reported as
        permanent.
      </Pull>

      <P>
        This is the exact failure the five-state design existed to prevent. The
        design was right. The implementation quietly collapsed it back to one bit,
        and left the vocabulary standing on top as decoration.
      </P>

      <H2>Why nothing caught it</H2>

      <P>
        What unsettles me about this bug is how healthy it looked from every angle
        anyone normally checks.
      </P>

      <UL items={[
        <>
          <strong>The constant existed.</strong> Grep for <C>SIGNIN</C> and you get
          hits: the definition, the retryable set, the message table. It looks
          thoroughly wired in.
        </>,
        <>
          <strong>The type checker was satisfied.</strong>{" "}
          <C>tuple[str, str] | None</C> is a perfectly reasonable signature. Nothing
          about it is a type error. The bug lives entirely in what the{" "}
          <C>None</C> was allowed to mean.
        </>,
        <>
          <strong>The documentation agreed with itself.</strong> README, code
          comments and portfolio page all described five states with four retryable.
          Every artefact was internally consistent — and every one of them was
          describing a system that did not exist.
        </>,
        <>
          <strong>The tests passed.</strong> Because the tests checked what the code
          did. The code did something coherent. It just was not the thing the design
          promised.
        </>,
      ]} />

      <P>
        There was no failing signal anywhere. The only way to find it was to ask a
        question nobody thinks to ask: not <em>is this state handled</em>, but{" "}
        <em>can this state actually happen</em>.
      </P>

      <H2>Producers, not consumers</H2>

      <P>
        Here is the check that would have caught it in about thirty seconds, and it
        is the thing I would want someone to take away.
      </P>

      <P>
        When you grep for a status constant, you overwhelmingly find its{" "}
        <strong>consumers</strong> — the places that check for it, render it, or
        route on it. Consumers are cheap to write and they accumulate. Their
        presence is what makes a dead state look alive.
      </P>

      <P>
        So search for <strong>producers</strong> instead. For each state your system
        can describe, find the line that assigns it. If there isn&apos;t one, you
        have a lie in your documentation.
      </P>

      <Pre caption="Every reason except one had a producer. The odd one out took ten seconds to spot.">{`  $ grep -rn "captions\\.\\(NONE\\|BLOCKED\\|ERROR\\|SIGNIN\\|DEFERRED\\)" --include=*.py .

  captions.py:35:  RETRYABLE = {BLOCKED, ERROR, SIGNIN, DEFERRED}   ← definition
  captions.py:244: return None, BLOCKED                            ← producer
  captions.py:246: return None, NONE                               ← producer
  captions.py:247: return None, ERROR                              ← producer
  main.py:463:     (label, url, captions.NONE)                      ← producer
  main.py:472:     (label, url, captions.DEFERRED)                  ← producer`}</Pre>

      <P>
        Five states. Four producers. <C>SIGNIN</C> appears exactly once, in its own
        definition.
      </P>

      <H2>The fix, and the shape of it</H2>

      <P>
        The repair was to stop overloading the return value. The function now hands
        back a reason alongside the result, so the caller is structurally incapable
        of flattening three situations into one:
      </P>

      <Pre>{`  def transcript(self, host, guid) -> tuple[tuple[str, str] | None, str]:
      if host not in self.ready and not self._sign_in(host):
          return None, SIGNIN
      ...
      if not deliv.get("HasCaptions"):
          return None, NONE
      ...
      return None, ERROR`}</Pre>

      <P>
        That is the general shape of the fix, and it is worth more than the specific
        bug. <C>None</C> is a single bit, and a single bit cannot carry a reason. If
        a function has more ways to fail than to succeed, the failure needs a type
        of its own — otherwise every caller is forced to guess, and callers guess
        the same wrong way every time.
      </P>

      <H2>What went into the test suite</H2>

      <P>
        The check I added is almost embarrassingly simple, and it would have failed
        on the shipped code:
      </P>

      <Pre>{`  check("a Panopto sign-in failure is retryable, not 'no captions'",
        captions.SIGNIN in captions.RETRYABLE)

  result, why = captions.PanoptoClient(_FakeSess()).transcript("x", "guid")
  check("an unfinished sign-in reports needs-signin",
        result is None and why == captions.SIGNIN, why)`}</Pre>

      <P>
        The second one is the real one. It fakes a browser session that never gets
        past the login page — the exact situation that used to be reported as
        permanent — and asserts on the reason that comes back.
      </P>

      <P>
        Writing it took three minutes. It sat unwritten for weeks because the
        feature <em>looked</em> finished, and looking finished is the specific
        condition under which nobody writes the test.
      </P>

      <H2>The family this belongs to</H2>

      <P>
        I have since found a second bug in the same family, and I now think of it as
        a category rather than an incident: <strong>defects that are invisible to
        every tool that reads your code as code.</strong>
      </P>

      <P>
        The other one was an em dash in a source file that had been saved
        double-encoded. In every editor it renders as an ordinary dash. The type
        checker has no opinion about the contents of a string literal. But every
        note the program generated carried the mangled bytes into Word, plain text
        and Markdown alike, for weeks, in front of the user.
      </P>

      <P>
        Both bugs share a property: the code is valid, the tools are content, and
        the thing that is wrong is a mismatch between what the program means and
        what it does. So two of the checks in my suite deliberately read the source
        as <em>text</em> rather than importing it — one scans the bytes for
        double-encoded punctuation, the other confirms a particular cleanup routine
        is still wired into startup.
      </P>

      <P>
        That feels like a hack, and I keep expecting to be talked out of it. I have
        not been yet. Some invariants are simply not visible from inside the
        program, and a test that reads the file is the honest way to hold them.
      </P>

      <H2>What I would say to my past self</H2>

      <P>
        Enumerating your states is the enjoyable half. You name the outcomes, you
        write the messages, you build the table, and it feels like design.
      </P>

      <P>
        The other half is proving each one is reachable — and it is unglamorous
        enough that it is easy to skip, precisely because the first half already
        produced something that looks complete. A state with no producer is not an
        unused feature. It is a promise your documentation is making on behalf of
        code that cannot keep it.
      </P>
    </Article>
  );
}
