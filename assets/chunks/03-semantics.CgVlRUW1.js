const s={"slide-1":`<p>Foundations of Certified Programming Language and Compiler Design</p>
<h2 id="lecture-3-·-syntax-and-semantics" tabindex="-1">Lecture 3 · Syntax and Semantics <a class="header-anchor" href="#lecture-3-·-syntax-and-semantics" aria-label="Permalink to &quot;Lecture 3 · Syntax and Semantics&quot;">&ZeroWidthSpace;</a></h2>
`,"slide-2":"","slide-3":`<p>Before we can prove anything about a language, we must say precisely what its programs are — and what they do.</p>
<p>Syntax
A formal meta-language for the terms of a language: BNF, inductive definitions, inference rules.</p>
<p>Semantics
What a term means: an evaluation relation, defined by inference rules.</p>
<p>Properties
Determinism, normal forms, termination, stuckness — each one proved in Rocq.</p>
`,"slide-4":`<p>What are the programs of a language?</p>
`,"slide-5":`<p>A language is a set of terms. Syntax says which terms belong to it.</p>
<p>Definition (well-formedness)
Let 𝒯 be the set of all terms of a language. Every  t  ∈ 𝒯 is  well-formed , i.e.,  t  is a term of the language.</p>
<p>Our running example: simple arithmetic
0 &nbsp;·&nbsp; succ 0 &nbsp;·&nbsp; succ (succ 0) &nbsp;·&nbsp; (succ 0) + 0 &nbsp;·&nbsp; …</p>
<p>Not terms
1 &nbsp;·&nbsp; pred 0 &nbsp;·&nbsp; succ + &nbsp;·&nbsp; 0 0</p>
<p>We define 𝒯 in four equivalent ways: BNF, induction, inference rules, and as a union of sets.</p>
`,"slide-6":`<p>The most common way to define the syntax of a language: Backus–Naur form.</p>
<p><span class="fc-math fc-display">v ∈ 0 values (a.k.a. constants)<br>t ::= terms:<br>| v values<br>| succ t successor<br>| t1 + t2 addition</span></p>
<p>t  is a  metavariable : it stands for any term.  succ ,  +  and  0  are the symbols of the language itself.</p>
`,"slide-7":`<p>Definition (terms by induction)
The set of terms is the  smallest  set 𝒯 such that</p>
<p>{0} ⊆ 𝒯;
if  t  ∈ 𝒯 then  succ   t  ∈ 𝒯;
if  t ₁ ∈ 𝒯 and  t ₂ ∈ 𝒯 then  t ₁ +  t ₂ ∈ 𝒯.</p>
<p>Definition (terms by inference rules)</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">0 ∈ T</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">t ∈ T</span><span class="fc-rule-conclusion">succ t ∈ T</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">t1 ∈ T t2 ∈ T</span><span class="fc-rule-conclusion">t1 + t2 ∈ T</span><span class="fc-rule-label"></span></span></span></p>
<p>One rule per clause: the premises are the “if”, the conclusion is the “then”.</p>
<p>Smallest  means: 𝒯 contains only what rules 1–3 put there. Without it, 1 or  pred 0  could be in 𝒯 as well.</p>
<p>Inference rules are the de-facto standard to define type systems and semantics. We use them throughout the course.</p>
`,"slide-8":`<p>For completeness: 𝒯 can also be built bottom-up, one layer of term depth at a time.</p>
<p>Definition (terms, concretely)
For each natural number  i , define a set  S i  :</p>
<p><span class="fc-math fc-display">S0 = ∅<br>Si+1 = 0 ∪ succ t | t ∈ Si ∪ t1 + t2 | t1, t2 ∈ Si</span></p>
<p>Finally, let  S  = ⋃  i    S i  .</p>
<p 0,="" succ="" 0,="" 0="" +="" 0,="" succ="" (succ="" 0),="" succ="" (0="" +="" 0),="" 0="" +="" succ="" 0,="" …="">S₀ =  ∅
S₁ =  { 0 }
S₂ =  { 0, succ 0, 0 + 0 }
S₃ = </p>
<p>S  = 𝒯: every term has a finite depth, so it shows up in some  S i  .</p>
`,"slide-9":`<p>Think like a compiler author:  concrete syntax  is what the parser sees,  abstract syntax  is what it emits — a tree.</p>
<p>(succ 0) + 0
— parse →
Add (Succ Zero) Zero</p>
<p>An inductive type in Rocq</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> term</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> Set</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Zero </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> term                    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* value           *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Succ </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> term </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> term            </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* unary function  *)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Add  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> term </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> term </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> term.   </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* binary function *)</span></span></code></pre>
</div><p>… and its inference rules</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">Zero ∈ term</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">t ∈ term</span><span class="fc-rule-conclusion">Succ t ∈ term</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">t1 ∈ term t2 ∈ term</span><span class="fc-rule-conclusion">Add t1 t2 ∈ term</span><span class="fc-rule-label"></span></span></span></p>
<p>The constructors are the rules; the type is the smallest set closed under them.</p>
`,"slide-10":`<p>What does a program do?</p>
`,"slide-11":`<p>So far, every set of inference rules we wrote defined a relation — the one in the conclusion.</p>
<p><span class="fc-math">t ∈ T</span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">0 ∈ T</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">t ∈ T</span><span class="fc-rule-conclusion">succ t ∈ T</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">t1 ∈ T t2 ∈ T</span><span class="fc-rule-conclusion">t1 + t2 ∈ T</span><span class="fc-rule-label"></span></span></span></p>
<p><span class="fc-math">P(t)</span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">P( Zero )</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">P(t)</span><span class="fc-rule-conclusion">P( Succ t )</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">P(t1) P(t2)</span><span class="fc-rule-conclusion">P( Add t1 t2 )</span><span class="fc-rule-label"></span></span></span></p>
<p>A function
relates each input to  exactly one  output.</p>
<p>A binary relation
is a set of pairs: an input may be related to many outputs — or to none.</p>
`,"slide-12":`<p>Definition (one-step evaluation)
The  one-step evaluation  relation ⟶ is the smallest binary relation on terms that satisfies the evaluation rules.  t  ⟶  t′  reads “ t  evaluates to  t′  in one step”.</p>
<p><span class="fc-math fc-display">t ::= terms:<br>| true constant true<br>| false constant false<br>| if t then t else t conditional</span></p>
<p><span class="fc-math fc-display">v ::= values:<br>| true<br>| false</span></p>
<p><span class="fc-math">t ⟶ t'</span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">if true then t2 else t3 ⟶ t2</span><span class="fc-rule-label">E-IfTrue</span></span><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">if false then t2 else t3 ⟶ t3</span><span class="fc-rule-label">E-IfFalse</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">t1 ⟶ t1'</span><span class="fc-rule-conclusion">if t1 then t2 else t3 ⟶ if t1' then t2 else t3</span><span class="fc-rule-label">E-If</span></span></span></p>
`,"slide-13":`<p>A relation is an inductive type, too — one that lives in  Prop . Each rule becomes a constructor.</p>
<p>Syntax</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> tm</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> Set</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TTrue  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TFalse </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> If     </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm.</span></span></code></pre>
</div><p>Values</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Variant</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> value</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v_true  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> value TTrue</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v_false </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> value TFalse.</span></span></code></pre>
</div><p>Evaluation</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> step</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> E_IfTrue  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t2 t3,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    If TTrue t2 t3 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t2</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> E_IfFalse </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t2 t3,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    If TFalse t2 t3 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t3</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> E_If      </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t1 t1' t2 t3,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    t1 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t1' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    If t1 t2 t3 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> If t1' t2 t3</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">where</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> "t '-->' t'"</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (step t t').</span></span></code></pre>
</div><p>step t t'  is a proposition, not a computation. The constructors are  evidence : a proof of  t --&gt; t'  is a derivation tree.</p>
`,"slide-14":`<p>s  := if true then false else false
t  := if  s  then true else true
u  := if false then true else true</p>
<p><span class="fc-math fc-display">if t then false else false ⟶ if u then false else false</span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">t ⟶ u</span><span class="fc-rule-conclusion">if t then false else false ⟶ if u then false else false</span><span class="fc-rule-label">E-If</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises">s ⟶ false</span><span class="fc-rule-conclusion">if s then true else true ⟶ if false then true else true</span><span class="fc-rule-label">E-If</span></span></span><span class="fc-rule-conclusion">if t then false else false ⟶ if u then false else false</span><span class="fc-rule-label">E-If</span></span></span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">if true then false else false ⟶ false</span><span class="fc-rule-label">E-IfTrue</span></span></span><span class="fc-rule-conclusion">if s then true else true ⟶ if false then true else true</span><span class="fc-rule-label">E-If</span></span></span><span class="fc-rule-conclusion">if t then false else false ⟶ if u then false else false</span><span class="fc-rule-label">E-If</span></span></span></p>
<p>Example deriv : If t TFalse TFalse --&gt; If u TFalse TFalse.</p>
<p>Qed.</p>
<p>The same derivation, as a proof term
E_If _ _ _ _ (E_If _ _ _ _ (E_IfTrue TFalse TFalse))
The tree  is  the term: one constructor per rule.</p>
`,"slide-15":`<p>Theorem (determinacy of one-step evaluation)
If  t  ⟶  t′  and  t  ⟶  t″ , then  t′  =  t″ .</p>
<p>Proof  by induction  on the derivation  of  t  ⟶  t′ . In each case, look at the last rule of  t  ⟶  t″ :</p>
<p>E-IfTrue</p>
<p>t  =  if true then   t ₂  else   t ₃ and  t′  =  t ₂. Then  t  ⟶  t″  is by</p>
<p>E-IfTrue:  t″  =  t ₂ ✓
E-IfFalse:  true  ≠  false  ✗
E-If: needs  true  ⟶ ?, but no rule applies to a value ✗</p>
<p>E-IfFalse</p>
<p>Analogous, with  t ₁ =  false .</p>
<p>E-If</p>
<p>t ₁ ⟶  t ₁′, so  t ₁ is not a value: E-IfTrue and E-IfFalse cannot apply.
E-If:  t ₁ ⟶  t ₁″, and the  induction hypothesis  gives  t ₁′ =  t ₁″ ✓</p>
`,"slide-16":`<p>Both do a case analysis on the hypothesis  H2 . Goal states exactly as Rocq prints them:</p>
<p>Before</p>
<p>destruct H2 : forgets the arguments</p>
<p>If TTrue t2 t3  is replaced by fresh variables and  H2  is gone: three goals, none provable.</p>
<p>inversion H2 : unifies the arguments</p>
<p>Two goals: each keeps what the rule's conclusion revealed as equations.</p>
<p>Unify each rule's conclusion with  If TTrue t2 t3 --&gt; t''</p>
<p>E-IfTrue  If TTrue ?t2 ?t3 --&gt; ?t2  ?t2 = t2, ?t3 = t3, t'' = t2  — kept<br>
E-IfFalse  If TFalse ?t2 ?t3 --&gt; ?t3  TFalse = TTrue  — impossible, dropped<br>
E-If  If ?t1 ?t2 ?t3 --&gt; If ?t1' ?t2 ?t3  ?t1 = TTrue  — kept, with premise  TTrue --&gt; ?t1'</p>
`,"slide-17":`<p>Theorem step_deterministic :
&nbsp;&nbsp;forall t t' t'',
&nbsp;&nbsp;t --&gt; t' -&gt; t --&gt; t'' -&gt; t' = t''.
Proof.</p>
<ul>
<li>(* E-IfFalse: analogous *)</li>
<li>(* E-If: next slide *)</li>
</ul>
`,"slide-18":`<p>Proof.
intros t t' t'' H1 H2.
generalize dependent t''.
induction H1; intros t'' H2.</p>
<ul>
<li>(* E-IfTrue: done *)</li>
<li>(* E-IfFalse: done *)</li>
</ul>
<p>Qed.</p>
`,"slide-19":`<p>Definition (normal form)
A term  t  is in  normal form  if no evaluation rule applies to it, i.e., there is no  t′  with  t  ⟶  t′ .</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> normal_form</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ~ </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">exists</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t', t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t'.</span></span></code></pre>
</div><p>Two properties  of our Booleans language :</p>
<p>Theorem: every value is in normal form.</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Theorem</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> value_is_nf</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> normal_form t.</span></span></code></pre>
</div><p>Theorem: every normal form is a value.</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Theorem</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> nf_is_value</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  normal_form t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> value t.</span></span></code></pre>
</div><p>The second one is special to this language: in general, a term can be stuck — no rule applies, yet it is not a value. Both are proved in  rocq/Semantics.v .</p>
`,"slide-20":`<p>Definition (multi-step evaluation)
⟶* is the reflexive, transitive closure of ⟶: the smallest relation such that</p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">t ⟶ t'</span><span class="fc-rule-conclusion">t ⟶* t'</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">t ⟶* t</span><span class="fc-rule-label"></span></span><span class="fc-rule"><span class="fc-rule-premises">t ⟶* t' t' ⟶* t''</span><span class="fc-rule-conclusion">t ⟶* t''</span><span class="fc-rule-label"></span></span></span></p>
<p>Rocq's standard library has exactly these three rules</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> clos_refl_trans</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) (R </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> relation A)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  (x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> A </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> rt_step  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> y, R x y </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> clos_refl_trans A R x y</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> rt_refl  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> clos_refl_trans A R x x</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> rt_trans </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> y z, clos_refl_trans A R x y </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      clos_refl_trans A R y z </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> clos_refl_trans A R x z.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> multi</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> clos_refl_trans tm step.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Notation</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> "t '-->*' t'"</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (multi t t').</span></span></code></pre>
</div><p>Theorem (uniqueness of normal forms)
If  t  ⟶*  u  and  t  ⟶*  u′ , where  u  and  u′  are normal forms, then  u  =  u′ .</p>
<p>Proof:  a corollary of determinism. Each step has only one choice, so both paths are the same path.</p>
`,"slide-21":`<p>Theorem (termination of evaluation)
For every term  t  there is some normal form  t′  such that  t  ⟶*  t′ .</p>
<p>Proof:  define a  termination measure   f  : terms → ℕ such that every step decreases it: if  t  ⟶  t′  then  f ( t′ ) &lt;  f ( t ). Since &lt; on ℕ is well founded, there is no infinite chain of steps.</p>
<p>The measure</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fixpoint</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> size</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TTrue </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 0</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TFalse </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 0</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> If t1 t2 t3 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">      1</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> +</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> size t1 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">+</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> size t2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">+</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> size t3</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>Every step decreases it</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Lemma</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> step_decreases</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t t',</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> size t' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">&#x3C;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> size t.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Proof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  intros</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t t' H.</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  induction</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> H; </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">simpl</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">; lia.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Qed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>The theorem follows by well-founded induction on  size .</p>
`,"slide-22":`<p>Definition (stuck)
A closed term is  stuck  if it is in normal form but not a value.</p>
<p><span class="fc-math fc-display">t ::= …<br>| 0<br>| succ t</span></p>
<p><span class="fc-math fc-display">v ::= …<br>| nv<br>nv ::= 0<br>| succ nv</span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">t ⟶ t'</span><span class="fc-rule-conclusion">succ t ⟶ succ t'</span><span class="fc-rule-label">E-Succ</span></span></span></p>
<p>We add numbers to the Booleans. Can you spot the stuck terms?</p>
<p>Stuck
succ true
if 0 then true else false
if succ 0 then 0 else 0
Stuck after one step
succ (if true then false else 0) ⟶ succ false</p>
<p>Stuck terms are run-time errors. Next lectures:  types  rule them out before the program runs.</p>
`,"slide-23":`<p>Specification: a relation in  Prop</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> step</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> E_IfTrue  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t2 t3,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    If TTrue t2 t3 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t2</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> E_IfFalse </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t2 t3,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    If TFalse t2 t3 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t3</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> E_If      </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t1 t1' t2 t3,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    t1 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t1' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    If t1 t2 t3 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> If t1' t2 t3</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">where</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> "t '-->' t'"</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (step t t').</span></span></code></pre>
</div><p>Says  what  a step is. It cannot run.</p>
<p>Implementation: an interpreter that computes</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fixpoint</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> eval</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> If t1 t2 t3 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> eval t1 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TTrue  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> eval t2</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TFalse </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> eval t3</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t1'    </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> If t1' t2 t3</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      end</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>The bridge: the interpreter computes exactly the value the spec allows</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Theorem</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> eval_sound</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t, t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-->*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> eval t.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Theorem</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> eval_complete</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t v, t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-->*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> value v </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> eval t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v.</span></span></code></pre>
</div><p>An agent may write  eval  — and the next hundred optimisations of it. The relation is what the checker holds every one of them to.</p>
`,"slide-24":`<p>Operational, small-step
What we did today:  t  ⟶  t′ , one step at a time. It describes an abstract machine.</p>
<p>Operational, big-step:  t  ⇓  v<br>
Relates a term directly to its final value — ⟶* to a value, defined in one go.</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">v v</span><span class="fc-rule-label">B-Value</span></span><span class="fc-rule"><span class="fc-rule-premises">t1 true t2 v2</span><span class="fc-rule-conclusion">if t1 then t2 else t3 v2</span><span class="fc-rule-label">B-IfTrue</span></span></span></p>
<p>Denotational: ⟦ t ⟧
Maps each term to an element of another domain — here, Rocq's  bool .</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fixpoint</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> denote</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> bool</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TTrue </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> true</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> TFalse </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> false</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> If t1 t2 t3 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> denote t1 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">then</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> denote t2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">else</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> denote t3</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>Axiomatic: { P }  c  { Q }
Instead of proving properties afterwards, the meaning  is  the properties a program satisfies. The prominent example:  Hoare logic  — a program logic.</p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises">P c1 R R c2 Q</span><span class="fc-rule-conclusion">P c1; c2 Q</span><span class="fc-rule-label"></span></span></span></p>
<p>We come back to these when we prove that a compiler preserves the semantics of its programs — and when we add program logics to the course.</p>
`,"slide-25":`<p>Syntax</p>
<p>Our formal meta-language: BNF and inference rules.
An inductive type connects concrete and abstract syntax: its constructors are the rules.</p>
<p>Semantics</p>
<p>Programming languages are defined by relations — evaluation ⟶ first.
A computation is a derivation tree; a proof about it is induction on derivations.
Determinism, normal forms, termination: proved in Rocq.
Stuck terms are run-time errors.</p>
<p>Next: the untyped λ-calculus — a language with functions.</p>
`};export{s as default};
