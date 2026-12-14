const e={"slide-1":`<p>Foundations of Certified Programming Language and Compiler Design</p>
<h2 id="introduction-·-formal-verification-in-the-age-of-ai" tabindex="-1">Introduction · Formal Verification in the Age of AI <a class="header-anchor" href="#introduction-·-formal-verification-in-the-age-of-ai" aria-label="Permalink to &quot;Introduction · Formal Verification in the Age of AI&quot;">&ZeroWidthSpace;</a></h2>
`,"slide-2":`<p>I lead the research group  Verified System Design Automation (VerSA)  at the Barkhausen Institut.</p>
<p>Research interests
(Deductive) formal verification in Rocq · programming languages · correct compilers · operating systems, secure protocols, hardware · AI agents that prove</p>
<p>Contact:  <a href="mailto:sebastian.ertel@barkhauseninstitut.org" target="_blank" rel="noreferrer">sebastian.ertel@barkhauseninstitut.org</a></p>
`,"slide-3":`<p>Why formal verification is the methodology that makes AI trustworthy</p>
`,"slide-4":`<p>Within one week in September, AI settled two landmark problems — and both proofs were checked by a machine.</p>
<p>4 September · Anthropic
Fermat's Last Theorem
First end-to-end, computer-checked proof in Lean: 13 million lines, 29,500 theorems, 11 days of agents.</p>
<p>8 September · OpenAI
Navier–Stokes
A Millennium Prize Problem: finite-time blowup in 3D, with a Lean formalization. Expert review is still under way.</p>
<p>Nobody reads 13 million lines. We believe the result because a  small, deterministic checker  accepted every step — that checker is what this course is about.</p>
<p>Anthropic,  Formalizing Fermat's Last Theorem , 2026 · OpenAI,  On the Navier–Stokes Millennium Prize Problem , 2026 · Kakaes, Quanta Magazine, 2026</p>
`,"slide-5":`<p>An LLM turns a prompt into text. An  agent  prompts the LLM itself, runs tools, feeds the results back — autonomously, towards a goal a human set.</p>
<p>Human
sets the goal</p>
<p>→</p>
<p>Agent
pursues it</p>
<p>⇄</p>
<p>LLM
writes the program</p>
<p>⇄</p>
<p>Compiler + tests
the only checks</p>
<p>→</p>
<p>Executable
deployed</p>
<p>This is  VibeCoding , and it is standard practice. We are witnessing the end of “programming” as we know it — but who checks what the agent wrote?</p>
`,"slide-6":`<p>LLMs learned from GitHub &amp; co. — and human-written code is demonstrably buggy.</p>
<p>70 %
of Microsoft's patched CVEs over 12 years are memory-safety bugs
MSRC 2019</p>
<p>325+
previously unknown bugs found in GCC, LLVM and other C compilers
Yang et al., PLDI 2011</p>
<p>~40 %
of Copilot's suggestions in security-relevant scenarios were vulnerable
Pearce et al., IEEE S&amp;P 2022</p>
<p>44 %
of LLM bugs in bug-prone code are identical to the historical bug
Guo et al., 2025</p>
<p>The model reproduces our mistakes — only faster and at scale.</p>
`,"slide-7":`<p>Software is complex — bugs, faults and failures everywhere. These were written by humans.</p>
<p>Year
Disaster
Cost
Cause</p>
<p>1996
Ariane 5 crash
$370 million
“specification and design errors in the software”</p>
<p>2007–2009
Toyota car crashes
89 lives / $1.2 billion
Electronic throttle control with 80,000 MISRA C violations</p>
<p>2015
Airbus A400M crash
4 lives
“incorrectly configured software”</p>
<p>2018/19
Boeing 737 MAX 8 crashes
346 lives
Flight-control software updates by Boeing</p>
<p>Ariane 5 inquiry board report, 1996 · Koopman,  A Case Study of Toyota Unintended Acceleration , 2014 · The Inquirer, 2015 · IEEE Spectrum, 2019</p>
`,"slide-8":`<p>A program is a recipe: the computer bakes it, the user eats the result. Who makes sure the cookies are good?</p>
<p>Dynamic validation ( testing ) tastes samples and cannot keep up. Static validation ( verification ) checks the recipe once —  for every batch ever baked .</p>
`,"slide-9":`<p>Consider a single Rust function. Which inputs must we test to know it is bug-free?</p>
<p>The signature</p>
<div class="language-rust vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">rust</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">fn</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> incr</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(v</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> i32</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> i32</span></span></code></pre>
</div><p>2³²  ≈ 4.3 billion inputs — for one argument of one function.</p>
<p>An agent rewarded for green tests</p>
<div class="language-rust vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">rust</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">fn</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> incr</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(v</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> i32</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> i32</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">&#x3C;</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 1000</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { v </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">+</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// all tests live here</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    else</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">        { v </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span></code></pre>
</div><p>The property we are really after — one theorem, all inputs</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Theorem</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> incr_spec</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, incr n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> S</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n.</span></span></code></pre>
</div><p>“Program testing can be used to show the presence of bugs, but never to show their absence!”
— Edsger W. Dijkstra, 1970</p>
<p>Butler &amp; Finelli,  The infeasibility of quantifying the reliability of life-critical real-time software , IEEE TSE 1993 ·
Dijkstra,  Notes on Structured Programming , EWD249, 1970</p>
`,"slide-10":`<p>An LLM's output is  probabilistic . That is its creativity — and, when we ask for facts, its hallucination.</p>
<p>Forbidding hallucination would forbid creativity. So we keep the creativity and add a
deterministic counterpart : formal verification.</p>
`,"slide-11":`<p>Generative AI and formal verification are opposites in every respect — and that is exactly why they need each other.</p>
<p>Generative AI</p>
<p>Formal verification</p>
<p>probabilistic
nature
deterministic</p>
<p>generates code, proofs, specs
job
checks every step, for every input</p>
<p>creative — and hallucinates
strength / weakness
sound — and not creative at all</p>
<p>trust : who checks the output?
bottleneck
effort : proofs took expert years</p>
<p>Each removes the other's bottleneck: AI makes proofs cheap, proofs make AI trustworthy.
Formal verification is  the methodology that lets us hand control to AI .</p>
`,"slide-12":`<p>We can only let go as far as we can check. The theorem prover is the guard rail that makes full autonomy safe.</p>
<p>For all inputs, the program executes correctly — no matter who, or what, wrote it.</p>
<p>In our group, an agent proved all 4,257 lemmas of Iris's core modules; no human read those proofs — the Rocq kernel checked them.
Kan, Kan, Ertel.  Harnessing Code Agents for Automatic Software Verification.  arXiv:2607.06341</p>
`,"slide-13":`<p>Once the checker accepts a proof, nobody has to read it — not even you. What you cannot delegate is everything the proof rests on.</p>
<p>The specification
Does the theorem say what we mean? A proof of the wrong statement is worthless.</p>
<p>The semantics
What does the program mean? A theorem about code is only as good as the formal meaning of its language — and a compiler that preserves it.</p>
<p>The checker
Why trust the verdict? Because the kernel is small and its rules are simple enough to check by hand.</p>
<p>Specifying is the new programming. Reading a specification — and knowing what makes a proof a proof — is what this course teaches.</p>
`,"slide-14":`<p>Why can a small program check 13 million lines of proof? Because of the  Curry–Howard correspondence : proofs are programs.</p>
<p>Logic   Programming
proposition  ↔  type
proof  ↔  program (λ-term)
A ⟹ B  ↔  function type A → B
∀ x, P x  ↔  dependent function type
checking a proof  ↔  type checking</p>
<p>A proof, written as a program</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> modus_ponens</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (A B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> B) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> a f </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> f a.</span></span></code></pre>
</div><p>Rocq accepts the proof because the λ-term has the right type.</p>
<p>This course builds that checker from the ground up: untyped λ-calculus → simple types → polymorphism → dependent types.</p>
`,"slide-15":`<p>From logic and λ-calculi to the kernel of a proof assistant</p>
`,"slide-16":`<p>Every guarantee about source code is only as good as the compiler that translates it.</p>
<p>Program  high-level<br>
→
Frontend  lexing, parsing into AST  ↻ preprocess<br>
→
IR  intermediate representation  ↻ transform<br>
→
IR  intermediate representation  ↻ transform<br>
→
Backend  code generation  ↻ arch-specific optimization<br>
→
Program  low-level</p>
<p>Correctness
For every  correct  program  p , the compiler preserves the semantics ( eval ) of  p :</p>
<p><span class="fc-math">∀ p : Program , eval ( compile p) = eval p</span></p>
<p>In this course: Program → IR ↻ transform → Program. To even  state  the theorem we need what “correct” and “eval” mean: a  type system  and a  semantics .</p>
`,"slide-17":`<p>CSmith  and  Orion  fuzz C compilers.  CompCert  is a C compiler formally verified in Rocq.</p>
<p>CSmith</p>
<p>GCC  LLVM
Crash  50  136
Wrong code  29  66
Total  79  202</p>
<p>Orion</p>
<p>GCC  LLVM
Crash  23  10
Wrong code  46  49
Total  69  59</p>
<p>Wrong-code bug:  the compiler did not preserve the semantics of the program — silently.</p>
<p>“The striking thing about our CompCert results is that the  middle-end bugs we found in all other compilers are absent . As of early 2011, the under-development version of CompCert is the only compiler we have tested for which  Csmith cannot find wrong-code errors . This is not for lack of trying: we have devoted about six CPU-years to the task.”</p>
<p>Yang, Chen, Eide, Regehr.  Finding and understanding bugs in C compilers.  PLDI 2011 ·
Le, Afshari, Su.  Compiler validation via equivalence modulo inputs.  PLDI 2014 ·
Leroy.  Formal verification of a realistic compiler.  CACM 2009</p>
`,"slide-18":`<p>Two roads lead from logic to a proof a machine can check. We take both.</p>
<p>You are here!</p>
<p>formal verification</p>
<p>Logic</p>
<p>⟶ programming language foundations ⟶
⟶ a proof is a sequence of logical steps ⟶</p>
<p>Types-as-Propositions</p>
`,"slide-19":`<p>We understand</p>
<p>the foundation of  types-as-propositions ,
what a Rocq or Lean proof really is — and why the kernel can be trusted,
that and when a compiler's intermediate representation (IR) is an intermediate language (IL).</p>
<p>We learn</p>
<p>syntax, semantics and type systems — formally and practically,
functional programming and proving in Rocq,
propositional and first-order logic: our new best friends for writing correct software.</p>
<p>So that you can read, judge and trust what an AI prover hands you — and write the specification it has to meet.</p>
`,"slide-20":`<p>We tune this course for the AI age.
Lectures 1–10 are the content from before the AI age. We will extend the course as we go to cover
program logics for software and hardware languages .</p>
`,"slide-21":`<p>Distributed Systems Engineering
Security &amp; Privacy
Embedded Systems
Database Systems
Operating Systems</p>
<p>Requirement: standard certification</p>
<p>Software Engineering  object-oriented programming<br>
Systems Engineering 1  test-driven development</p>
<p>Stronger: certified (proof of) correctness
Foundations of Certified Programming Language and Compiler Design</p>
<p>Programming
Logic and Logic Programming</p>
`,"slide-22":"","slide-23":`<p>This lecture is about programming — so let's do that.</p>
<p>Assignments
Published at  gitlab.barkhauseninstitut.org/ versa/teaching/ fcplcd-2026<br>
Hand in:  <a href="mailto:fcplcd@barkhauseninstitut.org" target="_blank" rel="noreferrer">fcplcd@barkhauseninstitut.org</a></p>
<p>Use AI to learn
Ask it, let it explain, let it prove — then make sure you understand why the proof works.</p>
<p>Exam: no AI
The exam is written without any AI support.</p>
<p>You have to understand the principles to use — and evolve — the powerful combination of AI and formal verification.</p>
<p>Discussion on Zulip (invite will follow) and in the exercises ·
The course team:  barkhauseninstitut.org › Verified System Design Automation</p>
`};export{e as default};
