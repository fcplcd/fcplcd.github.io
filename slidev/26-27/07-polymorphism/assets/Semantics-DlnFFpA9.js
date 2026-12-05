const t=`(* Every Rocq snippet shown in lecture 3 (syntax and semantics).
   Compile: nix develop -c rocq compile rocq/Semantics.v *)
From Stdlib Require Import Relations Arith Lia.

(* ---------- Syntax: abstract syntax of arithmetic terms ---------- *)

Inductive term : Set :=
| Zero : term
| Succ : term -> term
| Add  : term -> term -> term.

(* succ 0 + 0, after parsing *)
Check Add (Succ Zero) Zero.

(* ---------- Semantics: the Booleans ---------- *)

Inductive tm : Set :=
| TTrue  : tm
| TFalse : tm
| If     : tm -> tm -> tm -> tm.

Variant value : tm -> Prop :=
| v_true  : value TTrue
| v_false : value TFalse.

Reserved Notation "t '-->' t'" (at level 40).

Inductive step : tm -> tm -> Prop :=
| E_IfTrue  : forall t2 t3,
    If TTrue t2 t3 --> t2
| E_IfFalse : forall t2 t3,
    If TFalse t2 t3 --> t3
| E_If      : forall t1 t1' t2 t3,
    t1 --> t1' ->
    If t1 t2 t3 --> If t1' t2 t3
where "t '-->' t'" := (step t t').

(* inversion vs. destruct on the same hypothesis *)
Goal forall t2 t3 t'', If TTrue t2 t3 --> t'' -> t2 = t''.
Proof. intros t2 t3 t'' H2. destruct H2. Show 1. Show 2. Show 3. Abort.
Goal forall t2 t3 t'', If TTrue t2 t3 --> t'' -> t2 = t''.
Proof. intros t2 t3 t'' H2. inversion H2. Show. Abort.

(* The derivation tree of the example, as a proof term *)
Module Ex.
Definition s := If TTrue TFalse TFalse.
Definition t := If s TTrue TTrue.
Definition u := If TFalse TTrue TTrue.

Example deriv : If t TFalse TFalse --> If u TFalse TFalse :=
  E_If _ _ _ _ (E_If _ _ _ _ (E_IfTrue TFalse TFalse)).

Example deriv' : If t TFalse TFalse --> If u TFalse TFalse.
Proof. apply E_If. apply E_If. apply E_IfTrue. Qed.
End Ex.

(* ---------- Determinism ---------- *)

Theorem step_deterministic : forall t t' t'',
  t --> t' -> t --> t'' -> t' = t''.
Proof.
  intros t t' t'' H1 H2.
  generalize dependent t''.
  induction H1; intros t'' H2.
  - inversion H2.
    + subst.
      reflexivity.
    + subst.
      inversion H4.
  - inversion H2.          (* E-IfFalse: analogous *)
    + subst.
      reflexivity.
    + subst.
      inversion H4.
  - inversion H2.
    + subst.
      inversion H1.
    + subst.
      inversion H1.
    + subst.
      rewrite (IHstep t1'0 H5).
      reflexivity.
Qed.

(* ---------- Normal forms ---------- *)

Definition normal_form (t : tm) : Prop := ~ exists t', t --> t'.

Theorem value_is_nf : forall t, value t -> normal_form t.
Proof.
  intros t Hv [t' Hs]. inversion Hv; subst; inversion Hs.
Qed.

(* The constructive version: every If steps. *)
Lemma if_steps : forall t1 t2 t3, exists t', If t1 t2 t3 --> t'.
Proof.
  induction t1; intros t2 t3.
  - exists t2. constructor.
  - exists t3. constructor.
  - destruct (IHt1_1 t1_2 t1_3) as [t' Hs].
    exists (If t' t2 t3). constructor. assumption.
Qed.

Theorem nf_is_value : forall t, normal_form t -> value t.
Proof.
  intros [] Hnf.
  - constructor.
  - constructor.
  - exfalso. apply Hnf. apply if_steps.
Qed.

(* ---------- Multi-step evaluation ---------- *)

(* The reflexive, transitive closure, with exactly the three rules of the slide:
   rt_step, rt_refl and rt_trans. *)
Definition multi : tm -> tm -> Prop := clos_refl_trans tm step.
Notation "t '-->*' t'" := (multi t t') (at level 40).
Print clos_refl_trans.

Theorem nf_unique : forall t u u',
  multi t u -> multi t u' -> normal_form u -> normal_form u' -> u = u'.
Proof.
  intros t u u' H1 H2 Hu Hu'.
  apply clos_rt_rt1n in H1. apply clos_rt_rt1n in H2.
  generalize dependent u'.
  induction H1 as [t | t t1 u Hs1 H1 IH]; intros u' H2 Hu'.
  - inversion H2 as [| t2 u'' Hs2 _]; subst.
    + reflexivity.
    + exfalso. apply Hu. exists t2. assumption.
  - inversion H2 as [| t2 u'' Hs2 H2']; subst.
    + exfalso. apply Hu'. exists t1. assumption.
    + rewrite (step_deterministic _ _ _ Hs1 Hs2) in IH.
      apply IH; assumption.
Qed.

(* ---------- Termination ---------- *)

Fixpoint size (t : tm) : nat :=
  match t with
  | TTrue => 0
  | TFalse => 0
  | If t1 t2 t3 => 1 + size t1 + size t2 + size t3
  end.

Lemma step_decreases : forall t t', t --> t' -> size t' < size t.
Proof.
  intros t t' H. induction H; simpl; lia.
Qed.

Theorem termination : forall t, exists t', multi t t' /\\ normal_form t'.
Proof.
  intros t. induction t as [t IH] using (well_founded_induction
    (well_founded_ltof _ size)).
  destruct t as [| | t1 t2 t3].
  - exists TTrue. split. apply rt_refl. apply value_is_nf. constructor.
  - exists TFalse. split. apply rt_refl. apply value_is_nf. constructor.
  - destruct (if_steps t1 t2 t3) as [t' Hs].
    destruct (IH t' (step_decreases _ _ Hs)) as [t'' [Hm Hnf]].
    exists t''. split; [| assumption].
    eapply rt_trans. apply rt_step. exact Hs. exact Hm.
Qed.

(* ---------- Relation (specification) vs. function (implementation) ---------- *)

Fixpoint step_fn (t : tm) : option tm :=
  match t with
  | If TTrue t2 t3  => Some t2
  | If TFalse t2 t3 => Some t3
  | If t1 t2 t3     =>
      match step_fn t1 with
      | Some t1' => Some (If t1' t2 t3)
      | None     => None
      end
  | _ => None
  end.

Theorem step_fn_sound : forall t t',
  step_fn t = Some t' -> t --> t'.
Proof.
  induction t as [| | t1 IH1 t2 _ t3 _]; simpl; intros t' H;
    try discriminate.
  destruct t1; try (injection H as <-; constructor).
  destruct (step_fn (If t1_1 t1_2 t1_3)) eqn:E; try discriminate.
  injection H as <-. constructor. apply IH1. reflexivity.
Qed.

Theorem step_fn_complete : forall t t',
  t --> t' -> step_fn t = Some t'.
Proof.
  intros t t' H. induction H; simpl; try reflexivity.
  destruct t1; try (inversion H; fail).
  rewrite IHstep. reflexivity.
Qed.

Compute step_fn (If Ex.t TFalse TFalse).

(* An interpreter: evaluates a term all the way to its value. *)
Fixpoint eval (t : tm) : tm :=
  match t with
  | If t1 t2 t3 =>
      match eval t1 with
      | TTrue  => eval t2
      | TFalse => eval t3
      | t1'    => If t1' t2 t3
      end
  | v => v
  end.

Lemma eval_value : forall t, value (eval t).
Proof.
  induction t as [| | t1 IH1 t2 IH2 t3 IH3]; simpl; try constructor.
  destruct (eval t1); try assumption. inversion IH1.
Qed.

Lemma multi_if : forall t1 t1' t2 t3,
  t1 -->* t1' -> If t1 t2 t3 -->* If t1' t2 t3.
Proof.
  intros t1 t1' t2 t3 H. induction H.
  - apply rt_step. apply E_If. assumption.
  - apply rt_refl.
  - eapply rt_trans; eassumption.
Qed.

(* The bridge: the interpreter computes exactly the value the spec allows. *)
Theorem eval_sound : forall t, t -->* eval t.
Proof.
  induction t as [| | t1 IH1 t2 IH2 t3 IH3]; simpl; try apply rt_refl.
  pose proof (eval_value t1) as V.
  destruct (eval t1) eqn:E.
  - eapply rt_trans. apply (multi_if _ _ t2 t3 IH1).
    eapply rt_trans. apply rt_step. apply E_IfTrue. exact IH2.
  - eapply rt_trans. apply (multi_if _ _ t2 t3 IH1).
    eapply rt_trans. apply rt_step. apply E_IfFalse. exact IH3.
  - inversion V.
Qed.

Theorem eval_complete : forall t v, t -->* v -> value v -> eval t = v.
Proof.
  intros t v H Hv.
  apply (nf_unique t); [apply eval_sound | exact H | |];
    apply value_is_nf; [apply eval_value | exact Hv].
Qed.

Compute eval (If Ex.t TFalse TFalse).   (* = TFalse *)

(* ---------- Big-step semantics ---------- *)

Reserved Notation "t '==>' v" (at level 40).

Inductive bigstep : tm -> tm -> Prop :=
| B_Value   : forall v, value v -> v ==> v
| B_IfTrue  : forall t1 t2 t3 v2,
    t1 ==> TTrue -> t2 ==> v2 -> If t1 t2 t3 ==> v2
| B_IfFalse : forall t1 t2 t3 v3,
    t1 ==> TFalse -> t3 ==> v3 -> If t1 t2 t3 ==> v3
where "t '==>' v" := (bigstep t v).

(* ---------- Denotational semantics ---------- *)

Fixpoint denote (t : tm) : bool :=
  match t with
  | TTrue => true
  | TFalse => false
  | If t1 t2 t3 => if denote t1 then denote t2 else denote t3
  end.

Compute denote (If Ex.t TFalse TFalse).
`;export{t as default};
