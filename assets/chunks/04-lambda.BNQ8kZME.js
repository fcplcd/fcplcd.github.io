const s={"slide-1":`<p>Foundations of Certified Programming Language and Compiler Design</p>
<h2 id="lecture-4-·-the-untyped-λ-calculus" tabindex="-1">Lecture 4 · The Untyped λ-Calculus <a class="header-anchor" href="#lecture-4-·-the-untyped-λ-calculus" aria-label="Permalink to &quot;Lecture 4 · The Untyped λ-Calculus&quot;">&ZeroWidthSpace;</a></h2>
`,"slide-2":"","slide-3":`<p>The foundation of programming languages — as a mathematical system that we can prove theorems about.</p>
<p>A tiny language
Variables, abstraction, application — nothing else.</p>
<p>Its semantics
β-reduction, evaluation strategies, and substitution — the subtle part.</p>
<p>Programming with it
Booleans, numbers, lists and recursion — all encoded as functions, and run in Rocq.</p>
`,"slide-4":`<p>1930s
Alonzo Church</p>
<p>The (untyped)  λ-calculus : a formal system in which every operation is reduced to
function definition  and  function application .</p>
<p>1960s
Peter Landin</p>
<p>A complex language = a  tiny core calculus  that captures its essentials</p>
<ul>
<li>derived forms  that translate into the core.
Landin's core was the λ-calculus.</li>
</ul>
<p>1958
John McCarthy</p>
<p>Lisp takes its  lambda  from Church — and every functional language since, Rocq included, follows.</p>
`,"slide-5":`<p>Consider the expression  (5<em>4</em>3<em>2</em>1) + (7<em>6</em>5<em>4</em>3<em>2</em>1) + (3<em>2</em>1) .</p>
<p>Abstraction
A programmer writes  factorial 5 + factorial 7 + factorial 3  and defines
factorial = λn. if n = 0 then 1 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;else n * factorial (n - 1)
A function — an  abstraction  over  n  — that yields the factorial for each  n .</p>
<p>Application
factorial 0   applies  the function to the argument  0 : the  variable   n  is replaced by  0 ,
if 0 = 0 then 1 else 0 * factorial (0 - 1)
which computes the result  1 .</p>
`,"slide-6":`<p>Three constructs — and the subtlety of variables</p>
`,"slide-7":`<p>The λ-calculus captures exactly the essence of programming, in its purest form.</p>
<p><span class="fc-math fc-display">t ::= terms:<br>| x variable<br>| λ x. t abstraction<br>| t t application</span></p>
<p><span class="fc-math fc-display">v ::= values:<br>| λ x. t abstraction value</span></p>
<p>Bound
x  is bound if it occurs in the body  t  of an abstraction λ x .  t . λ x  is a  binder  whose scope is  t .</p>
<p>Free
x  is free if it occurs at a position where no enclosing abstraction binds it.</p>
<p>A term without free variables is  closed  — a  combinator . The simplest one:  id = λx. x .</p>
`,"slide-8":`<p>Free variables, by structural recursion</p>
<p><span class="fc-math fc-display">FV(x) = x<br>FV(λ x. t1) = FV(t1) x<br>FV(t1 t2) = FV(t1) ∪ FV(t2)</span></p>
<p>Example</p>
<p><span class="fc-math fc-display">FV(λ x. x y) = y FV(λ x. x) = ∅</span></p>
<p>The same, in Rocq</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> var</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> tm</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Var </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> var </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Abs </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> var </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fixpoint</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> fv</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> list</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> var </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Var x     </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> [x]</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Abs x t1  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> remove string_dec x (fv t1)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App t1 t2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> fv t1 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">++</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> fv t2</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> closed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> fv t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> [].</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">Compute fv (Abs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (App (Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) (Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"y"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">))).</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(*  = [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"y"</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">]  *)</span></span></code></pre>
</div>`,"slide-9":`<p>Computation is substitution</p>
`,"slide-10":`<p>The pure λ-calculus has  no  built-in constants or primitives. Its only means of computation: applying functions to arguments.</p>
<p>Each step  rewrites  an application with an abstraction on its left by  substituting  the argument for the bound variable in the body:</p>
<p><span class="fc-math fc-display">(λ x. t12) t2 ⟶ [x ↦ t2] t12</span></p>
<p>x ↦ t₂ t₁₂  is  t₁₂  with all  free  occurrences of  x  replaced by  t₂ .</p>
<p>Redex
A  reducible expression : a term of the form (λ x .  t₁₂ )  t₂ .</p>
<p>β-reduction
Rewriting a redex by the rule above (Church's name).</p>
`,"slide-11":`<p>A term with three redexes, where  id = λx. x :</p>
<p><span class="fc-math">id ( id (λ z. id z ) )</span></p>
<p><span class="fc-math">id ( id (λ z. id z )) ⟶ id ( id (λ z. z) ) ⟶ id (λ z. z) ⟶ λ z. z ⟶</span></p>
<p><span class="fc-math">id ( id (λ z. id z)) ⟶ id (λ z. id z) ⟶ λ z. id z ⟶ λ z. z ⟶</span></p>
<p><span class="fc-math">id ( id (λ z. id z)) ⟶ id (λ z. id z) ⟶ λ z. id z ⟶</span></p>
<p><span class="fc-math">id ( id (λ z. id z) ) ⟶ id (λ z. id z) ⟶ λ z. id z ⟶</span></p>
<p>Strict:  all arguments are evaluated.
Lazy:  only the arguments used are evaluated.
OCaml, Java, C and most languages use  call by value . We stick with it.</p>
`,"slide-12":`<p><span class="fc-math fc-display">t ::= x | λ x. t | t t terms<br>v ::= λ x. t values</span></p>
<p>t  ⟶  t′ : the smallest relation closed under the rules below.</p>
<p><span class="fc-math">t ⟶ t'</span></p>
<p><span class="fc-math fc-display"><span class="fc-rule"><span class="fc-rule-premises">t1 ⟶ t1'</span><span class="fc-rule-conclusion">t1 t2 ⟶ t1' t2</span><span class="fc-rule-label">E-App1</span></span><span class="fc-rule"><span class="fc-rule-premises">t2 ⟶ t2'</span><span class="fc-rule-conclusion">v1 t2 ⟶ v1 t2'</span><span class="fc-rule-label">E-App2</span></span><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">(λ x. t12) v2 ⟶ [x ↦ v2] t12</span><span class="fc-rule-label">E-AppAbs</span></span></span></p>
<p>The values  v₁  and  v₂  fix the order: first the function, then the argument, then the call. No rule reduces inside a λ.</p>
`,"slide-13":`<p>Let's define  x ↦ s  by structural recursion over terms  t .</p>
<p><span class="fc-math fc-display">[x ↦ s] x = s<br>y = y if y ≠ x<br>(λ y. t1) = λ y. [x ↦ s] t1<br>(t1 t2) = ([x ↦ s] t1) ([x ↦ s] t2)</span></p>
<p><span class="fc-math fc-display">[x ↦ s] x = s<br>y = y if y ≠ x<br>(λ y. t1) = λ y. t1<br>λ y. [x ↦ s] t1 if y = x<br>if y ≠ x<br>(t1 t2) = ([x ↦ s] t1) ([x ↦ s] t2)</span></p>
<p>Problem: a bound variable is replaced</p>
<p><span class="fc-math fc-display">[x ↦ y] (λ x. x) = λ x. y ?!</span></p>
<p>Only  free  occurrences may be replaced. The λ x  shadows  x .</p>
<p>Problem: variable capture</p>
<p><span class="fc-math fc-display">[x ↦ z] (λ z. x) = λ z. z ?!</span></p>
<p>The free  z  of  s  ends up under λ z : a constant function became the identity.</p>
`,"slide-14":`<p><span class="fc-math fc-display">[x ↦ s] x = s<br>y = y if y ≠ x<br>(λ y. t1) = λ y. t1<br>λ y. [x ↦ s] t1 if y = x<br>if y ≠ x and y ∉ FV(s)<br>(t1 t2) = ([x ↦ s] t1) ([x ↦ s] t2)</span></p>
<p><span class="fc-math fc-display">[x ↦ s] x = s<br>y = y if y ≠ x<br>(λ y. t1) = λ y. [x ↦ s] t1 if y ≠ x and y ∉ FV(s)<br>(t1 t2) = ([x ↦ s] t1) ([x ↦ s] t2)</span></p>
<p>Problem: the function is only partial</p>
<p><span class="fc-math fc-display">[x ↦ y z] (λ y. x y) = ?</span></p>
<p>y  ≠  x , but  y  ∈  FV ( y z ): no equation applies.</p>
<p>Convention (α-conversion, Church)
Terms that differ only in the names of bound variables are interchangeable in all contexts.</p>
<p>Rename first, then substitute: <span class="fc-math">[x ↦ y z] (λ y. x y) =α [x ↦ y z] (λ w. x w) = λ w. y z w</span></p>
`,"slide-15":`<p>Respects the binder — but may capture</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fixpoint</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> subst</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> var) (s t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Var y     </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> String.eqb x y </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">then</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> s </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">else</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Abs y t1  </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> String.eqb x y </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">then</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">                 else</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Abs y (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">subst</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x s t1)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App t1 t2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">subst</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x s t1) (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">subst</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x s t2)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Notation</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> "'[' x '↦' s ']' t"</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">subst</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x s t).</span></span></code></pre>
</div><p>Both examples, computed</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">Compute [ </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ↦ Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"y"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ] (Abs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)).</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* = Abs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> (Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">)   ✓ shadowed *)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">Compute [ </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ↦ Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"z"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ] (Abs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"z"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)).</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* = Abs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"z"</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> (Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"z"</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">)   ✗ captured *)</span></span></code></pre>
</div><p>Capture needs a free variable in  s . Substituting a closed term is safe:</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Lemma</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> subst_closed_fv</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x s t y,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  closed s </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> In y (fv ([x ↦ s] t)) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> In y (fv t) /\\ y </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">&#x3C;></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x.</span></span></code></pre>
</div><p>Call by value on a closed program only ever substitutes closed values — so this simple  subst  is all its evaluation needs.</p>
<p>Variable capture is the classic bug of hand-written interpreters — and of generated ones. A proved lemma states exactly when the shortcut is safe.</p>
`,"slide-16":`<p>One rule, one constructor</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> step</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> E_App1   </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t1 t1' t2,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    t1 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t1' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    App t1 t2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App t1' t2</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> E_App2   </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v1 t2 t2',</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    value v1 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    t2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t2' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    App v1 t2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App v1 t2'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> E_AppAbs </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x t12 v2,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    value v2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    App (Abs x t12) v2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> [x ↦ v2] t12</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">where</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> "t '-->' t'"</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (step t t').</span></span></code></pre>
</div><p>Values: no recursion, so a  Variant</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Variant</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> value</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Prop</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v_abs </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x t, value (Abs x t).</span></span></code></pre>
</div><p>Many steps, as in lecture 3</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Notation</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> "t '-->*' t'"</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  (clos_refl_trans tm step t t').</span></span></code></pre>
</div><p>The premises  value v1  and  value v2  are the side conditions of the rules: the strategy is part of the definition.</p>
`,"slide-17":`<p>Data and recursion, made of functions only</p>
`,"slide-18":`<p>Several arguments? &nbsp;
A function that returns a function: λ x . λ y .  t .
Currying  (after Haskell Curry) turns λ( x ,  y ).  t  into this form.</p>
<p>Church booleans</p>
<p><span class="fc-math">tru λ t. λ f. t fls λ t. λ f. f test λ l. λ m. λ n. l m n</span></p>
<p>A boolean  is  its own conditional: it chooses one of two arguments.
Logical and</p>
<p><span class="fc-math">and λ b. λ c. test b ( test c tru fls ) fls or shorter and λ b. λ c. b c fls</span></p>
<p>Pairs</p>
<p><span class="fc-math">pair λ f. λ s. λ b. b f s fst λ p. p tru snd λ p. p fls</span></p>
`,"slide-19":`<p><span class="fc-math">(( test tru ) tru ) fls</span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">test tru ⟶ λ m. λ n. tru m n</span><span class="fc-rule-label">E-AppAbs</span></span></span><span class="fc-rule-conclusion">( test tru ) tru ⟶ (λ m. λ n. tru m n) tru</span><span class="fc-rule-label">E-App1</span></span></span><span class="fc-rule-conclusion">(( test tru ) tru ) fls ⟶ ((λ m. λ n. tru m n) tru ) fls</span><span class="fc-rule-label">E-App1</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">(λ m. λ n. tru m n) tru ⟶ λ n. tru tru n</span><span class="fc-rule-label">E-AppAbs</span></span></span><span class="fc-rule-conclusion">( (λ m. λ n. tru m n) tru ) fls ⟶ (λ n. tru tru n) fls</span><span class="fc-rule-label">E-App1</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">(λ n. tru tru n) fls ⟶ ( tru tru ) fls</span><span class="fc-rule-label">E-AppAbs</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">tru tru ⟶ λ f. tru</span><span class="fc-rule-label">E-AppAbs</span></span></span><span class="fc-rule-conclusion">( tru tru ) fls ⟶ (λ f. tru ) fls</span><span class="fc-rule-label">E-App1</span></span></span></p>
<p><span class="fc-math"><span class="fc-rule"><span class="fc-rule-premises"> </span><span class="fc-rule-conclusion">(λ f. tru ) fls ⟶ tru</span><span class="fc-rule-label">E-AppAbs</span></span></span></p>
<p>Tactic Notation &quot;reduce&quot; &quot;by&quot; tactic(rules) :=
&nbsp;&nbsp;eapply rt_trans;
&nbsp;&nbsp;apply rt_step; rules; constructor | simpl; fold tru fls.
Lemma test_tru :
&nbsp;&nbsp;App (App (App test tru) tru) fls --&gt;* tru.
Proof.</p>
<p>Qed.</p>
`,"slide-20":`<p>One step, as a function</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fixpoint</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> step_fn</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> option</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App (Abs x t12 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">as</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v1) t2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> is_value t2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">then</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Some</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ([x ↦ t2] t12)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      else</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> option_map (App v1) (step_fn t2)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App t1 t2 </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      option_map (</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t1' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App t1' t2) (step_fn t1)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> _</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> None</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Theorem</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> step_fn_sound</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t t',</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  step_fn t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Some</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">--></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t'.</span></span></code></pre>
</div><p>Many steps — with fuel</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fixpoint</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> eval</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (fuel </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) (t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> fuel </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> O</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> S</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> step_fn t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">           |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Some</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> eval n t'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">           |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> None</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> t</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">           end</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Theorem</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> eval_sound</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> forall</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n t, t </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-->*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> eval n t.</span></span></code></pre>
</div><p>Without fuel, Rocq rejects  eval : evaluation need not terminate, and Rocq accepts only total functions.</p>
<p>The lemma from the previous slide, now by computation</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Lemma</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> test_tru'</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App (App (App test tru) tru) fls </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-->*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tru.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Proof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">. </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">exact</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (eval_sound </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">5</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> _</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">). </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Qed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* Rocq runs eval 5 and gets tru *)</span></span></code></pre>
</div>`,"slide-21":`<p>The number  n  is the function that applies  s  to  z ,  n  times.</p>
<p><span class="fc-math fc-display">c0 λ s. λ z. z<br>c1 λ s. λ z. s z<br>c2 λ s. λ z. s (s z)<br>c3 λ s. λ z. s (s (s z))</span></p>
<p><span class="fc-math fc-display">scc λ n. λ s. λ z. s (n s z)<br>plus λ m. λ n. λ s. λ z. m s (n s z)<br>times λ m. λ n. m ( plus n) c0<br>iszro λ m. m (λ x. fls ) tru</span></p>
<p>The predecessor  prd  is harder: it needs pairs.</p>
<p>Call by value never reduces under a λ: <span class="fc-math">scc c1 ⟶* λ s. λ z. s (c1 s z)</span> — it behaves like <span class="fc-math">c2</span>, but it is a different term.</p>
`,"slide-22":`<p>A λ-term cannot refer to itself by name — there are no definitions. So the recursive call becomes a parameter.</p>
<p>The body, with the recursive call as a parameter</p>
<p><span class="fc-math fc-display">g λ fct . λ n. if iszro n then c1<br>g λ fct . λ n. else times n ( fct ( prd n))</span></p>
<p>g  is not recursive: given some  fct  for the recursive call, it adds one more layer of factorial.</p>
<p>We need a fixed point of  g : an  x  with  g x  =  x</p>
<p><span class="fc-math fc-display">fix g = g ( fix g)<br>factorial fix g = g ( fix g) = g factorial</span></p>
<p>A  fixed-point combinator   fix  builds one for every  g . The parameter  fct  is then bound to  factorial  itself.</p>
<p>Each time the body reaches  fct ,  fix  unfolds another copy of  g  — as often as needed</p>
<p><span class="fc-math fc-display">if iszro n then c1 else times n (<br>if iszro ( prd n) then c1 else times ( prd n) (<br>… ))</span></p>
<p>Recursion = a non-recursive body +  fix . Next: how to build  fix  out of nothing but λ.</p>
`,"slide-23":`<p>Not every term has a normal form.
&nbsp;Self-application  x x  hands a function a copy of itself:</p>
<p><span class="fc-math">omega (λ x. x x) (λ x. x x) ⟶ omega ⟶ omega ⟶ ⋯</span></p>
<p>Y  is  omega  with an  f  around the self-application</p>
<p><span class="fc-math">Y = λ f. (λ x. f (x x)) (λ x. f (x x))</span></p>
<p><span class="fc-math">Y g ⟶ (λ x. g (x x)) (λ x. g (x x)) ⟶ g ( (λ x. g (x x)) (λ x. g (x x)) again )</span></p>
<p>omega  just loops;  Y g  puts a  g  in front of every copy — so  Y g  behaves like  g  ( Y g ).</p>
<p>Under call by value,  Y g  diverges.
&nbsp;Before  g  is called, its argument must become a value — but evaluating it yields  g  (…) again, forever. Eta-expand the self-application:</p>
<p><span class="fc-math">fix λ f. (λ x. f ( λ y. x x y )) (λ x. f ( λ y. x x y ))</span></p>
<p>λy. x x y  is already a value: evaluation stops. The next unfolding happens only when the recursive call is applied to an argument.</p>
<p>For the same reason,  if  must not evaluate both branches: encoded with  test , each branch is wrapped in a λ and applied only once chosen.</p>
`,"slide-24":`<p>Fixpoint  is notation for the primitive  fix</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fixpoint</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> factorial</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> O</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 1</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> S</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> factorial n'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Print</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> factorial.</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* factorial =</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">   fix factorial (n : nat) : nat :=</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">     match n with ... end *)</span></span></code></pre>
</div><p>The functional  g  from before</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> g</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (fct </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> -></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) (n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  match</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">with</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> O</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =></span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 1</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> S</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n' </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> fct n'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  end</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> factorial'</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  fix</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> f (n </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> g f n.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Example</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> factorial'_5</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> factorial' </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">5</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 120</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Proof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">. </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">reflexivity</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">. </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Qed</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span></span></code></pre>
</div><p>But  omega  cannot even be written down</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fail</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> Definition</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> omega</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x x) (</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x x).</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* Error: The term </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> has type </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"forall x : ?T, ?T0"</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> while it is expected</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">   to have type </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"?T"</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> (… that would depend on itself). *)</span></span></code></pre>
</div><p>Self-application has no type. Rocq's  fix  is built in and checked to terminate — next lecture:  types .</p>
`,"slide-25":`<p>Rocq
Church: a fold
Scott: a match</p>
<p>numbers
Inductive nat := | O | S (n : nat)</p>
<p><span class="fc-math">zero λ s. λ z. z<br>succ λ n. λ s. λ z. s (n s z)</span></p>
<p><span class="fc-math">zero λ z. λ s. z<br>succ λ n. λ z. λ s. s n</span></p>
<p>lists
Inductive list A := | nil | cons (h : A) (t : list A)</p>
<p><span class="fc-math">nil λ c. λ n. n<br>cons λ h. λ t. λ c. λ n. c h (t c n)</span></p>
<p><span class="fc-math">nil λ n. λ c. n<br>cons λ h. λ t. λ n. λ c. c h t</span></p>
<p>head
hd_error : list A -&gt; option A</p>
<p><span class="fc-math">head λ l. l (λ h. λ r. h) d</span></p>
<p><span class="fc-math">head λ l. l d (λ h. λ t. h)</span></p>
<p>Church's  head  folds the whole list to read its first element; Scott's looks only at the outermost  cons . ( d  is a default for the empty list.)</p>
<p>P. Koopman, R. Plasmeijer, J. M. Jansen: Church Encoding of Data Types Considered Harmful for Implementations. IFL 2014.</p>
`,"slide-26":`<p>Names make α-conversion and capture our problem. Other representations make them disappear.</p>
<p>Named (this lecture)</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">Abs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"x"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">Abs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"t"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (Abs </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"f"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (Var </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"t"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">))</span></span></code></pre>
</div><p>Readable. But α-equivalent terms differ, and substitution must avoid capture.</p>
<p>de Bruijn indices</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> tm</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Var </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> nat</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> -></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Abs </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">Abs (Var </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)              </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* λx. x    *)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">Abs (Abs (Var </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">))        </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* λt. λf. t *)</span></span></code></pre>
</div><p>A variable counts the binders between it and its λ. α-equivalence is equality — but substitution must shift indices.</p>
<p>(Parametric) higher-order abstract syntax</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Fail</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> hoas</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> HAbs </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (hoas </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> hoas) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> hoas.</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* Non strictly positive occurrence *)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">Inductive</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> tm</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (V </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> Type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:=</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Var </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> V </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm V</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Abs </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (V </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm V) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm V</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm V </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm V </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">-></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tm V.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">Abs (</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> x </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Var x)     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">(* λx. x *)</span></span></code></pre>
</div><p>Reuse Rocq's own binders: substitution is function application.</p>
<p>E-AppAbs</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">App (Abs x t12) v2</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  --></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> [x ↦ v2] t12</span></span></code></pre>
</div><p>Our own  subst  — and it must avoid capture.</p>
<p>E-AppAbs</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">App (Abs t12) v2</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  --></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> lower </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">subst</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (lift </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v2) t12)</span></span></code></pre>
</div><p>Lift  v2  under the binder, replace index 0, lower the rest.</p>
<p>E-AppAbs</p>
<div class="language-coq vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">coq</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> V </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> App (Abs (F V)) (v V))</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  --></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">fun</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> V </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> squash (F (tm V) (v V)))</span></span></code></pre>
</div><p>F (tm V) (v V) : Rocq's own application substitutes. No names, no shifting, no capture.</p>
`,"slide-27":`<p>The calculus</p>
<p>The foundation of a programming language:  abstraction  and  application .
Computation is β-reduction; the evaluation strategy is part of the semantics.
Substitution is subtle: bound variables, capture, α-conversion.</p>
<p>Programming with it</p>
<p>Booleans, numbers and lists encoded as functions — the root of data in functional languages.
Recursion via  fix ; not every term terminates ( omega ).
A sound interpreter in Rocq, with fuel.</p>
<p>Next: types — they rule out stuck terms and, as Rocq shows,  omega  too.</p>
`};export{s as default};
