const s={"slide-1":`<p>Foundations of Certified Programming Language and Compiler Design</p>
<h2 id="lecture-8-·-the-curry–howard-correspondence" tabindex="-1">Lecture 8 · The Curry–Howard Correspondence <a class="header-anchor" href="#lecture-8-·-the-curry–howard-correspondence" aria-label="Permalink to &quot;Lecture 8 · The Curry–Howard Correspondence&quot;">&ZeroWidthSpace;</a></h2>
`,"slide-2":"","slide-3":`<p>Lecture 1 built <em>proofs</em> as trees of inference rules; lectures 6 and 7 built <em>typing derivations</em> as trees of typing rules. Let's connect the two:</p>
<p><strong>Propositions are types …</strong> Propositional logic in NJ and the simply typed λ-calculus are the same system: a proposition is a type, a proof is a term.</p>
<p><strong>… and proofs compute.</strong> Simplifying a proof — <em>cut elimination</em> — is evaluating a term: β-reduction.</p>
<p>We have been writing proofs as programs all along: Rocq checks a proof by type checking it.</p>
`,"slide-4":`<p>Proofs in NJ and terms of the simply typed λ-calculus</p>
`,"slide-5":`<p>Typing in the simply typed λ-calculus</p>
<p>Implicational fragment of NJ</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">x : T ∈ Γ</span><span class="fc-rule-conclusion">Γ ⊢ x : T</span><span class="fc-rule-label">T-Var</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">Γ, T, Γ' ⊢ T</span><span class="fc-rule-label">(ax)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ, x : T1 ⊢ t2 : T2</span><span class="fc-rule-conclusion">Γ ⊢ λ x 1 . t2 : T1 → T2</span><span class="fc-rule-label">T-Abs</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ, T1 ⊢ T2</span><span class="fc-rule-conclusion">Γ ⊢ T1 ⇒ T2</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t1 : T11 → T12 Γ ⊢ t2 : T11</span><span class="fc-rule-conclusion">Γ ⊢ t1 t2 : T12</span><span class="fc-rule-label">T-App</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ T11 ⇒ T12 Γ ⊢ T11</span><span class="fc-rule-conclusion">Γ ⊢ T12</span><span class="fc-rule-label">(⇒E)</span></span></span></p>
<p>Erase the terms and read <span class="fc-math">→</span> as <span class="fc-math">⇒</span>: every typing rule becomes a rule of NJ.</p>
`,"slide-6":`<p>An NJ proof and a typing derivation with exactly the same shape:</p>
<p><strong>A proof in NJ</strong></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">A, B ⊢ A</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">A ⊢ B ⇒ A</span><span class="fc-rule-label">(⇒I)</span></span></span><span class="fc-rule-conclusion">⊢ A ⇒ B ⇒ A</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><strong>A typing derivation</strong></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">a : A, b : B ⊢ a : A</span><span class="fc-rule-label">T-Var</span></span></span><span class="fc-rule-conclusion">a : A ⊢ λ b . a : B → A</span><span class="fc-rule-label">T-Abs</span></span></span><span class="fc-rule-conclusion">⊢ λ a . λ b . a : A → B → A</span><span class="fc-rule-label">T-Abs</span></span></span></p>
<p>A typing derivation is a proof, annotated with terms.</p>
<p>Each kind of term has exactly one typing rule, so the term alone determines the derivation: <span class="fc-math">λ a . λ b . a</span> is the proof, written compactly.</p>
<blockquote>
<h2 id="different-proofs-different-terms" tabindex="-1">Different proofs, different terms <a class="header-anchor" href="#different-proofs-different-terms" aria-label="Permalink to &quot;Different proofs, different terms&quot;">&ZeroWidthSpace;</a></h2>
<p>Consider <span class="fc-math">⊢ A ⇒ A ⇒ A</span> it has two proofs, either
<span class="fc-math">λ a . λ b . a</span> or <span class="fc-math">λ a . λ b . b</span>.</p>
</blockquote>
`,"slide-7":`<blockquote>
<h1 id="theorem-curry–howard-correspondence" tabindex="-1">Theorem (Curry–Howard correspondence) <a class="header-anchor" href="#theorem-curry–howard-correspondence" aria-label="Permalink to &quot;Theorem (Curry–Howard correspondence)&quot;">&ZeroWidthSpace;</a></h1>
<p>Given a context <span class="fc-math">Γ</span> and a type <span class="fc-math">T</span>, term erasure is a one-to-one correspondence between the λ-terms of type <span class="fc-math">T</span> in context <span class="fc-math">Γ</span>, that is <span class="fc-math">Γ ⊢ t : T</span>, and the proofs of <span class="fc-math">Γ ⊢ T</span> in the implicational fragment of NJ.</p>
</blockquote>
<p><strong>Proposition <span class="fc-math">T</span> is provable</strong>
⟺ type <span class="fc-math">T</span> is <em>inhabited</em>: some term has type <span class="fc-math">T</span>.</p>
<p><strong>Proof checking</strong>
⟺ type checking.</p>
<p>The foundation of proof assistants such as Rocq and Lean, and of dependently typed languages such as Agda.</p>
`,"slide-8":`<p><strong>Every proof is the erasure of a term</strong> (surjective). By induction on the proof <span class="fc-math">π</span>, build a term from its last rule:</p>
<table tabindex="0">
<thead>
<tr>
<th style="text-align:left">last rule of <span class="fc-math">π</span></th>
<th style="text-align:left">term</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:left"><span class="fc-math">(ax)</span> on <span class="fc-math">T</span> in <span class="fc-math">Γ</span></td>
<td style="text-align:left">a variable <span class="fc-math">x</span>, with <span class="fc-math">x : T</span> in <span class="fc-math">Γ</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">(⇒I)</span> from <span class="fc-math">π1</span></td>
<td style="text-align:left"><span class="fc-math">λ x 1 . t2</span>, with <span class="fc-math">t2</span> from <span class="fc-math">π1</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">(⇒E)</span> from <span class="fc-math">π1</span>, <span class="fc-math">π2</span></td>
<td style="text-align:left"><span class="fc-math">t1 t2</span>, with <span class="fc-math">ti</span> from <span class="fc-math">πi</span></td>
</tr>
</tbody>
</table>
<p><strong>No two terms share a proof</strong> (injective).</p>
<ol>
<li>One typing rule per syntactic form, and <em>uniqueness of types</em>: a typed term has exactly one typing derivation.</li>
<li>Erasing it gives a proof of <span class="fc-math">Γ ⊢ T</span> of the same shape — the term can be read back from it: the axioms tell which variable.</li>
</ol>
<p>Typable λ-terms are proof witnesses.</p>
`,"slide-9":`<blockquote>
<h2 id="_1934-·-haskell-curry-mathematician" tabindex="-1">1934 · Haskell Curry, mathematician <a class="header-anchor" href="#_1934-·-haskell-curry-mathematician" aria-label="Permalink to &quot;1934 · Haskell Curry, mathematician&quot;">&ZeroWidthSpace;</a></h2>
<p>The types of functions (combinators) are the propositions of the implicational fragment of logic.</p>
<p><strong>1958 · Curry and Feys:</strong> not only propositions and types — also proofs and terms correspond.</p>
</blockquote>
<blockquote>
<h2 id="_1969-·-william-a-howard-logician" tabindex="-1">1969 · William A. Howard, logician <a class="header-anchor" href="#_1969-·-william-a-howard-logician" aria-label="Permalink to &quot;1969 · William A. Howard, logician&quot;">&ZeroWidthSpace;</a></h2>
<p>The correspondence extends to the other connectives of NJ: <span class="fc-math">∧</span>, <span class="fc-math">∨</span>, <span class="fc-math">⊤</span>, <span class="fc-math">⊥</span> — products, sums and <span class="fc-math">Unit</span>.</p>
<p><strong>Proof simplification corresponds to term evaluation!</strong></p>
<p>And it extends to the quantifiers.</p>
</blockquote>
<p>Next: what does it mean to <em>simplify</em> a proof?</p>
<p>Source: Philip Wadler. <em>Propositions as Types.</em> Communications of the ACM 58(12), 2015.</p>
`,"slide-10":`<p>Pairs and sums (lecture 6)</p>
<p>NJ</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t1 : T1 Γ ⊢ t2 : T2</span><span class="fc-rule-conclusion">Γ ⊢ t1 , t2 : T1 × T2</span><span class="fc-rule-label">T-Pair</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ T1 Γ ⊢ T2</span><span class="fc-rule-conclusion">Γ ⊢ T1 ∧ T2</span><span class="fc-rule-label">(∧I)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t1 : T11 × T12</span><span class="fc-rule-conclusion">Γ ⊢ t1 .1 : T11</span><span class="fc-rule-label">T-Proj1</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ T11 ∧ T12</span><span class="fc-rule-conclusion">Γ ⊢ T11</span><span class="fc-rule-label">(∧El)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t1 : T1</span><span class="fc-rule-conclusion">Γ ⊢ inl t1 : T1 + T2</span><span class="fc-rule-label">T-Inl</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ T1</span><span class="fc-rule-conclusion">Γ ⊢ T1 ∨ T2</span><span class="fc-rule-label">(∨Il)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t0 : T1 + T2 Γ, x1 : T1 ⊢ t1 : T Γ, x2 : T2 ⊢ t2 : T</span><span class="fc-rule-conclusion">Γ ⊢ case t0 of inl x1 ⇒ t1 | inr x2 ⇒ t2 : T</span><span class="fc-rule-label">T-Case</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ T1 ∨ T2 Γ, T1 ⊢ T Γ, T2 ⊢ T</span><span class="fc-rule-conclusion">Γ ⊢ T</span><span class="fc-rule-label">(∨E)</span></span></span></p>
<p>T-Proj2 and T-Inr likewise. <span class="fc-math">×</span> is <span class="fc-math">∧</span>, <span class="fc-math">+</span> is <span class="fc-math">∨</span>: a pair proves both, an injection proves one of them.</p>
`,"slide-11":`<p>Cut elimination and β-reduction</p>
`,"slide-12":`<p>Proofs sometimes perform “useless” work: they take a <em>detour</em>.</p>
<p><span class="fc-math fc-display">(∧El) (∧I)<span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label"></span></span>Γ ⊢ A1 ∧ A2 Γ ⊢ A1</span></p>
<p>Prove <span class="fc-math">A2</span> — only to throw it away.</p>
<p><span class="fc-math fc-display">(⇒E) (⇒I)<span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ, A1 ⊢ A2</span><span class="fc-rule-label"></span></span>Γ ⊢ A1 ⇒ A2<span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label"></span></span>Γ ⊢ A2</span></p>
<p>Prove a general implication — only to use it once.</p>
<p>We want a procedure that transforms a proof into one <em>without detours</em>.
In some sense, such a procedure executes the proof.</p>
`,"slide-13":`<blockquote>
<h1 id="definition-cut" tabindex="-1">Definition (cut) <a class="header-anchor" href="#definition-cut" aria-label="Permalink to &quot;Definition (cut)&quot;">&ZeroWidthSpace;</a></h1>
<p>A <em>cut</em> is an elimination rule whose principal (leftmost) premise is proven by an introduction rule of the same connective.</p>
</blockquote>
<p><span class="fc-math fc-display">(∧El) (∧I)<span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label"></span></span>Γ ⊢ A1 ∧ A2 Γ ⊢ A1</span></p>
<p><span class="fc-math fc-display">(⇒E) (⇒I)<span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ, A1 ⊢ A2</span><span class="fc-rule-label"></span></span>Γ ⊢ A1 ⇒ A2<span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label"></span></span>Γ ⊢ A2</span></p>
<p>In general, a cut is the use of a lemma inside another proof.</p>
<blockquote>
<h2 id="lemmas-are-good" tabindex="-1">Lemmas are good <a class="header-anchor" href="#lemmas-are-good" aria-label="Permalink to &quot;Lemmas are good&quot;">&ZeroWidthSpace;</a></h2>
<p>They make proofs modular and foster reuse.</p>
</blockquote>
<blockquote>
<h2 id="lemmas-are-general" tabindex="-1">Lemmas are general <a class="header-anchor" href="#lemmas-are-general" aria-label="Permalink to &quot;Lemmas are general&quot;">&ZeroWidthSpace;</a></h2>
<p>Often more general than what we are actually trying to prove.</p>
</blockquote>
<p>We want a transformation that <em>removes</em> cuts.</p>
`,"slide-14":`<p><strong>Proof substitution</strong> replaces the axioms that use a hypothesis with a proof of it.</p>
<p><span class="fc-math fc-display">π =<span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">Γ, A, B ⊢ A</span><span class="fc-rule-label">(ax)</span></span><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">Γ, A, B ⊢ A</span><span class="fc-rule-label">(ax)</span></span></span><span class="fc-rule-conclusion">Γ, A, B ⊢ A ∧ A</span><span class="fc-rule-label">(∧I)</span></span></span><span class="fc-rule-conclusion">Γ, A ⊢ B ⇒ A ∧ A</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p><span class="fc-math fc-display">π' =<span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">Γ ⊢ A</span><span class="fc-rule-label"></span></span></span></p>
<p>substitute <span class="fc-math">π'</span> for <span class="fc-math">A</span>
⟶</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ, B ⊢ A</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ, B ⊢ A</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ, B ⊢ A ∧ A</span><span class="fc-rule-label">(∧I)</span></span></span><span class="fc-rule-conclusion">Γ ⊢ B ⇒ A ∧ A</span><span class="fc-rule-label">(⇒I)</span></span></span></p>
<p>The hypothesis <span class="fc-math">A</span> leaves the context.</p>
`,"slide-15":`<blockquote>
<h1 id="proposition-proof-substitution" tabindex="-1">Proposition (proof substitution) <a class="header-anchor" href="#proposition-proof-substitution" aria-label="Permalink to &quot;Proposition (proof substitution)&quot;">&ZeroWidthSpace;</a></h1>
<p>Given provable sequents
<span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ, A, Γ' ⊢ B</span><span class="fc-rule-label"></span></span>and<span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ A</span><span class="fc-rule-label"></span></span></span>
the sequent <span class="fc-math">Γ, Γ' ⊢ B</span> is provable by
<span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">π[A π']</span><span class="fc-rule-conclusion">Γ, Γ' ⊢ B</span><span class="fc-rule-label"></span></span></span></p>
</blockquote>
<p><em>Proof</em> by induction on <span class="fc-math">π</span>.</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ A Γ, A, Γ' ⊢ B</span><span class="fc-rule-conclusion">Γ, Γ' ⊢ B</span><span class="fc-rule-label">(cut)</span></span></span></p>
<p>Proof substitution makes the rule <span class="fc-math">(cut)</span> <em>admissible</em>: whatever we prove with it, we can prove without it.</p>
`,"slide-16":`<blockquote>
<h1 id="definition" tabindex="-1">Definition <a class="header-anchor" href="#definition" aria-label="Permalink to &quot;Definition&quot;">&ZeroWidthSpace;</a></h1>
<p>A logic system has the <em>cut elimination</em> property if every provable formula has a cut-free proof.</p>
</blockquote>
<p>We want more than to know that a cut-free proof exists: we want a <em>procedure</em> that transforms any proof into a cut-free one — by rewriting each cut into a proof without it.</p>
<blockquote>
<h2 id="gentzen-s-hauptsatz" tabindex="-1">Gentzen's <em>Hauptsatz</em> <a class="header-anchor" href="#gentzen-s-hauptsatz" aria-label="Permalink to &quot;Gentzen's *Hauptsatz*&quot;">&ZeroWidthSpace;</a></h2>
<p>First introduced by Gerhard Gentzen (1935), for the sequent calculus — the “main theorem” of proof theory. For natural deduction, Dag Prawitz (1965) showed that every proof can be <em>normalized</em>.</p>
</blockquote>
`,"slide-17":`<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ, A1 ⊢ A2</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ A1 ⇒ A2</span><span class="fc-rule-label">(⇒I)</span></span><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label">(⇒E)</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">π[A1 π']</span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label"></span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ A1 ∧ A2</span><span class="fc-rule-label">(∧I)</span></span></span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label">(∧El)</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label"></span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ A1 ∧ A2</span><span class="fc-rule-label">(∧I)</span></span></span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label">(∧Er)</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label"></span></span></span></p>
`,"slide-18":`<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ ⊢ A1</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ A1 ∨ A2</span><span class="fc-rule-label">(∨Il)</span></span><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ, A1 ⊢ A3</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">π''</span><span class="fc-rule-conclusion">Γ, A2 ⊢ A3</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ A3</span><span class="fc-rule-label">(∨E)</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">π'[A1 π]</span><span class="fc-rule-conclusion">Γ ⊢ A3</span><span class="fc-rule-label"></span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ ⊢ A2</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ A1 ∨ A2</span><span class="fc-rule-label">(∨Ir)</span></span><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ, A1 ⊢ A3</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">π''</span><span class="fc-rule-conclusion">Γ, A2 ⊢ A3</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ A3</span><span class="fc-rule-label">(∨E)</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">π''[A2 π]</span><span class="fc-rule-conclusion">Γ ⊢ A3</span><span class="fc-rule-label"></span></span></span></p>
<p>Each rule removes one cut — but substitution may <em>copy</em> <span class="fc-math">π</span> and with it new cuts.  That cut elimination terminates nevertheless is the hard part of the <em>Hauptsatz</em>.</p>
`,"slide-19":`<blockquote>
<h1 id="proposition-proof-substitution" tabindex="-1">Proposition (proof substitution) <a class="header-anchor" href="#proposition-proof-substitution" aria-label="Permalink to &quot;Proposition (proof substitution)&quot;">&ZeroWidthSpace;</a></h1>
<p>If <span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ, S, Γ' ⊢ T</span><span class="fc-rule-label"></span></span></span> and <span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ S</span><span class="fc-rule-label"></span></span></span>, then <span class="fc-math">Γ, Γ' ⊢ T</span> is provable by <span class="fc-math">π[S π']</span>.</p>
</blockquote>
<blockquote>
<h1 id="lemma-substitution-lecture-6" tabindex="-1">Lemma (substitution, lecture 6) <a class="header-anchor" href="#lemma-substitution-lecture-6" aria-label="Permalink to &quot;Lemma (substitution, lecture 6)&quot;">&ZeroWidthSpace;</a></h1>
<p>If <span class="fc-math">Γ, x : S ⊢ t : T</span> and <span class="fc-math">Γ ⊢ s : S</span>, then <span class="fc-math">Γ ⊢ [x ↦ s] t : T</span>.</p>
</blockquote>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">Γ, S ⊢ T Γ ⊢ S</span><span class="fc-rule-conclusion">Γ ⊢ T</span><span class="fc-rule-label">(cut)</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">Γ, x : S ⊢ t : T Γ ⊢ s : S</span><span class="fc-rule-conclusion">Γ ⊢ [x ↦ s] t : T</span><span class="fc-rule-label"></span></span></span></p>
<p>The substitution lemma is the proof substitution, <em>annotated with terms</em>: erase them, and the two coincide.</p>
`,"slide-20":`<p>Cut elimination</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ, S ⊢ T</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ S ⇒ T</span><span class="fc-rule-label">(⇒I)</span></span><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ ⊢ S</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ T</span><span class="fc-rule-label">(⇒E)</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">π[S π']</span><span class="fc-rule-conclusion">Γ ⊢ T</span><span class="fc-rule-label"></span></span></span></p>
<p>β-reduction</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">Γ, x : S ⊢ t : T</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ λ x . t : S → T</span><span class="fc-rule-label">T-Abs</span></span><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">Γ ⊢ s : S</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ ( λ x . t) s : T</span><span class="fc-rule-label">T-App</span></span></span></p>
<p>⟶</p>
<p><span class="fc-math fc-display">Γ ⊢ [x ↦ s] t : T</span></p>
<p>A cut is a <em>redex</em> <span class="fc-math">( λ x . t) s</span>: the proof introduces a function only to apply it at once.
Eliminating the cut substitutes the proof <span class="fc-math">π'</span> — reducing the redex substitutes the term <span class="fc-math">s</span>.</p>
<blockquote>
<h2 id="preservation" tabindex="-1">Preservation <a class="header-anchor" href="#preservation" aria-label="Permalink to &quot;Preservation&quot;">&ZeroWidthSpace;</a></h2>
<p>Eliminating a cut keeps the proven proposition: reduction preserves types.</p>
</blockquote>
<blockquote>
<h2 id="normalization" tabindex="-1">Normalization <a class="header-anchor" href="#normalization" aria-label="Permalink to &quot;Normalization&quot;">&ZeroWidthSpace;</a></h2>
<p>Every proof has a cut-free proof: well-typed terms have a normal form (full β-reduction, also under <span class="fc-math">λ</span>).</p>
</blockquote>
`,"slide-21":`<blockquote>
<h1 id="check" tabindex="-1">Check <a class="header-anchor" href="#check" aria-label="Permalink to &quot;Check&quot;">&ZeroWidthSpace;</a></h1>
<p>The cut elimination rules for <span class="fc-math">∧</span> and <span class="fc-math">∨</span> are evaluation rules of lecture 6. Which ones?</p>
</blockquote>
<table tabindex="0">
<thead>
<tr>
<th style="text-align:left">cut</th>
<th style="text-align:left">⇝</th>
<th style="text-align:left">evaluation rule</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:left"><span class="fc-math">(∧El)</span> after <span class="fc-math">(∧I)</span></td>
<td style="text-align:left"><span class="fc-math">π</span></td>
<td style="text-align:left">E-PairBeta1: <span class="fc-math">v1 , v2 .1 ⟶ v1</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">(∧Er)</span> after <span class="fc-math">(∧I)</span></td>
<td style="text-align:left"><span class="fc-math">π'</span></td>
<td style="text-align:left">E-PairBeta2: <span class="fc-math">v1 , v2 .2 ⟶ v2</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">(∨E)</span> after <span class="fc-math">(∨Il)</span></td>
<td style="text-align:left"><span class="fc-math">π'[A1 π]</span></td>
<td style="text-align:left">E-CaseInl: <span class="fc-math">case ( inl v0) of inl x1 ⇒ t1</td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">(∨E)</span> after <span class="fc-math">(∨Ir)</span></td>
<td style="text-align:left"><span class="fc-math">π''[A2 π]</span></td>
<td style="text-align:left">E-CaseInr: <span class="fc-math">case ( inr v0) of …</td>
</tr>
</tbody>
</table>
<p><span class="fc-math">∧</span> is the product type <span class="fc-math">×</span>, <span class="fc-math">∨</span> the sum type <span class="fc-math">+</span>: a proof of <span class="fc-math">A1 ∨ A2</span> is a <em>tagged</em> proof of one of them.</p>
`,"slide-22":`<p>Polymorphism and quantified propositions</p>
`,"slide-23":`<p>Typing (lecture 7)</p>
<p>Logic</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ, X ⊢ t2 : P2</span><span class="fc-rule-conclusion">Γ ⊢ λ X . t2 : ∀ X . P2</span><span class="fc-rule-label">T-TAbs</span></span></span></p>
<p>⟼</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ, X ⊢ P2</span><span class="fc-rule-conclusion">Γ ⊢ ∀ X. P2</span><span class="fc-rule-label">(∀I)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t1 : ∀ X . P12</span><span class="fc-rule-conclusion">Γ ⊢ t1 [ T2 ] : [X ↦ T2] P12</span><span class="fc-rule-label">T-TApp</span></span></span></p>
<p>⟼</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ ∀ X. P12</span><span class="fc-rule-conclusion">Γ ⊢ [X ↦ T2] P12</span><span class="fc-rule-label">(∀E)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t2 : [X ↦ U] T2</span><span class="fc-rule-conclusion">Γ ⊢ * U , t2 as ∃ X , T2 : ∃ X , T2</span><span class="fc-rule-label">T-Pack</span></span></span></p>
<p>⟼</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ [X ↦ U] T2</span><span class="fc-rule-conclusion">Γ ⊢ ∃ X. T2</span><span class="fc-rule-label">(∃I)</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t1 : ∃ X , T12 Γ, X, x : T12 ⊢ t2 : T2</span><span class="fc-rule-conclusion">Γ ⊢ let X , x = t1 in t2 : T2</span><span class="fc-rule-label">T-Unpack</span></span></span></p>
<p>⟼</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ ∃ X. T12 Γ, X, T12 ⊢ T2</span><span class="fc-rule-conclusion">Γ ⊢ T2</span><span class="fc-rule-label">(∃E)</span></span></span></p>
<blockquote>
<h2 id="which-logic" tabindex="-1">Which logic? <a class="header-anchor" href="#which-logic" aria-label="Permalink to &quot;Which logic?&quot;">&ZeroWidthSpace;</a></h2>
<p><span class="fc-math">∀ X</span> ranges over <em>types</em>, that is over <em>propositions</em>: polymorphism corresponds to <em>second-order</em> propositional logic. The <span class="fc-math">∀ x</span> of first-order logic ranges over <em>terms</em> — it needs types that depend on terms: dependent types (lecture 10).</p>
</blockquote>
`,"slide-24":`<p>Cut elimination</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ, X ⊢ P12</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ ∀ X. P12</span><span class="fc-rule-label">(∀I)</span></span></span><span class="fc-rule-conclusion">Γ ⊢ [X ↦ T2] P12</span><span class="fc-rule-label">(∀E)</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">π[X T2]</span><span class="fc-rule-conclusion">Γ ⊢ [X ↦ T2] P12</span><span class="fc-rule-label"></span></span></span></p>
<p>Corresponding rule  E-TAppTAbs</p>
<p><span class="fc-math">( λ X . t12) [ T2 ]</span></p>
<p>⟶</p>
<p><span class="fc-math">[X ↦ T2] t12</span></p>
<p>Cut elimination</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">π</span><span class="fc-rule-conclusion">Γ ⊢ [X ↦ U] T12</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ ∃ X. T12</span><span class="fc-rule-label">(∃I)</span></span><span class="fc-rule"><span class="fc-rule-premises">π'</span><span class="fc-rule-conclusion">Γ, X, T12 ⊢ T2</span><span class="fc-rule-label"></span></span></span><span class="fc-rule-conclusion">Γ ⊢ T2</span><span class="fc-rule-label">(∃E)</span></span></span></p>
<p>⇝</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">π'[X U][T12 π]</span><span class="fc-rule-conclusion">Γ ⊢ T2</span><span class="fc-rule-label"></span></span></span></p>
<p>Corresponding rule  E-UnpackPack</p>
<p><span class="fc-math">let X , x = ( * U , v12 as T1) in t2</span></p>
<p>⟶</p>
<p><span class="fc-math">[X ↦ U] [x ↦ v12] t2</span></p>
<p>Instantiating a <span class="fc-math">∀</span>-lemma is type application; using an <span class="fc-math">∃</span>-proof is unpacking: the cuts are again the redexes.</p>
`,"slide-25":`<table tabindex="0">
<thead>
<tr>
<th style="text-align:left">Logic</th>
<th style="text-align:left">Programming languages</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:left">proposition</td>
<td style="text-align:left">type</td>
</tr>
<tr>
<td style="text-align:left">proposition <span class="fc-math">P ⇒ Q</span></td>
<td style="text-align:left">function type <span class="fc-math">P → Q</span></td>
</tr>
<tr>
<td style="text-align:left">proof of proposition <span class="fc-math">P</span></td>
<td style="text-align:left">term <span class="fc-math">t</span> of type <span class="fc-math">P</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">P</span> is provable</td>
<td style="text-align:left">type <span class="fc-math">P</span> is inhabited</td>
</tr>
<tr>
<td style="text-align:left">cut elimination</td>
<td style="text-align:left">β-reduction</td>
</tr>
<tr>
<td style="text-align:left">cut-free proof</td>
<td style="text-align:left">term in normal form</td>
</tr>
</tbody>
</table>
<table tabindex="0">
<thead>
<tr>
<th style="text-align:left">Logic</th>
<th style="text-align:left">Programming languages</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:left"><span class="fc-math">P ∧ Q</span></td>
<td style="text-align:left">product type <span class="fc-math">P × Q</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">P ∨ Q</span></td>
<td style="text-align:left">sum type <span class="fc-math">P + Q</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">⊤</span></td>
<td style="text-align:left"><span class="fc-math">Unit</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">⊥</span></td>
<td style="text-align:left">the empty type: no values</td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">∀ X. P</span></td>
<td style="text-align:left">universal type <span class="fc-math">∀ X . P</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">∃ X. P</span></td>
<td style="text-align:left">existential type <span class="fc-math">∃ X , P</span></td>
</tr>
</tbody>
</table>
<p><span class="fc-math">⊥</span> has no proof, it is the empty type with no term: it is <em>uninhabited</em>. With general recursion, a diverging term would have every type — even the empty one. A consistent logic needs a terminating language: Rocq checks that recursion terminates.</p>
`,"slide-26":`<p>Proofs are programs — checked by the type checker</p>
`,"slide-27":`<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Theorem</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> k_tactics</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Proof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  intros</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A B a b.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  exact</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> a.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Qed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Print</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> k_tactics.</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* k_tactics = fun (A B : Prop) (a : A) (_ : B) => a</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">     : forall A B : Prop, A -> B -> A *)</span></span></code></pre>
</div><div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> k_term</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A B a b </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> a.</span></span></code></pre>
</div><p>Tactics are a convenient way to <em>build</em> a term, step by step: <code>intros</code> writes a <code>fun</code>, <code>exact</code> fills in a term. <code>Qed</code> hands the finished term to the type checker.</p>
<p><span class="fc-math">λ A . λ B . λ a . λ b . a : ∀ A . ∀ B . A → B → A</span>
our first example — abstracted over the propositions <span class="fc-math">A</span> and <span class="fc-math">B</span></p>
`,"slide-28":`<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> and</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (A B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> conj </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A /\\ B.          </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* pair *)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> or</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (A B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> or_introl </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A \\/ B           </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* inl *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> or_intror </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A \\/ B.          </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* inr *)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> True</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> I.         </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* unit *)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> False</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> .         </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* empty *)</span></span></code></pre>
</div><p>Compare <code>prod</code> and <code>sum</code> of lecture 2: the same definitions, in <code>Prop</code> instead of <code>Type</code>.</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> and_comm_term</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> P Q </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, P /\\ Q </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Q /\\ P </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> P Q H </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> H </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> conj p q </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> conj q p</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> or_comm_term</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> P Q </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, P \\/ Q </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Q \\/ P </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> P Q H </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> H </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> or_introl p </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> or_intror p</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> or_intror q </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> or_introl q</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> false_elim</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> P </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">False</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> -></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> P </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> P f </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> f </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* no cases *)</span></span></code></pre>
</div><p>Introduction rules are constructors, elimination rules are <code>match</code>: <span class="fc-math">(⊥E)</span> is a match without cases.</p>
`,"slide-29":`<blockquote>
<h1 id="check" tabindex="-1">Check <a class="header-anchor" href="#check" aria-label="Permalink to &quot;Check&quot;">&ZeroWidthSpace;</a></h1>
<p>Prove these propositions by writing a term — no tactics:</p>
<ol>
<li><code>forall A B C : Prop, (A -&gt; B) -&gt; (B -&gt; C) -&gt; A -&gt; C</code></li>
<li><code>forall (X : Type) (P Q : X -&gt; Prop), (exists x, P x) -&gt; (forall x, P x -&gt; Q x) -&gt; exists x, Q x</code></li>
</ol>
</blockquote>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> imp_trans</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A B C </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> B) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> C) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> C </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  _</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> imp_trans</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A B C </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> B) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> C) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> C </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A B C f g a </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> g (f a).                     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* function composition *)</span></span></code></pre>
</div><div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ex_imp_ex</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) (P Q </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">exists</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x, P x) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x, P x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Q x) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> exists</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x, Q x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  _</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ex_imp_ex</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) (P Q </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">exists</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x, P x) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x, P x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Q x) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> exists</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x, Q x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X P Q H f </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> H </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">                                  (* unpack *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ex_intro </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">_</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x px </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ex_intro </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">_</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x (f x px)    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* pack *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>A proof of <code>exists x, P x</code> is a package of a witness <code>x</code> and a proof of <code>P x</code> — the existential type of lecture 7, with a <em>term</em> as witness.</p>
`,"slide-30":`<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> detour</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> B </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A B a b </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> conj ((</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x) a) b </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">   (* ∧I, then ∧E *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> conj x </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">_</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Eval</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> cbv </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">in</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> detour.</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* = fun (A B : Prop) (a : A) (_ : B) => a</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">     : forall A B : Prop, A -> B -> A *)</span></span></code></pre>
</div><p>Evaluation removes both cuts — the <span class="fc-math">∧</span>-detour and the redex <code>(fun x : A =&gt; x) a</code> — and leaves the cut-free proof <code>k_term</code>.</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Example</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> detour_is_k</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> detour </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> k_term.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Proof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">. </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">reflexivity</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">. </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Qed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>Rocq compares proofs <em>up to evaluation</em>: two proofs with the same normal form are equal.</p>
`,"slide-31":`<blockquote>
<h1 id="definition-trusted-computing-base-tcb" tabindex="-1">Definition (trusted computing base, TCB) <a class="header-anchor" href="#definition-trusted-computing-base-tcb" aria-label="Permalink to &quot;Definition (trusted computing base, TCB)&quot;">&ZeroWidthSpace;</a></h1>
<p>The hardware and software components that a system relies on to compute correctly — according to its specification. A bug in the TCB can compromise the whole system.</p>
</blockquote>
<p>Current approaches <em>minimize</em> the TCB: less complexity, fewer bugs — and a TCB small enough to be formally verified.</p>
<blockquote>
<h2 id="what-remains" tabindex="-1">What remains <a class="header-anchor" href="#what-remains" aria-label="Permalink to &quot;What remains&quot;">&ZeroWidthSpace;</a></h2>
<p>Verify all of the system, and one component stays trusted: the proof checker. With propositions as types and proofs as programs, that is the <em>type checker</em>.</p>
</blockquote>
<blockquote>
<h2 id="small-and-simple" tabindex="-1">Small and simple <a class="header-anchor" href="#small-and-simple" aria-label="Permalink to &quot;Small and simple&quot;">&ZeroWidthSpace;</a></h2>
<p>Check the argument types of applications, that <code>match</code> is exhaustive, that recursion terminates. <em>Checking</em> a given proof term is decidable — unlike type <em>inference</em> for the rich types of proof assistants.</p>
</blockquote>
`,"slide-32":`<p><strong>Propositions as types</strong></p>
<p>Erase the terms of a typing derivation, and a proof in NJ remains: a one-to-one correspondence.</p>
<p><span class="fc-math">∧</span>, <span class="fc-math">∨</span>, <span class="fc-math">⊤</span>, <span class="fc-math">⊥</span> are products, sums, <span class="fc-math">Unit</span> and the empty type; the quantifiers are polymorphic types.</p>
<p><strong>Proofs as programs</strong></p>
<p>A cut — introduce, then eliminate at once — is a redex; cut elimination is β-reduction.</p>
<p>In Rocq, a tactic proof builds a term, and the type checker checks it.</p>
<p>From now on, our programs are proofs and their types are theorems.</p>
<p>Next: higher-order types — types that take types.</p>
`};export{s as default};
