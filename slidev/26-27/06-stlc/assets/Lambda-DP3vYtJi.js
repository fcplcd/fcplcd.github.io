const t=`(* Lecture 4: the untyped λ-calculus. Every snippet on the slides is here. *)
From Stdlib Require Import String List Relations.
Import ListNotations.
Open Scope string_scope.

(* Syntax *)
Definition var := string.

Inductive tm : Type :=
| Var : var -> tm
| Abs : var -> tm -> tm
| App : tm -> tm -> tm.

Variant value : tm -> Prop :=
| v_abs : forall x t, value (Abs x t).

Definition id := Abs "x" (Var "x").

Fixpoint fv (t : tm) : list var :=
  match t with
  | Var x     => [x]
  | Abs x t1  => remove string_dec x (fv t1)
  | App t1 t2 => fv t1 ++ fv t2
  end.

Definition closed (t : tm) := fv t = [].

Example id_closed : closed id.
Proof. reflexivity. Qed.

Compute fv (Abs "x" (App (Var "x") (Var "y"))).   (* = ["y"] *)

(* Substitution: [x ↦ s] t *)
Fixpoint subst (x : var) (s t : tm) : tm :=
  match t with
  | Var y     => if String.eqb x y then s else t
  | Abs y t1  => if String.eqb x y then t else Abs y (subst x s t1)
  | App t1 t2 => App (subst x s t1) (subst x s t2)
  end.

Notation "'[' x '↦' s ']' t" := (subst x s t) (at level 0, t at level 0).

(* The bound variable shadows x: nothing to substitute. *)
Compute [ "x" ↦ Var "y" ] (Abs "x" (Var "x")).    (* = Abs "x" (Var "x") *)

(* Variable capture: the free z of s gets bound. *)
Compute [ "x" ↦ Var "z" ] (Abs "z" (Var "x")).    (* = Abs "z" (Var "z") *)

(* If s is closed, substitution cannot capture: no new free variables appear. *)
Lemma in_remove_iff : forall x y l,
  In y (remove string_dec x l) <-> In y l /\\ y <> x.
Proof.
  intros x y l. split.
  - intros H. apply in_remove in H. exact H.
  - intros [H1 H2]. apply in_in_remove; assumption.
Qed.

Lemma subst_closed_fv : forall x s t y,
  closed s -> In y (fv ([x ↦ s] t)) -> In y (fv t) /\\ y <> x.
Proof.
  intros x s t y Hs. unfold closed in Hs.
  induction t as [z | z t1 IH | t1 IH1 t2 IH2]; simpl; intros H.
  - destruct (String.eqb x z) eqn:E.
    + rewrite Hs in H. destruct H.
    + simpl in H. destruct H as [H | []]. subst.
      apply String.eqb_neq in E. split; [left; reflexivity | congruence].
  - destruct (String.eqb x z) eqn:E.
    + apply String.eqb_eq in E. subst. simpl in H.
      apply in_remove_iff in H. split; [apply in_remove_iff; exact H | apply H].
    + simpl in H. apply in_remove_iff in H. destruct H as [H Hyz].
      destruct (IH H) as [H1 H2]. split; [apply in_remove_iff; auto | exact H2].
  - apply in_app_or in H. destruct H as [H | H].
    + destruct (IH1 H). split; [apply in_or_app; left |]; assumption.
    + destruct (IH2 H). split; [apply in_or_app; right |]; assumption.
Qed.

(* Operational semantics: call by value *)
Reserved Notation "t '-->' t'" (at level 40).

Inductive step : tm -> tm -> Prop :=
| E_App1   : forall t1 t1' t2,
    t1 --> t1' ->
    App t1 t2 --> App t1' t2
| E_App2   : forall v1 t2 t2',
    value v1 ->
    t2 --> t2' ->
    App v1 t2 --> App v1 t2'
| E_AppAbs : forall x t12 v2,
    value v2 ->
    App (Abs x t12) v2 --> [x ↦ v2] t12
where "t '-->' t'" := (step t t').

Notation "t '-->*' t'" := (clos_refl_trans tm step t t') (at level 40).

(* Programming: Church booleans *)
Definition tru  := Abs "t" (Abs "f" (Var "t")).
Definition fls  := Abs "t" (Abs "f" (Var "f")).
Definition test := Abs "l" (Abs "m" (Abs "n" (App (App (Var "l") (Var "m")) (Var "n")))).
Definition and  := Abs "b" (Abs "c" (App (App (Var "b") (Var "c")) fls)).

(* test tru tru fls -->* tru, one step at a time. Each step: rt_trans with a
   single step whose derivation [rules] build, then compute the substitution. *)
Tactic Notation "reduce" "by" tactic(rules) :=
  eapply rt_trans;
  [apply rt_step; rules; constructor | simpl; fold tru fls].

Lemma test_tru : App (App (App test tru) tru) fls -->* tru.
Proof.
  reduce by apply E_App1, E_App1, E_AppAbs.  (* (λm. λn. tru m n) tru fls *)
  reduce by apply E_App1, E_AppAbs.          (* (λn. tru tru n) fls *)
  reduce by apply E_AppAbs.                  (* tru tru fls *)
  reduce by apply E_App1, E_AppAbs.          (* (λf. tru) fls *)
  reduce by apply E_AppAbs.                  (* tru *)
  apply rt_refl.
Qed.

(* An interpreter: one step, as a function *)
Definition is_value (t : tm) : bool :=
  match t with Abs _ _ => true | _ => false end.

Fixpoint step_fn (t : tm) : option tm :=
  match t with
  | App (Abs x t12 as v1) t2 =>
      if is_value t2 then Some ([x ↦ t2] t12)
      else option_map (App v1) (step_fn t2)
  | App t1 t2 => option_map (fun t1' => App t1' t2) (step_fn t1)
  | _ => None
  end.

Lemma is_value_sound : forall t, is_value t = true -> value t.
Proof. intros [] H; try discriminate. constructor. Qed.

Theorem step_fn_sound : forall t t', step_fn t = Some t' -> t --> t'.
Proof.
  induction t as [x | x t IH | t1 IH1 t2 IH2]; intros t' H; try discriminate.
  destruct t1 as [y | y t12 | t11 t12].
  - discriminate.
  - simpl in H. destruct (is_value t2) eqn:V.
    + injection H as <-. apply E_AppAbs, is_value_sound, V.
    + destruct (step_fn t2) as [t2' |] eqn:S; [| discriminate].
      injection H as <-. apply E_App2; [constructor | apply IH2; reflexivity].
  - change (option_map (fun t1' => App t1' t2) (step_fn (App t11 t12)) = Some t') in H.
    destruct (step_fn (App t11 t12)) as [t1' |] eqn:S; [| discriminate].
    injection H as <-. apply E_App1, IH1. reflexivity.
Qed.

(* Evaluation may not terminate, so the interpreter takes fuel:
   Rocq accepts only total functions. *)
Fixpoint eval (fuel : nat) (t : tm) : tm :=
  match fuel with
  | O => t
  | S n => match step_fn t with
           | Some t' => eval n t'
           | None => t
           end
  end.

Theorem eval_sound : forall n t, t -->* eval n t.
Proof.
  induction n as [| n IH]; intros t; simpl.
  - apply rt_refl.
  - destruct (step_fn t) as [t' |] eqn:S.
    + eapply rt_trans; [apply rt_step, step_fn_sound, S | apply IH].
    + apply rt_refl.
Qed.

(* The same lemma, now by computation *)
Lemma test_tru' : App (App (App test tru) tru) fls -->* tru.
Proof. exact (eval_sound 5 _). Qed.

Compute eval 10 (App (App and tru) fls).   (* = fls *)

(* Pairs *)
Definition pair := Abs "f" (Abs "s" (Abs "b" (App (App (Var "b") (Var "f")) (Var "s")))).
Definition fst  := Abs "p" (App (Var "p") tru).
Definition snd  := Abs "p" (App (Var "p") fls).

Example fst_pair : App fst (App (App pair tru) fls) -->* tru.
Proof. exact (eval_sound 10 _). Qed.

(* Church numerals *)
Definition c0  := Abs "s" (Abs "z" (Var "z")).
Definition c1  := Abs "s" (Abs "z" (App (Var "s") (Var "z"))).
Definition scc := Abs "n" (Abs "s" (Abs "z" (App (Var "s") (App (App (Var "n") (Var "s")) (Var "z"))))).

(* Call by value stops under the λ: scc c1 is not c2, syntactically. *)
Example scc_c1 : App scc c1 -->* Abs "s" (Abs "z" (App (Var "s") (App (App c1 (Var "s")) (Var "z")))).
Proof. exact (eval_sound 10 _). Qed.

(* Divergence *)
Definition omega := App (Abs "x" (App (Var "x") (Var "x"))) (Abs "x" (App (Var "x") (Var "x"))).

Example omega_steps : omega --> omega.
Proof. apply E_AppAbs. constructor. Qed.

Compute eval 1000 omega.   (* = omega, for any amount of fuel *)

(* Rocq's own recursion is the primitive fix, checked to terminate *)
Fixpoint factorial (n : nat) : nat :=
  match n with
  | O => 1
  | S n' => n * factorial n'
  end.

Print factorial.
(* factorial = fix factorial (n : nat) : nat := match n with ... end *)

(* The recursive call as a parameter: the functional g of the slides *)
Definition g (fct : nat -> nat) (n : nat) : nat :=
  match n with
  | O => 1
  | S n' => n * fct n'
  end.

Definition factorial' := fix f (n : nat) : nat := g f n.

Example factorial'_5 : factorial' 5 = 120.
Proof. reflexivity. Qed.

(* Self-application has no type: omega cannot even be written in Rocq. *)
Fail Definition omega' := (fun x => x x) (fun x => x x).

(* Data in Rocq: inductive types *)
Print nat.
Print list.
Check hd_error.   (* : forall A, list A -> option A *)

(* Representing binders *)
Module DeBruijn.
  Inductive tm : Type :=
  | Var : nat -> tm
  | Abs : tm -> tm
  | App : tm -> tm -> tm.

  Definition id  := Abs (Var 0).                (* λx. x    *)
  Definition tru := Abs (Abs (Var 1)).          (* λt. λf. t *)

  (* Substitution must shift indices when it goes under a binder. *)
  Fixpoint lift (c : nat) (t : tm) : tm :=        (* ↑¹ above c *)
    match t with
    | Var k => if Nat.leb c k then Var (S k) else Var k
    | Abs t1 => Abs (lift (S c) t1)
    | App t1 t2 => App (lift c t1) (lift c t2)
    end.

  Fixpoint lower (c : nat) (t : tm) : tm :=       (* ↑⁻¹ above c *)
    match t with
    | Var k => if Nat.ltb c k then Var (pred k) else Var k
    | Abs t1 => Abs (lower (S c) t1)
    | App t1 t2 => App (lower c t1) (lower c t2)
    end.

  Fixpoint subst (j : nat) (s t : tm) : tm :=     (* [j ↦ s] t *)
    match t with
    | Var k => if Nat.eqb k j then s else Var k
    | Abs t1 => Abs (subst (S j) (lift 0 s) t1)
    | App t1 t2 => App (subst j s t1) (subst j s t2)
    end.

  Variant value : tm -> Prop := v_abs : forall t, value (Abs t).

  Inductive step : tm -> tm -> Prop :=
  | E_AppAbs : forall t12 v2, value v2 ->
      step (App (Abs t12) v2) (lower 0 (subst 0 (lift 0 v2) t12))
  | E_App1 : forall t1 t1' t2, step t1 t1' -> step (App t1 t2) (App t1' t2)
  | E_App2 : forall v1 t2 t2', value v1 -> step t2 t2' -> step (App v1 t2) (App v1 t2').

  Example tru_id : step (App tru id) (Abs id).   (* (λt. λf. t) id ⟶ λf. id *)
  Proof. apply (E_AppAbs (Abs (Var 1)) id). constructor. Qed.
End DeBruijn.

(* Higher-order abstract syntax: reuse Rocq's own binders. *)
Fail Inductive hoas : Type :=
| HAbs : (hoas -> hoas) -> hoas
| HApp : hoas -> hoas -> hoas.
(* Non strictly positive occurrence of "hoas" *)

Module PHOAS.
  Inductive tm (V : Type) : Type :=
  | Var : V -> tm V
  | Abs : (V -> tm V) -> tm V
  | App : tm V -> tm V -> tm V.
  Arguments Var {V}. Arguments Abs {V}. Arguments App {V}.

  Definition id  {V} : tm V := Abs (fun x => Var x).
  Definition tru {V} : tm V := Abs (fun t => Abs (fun f => Var t)).

  (* A closed term works for every V; a body is a function of its variable. *)
  Definition Term  := forall V, tm V.
  Definition Term1 := forall V, V -> tm V.

  (* Choosing V := tm V lets a variable stand for a whole term; squash then
     drops the extra Var layer. *)
  Fixpoint squash {V} (t : tm (tm V)) : tm V :=
    match t with
    | Var t1 => t1
    | Abs f => Abs (fun x => squash (f (Var x)))
    | App t1 t2 => App (squash t1) (squash t2)
    end.

  Variant value : Term -> Prop := v_abs : forall F : Term1, value (fun V => Abs (F V)).

  (* E-AppAbs: Rocq's own application F _ (v _) does the substitution. *)
  Inductive step : Term -> Term -> Prop :=
  | E_AppAbs : forall (F : Term1) (v : Term), value v ->
      step (fun V => App (Abs (F V)) (v V)) (fun V => squash (F (tm V) (v V)))
  | E_App1 : forall t1 t1' t2 : Term, step t1 t1' ->
      step (fun V => App (t1 V) (t2 V)) (fun V => App (t1' V) (t2 V))
  | E_App2 : forall v1 t2 t2' : Term, value v1 -> step t2 t2' ->
      step (fun V => App (v1 V) (t2 V)) (fun V => App (v1 V) (t2' V)).

  (* (λt. λf. t) id ⟶ λf. id *)
  Example tru_id :
    step (fun V => App tru id) (fun V => Abs (fun _ => id)).
  Proof.
    apply (E_AppAbs (fun V t => Abs (fun f => Var t)) (fun V => id)).
    apply (v_abs (fun V x => Var x)).
  Qed.
End PHOAS.
`;export{t as default};
