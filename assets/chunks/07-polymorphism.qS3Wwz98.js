const s={"slide-1":`<p>Foundations of Certified Programming Language and Compiler Design</p>
<h2 id="lecture-7-·-polymorphism" tabindex="-1">Lecture 7 · Polymorphism <a class="header-anchor" href="#lecture-7-·-polymorphism" aria-label="Permalink to &quot;Lecture 7 · Polymorphism&quot;">&ZeroWidthSpace;</a></h2>
`,"slide-2":"","slide-3":`<p>In the simply typed λ-calculus, a function has exactly <em>one</em> type:</p>
<p><span class="fc-math fc-display">idNat λ x : Nat . x idBool λ x : Bool . x idNatNat λ x : Nat → Nat . x …</span></p>
<p>The same body, written, checked and maintained once per type.</p>
<p><strong>Increase re-usability …</strong> with one definition for all types: the type becomes a <em>parameter</em>.</p>
<p><span class="fc-math fc-display">id λ X . λ x : X . x : ∀ X . X → X</span></p>
<p><strong>… by polymorphic abstractions.</strong> Abstract over a type, and instantiate it where the function is used:</p>
<p><span class="fc-math fc-display">id [ Nat ] : Nat → Nat</span></p>
`,"slide-4":`<p>Placeholders for types — substituted and instantiated</p>
`,"slide-5":`<p>Lecture 6: an <em>uninterpreted base type</em> <span class="fc-math">A</span> has no values and no operations — a placeholder for some type we do not care about.</p>
<p><span class="fc-math fc-display">λ x : A . x : A → A</span></p>
<p>This term works for <em>any</em> <span class="fc-math">A</span>. From now on, we treat base types as <strong>type variables</strong> <span class="fc-math">X, Y, …</span> that can be <em>substituted</em> and <em>instantiated</em>:</p>
<p><span class="fc-math fc-display">T ::= … types:<br>| X type variable</span></p>
<p><span class="fc-math fc-display">λ x : X . x : X → X [X ↦ Nat ] ⇝ λ x : Nat . x : Nat → Nat<br>[X ↦ Bool ] ⇝ λ x : Bool . x : Bool → Bool</span></p>
`,"slide-6":`<blockquote>
<h1 id="definition-type-substitution" tabindex="-1">Definition (type substitution) <a class="header-anchor" href="#definition-type-substitution" aria-label="Permalink to &quot;Definition (type substitution)&quot;">&ZeroWidthSpace;</a></h1>
<p>A <em>type substitution</em> <span class="fc-math">σ</span> is a finite mapping from type variables to types, e.g.
<span class="fc-math">σ [X ↦ Nat , Y ↦ Bool ]</span>.</p>
<p>Applying <span class="fc-math">σ</span> to a type <span class="fc-math">T</span> gives its <em>instance</em> <span class="fc-math">σ T</span>:
<span class="fc-math fc-display">σ(X) = T if (X ↦ T) ∈ σ<br>σ(X) = X if X ∉ dom(σ)<br>σ( Nat ) = Nat<br>σ(T1 → T2) = σ T1 → σ T2</span></p>
<p>For <span class="fc-math">σ [X ↦ U]</span> we also write <span class="fc-math">[X ↦ U] T</span>.</p>
</blockquote>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* [X ↦ U] T *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fixpoint</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> tsubst</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X U T </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TVar Y      </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> String.eqb X Y </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">then</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> U </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">else</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Bool        </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Bool</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Arrow T1 T2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      Arrow (tsubst X U T1) (tsubst X U T2)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p><span class="fc-math">σ(X → Y → X) = Nat → Bool → Nat</span> — and <span class="fc-math">σ</span> applies to contexts <span class="fc-math">σΓ</span> and terms <span class="fc-math">σ t</span> through their annotations.</p>
`,"slide-7":`<p>What does it mean that a term <span class="fc-math">t</span> with type variables is well typed?</p>
<blockquote>
<h2 id="are-all-instances-well-typed" tabindex="-1">Are <em>all</em> instances well typed? <a class="header-anchor" href="#are-all-instances-well-typed" aria-label="Permalink to &quot;Are *all* instances well typed?&quot;">&ZeroWidthSpace;</a></h2>
<p><span class="fc-math fc-display">∀ σ. ∃ T. σΓ ⊢ σ t : T</span>
The type variables stay <em>abstract</em>:
<span class="fc-math fc-display">λ f : X → X . λ a : X . f (f a) : (X → X) → X → X</span>
Whatever <span class="fc-math">T</span> replaces <span class="fc-math">X</span>, the instance is well typed: the term can be used in many contexts.</p>
</blockquote>
<p>→ <strong>parametric polymorphism</strong> (this lecture)</p>
<blockquote>
<h2 id="is-some-instance-well-typed" tabindex="-1">Is <em>some</em> instance well typed? <a class="header-anchor" href="#is-some-instance-well-typed" aria-label="Permalink to &quot;Is *some* instance well typed?&quot;">&ZeroWidthSpace;</a></h2>
<p><span class="fc-math fc-display">∃ σ. ∃ T. σΓ ⊢ σ t : T</span>
<span class="fc-math">λ f : Y . λ a : X . f (f a)</span> is not typable as it is. But it is under
<span class="fc-math">[Y ↦ Nat → Nat , X ↦ Nat ]</span>,
and also under <span class="fc-math">[Y ↦ X → X]</span>: the <em>most general</em> instance.</p>
</blockquote>
<p>→ <strong>type reconstruction</strong> (type inference)</p>
`,"slide-8":`<blockquote>
<h2 id="parametric" tabindex="-1">Parametric <a class="header-anchor" href="#parametric" aria-label="Permalink to &quot;Parametric&quot;">&ZeroWidthSpace;</a></h2>
<p>One definition that generalizes over a type with a type variable, instantiated with concrete types. It contains <em>no</em> information about the concrete type: it behaves the same for all of them.</p>
<p><code>id : forall X, X -&gt; X</code></p>
</blockquote>
<p>The focus of this lecture.</p>
<blockquote>
<h2 id="ad-hoc" tabindex="-1">Ad hoc <a class="header-anchor" href="#ad-hoc" aria-label="Permalink to &quot;Ad hoc&quot;">&ZeroWidthSpace;</a></h2>
<p>One name with <em>different</em> implementations, each specialized for a concrete type: overloading.</p>
<p>Rocq's type classes, Haskell's type classes, interfaces, Rust's traits, <code>instanceof</code> in Java.</p>
</blockquote>
<blockquote>
<h2 id="subtype" tabindex="-1">Subtype <a class="header-anchor" href="#subtype" aria-label="Permalink to &quot;Subtype&quot;">&ZeroWidthSpace;</a></h2>
<p>One term with several types that <em>refine</em> its type or <em>forget</em> information about it.</p>
<p>Rocq's subset types <code>{n : nat | 0 &lt; n}</code>, LiquidHaskell's refinement types, inheritance in object-oriented languages.</p>
</blockquote>
`,"slide-9":`<p>Type schemes with explicit types</p>
`,"slide-10":`<p>Explicitly typed, as λ→: the programmer abstracts over types and instantiates them. New compared to λ→: the highlighted parts.</p>
<p><span class="fc-math fc-display">t ::= terms:<br>| x variable<br>| λ x : T . t abstraction<br>| t t application<br>| λ X . t type abstraction<br>| t [ T ] type application<br>v ::= values:<br>| λ x : T . t abstraction value<br>| λ X . t type abstraction value</span></p>
<p><span class="fc-math fc-display">T ::= monotypes:<br>| X type variable<br>| T → T type of functions<br>P ::= polytypes:<br>| T monotype<br>| ∀ X . P type scheme<br>Γ ::= contexts:<br>| ∅ empty context<br>| Γ, x : T term variable binding<br>| Γ, X type variable binding</span></p>
<p>A quantifier stands only at the top of a type: <span class="fc-math">∀ X . ∀ Y . X → Y → X</span>, but never <span class="fc-math">X → ∀ Y . Y</span>. The base types <span class="fc-math">Bool</span> and <span class="fc-math">Nat</span> stay as in lecture 6.</p>
`,"slide-11":`<table tabindex="0">
<thead>
<tr>
<th style="text-align:left">Term</th>
<th style="text-align:left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:left"><span class="fc-math">id λ X . λ x : X . x</span></td>
<td style="text-align:left"><span class="fc-math">∀ X . X → X</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">double λ X . λ f : X → X . λ a : X . f (f a)</span></td>
<td style="text-align:left"><span class="fc-math">∀ X . (X → X) → X → X</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">doubleNat double [ Nat ]</span></td>
<td style="text-align:left"><span class="fc-math">( Nat → Nat ) → Nat → Nat</span></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">doubleBool double [ Bool ]</span></td>
<td style="text-align:left"><span class="fc-math">( Bool → Bool ) → Bool → Bool</span></td>
</tr>
</tbody>
</table>
<p>One definition of <span class="fc-math">double</span>, as many instances as there are types.</p>
`,"slide-12":`<blockquote>
<h1 id="evaluation-t-⟶-t" tabindex="-1">Evaluation <span class="fc-math">t ⟶ t'</span> <a class="header-anchor" href="#evaluation-t-⟶-t" aria-label="Permalink to &quot;Evaluation &lt;span class=&quot;fc-math&quot;&gt;t ⟶ t'&lt;/span&gt;&quot;">&ZeroWidthSpace;</a></h1>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">t1 ⟶ t1'</span><span class="fc-rule-conclusion">t1 t2 ⟶ t1' t2</span><span class="fc-rule-label">E-App1</span></span><span class="fc-rule"><span class="fc-rule-premises">t2 ⟶ t2'</span><span class="fc-rule-conclusion">v1 t2 ⟶ v1 t2'</span><span class="fc-rule-label">E-App2</span></span><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">( λ x : T . t12) v2 ⟶ [x ↦ v2] t12</span><span class="fc-rule-label">E-AppAbs</span></span></span>
<span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">t1 ⟶ t1'</span><span class="fc-rule-conclusion">t1 [ T2 ] ⟶ t1' [ T2 ]</span><span class="fc-rule-label">E-TApp</span></span><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">( λ X . t12 ) [ T2 ] ⟶ [X ↦ T2] t12</span><span class="fc-rule-label">E-TAppTAbs</span></span></span></p>
</blockquote>
<blockquote>
<h1 id="typing-γ-⊢-t-p" tabindex="-1">Typing <span class="fc-math">Γ ⊢ t : P</span> <a class="header-anchor" href="#typing-γ-⊢-t-p" aria-label="Permalink to &quot;Typing &lt;span class=&quot;fc-math&quot;&gt;Γ ⊢ t : P&lt;/span&gt;&quot;">&ZeroWidthSpace;</a></h1>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">x : T ∈ Γ</span><span class="fc-rule-conclusion">Γ ⊢ x : T</span><span class="fc-rule-label">T-Var</span></span><span class="fc-rule"><span class="fc-rule-premises">Γ, x : T1 ⊢ t2 : T2</span><span class="fc-rule-conclusion">Γ ⊢ λ x : T1 . t2 : T1 → T2</span><span class="fc-rule-label">T-Abs</span></span><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t1 : T11 → T12 Γ ⊢ t2 : T11</span><span class="fc-rule-conclusion">Γ ⊢ t1 t2 : T12</span><span class="fc-rule-label">T-App</span></span></span>
<span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">Γ, X ⊢ t2 : P2</span><span class="fc-rule-conclusion">Γ ⊢ λ X . t2 : ∀ X . P2</span><span class="fc-rule-label">T-TAbs</span></span><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t1 : ∀ X . P12</span><span class="fc-rule-conclusion">Γ ⊢ t1 [ T2 ] : [X ↦ T2] P12</span><span class="fc-rule-label">T-TApp</span></span></span></p>
</blockquote>
<p>Type application is β-reduction one level up: E-TAppTAbs substitutes a <em>type</em> into the annotations of <span class="fc-math">t12</span>, T-TApp <em>instantiates</em> the type scheme.</p>
`,"slide-13":`<p><span class="fc-math">x : X ∈ X, x : X</span></p>
<p><span class="fc-math">X, x : X ⊢ x : ? U</span></p>
<p><span class="fc-math">X, x : X ⊢ x : X</span></p>
<p><span class="fc-math">X ⊢ λ x : X . x : ? P</span></p>
<p><span class="fc-math">X ⊢ λ x : X . x : X → ? U</span></p>
<p><span class="fc-math">X ⊢ λ x : X . x : X → X</span></p>
<p><span class="fc-math">⊢ λ X . λ x : X . x : ∀ X . ? P</span></p>
<p><span class="fc-math">⊢ λ X . λ x : X . x : ∀ X . X → ? U</span></p>
<p><span class="fc-math">⊢ λ X . λ x : X . x : ∀ X . X → X</span></p>
<p><span class="fc-math">⊢ ( λ X . λ x : X . x) [ Bool ] : ? T → Bool</span></p>
<p><span class="fc-math">⊢ ( λ X . λ x : X . x) [ Bool ] : -9mu [X ↦ Bool ] ? P -9mu ? ? T → Bool ? T → Bool</span></p>
<p><span class="fc-math">⊢ ( λ X . λ x : X . x) [ Bool ] : -9mu [X ↦ Bool ] (X → ? U ) -9mu ? ? T → Bool ? T → Bool</span></p>
<p><span class="fc-math">⊢ ( λ X . λ x : X . x) [ Bool ] : -9mu [X ↦ Bool ] (X → X) -9mu Bool → Bool Bool → Bool</span></p>
<p><span class="fc-math">⊢ true : ? T</span></p>
<p><span class="fc-math">⊢ true : Bool</span></p>
<p><span class="fc-math">⊢ ( λ X . λ x : X . x) [ Bool ] true : Bool</span></p>
<p><strong>Built top-down, the constraint must wait:</strong> it cannot be solved while <span class="fc-math">? P</span> is unknown: a substitution cannot be inverted — <span class="fc-math">X → X</span>, <span class="fc-math">X → Bool</span>, <span class="fc-math">Bool → Bool</span> all fit. It is postponed until T-Abs and T-Var fix <span class="fc-math">? P</span>; then it computes.</p>
<p><strong>A type checker goes bottom-up</strong> — and needs no unknowns: from the leaves it <em>computes</em> <span class="fc-math">∀ X . X → X</span>, then <span class="fc-math">Bool → Bool</span>, and T-App only <em>compares</em> <span class="fc-math">Bool</span> with <span class="fc-math">Bool</span>. Unification is needed only when types are left out (type inference).</p>
`,"slide-14":`<blockquote>
<h1 id="check" tabindex="-1">Check <a class="header-anchor" href="#check" aria-label="Permalink to &quot;Check&quot;">&ZeroWidthSpace;</a></h1>
<p><strong>1.</strong> What is the type of <span class="fc-math">double [ Nat → Nat ]</span>?</p>
<p><strong>2.</strong> What is the type of <span class="fc-math">quadruple := λ X . double [ X → X ] ( double [ X ] )</span>?</p>
<p><strong>3.</strong> What does <span class="fc-math">double [ Nat ] ( λ x : Nat . succ x) 3</span> evaluate to?</p>
</blockquote>
<p><strong>1.</strong> <span class="fc-math">(( Nat → Nat ) → ( Nat → Nat ) ) → ( Nat → Nat ) → ( Nat → Nat )</span></p>
<p><strong>2.</strong> <span class="fc-math">∀ X . (X → X) → X → X</span> — <span class="fc-math">double [ X → X ]</span> applies the function <span class="fc-math">double [ X ]</span> twice.</p>
<p><strong>3.</strong></p>
<p><span class="fc-math fc-display">1.3 double [ Nat ] ( λ x : Nat . succ x) 3<br>⟶ ( λ f : Nat → Nat . λ a : Nat . f (f a)) ( λ x : Nat . succ x) 3 E-TAppTAbs (inside E-App1, E-App1)<br>⟶* ( λ x : Nat . succ x) (( λ x : Nat . succ x) 3 ) E-AppAbs, twice<br>⟶* succ ( succ 3) = 5</span></p>
`,"slide-15":`<p>T-Var and T-Abs work with <em>monotypes</em>: a term variable never has a type scheme. So a polymorphic function cannot be an argument:</p>
<p><span class="fc-math fc-display">λ f : ?T . f [ Nat ] 0 , f [ Bool ] true needs f : ∀ X . X → X</span></p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Example</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> no_poly_arg</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T P,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ~ [] ⊢ Abs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T (TApp (Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) Bool) ∈ P.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Proof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  intros</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T P H.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  inversion</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> H; </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">subst</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* only T_Abs *)</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  inversion</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> H5; </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">subst</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.   </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* only T_TApp: x : ∀X. … *)</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  inversion</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> H2.          </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* T_Var: monotypes only *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Qed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>This <em>prenex</em> (or rank-1) polymorphism is what ML and Haskell infer: Hindley–Milner type inference — the second perspective — is decidable for it.</p>
<blockquote>
<h2 id="next-steps" tabindex="-1">Next steps <a class="header-anchor" href="#next-steps" aria-label="Permalink to &quot;Next steps&quot;">&ZeroWidthSpace;</a></h2>
<p>Allowing <span class="fc-math">∀</span> anywhere in a type gives <em>System F</em>, the polymorphic λ-calculus (lecture 9). Its type inference is undecidable.</p>
</blockquote>
`,"slide-16":`<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ty</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">        (* monotypes *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TVar  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Bool  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Arrow </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> poly</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">      (* polytypes *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Mono   </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> poly</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Forall </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> poly </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> poly.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Coercion</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Mono </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">>-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> poly.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> tm</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Var  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Abs  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TAbs </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* λX. t *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TApp </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm        </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* t [T] *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> (* TTrue, TFalse, If as in lecture 6 *)</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> has_type</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> context </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> poly </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T_Var  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Γ x T,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    lookup Γ x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Some</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    Γ ⊢ Var x ∈ T</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T_Abs  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Γ x (T1 T2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty) t2,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    Γ , x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T1 ⊢ t2 ∈ T2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    Γ ⊢ Abs x T1 t2 ∈ (T1 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">→</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T2)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T_App  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Γ t1 t2 (T11 T12 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ty),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    Γ ⊢ t1 ∈ (T11 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">→</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T12) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    Γ ⊢ t2 ∈ T11 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    Γ ⊢ App t1 t2 ∈ T12</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T_TAbs </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Γ X t2 P2,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    Γ ,, X ⊢ t2 ∈ P2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    Γ ⊢ TAbs X t2 ∈ Forall X P2</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T_TApp </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Γ t1 X P12 T2,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    Γ ⊢ t1 ∈ Forall X P12 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    Γ ⊢ TApp t1 T2 ∈ [X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T2] P12</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> (* T_True, T_False, T_If *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">where</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> "Γ '⊢' t '∈' P"</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (has_type Γ t P).</span></span></code></pre>
</div><p>The context is now a list of term <em>and</em> type variable bindings (<code>Γ , x : T</code> and <code>Γ ,, X</code>); <code>X := T2 P12</code> substitutes in a type scheme.</p>
`,"slide-17":`<p><span class="fc-math">id λ X . λ x : X . x</span></p>
<p><span class="fc-math">⊢ id : ∀ X . X → X</span></p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> id</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  TAbs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"X"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (Abs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (TVar </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"X"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) (Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)).</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Example</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> id_poly</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  [] ⊢ </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">id</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ∈ Forall </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"X"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (TVar </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"X"</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> →</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TVar </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"X"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">).</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Proof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  apply</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T_TAbs.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  apply</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T_Abs.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  apply</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T_Var. </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">reflexivity</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Qed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p><span class="fc-math">⊢ id [ Bool ] true : Bool</span></p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Example</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> id_bool</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  [] ⊢ App (TApp </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">id</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Bool) TTrue ∈ Bool.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Proof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  apply</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T_App </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (T11 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Bool).</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  -</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> apply</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (T_TApp </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">_</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> _</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> "X"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (TVar </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"X"</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> →</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TVar </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"X"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)).</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">    exact</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> id_poly.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  -</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> apply</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> T_True.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Qed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p><code>apply T_TApp</code> alone fails: from <code>Bool → Bool</code>, Rocq cannot guess <em>which</em> scheme was instantiated — <span class="fc-math">∀ X . X → X</span>? <span class="fc-math">∀ X . X → Bool</span>? We name the scheme, and Rocq <em>computes</em> its instance.</p>
`,"slide-18":`<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> id</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) (x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Check</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> id</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Check</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> id</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 5</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.            </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* id [Nat] 5 *)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> double</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) (f </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X) (a </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> f (f a).</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> doubleNat</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> double </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Example</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> double_S</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> doubleNat </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">S</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 3</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 5</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Proof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">. </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">reflexivity</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">. </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Qed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Arguments</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> id</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> {</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">X</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">}</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x.   </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* X is now implicit *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Check</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> id</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 5</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.           </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* id [?X] 5 — ?X := nat *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Check</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> @</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">id</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 5</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.      </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* explicit again *)</span></span></code></pre>
</div><table tabindex="0">
<thead>
<tr>
<th style="text-align:left">λ-calculus</th>
<th style="text-align:left">Rocq</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:left"><span class="fc-math">λ X . t</span></td>
<td style="text-align:left"><code>fun (X : Type) =&gt; t</code></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">t [ T ]</span></td>
<td style="text-align:left"><code>t T</code></td>
</tr>
<tr>
<td style="text-align:left"><span class="fc-math">∀ X . T</span></td>
<td style="text-align:left"><code>forall X : Type, T</code></td>
</tr>
</tbody>
</table>
<p>A type is just another argument.</p>
<p><strong>Implicit arguments</strong> are the second perspective: Rocq <em>infers</em> the instance by unification, so we write <code>id 5</code> instead of <code>id nat 5</code>.</p>
<p>Rocq's <code>forall</code> may stand anywhere in a type — far beyond prenex polymorphism (lectures 9 and 10).</p>
`,"slide-19":`<p>Packages with a hidden type</p>
`,"slide-20":`<p>New syntactic forms, on top of universal types and the extensions of lecture 6:</p>
<p><span class="fc-math fc-display">t ::= … terms:<br>| * T , t as T packing<br>| let X , x = t in t unpacking</span></p>
<p><span class="fc-math fc-display">v ::= … values:<br>| * T , v as T package value<br>T ::= … types:<br>| ∃ X , T existential type</span></p>
<p>We write <span class="fc-math">∃ X , T</span> for what is more commonly written <span class="fc-math">∃ X . T</span>: the braces hint at a pair.</p>
`,"slide-21":`<blockquote>
<h2 id="universal-∀-x-t" tabindex="-1">Universal: <span class="fc-math">∀ X . T</span> <a class="header-anchor" href="#universal-∀-x-t" aria-label="Permalink to &quot;Universal: &lt;span class=&quot;fc-math&quot;&gt;∀ X . T&lt;/span&gt;&quot;">&ZeroWidthSpace;</a></h2>
<p>An element is a <em>function</em>: it maps a type <span class="fc-math">S</span> to a term of the specialized type <span class="fc-math">[X ↦ S] T</span>.</p>
<p>The <em>user</em> chooses <span class="fc-math">S</span>.</p>
</blockquote>
<blockquote>
<h2 id="existential-∃-x-t" tabindex="-1">Existential: <span class="fc-math">∃ X , T</span> <a class="header-anchor" href="#existential-∃-x-t" aria-label="Permalink to &quot;Existential: &lt;span class=&quot;fc-math&quot;&gt;∃ X , T&lt;/span&gt;&quot;">&ZeroWidthSpace;</a></h2>
<p>An element is a <em>pair</em> <span class="fc-math">* S , t</span> of a type <span class="fc-math">S</span> and a term <span class="fc-math">t</span> of type <span class="fc-math">[X ↦ S] T</span>.</p>
<p>The <em>implementer</em> chooses <span class="fc-math">S</span>.</p>
</blockquote>
<p>A package <span class="fc-math">* S , t</span> is a <em>module</em>: a <strong>hidden</strong> type component <span class="fc-math">S</span> — the <em>witness type</em> — and a term component that works with it. Who unpacks it learns that <em>some</em> type <span class="fc-math">X</span> exists, but not which.</p>
<p>Applications: module systems and abstract data types.</p>
`,"slide-22":`<p><span class="fc-math fc-display">p * Nat , a 5 , f λ x : Nat . succ x</span></p>
<blockquote>
<h1 id="check" tabindex="-1">Check <a class="header-anchor" href="#check" aria-label="Permalink to &quot;Check&quot;">&ZeroWidthSpace;</a></h1>
<p>Which existential type does <span class="fc-math">p</span> have?</p>
</blockquote>
<p><span class="fc-math">p : ∃ X , a X , f X → X</span></p>
<p><span class="fc-math">p : ∃ X , a X , f X → Nat</span></p>
<p><span class="fc-math">p : ∃ X , a Nat , f X → X …</span></p>
<p><strong>No unique type, no reconstruction:</strong> the programmer ascribes the type with <span class="fc-math">as</span>:</p>
<p><span class="fc-math">* Nat , … as ∃ X , a X , f X → X</span></p>
<p><strong>Different packages, same type:</strong></p>
<p><span class="fc-math">* Nat , 0 as ∃ X , X</span></p>
<p><span class="fc-math">* Bool , true as ∃ X , X</span></p>
`,"slide-23":`<blockquote>
<h1 id="evaluation-t-⟶-t" tabindex="-1">Evaluation <span class="fc-math">t ⟶ t'</span> <a class="header-anchor" href="#evaluation-t-⟶-t" aria-label="Permalink to &quot;Evaluation &lt;span class=&quot;fc-math&quot;&gt;t ⟶ t'&lt;/span&gt;&quot;">&ZeroWidthSpace;</a></h1>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">let X , x = ( * T11 , v12 as T1) in t2 ⟶ [X ↦ T11] [x ↦ v12] t2</span><span class="fc-rule-label">E-UnpackPack</span></span></span>
<span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">t12 ⟶ t12'</span><span class="fc-rule-conclusion">* T11 , t12 as T1 ⟶ * T11 , t12' as T1</span><span class="fc-rule-label">E-Pack</span></span><span class="fc-rule"><span class="fc-rule-premises">t1 ⟶ t1'</span><span class="fc-rule-conclusion">let X , x = t1 in t2 ⟶ let X , x = t1' in t2</span><span class="fc-rule-label">E-Unpack</span></span></span></p>
</blockquote>
<blockquote>
<h1 id="typing-γ-⊢-t-t" tabindex="-1">Typing <span class="fc-math">Γ ⊢ t : T</span> <a class="header-anchor" href="#typing-γ-⊢-t-t" aria-label="Permalink to &quot;Typing &lt;span class=&quot;fc-math&quot;&gt;Γ ⊢ t : T&lt;/span&gt;&quot;">&ZeroWidthSpace;</a></h1>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t2 : [X ↦ U] T2</span><span class="fc-rule-conclusion">Γ ⊢ * U , t2 as ∃ X , T2 : ∃ X , T2</span><span class="fc-rule-label">T-Pack</span></span>4em<span class="fc-rule"><span class="fc-rule-premises">Γ ⊢ t1 : ∃ X , T12 Γ, X, x : T12 ⊢ t2 : T2</span><span class="fc-rule-conclusion">Γ ⊢ let X , x = t1 in t2 : T2</span><span class="fc-rule-label">T-Unpack</span></span></span></p>
</blockquote>
<p>The type of a package does not mention its witness <span class="fc-math">U</span>. T-Unpack types the body for a <em>fresh</em> <span class="fc-math">X</span>: it cannot rely on <span class="fc-math">U</span> — and its result type <span class="fc-math">T2</span> must not mention <span class="fc-math">X</span>, which would escape its scope.</p>
`,"slide-24":`<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* {∃X, {new:X, inc:X→X, get:X→Nat}} *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Record</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> CounterOps</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  {</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> new </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X ; inc </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X ; get </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> }</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Counter</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> {</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> &#x26; CounterOps X </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">}</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> natCounter</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Counter </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">    (* {*Nat, …} *)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  existT CounterOps </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">nat</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    {|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> new </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ; inc </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> S</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ; get </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|}</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> listCounter</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Counter </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">   (* {*List Unit, …} *)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  existT CounterOps (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">list</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> unit</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    {|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> new </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> [] ; inc </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> cons</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tt</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ; get </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> @length </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">unit</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> |}</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* let {X, ops} = c in … *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> three</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (c </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Counter) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> c </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> existT </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">_</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> X ops </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      get X ops (inc X ops (inc X ops (inc X ops (new X ops))))</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>Two implementations, one type <code>Counter</code>: the client <code>three</code> works with both, and only through <code>new</code>, <code>inc</code> and <code>get</code>.</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Example</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> three_nat</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> three natCounter  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 3</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Example</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> three_list</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> three listCounter </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 3</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><blockquote>
<h2 id="not-quite-hidden" tabindex="-1">Not quite hidden <a class="header-anchor" href="#not-quite-hidden" aria-label="Permalink to &quot;Not quite hidden&quot;">&ZeroWidthSpace;</a></h2>
<p>Rocq's <code>{X : Type &amp; …}</code> is a <em>strong</em> sum: <code>projT1 natCounter</code> reduces to <code>nat</code>. Unpacking in our calculus is <em>weak</em>: the body never learns the witness.</p>
</blockquote>
`,"slide-25":`<p><strong>Universal types</strong></p>
<p>Type variables, substituted and instantiated: <span class="fc-math">[X ↦ U] T</span>.</p>
<p>Type abstraction <span class="fc-math">λ X . t</span> and type application <span class="fc-math">t [ T ]</span>: one definition for all types — <em>parametric polymorphism</em>.</p>
<p>Quantifiers only at the top: <em>prenex</em> polymorphism, the fragment that type inference handles.</p>
<p><strong>Existential types</strong></p>
<p>Packages <span class="fc-math">* S , t</span> that hide their witness type <span class="fc-math">S</span>.</p>
<p>The foundation of modules and abstract data types.</p>
<p>We lifted the λ-calculus one level up: variables, abstraction and application — now for types.</p>
<p>Next: the Curry–Howard correspondence — types are propositions, programs are proofs.</p>
`};export{s as default};
