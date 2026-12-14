const s={"slide-1":`<p>Foundations of Certified Programming Language and Compiler Design</p>
<h2 id="lecture-1-·-propositional-and-first-order-logic" tabindex="-1">Lecture 1 · Propositional and First-Order Logic <a class="header-anchor" href="#lecture-1-·-propositional-and-first-order-logic" aria-label="Permalink to &quot;Lecture 1 · Propositional and First-Order Logic&quot;">&ZeroWidthSpace;</a></h2>
`,"slide-2":"","slide-3":`<p>Logic is the language of specifications — and its rules are exactly what a proof checker checks.</p>
<p>Proving in Rocq
Every Rocq tactic is a rule of the logic we study today.</p>
<p>Logic ↔ programs
There is a deep connection between logic and programming languages. Today we catch a first glimpse of it.</p>
<p>Reading what AI proves
An agent hands you a theorem and a proof. The theorem is a formula you must read; the proof is built from today's rules.</p>
`,"slide-4":`<p>Formulas, sequents and natural deduction</p>
`,"slide-5":`<p>Syntax: <span class="fc-math">A ::= P | Q | R | A ⇒ A</span>. Consider <span class="fc-math">(P ⇒ Q) ⇒ ((Q ⇒ R) ⇒ (P ⇒ R))</span>. There are two ways to give it meaning.</p>
<p>Denotational — is it  true ?  (Tarski)<br>
Every variable denotes  t  or  f . A formula that is  t  in all cases is  valid . This is  classical logic .</p>
<p>Constructive — what are its  proofs ?  (Brouwer, Heyting)<br>
Replace “Is  P  true?” by “What are the proofs of  P ?”
A proof of  P ⇒ Q  is a process that constructs a proof of  Q  from a proof of  P .
This is  intuitionistic logic  — and the logic of Rocq.</p>
<p>Tarski,  The semantic conception of truth , 1944 · Heyting,  Intuitionism: an introduction , 1966</p>
`,"slide-6":`<p>Natural deduction is a formalism for proofs due to Gentzen. It starts, as always, with syntax.</p>
<p><span class="fc-math fc-display">X ∈ X a fixed, countably infinite set of propositional variables<br>A ::= X propositional variable<br>| A1 ⇒ A2 implication<br>| A1 ∧ A2 conjunction<br>| ⊤ truth<br>| A1 ∨ A2 disjunction<br>| ⊥ falsity<br>| ¬ A negation</span></p>
<p>Gentzen,  Untersuchungen über das logische Schließen , 1935</p>
`,"slide-7":`<p>Context</p>
<p><span class="fc-math fc-display">Γ = A1, …, An</span></p>
<p>A list of <span class="fc-math">n</span> propositions — the hypotheses we may use.</p>
<p>The comma reads as a “meta” conjunction. Do not confuse it with <span class="fc-math">∧</span> inside formulas!</p>
<p>Sequent (judgement)</p>
<p><span class="fc-math fc-display">Γ ⊢ A</span></p>
<p>A pair of a context and a proposition: “from <span class="fc-math">Γ</span>, we can prove <span class="fc-math">A</span>”.</p>
<p>The turnstile <span class="fc-math">⊢</span> reads as a “meta” implication. Do not confuse it with <span class="fc-math">⇒</span> inside formulas!</p>
<p>In Rocq you see a sequent every time you look at a goal: hypotheses above the line, the formula to prove below it.</p>
`,"slide-8":`<p>An inference rule has  n  sequents as premises and one sequent as its conclusion.</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">Γ1 ⊢ A1 … Γn ⊢ An</span><span class="fc-rule-conclusion">Γ ⊢ A</span><span class="fc-rule-label">( name )</span></span></span></p>
<p>Read deductively (top-down, forward)
From proofs of all premises we can deduce the conclusion.</p>
<p>Read inductively (bottom-up, backward)
To prove the conclusion, we must construct proofs of all premises. This is how you work in Rocq: from the goal upwards.</p>
`,"slide-9":`<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">Γ, A, Γ' ⊢ A</span><span class="fc-rule-label">(ax)</span></span></span></p>
<p>Elimination rules
Introduction rules</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ A1 ⇒ A2 Γ ⊢ A1</span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label">(⇒E)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ, A1 ⊢ A2</span><span class="fc-rule-conclusion">Γ ⊢ A1 ⇒ A2</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ A1 ∧ A2</span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label">(∧El)</span></span><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ A1 ∧ A2</span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label">(∧Er)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ A1 Γ ⊢ A2</span><span class="fc-rule-conclusion">Γ ⊢ A1 ∧ A2</span><span class="fc-rule-label">(∧I)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ A1 ∨ A2 Γ, A1 ⊢ A3 Γ, A2 ⊢ A3</span><span class="fc-rule-conclusion">Γ ⊢ A3</span><span class="fc-rule-label">(∨E)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ A1</span><span class="fc-rule-conclusion">Γ ⊢ A1 ∨ A2</span><span class="fc-rule-label">(∨Il)</span></span><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ A2</span><span class="fc-rule-conclusion">Γ ⊢ A1 ∨ A2</span><span class="fc-rule-label">(∨Ir)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ ⊥</span><span class="fc-rule-conclusion">Γ ⊢ A</span><span class="fc-rule-label">(⊥E)</span></span><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ ¬ A Γ ⊢ A</span><span class="fc-rule-conclusion">Γ ⊢ ⊥</span><span class="fc-rule-label">(¬E)</span></span></span></p>
<p>explosion principle · principle of non-contradiction</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ, A ⊢ ⊥</span><span class="fc-rule-conclusion">Γ ⊢ ¬ A</span><span class="fc-rule-label">(¬I)</span></span><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">Γ ⊢ ⊤</span><span class="fc-rule-label">(⊤I)</span></span></span></p>
<p>(an incarnation of the explosion principle)</p>
<p>Consistency:  there is at least one formula, ⊥, that is not provable.</p>
`,"slide-10":`<p>Proofs are defined inductively — they are trees.</p>
<p>A <strong>sequent</strong> <span class="fc-math">Γ ⊢ A</span> is <em>provable</em> when it is the conclusion of a proof.</p>
<p>A <strong>formula</strong> <span class="fc-math">A</span> is <em>provable</em> when it is provable <strong>without</strong> hypotheses, i.e., the sequent <span class="fc-math">⊢ A</span> is provable.</p>
<p>A <strong>proof</strong> is an inference rule whose premises are proofs themselves:</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">π1</span><span class="fc-rule-conclusion">Γ1 ⊢ A1</span><span class="fc-rule-label"></span></span>…<span class="fc-rule"><span class="fc-rule-premises">πn</span><span class="fc-rule-conclusion">Γn ⊢ An</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ A</span><span class="fc-rule-label"></span></span></span></p>
`,"slide-11":`<p>We build the proof backwards: from the formula we want, upwards to axioms.</p>
<p><span class="fc-math fc-display">⊢ (P ∧ Q) ⇒ (P ∨ Q)</span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">H P ∧ Q ⊢ P ∨ Q</span><span class="fc-rule-conclusion">⊢ (P ∧ Q) ⇒ (P ∨ Q)</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">H P ∧ Q ⊢ P</span><span class="fc-rule-conclusion">H P ∧ Q ⊢ P ∨ Q</span><span class="fc-rule-label">(∨Il)</span></span></span><span class="fc-rule-conclusion">⊢ (P ∧ Q) ⇒ (P ∨ Q)</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">H P ∧ Q ⊢ P ∧ ?A2</span><span class="fc-rule-conclusion">H P ∧ Q ⊢ P</span><span class="fc-rule-label">(∧El)</span></span></span><span class="fc-rule-conclusion">H P ∧ Q ⊢ P ∨ Q</span><span class="fc-rule-label">(∨Il)</span></span></span><span class="fc-rule-conclusion">⊢ (P ∧ Q) ⇒ (P ∨ Q)</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∧ Q ⊢ P ∧ Q</span><span class="fc-rule-label">(ax H )</span></span></span><span class="fc-rule-conclusion">H P ∧ Q ⊢ P</span><span class="fc-rule-label">(∧El)</span></span></span><span class="fc-rule-conclusion">H P ∧ Q ⊢ P ∨ Q</span><span class="fc-rule-label">(∨Il)</span></span></span><span class="fc-rule-conclusion">⊢ (P ∧ Q) ⇒ (P ∨ Q)</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p>Theorem and_or : P /\\ Q -&gt; P / Q.</p>
<p>Qed.</p>
`,"slide-12":`<p>Disjunction elimination splits the proof into one branch per case.</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q ⊢ ?A1 ∨ ?A2</span><span class="fc-rule-label">(ax H )</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , P ⊢ P</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , ?A1 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Ir)</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , Q ⊢ Q</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , ?A2 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Il)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q ⊢ Q ∨ P</span><span class="fc-rule-label">(∨E)</span></span></span><span class="fc-rule-conclusion">⊢ (P ∨ Q) ⇒ (Q ∨ P)</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q ⊢ ?A1 ∨ ?A2</span><span class="fc-rule-label">(ax H )</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , P ⊢ P</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , ?A1 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Ir)</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , Q ⊢ Q</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , ?A2 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Il)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q ⊢ Q ∨ P</span><span class="fc-rule-label">(∨E)</span></span></span><span class="fc-rule-conclusion">⊢ (P ∨ Q) ⇒ (Q ∨ P)</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q ⊢ ?A1 ∨ ?A2</span><span class="fc-rule-label">(ax H )</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , P ⊢ P</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , ?A1 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Ir)</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , Q ⊢ Q</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , ?A2 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Il)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q ⊢ Q ∨ P</span><span class="fc-rule-label">(∨E)</span></span></span><span class="fc-rule-conclusion">⊢ (P ∨ Q) ⇒ (Q ∨ P)</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q ⊢ P ∨ Q ?A1 ∨ ?A2</span><span class="fc-rule-label">(ax H )</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , P ⊢ P</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , P ⊢ Q ∨ P ?A1 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Ir)</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , Q ⊢ Q</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , Q ⊢ Q ∨ P ?A2 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Il)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q ⊢ Q ∨ P</span><span class="fc-rule-label">(∨E)</span></span></span><span class="fc-rule-conclusion">⊢ (P ∨ Q) ⇒ (Q ∨ P)</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q ⊢ P ∨ Q ?A1 ∨ ?A2</span><span class="fc-rule-label">(ax H )</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , P ⊢ P</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , P ⊢ Q ∨ P ?A1 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Ir)</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , Q ⊢ Q</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , Q ⊢ Q ∨ P ?A2 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Il)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q ⊢ Q ∨ P</span><span class="fc-rule-label">(∨E)</span></span></span><span class="fc-rule-conclusion">⊢ (P ∨ Q) ⇒ (Q ∨ P)</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q ⊢ P ∨ Q ?A1 ∨ ?A2</span><span class="fc-rule-label">(ax H )</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , P ⊢ P</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , P ⊢ Q ∨ P ?A1 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Ir)</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">H P ∨ Q H , Q ⊢ Q</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q H , Q ⊢ Q ∨ P ?A2 ⊢ Q ∨ P</span><span class="fc-rule-label">(∨Il)</span></span></span><span class="fc-rule-conclusion">H P ∨ Q ⊢ Q ∨ P</span><span class="fc-rule-label">(∨E)</span></span></span><span class="fc-rule-conclusion">⊢ (P ∨ Q) ⇒ (Q ∨ P)</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p>Theorem or_comm : P / Q -&gt; Q / P.</p>
<p>Qed.</p>
`,"slide-13":`<p>Intuitionistic</p>
<p>Proofs carry <em>witnesses</em>: from a proof of <span class="fc-math">A1 ∨ A2</span> we know <strong>which</strong> of <span class="fc-math">A1</span> and <span class="fc-math">A2</span> actually holds.</p>
<p>Classical</p>
<p>Adds the law of the excluded middle — a disjunction without a witness:</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">⊢ ¬ A ∨ A</span><span class="fc-rule-label">( excluded middle )</span></span></span></p>
<p>Rocq's logic is intuitionistic: excluded middle is not provable, but you may add it as an axiom ( Classical_Prop.classic ).
Why intuitionistic by default? Because a proof with witnesses is a  program  — we will see exactly how in lecture 8.</p>
`,"slide-14":`<p>Rocq tactics are the rules of natural deduction, applied backwards: from the goal to its premises.</p>
<p>Rule
Tactic
Effect on the goal</p>
`,"slide-15":`<p>Every tactic changes the sequent — and every change is one natural-deduction rule.</p>
<p>Theorem imp_trans :
&nbsp;&nbsp;(P -&gt; Q) -&gt; (Q -&gt; R) -&gt; P -&gt; R.
Proof.</p>
<p>Qed.</p>
`,"slide-16":`<p>Propositional logic — syntax and two kinds of semantics.
Natural deduction as a framework for proving propositions.
Proofs are trees of inference rules.</p>
<p>The difference between classical and intuitionistic logic — and why provers build on the latter.
Rocq tactics are natural-deduction rules, applied backwards.</p>
<p>But we cannot yet say “for every number” or “there is a program” — for that we need first-order logic.</p>
`,"slide-17":`<p>Terms, quantifiers, theories — and induction</p>
`,"slide-18":`<p>We want a logic that can express (in-)equalities and arithmetic — and, eventually, properties of programs.</p>
<p>a fact</p>
<p><span class="fc-math">0 + 1 = 1</span></p>
<p>a generalization</p>
<p><span class="fc-math">0 + x = x</span></p>
<p>tougher ones</p>
<p><span class="fc-math">x + 0 = x</span>,
<span class="fc-math">x + y = y + x</span></p>
<p>a correct compiler pass</p>
<p><span class="fc-math">eval ( trans p) = eval p</span></p>
`,"slide-19":`<p>Propositional variables become predicates on terms, and we gain two quantifiers.</p>
<p><span class="fc-math fc-display">A ::= P(t1, …, tn) predicates on terms<br>| A1 ⇒ A2 | A1 ∧ A2 | ⊤<br>| A1 ∨ A2 | ⊥ | ¬ A<br>| ∀ x. A universal quantification<br>| ∃ x. A existential quantification</span></p>
<p>propositional</p>
<p><span class="fc-math">X1 ∨ X2 ⇒ X3</span></p>
<p>first-order</p>
<p><span class="fc-math">∀ x. ∃ y. (x × y = 1 ∧ y × x = 1)</span></p>
`,"slide-20":`<p>Predicates</p>
<p>Predicate symbols <span class="fc-math">P ∈ P</span>, each with an arity <span class="fc-math">a : P → N</span>.</p>
<p>Propositional variables are predicates of arity 0: with <span class="fc-math">P = X</span>, the formula <span class="fc-math">X ∨ ¬ Y</span> becomes <span class="fc-math">X() ∨ ¬ Y()</span>.</p>
<p>Terms</p>
<p><span class="fc-math fc-display">t ::= x | f(t1, …, tn) f ∈ Σ</span></p>
<p>Function symbols <span class="fc-math">f ∈ Σ</span> with an arity <span class="fc-math">a : Σ → N</span>; <span class="fc-math">T</span> is the smallest set of terms.</p>
<p>Example</p>
<p>predicates</p>
<p><span class="fc-math">P = = : 2</span></p>
<p>function symbols</p>
<p><span class="fc-math">Σ = × : 2, 1 : 0</span></p>
<p>formulae</p>
<p><span class="fc-math">∀ x. ∃ y. (x × y = 1 ∧ y × x = 1)</span></p>
`,"slide-21":`<p>In <span class="fc-math">∀ x. A</span> and <span class="fc-math">∃ x. A</span> the term variable <span class="fc-math">x</span> is <strong>bound</strong> in <span class="fc-math">A</span>.</p>
<p>A variable that is not bound is <strong>free</strong>.</p>
<p>A formula is <strong>closed</strong> when <span class="fc-math">FV(A) = ∅</span>.</p>
<p>Notation: <span class="fc-math">A(x1, …, xn)</span> names the free variables of <span class="fc-math">A</span>.</p>
<p>In the equations, <span class="fc-math">∘ ∈ ⇒, ∧, ∨</span>.</p>
<p><span class="fc-math fc-display">1.2 FVt(x) = x<br>FVt(f(t1, …, tn)) = FVt(t1) ∪ … ∪ FVt(tn)<br>FVA(P(t1, …, tn)) = FVt(t1) ∪ … ∪ FVt(tn)<br>FVA(A1 ∘ A2) = FVA(A1) ∪ FVA(A2)<br>FVA(⊤) = FVA(⊥) = ∅<br>FVA(¬ A) = FVA(A)<br>FVA(∀ x. A) = FVA(∃ x. A) = FVA(A) x<br>FVΓ(A1, …, An) = FVA(A1) ∪ … ∪ FVA(An)</span></p>
`,"slide-22":`<p><strong>Definition.</strong> A <em>substitution</em> is a function <span class="fc-math">σ : X → T</span> such that the set <span class="fc-math">x ∈ X | σ(x) ≠ x</span> is finite.</p>
<p>We write <span class="fc-math">t[σ]</span> for the term where every variable <span class="fc-math">x</span> in <span class="fc-math">t</span> is replaced by <span class="fc-math">σ(x)</span>:</p>
<p><span class="fc-math fc-display">x[σ] = σ(x)<br>f(t1, …, tn)[σ] = f(t1[σ], …, tn[σ])</span></p>
<p>Notation: usually we name <span class="fc-math">σ</span> directly and write <span class="fc-math">t[x ↦ t']</span>.</p>
`,"slide-23":`<p>We extend the rules of propositional logic with:</p>
<p>Elimination
Introduction</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ ∀ x. A</span><span class="fc-rule-conclusion">Γ ⊢ A[x ↦ t]</span><span class="fc-rule-label">(∀E)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ A[x ↦ y]</span><span class="fc-rule-conclusion">Γ ⊢ ∀ x. A</span><span class="fc-rule-label">(∀I)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ ∃ x. A1 Γ, A1[x ↦ y] ⊢ A2</span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label">(∃E)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ A[x ↦ t]</span><span class="fc-rule-conclusion">Γ ⊢ ∃ x. A</span><span class="fc-rule-label">(∃I)</span></span></span></p>
<p><strong>Side condition:</strong> <span class="fc-math">y</span> is <em>fresh</em> — not free in <span class="fc-math">Γ</span>, in the quantified formula, nor (for <span class="fc-math">∃E</span>) in <span class="fc-math">A2</span>. That is what makes <span class="fc-math">y</span> arbitrary.</p>
<table tabindex="0">
<thead>
<tr>
<th><strong>In Rocq</strong></th>
<th>Elimination</th>
<th>Introduction</th>
</tr>
</thead>
<tbody>
<tr>
<td><span class="fc-math">∀</span></td>
<td><code>generalize t</code></td>
<td><code>intro y</code></td>
</tr>
<tr>
<td><span class="fc-math">∃</span></td>
<td><code>eapply ex_ind</code></td>
<td><code>exists t</code></td>
</tr>
</tbody>
</table>
`,"slide-24":`<p><strong>First-order theory.</strong> A theory <span class="fc-math">( P , Σ)</span> on predicates <span class="fc-math">P</span> and a signature <span class="fc-math">Σ</span> is a (possibly infinite) set of closed formulas, called <em>axioms</em>.</p>
<p><strong>Provability.</strong> A formula <span class="fc-math">A</span> is <em>provable</em> in <span class="fc-math"></span> if there is a <span class="fc-math">Γ ⊆</span> such that <span class="fc-math">Γ ⊢ A</span> is provable.</p>
<p><strong>consistent</strong> — <span class="fc-math">⊥</span> is not provable.</p>
<p><strong>complete</strong> — for every <span class="fc-math">A</span>, either <span class="fc-math">A</span> or <span class="fc-math">¬ A</span> is provable.</p>
<p><strong>decidable</strong> — an algorithm decides whether a formula is provable.</p>
`,"slide-25":`<p>A decidable theory: <span class="fc-math">P = = : 2</span> and <span class="fc-math">Σ = f : n | f a name , n ∈ N</span>, with the axioms</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">t = t</span><span class="fc-rule-label">( refl )</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">t2 = t1</span><span class="fc-rule-conclusion">t1 = t2</span><span class="fc-rule-label">( sym )</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">t1 = t12 t12 = t2</span><span class="fc-rule-conclusion">t1 = t2</span><span class="fc-rule-label">( trans )</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">t1 = t1' … tn = tn'</span><span class="fc-rule-conclusion">f(t1, …, tn) = f(t1', …, tn')</span><span class="fc-rule-label">( cong )</span></span></span></p>
<p>Decidable means a machine settles it without any proof from us — SMT solvers do exactly this.</p>
<p>After Chlipala,  Formal Reasoning About Programs</p>
`,"slide-26":`<p>The theory of equality over the signature <span class="fc-math">Σ = 0 : 0, S : 1, + : 2</span> — Presburger arithmetic — with the axioms:</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">0 = S(x)</span><span class="fc-rule-conclusion">⊥</span><span class="fc-rule-label">(ax=⊥)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">S(x) = S(y)</span><span class="fc-rule-conclusion">x = y</span><span class="fc-rule-label">(Sinj)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">0 + x = x</span><span class="fc-rule-label">(ax+1)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">S(x) + y = S(x + y)</span><span class="fc-rule-label">(ax+2)</span></span></span></p>
<p>Plus one more principle that we discover now, by trying to prove <span class="fc-math">∀ x. x + 0 = x</span>.</p>
`,"slide-27":`<p>the proof</p>
<p><span class="fc-math fc-display">π :=<span class="fc-rule"><span class="fc-rule-premises">π0 πS</span><span class="fc-rule-conclusion">∀ x. x + 0 = x</span><span class="fc-rule-label">( Cases )</span></span></span></p>
<p>the rule, with A := (x + 0 = x)</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">A[x ↦ 0] ∀ x'. A[x ↦ S(x')]</span><span class="fc-rule-conclusion">∀ x. A</span><span class="fc-rule-label">( Cases )</span></span></span></p>
<p>π₀ ✓</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">0 + 0 = 0</span><span class="fc-rule-label">(ax+1)</span></span></span></p>
<p>π S  ✗</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">S(x') + 0 = S(x' + 0)</span><span class="fc-rule-label">(ax+2)</span></span><span class="fc-rule"><span class="fc-rule-premises">x' + 0 = x' ?</span><span class="fc-rule-conclusion">S(x' + 0) = S(x')</span><span class="fc-rule-label">( cong )</span></span></span><span class="fc-rule-conclusion">S(x') + 0 = S(x')</span><span class="fc-rule-label">( trans )</span></span></span><span class="fc-rule-conclusion">∀ x'. S(x') + 0 = S(x')</span><span class="fc-rule-label">(∀I)</span></span></span></p>
<p>Stuck: we need <span class="fc-math">x' + 0 = x'</span> — the very statement we are proving, for the smaller number <span class="fc-math">x'</span>.</p>
`,"slide-28":`<p>the proof — a function  rec  on numbers</p>
<p><span class="fc-math fc-display">rec :=<span class="fc-rule"><span class="fc-rule-premises">rec 0 rec S(x')</span><span class="fc-rule-conclusion">∀ x. x + 0 = x</span><span class="fc-rule-label">( Rec )</span></span></span></p>
<p>the rule, with A := (x + 0 = x)</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">A[x ↦ 0] ∀ x'. A[x ↦ x'] → A[x ↦ S(x')]</span><span class="fc-rule-conclusion">∀ x. A</span><span class="fc-rule-label">( Rec )</span></span></span></p>
<p>rec 0  ✓</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">0 + 0 = 0</span><span class="fc-rule-label">(ax+1)</span></span></span></p>
<p>rec S(x')  ✓</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">S(x') + 0 = S(x' + 0)</span><span class="fc-rule-label">(ax+2)</span></span><span class="fc-rule"><span class="fc-rule-premises">rec x' : x' + 0 = x'</span><span class="fc-rule-conclusion">S(x' + 0) = S(x')</span><span class="fc-rule-label">( cong )</span></span></span><span class="fc-rule-conclusion">S(x') + 0 = S(x')</span><span class="fc-rule-label">( trans )</span></span></span></p>
<p>The missing piece is a <em>recursive call</em> on the smaller number <span class="fc-math">x'</span>. The arrow <span class="fc-math">→</span> in the rule is a function: given the proof for <span class="fc-math">x'</span>, it builds the proof for <span class="fc-math">S(x')</span>.</p>
`,"slide-29":`<p>the proof</p>
<p><span class="fc-math fc-display">π :=<span class="fc-rule"><span class="fc-rule-premises">π0 πS</span><span class="fc-rule-conclusion">∀ x. x + 0 = x</span><span class="fc-rule-label">( Ind )</span></span></span></p>
<p>the rule, with A := (x + 0 = x)</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">A[x ↦ 0] ∀ x'. A[x ↦ x'] ⇒ A[x ↦ S(x')]</span><span class="fc-rule-conclusion">∀ x. A</span><span class="fc-rule-label">( Ind )</span></span></span></p>
<p><span class="fc-math">π0</span> ✓</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">0 + 0 = 0</span><span class="fc-rule-label">(ax+1)</span></span></span></p>
<p><span class="fc-math">πS</span> ✓</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">IH ⊢ S(x') + 0 = S(x' + 0)</span><span class="fc-rule-label">(ax+2)</span></span><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">IH x' + 0 = x' ⊢ x' + 0 = x'</span><span class="fc-rule-label">(ax IH )</span></span></span><span class="fc-rule-conclusion">IH ⊢ S(x' + 0) = S(x')</span><span class="fc-rule-label">( cong )</span></span></span><span class="fc-rule-conclusion">IH x' + 0 = x' ⊢ S(x') + 0 = S(x')</span><span class="fc-rule-label">( trans )</span></span></span><span class="fc-rule-conclusion">⊢ x' + 0 = x' ⇒ S(x') + 0 = S(x')</span><span class="fc-rule-label">(⇒I)</span></span></span><span class="fc-rule-conclusion">⊢ ∀ x'. x' + 0 = x' ⇒ S(x') + 0 = S(x')</span><span class="fc-rule-label">(∀I)</span></span></span></p>
<p>The <strong>induction hypothesis</strong> <span class="fc-math">~ IH x' + 0 = x'</span>
is an <em>assumption</em> in the context, introduced by <span class="fc-math">⇒I</span>
— not a recursive call.</p>
`,"slide-30":`<p>Cases</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">A[x ↦ 0] ∀ x'. A[x ↦ S(x')]</span><span class="fc-rule-conclusion">∀ x. A</span><span class="fc-rule-label"></span></span></span></p>
<p>No induction hypothesis — it does not cover recursion.</p>
<p>Recurrence</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">A[x ↦ 0] ∀ x'. A[x ↦ x'] → A[x ↦ S(x')]</span><span class="fc-rule-conclusion">∀ x. A</span><span class="fc-rule-label"></span></span></span></p>
<p>The hypothesis is a recursive call: a function <span class="fc-math">→</span>.</p>
<p>Induction</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">A[x ↦ 0] ∀ x'. A[x ↦ x'] ⇒ A[x ↦ S(x')]</span><span class="fc-rule-conclusion">∀ x. A</span><span class="fc-rule-label"></span></span></span></p>
<p>The hypothesis is an assumption: logical implication <span class="fc-math">⇒</span>.</p>
<p>Look what just happened: we used a proof just like a function. Implication <span class="fc-math">⇒</span> and the function type <span class="fc-math">→</span> seem deeply connected — this is the Curry–Howard correspondence, lecture 8.</p>
`,"slide-31":`<p>Rocq's  +  is defined by exactly the axioms ax₊₁ and ax₊₂ — and the induction principle is just a function.</p>
<p>The rule (Ind), generated for  nat</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">nat_ind </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> P </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> -></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  P </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> -></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, P n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> P (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">S</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n)) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, P n</span></span></code></pre>
</div><p>A proof by induction, with tactics</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Theorem</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> add_0_r</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">+</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 0</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Proof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  induction</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">as</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> [</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n' IH].</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  -</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> reflexivity</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  -</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> simpl</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">. </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">rewrite</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> IH. </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">reflexivity</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Qed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>The same proof, as a recursive function</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fixpoint</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> add_0_r'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">+</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 0</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> O</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    =></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> eq_refl</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> S</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> f_equal</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> S</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (add_0_r' n')</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>This is  recurrence : the case  S n'  calls  add_0_r'  on the smaller  n' . Rocq accepts it as a proof because it type-checks.</p>
<p>Note: the congruence rule (cong) as a function</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">f_equal</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (A B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) (f </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> B) (x y </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> y </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> f x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> f y</span></span></code></pre>
</div><p>So  f_equal S (add_0_r' n')  has type  S (n' + 0) = S n' . The goal is  S n' + 0 = S n' , and by the definition of addition (ax₊₂)  S n + m  reduces to  S (n + m)  — so the two types are the same.</p>
`,"slide-32":`<p>Propositional logic</p>
<p>Natural deduction: sequents, rules, proof trees.
Intuitionistic vs. classical logic.
Rocq tactics are rules, applied backwards.</p>
<p>First-order logic</p>
<p>Predicates, terms, quantifiers, substitution.
Theories: equality and arithmetic.
Cases vs. recurrence vs. induction.</p>
<p>A proof is a tree of rule applications — and sometimes it looks just like a program. Next: functional programming in Rocq.</p>
`};export{s as default};
