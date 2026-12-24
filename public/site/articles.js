/* Essays. md is the English original, zmd the Chinese version. Light markup: ## heading, > pull quote, ~~~ code, ~inline~, ^ caption, 1. list, | table row */
const ARTICLES=[
{id:'agent-or-not',date:'2026.08',min:7,title:"Your agent probably isn't an agent",zh:'你的 Agent，多半不是 Agent',
dek:'I built something autonomous, then had to decide whether to call it an AI agent. The honest answer took a 2×2 and one uncomfortable test.',zdek:'我做了一个会自己跑的东西，却不确定该不该叫它 AI Agent。最后靠一张四格图和一个问题想清楚了。',
zmd:String.raw`写简历时，我卡在了一个词上。我想描述的东西，每三小时自己醒一次，重新登录学校的系统，找出和上次相比变了什么，把新内容取回来，把录播课转成文字，再归档好。没有人启动它，也没有人盯着它。它已经这样跑了几个月。

这算 AI Agent 吗？它会调用语言模型，也会自己运行。直觉告诉我：算，就写“AI Agent”，这个词就是干这个用的。然后我想到了面试时的下一个问题：“讲讲你的 Agent 架构。”我发现自己答不好，因为诚实的答案是：模型几乎什么都没做。

## 模型到底在哪里

整个系统只有两个地方用到语言模型。一是给每份文字稿写摘要。二是当字幕来源封了我们的 IP 时，请模型从服务商那边直接读视频，因为那个请求是从他们的服务器发出的，不是我们的。

就这些。模型从不决定要抓什么，不决定某个章节是第 4 周还是第 11 周，不决定文件有没有变、失败值不值得重试、什么时候运行。这些全是我写在代码里的确定性判断。就算明天删掉所有模型调用，系统也只会少了摘要和一条备用路径，照样会醒来、抓取、判断、行动，和以前一模一样。

> 自主性从来不来自模型，而是来自那个循环。

## 这是两个问题，不是一个

“Agent”这个词被要求同时承担两种互不相干的属性，所以它已经说明不了什么了。这两种属性是：谁发起工作，以及谁掌握控制流。它们可以各自变化。

| | 控制流是代码 | 控制流是模型
| 自己启动 | 自主，确定性。工业自动化、监控系统，以及我做的这个。它自己做决定，但每个决定都是某个人事先写好的。 | 自主，模型驱动。定时任务把目标交给模型，让它自己规划步骤。大多数人说的 Agent 是指这个。
| 你来启动 | 脚本。你运行它，它照着做。 | 聊天助手、Copilot，以及现在大多数自称 AI 的产品。很聪明，但你不开口它就不动。

现在的用法把四个格子全塞进了右上角，然后悄悄改了定义：只要有模型，就算 Agent。这正好说反了。控制流里有没有模型，只是一种实现选择。真正改变系统怎么运作、怎么失败、维护起来要付出多少的，是自主性。

## 我最后用的判断方法

让我想通的是这个问题，我觉得它也适用于别的系统：

> 如果拿掉语言模型，它是不再自主，还是只是不再聪明？

如果答案是它停了，那模型就是你的控制流，你做的是模型驱动的 Agent。大方说出来，把它做好是真的难。如果答案是它照样跑，只是笨了点，那模型就是系统调用的一个工具，和 HTTP 客户端、PDF 解析器是同一类东西。它是非常好的工具，但并不是它让系统成为 Agent。

我的系统属于后一种。所以我说它是自主 Agent，不说它是 AI Agent。我放弃了时髦的叫法，换来一个别人怎么追问都站得住的答案。

## 为什么值得分清楚

这不是在咬文嚼字。这两类系统的失败方式毫无共同点，如果贴错了标签，你就会去防错误的问题。

模型驱动的 Agent，会**自信地做错**。它做了一个看起来合理、其实从来就不对的动作，麻烦在于它的推理读起来很顺。你要靠受限的工具、审批关卡和评测集来防。

确定性的自主系统，会**自信地沉默**。它运行得很完美，却悄悄做得比你以为的少。我的系统就犯过这个错：连续几周，它把一整类可以恢复的失败报告成永久失败。因为它从不崩溃，日志里也没有任何吓人的东西，所以根本没人会注意到。你要靠诚实的失败报告来防，还要检查代码能描述的每种状态，是不是真的到得了。

这是两套不同的功夫。把两者都叫“Agent”，不只是让一个词变模糊，还会让你防错方向。

## 我会保留什么

我不是说谁都不该用“AI Agent”。如果下一步真的由模型决定，这个词就恰如其分，而且有意思的工程都在没人会放进幻灯片的部分：模型可以调用什么，它选错了会怎样，你怎么知道它选错了。

我想说的是，用这个词应该有代价。现在它是免费的，随便接个模型就能贴上。一个词什么都能指，就什么也没说，包括对那个把它写进自己简历的人。我花了一张四格图和一个诚实的测试，才弄清楚这个词里我真正配得上哪一半。

我配得上“自主”，配不上“AI”。事实证明，能说清楚哪个是哪个，比那个流行词更值钱。`,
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
zmd:String.raw`这个功能很好描述：每份课程文字稿上面都加一份摘要，详细到可以直接拿来复习。接下来最该问的，也是我见过很多项目跳过的问题：用的人要为此花多少钱？

我在动手写之前先做了乘法。大约花了十分钟，却决定了整个架构。

## 算一笔账

一学期四门课，每门课每周大约有两段录播，教学周是十二周，算下来一学期约一百段。一节 45 分钟的课，转成文字大概七千个英文单词，输入约九千个 token。返回的摘要大约两千个。

~~~
100 段 × 9,000 token 输入 = 约 900,000 输入 token
100 段 × 2,000 token 输出 = 约 200,000 输出 token

每百万输入 $0.10   → $0.09
每百万输出 $0.40   → $0.08
                     ------
                     约 $0.17
~~~
^ 一名满课学生，一个学期的费用。

大约两毛美元。包括整个学期，包括他选的所有课。

## 这个数字不是“便宜”，而是可以忽略

这个区别比看上去重要，因为两者会通向不同的系统。

如果答案是一学期二十美元，我就得做一个完全不同的产品：用量统计、消费上限，多半还要有付费档，再加一个后端来保管我自己的 API 密钥，这样才能收费。这些都是实打实的工作，而且全是围绕计费的工作，和工具本身要解决的事无关。

两毛钱的话，这些都不值得做。一旦知道不值得做，一连串原本很难的决定就变得显而易见。

> 这笔账没有告诉我功能要花多少钱，它告诉我哪些架构我可以选。

## 两毛钱换来了什么

1. **用户自带密钥。** 不用我的。这意味着没有后端，没有计费，不用管理共享的调用额度，也不用替别人保管花费。数字再大一些，这很难说服人；在这个数字上，对付钱的人来说只是个零头。
1. **功能是可选的，默认关闭。** 抓取、归档、转文字，其他所有事都不需要密钥，也没有任何东西离开电脑。加不加模型由用户自己决定，不是他被迫接受的依赖。
1. **优先用免费额度。** 一百次调用分散在一个学期里，每次间隔六秒，稳稳落在默认服务商的免费额度内。上面的数字是你选择付费时的价格，大多数人永远用不到。
1. **一个接口，背后八家服务商。** 既然密钥是用户的，服务商也由用户选。其中包括本地模型，费用为零，什么都不会离开电脑。

## 这笔账没算到的部分

每次调用多少钱，是容易的那一半。真正咬到我的另一半，是撞上一个和钱无关的限制时会发生什么。

免费额度按分钟、按天限量。新装的软件第一次同步，要处理一整个学期的积压，正好是最容易撞上每日上限的一次。而最直接的写法后果很糟：剩下的每一项都会发出请求，被拒绝，等待，重试，再被拒绝，然后失败。一百项各自礼貌地等上六十秒，一次失败的运行就变成了笔记本风扇狂转一个小时。

所以额度需要一个熔断机制。一旦确认额度用完，这次运行就不再请求。剩下的留到下次同步再补，因为缺摘要的文字稿本来就会重试。用户看到的是一次完成的运行，而不是一次卡住的运行。

## 我自己的熔断机制里的 bug

我把它做出来，发布了，结果还是错的。因为我以为“额度用完”只有一个信号：429。

在被限流的免费额度上，拒绝常常以 403 的形式出现。而 403 本身就有歧义：密钥错了，或者密钥没有权限，也会得到它。我的代码把它当成了后一种，抛出一个普通错误，从不触发熔断。于是，我专门为了避免一小时空等而做的保护，在最常见的那种情况下恰恰没有生效。

修复很小，有意思的是推理过程。出现一次的 403 可能是密钥不对。但如果每次重试、每次等待之后仍然是 403，那就不是值得等的问题了：坏密钥会永远以同样的方式失败，等也没用。重试用尽时，两种解释指向同一个动作：别再问了。

~~~
# 之前：只认 429，所以被限流的免费额度
# 会在剩下的每一项上都把等待时间耗满
if e.code == 429 or "RESOURCE_EXHAUSTED" in body:
    raise QuotaExhausted(message)

# 之后
if e.code in (403, 429) or "RESOURCE_EXHAUSTED" in body:
    raise QuotaExhausted(message)
~~~
^ 走到这里时，重试已经跑过，也已经失败了。

## 我会对刚起步的人说的话

token 花费是一种设计约束，不是第二个月才发现的账单。它应该和选数据库放在同一场讨论里，因为它对架构的限制一样大。

而且几乎总能提前算出来。你大致知道要放进去多少文字，会返回多少，多久一次。三个数字，十分钟就能估出来，它们会告诉你，你在做一个功能，还是在做一门生意：你需要计量、分档、后端和客服，还是只需要一个让人粘贴自己密钥的输入框。

第一份清单上的东西，我全都跳过了。不是因为我聪明，而是因为我在动手敲代码之前，先把三个数字乘了一遍。`,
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
zmd:String.raw`我维护的这个工具有一条自己很得意的规则：如果没能把一段录播变成文字，它会点名说出来，并且说明等一等有没有用。悄悄跳过，正是一整类故障一直没人发现的原因，所以每次失败都必须报上名字，也说清楚还有没有救。

一共有五种结果。一种是最终的，四种值得重试。

~~~
NONE     = "none"          # 确实没有字幕
BLOCKED  = "blocked"       # 平台在限流
ERROR    = "error"         # 网络或平台故障
SIGNIN   = "needs-signin"  # 平台要求真人登录
DEFERRED = "deferred"      # 故意推迟

RETRYABLE = {BLOCKED, ERROR, SIGNIN, DEFERRED}
~~~

每一种都有给用户看的文字，都出现在 README 的表格里，其中两种还出现在我作品集网站的页面上。这组状态也有测试覆盖。

> 而 SIGNIN 从来没有被项目里的任何一行代码产生过。

## 这怎么可能

从视频平台取文字稿的函数，要么返回结果，要么什么都不返回：

~~~
def transcript(self, host, guid) -> tuple[str, str] | None:
    if host not in self.ready and not self._sign_in(host):
        return None            # 登录没有完成
    ...
    if not deliv.get("HasCaptions"):
        return None            # 确实没有字幕
    ...
    return None                # 要了字幕，却什么都没拿到
~~~

三种不同的情况，一个返回值。调用它的地方没有别的信息可用，只能这样做：

~~~
got = panopto.transcript(*ids)
if not got:
    no_captions[week].append((label, url, captions.NONE))
    continue
~~~

~NONE~。最终的那一种。给用户看的文字是“没有发布字幕”，意思是别等了，永远不会有。

登录过期、网络抖动、确实没有字幕的录播，从外面看完全一样，而且三种都被报告成永久失败。

这正是设计五种状态想要避免的事。设计是对的，但实现悄悄把它压回了一个比特，只剩那套词汇立在上面当装饰。

## 为什么什么都没拦住它

这个 bug 让我不安的地方在于，从任何人平时会检查的角度看，它都很健康。

1. **常量确实存在。** 搜索 ~SIGNIN~ 会有结果：定义、可重试集合、文案表。看起来接得好好的。
1. **类型检查器很满意。** ~tuple[str, str] | None~ 是完全合理的签名，没有任何类型错误。bug 全在于那个 ~None~ 被允许代表什么。
1. **文档之间互相吻合。** README、代码注释和作品集页面，都写着五种状态，四种可重试。每一份材料内部都自洽，也每一份都在描述一个不存在的系统。
1. **测试通过了。** 因为测试检查的是代码做了什么。代码做的事前后一致，只是不是设计承诺的那件事。

哪里都没有报错的信号。唯一能找到它的办法，是问一个没人想到要问的问题：不是“这个状态处理了吗”，而是“这个状态真的会发生吗”。

## 找产生它的地方，不是使用它的地方

有一个检查大约三十秒就能抓住它，这也是我最想让人带走的东西。

搜索一个状态常量时，你找到的绝大多数是使用者：检查它、显示它、根据它分流的地方。使用者写起来很容易，而且会越积越多。正是它们的存在，让一个死掉的状态看起来还活着。

所以要反过来找产生者。对系统能描述的每种状态，找到给它赋值的那一行。如果没有，你的文档里就有一句谎话。

~~~
$ grep -rn "captions\.\(NONE\|BLOCKED\|ERROR\|SIGNIN\|DEFERRED\)" --include=*.py .

captions.py:35:  RETRYABLE = {BLOCKED, ERROR, SIGNIN, DEFERRED}   ← 定义
captions.py:244: return None, BLOCKED                             ← 产生
captions.py:246: return None, NONE                                ← 产生
captions.py:247: return None, ERROR                               ← 产生
main.py:463:     (label, url, captions.NONE)                      ← 产生
main.py:472:     (label, url, captions.DEFERRED)                  ← 产生
~~~
^ 除了一个，每种原因都有产生它的地方。找出那个例外只花了十秒。

> 五种状态，四种有人产生。SIGNIN 只出现过一次，就在它自己的定义里。

## 怎么修，以及修法背后的道理

修复的办法，是不再让一个返回值承担太多含义。现在函数会把原因和结果一起交回来，调用它的地方从结构上就不可能把三种情况压成一种：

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

这个修法比这一个 bug 更有价值。~None~ 只有一个比特，而一个比特装不下原因。如果一个函数失败的方式比成功的方式多，失败就需要有自己的类型。否则每个调用者都只能猜，而且每次都会猜错成同一个样子。

## 测试里加了什么

我加的检查简单得有点不好意思，但它在当时发布的代码上一定会失败：

~~~
check("a Panopto sign-in failure is retryable, not 'no captions'",
      captions.SIGNIN in captions.RETRYABLE)

result, why = captions.PanoptoClient(_FakeSess()).transcript("x", "guid")
check("an unfinished sign-in reports needs-signin",
      result is None and why == captions.SIGNIN, why)
~~~

真正起作用的是第二个。它伪造了一个永远过不了登录页的浏览器会话，也就是以前被报告成永久失败的那种情况，然后检查返回的原因对不对。

写它花了三分钟。它却好几周都没被写出来，因为这个功能看上去已经完成了。而“看上去已经完成”，恰恰就是没人会去写测试的时候。

## 它属于哪一类

后来我又发现了同一类的第二个 bug，现在我把它看作一个类别，而不是一次意外：那些把代码当代码来读的工具，全都看不见的缺陷。

另一个 bug 是源文件里的一个破折号，保存时被重复编码了。在任何编辑器里，它看起来都是普通的破折号。类型检查器对字符串的内容没有意见。但程序生成的每份笔记，都把这些坏掉的字节带进了 Word、纯文本和 Markdown，连续几周，就摆在用户面前。

两个 bug 有一个共同点：代码是合法的，工具都很满意，出错的是程序想表达的意思和它实际做的事对不上。所以我的测试里有两项检查，故意把源代码当成文本来读，而不是导入它：一项扫描字节，找被重复编码的标点；另一项确认某个清理程序仍然接在启动流程里。

这感觉像是取巧，我一直等着有人来说服我放弃，到现在还没有。有些必须成立的事，从程序内部根本看不见，老老实实读文件的测试才守得住它们。

## 我想对过去的自己说

列举状态是有趣的那一半。给结果起名字，写提示文字，画表格，感觉就像在做设计。

另一半是证明每种状态都到得了。它不够光鲜，很容易被跳过，正因为前一半已经做出了看上去很完整的东西。没有人能产生的状态，不是没用上的功能，而是你的文档替代码许下的一个承诺，代码却兑现不了。`,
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
