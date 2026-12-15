const n=`(* Lecture 6: the simply typed λ-calculus. Every snippet on the slides is here. *)
From Stdlib Require Import String Relations.
Open Scope string_scope.

(* ---------- Syntax ---------- *)

(* Bool is the base type: without one, there would be no type to start from. *)
Inductive ty : Type :=
| Bool  : ty
| Arrow : ty -> ty -> ty.

Notation "T1 → T2" := (Arrow T1 T2) (at level 30, right associativity).

Inductive tm : Type :=
| Var    : string -> tm
| Abs    : string -> ty -> tm -> tm      (* λx:T. t *)
| App    : tm -> tm -> tm
| TTrue  : tm
| TFalse : tm
| If     : tm -> tm -> tm -> tm.

Inductive value : tm -> Prop :=
| v_abs   : forall x T t, value (Abs x T t)
| v_true  : value TTrue
| v_false : value TFalse.

(* ---------- Semantics: call by value, as in lecture 4 ---------- *)

Fixpoint subst (x : string) (s t : tm) : tm :=
  match t with
  | Var y       => if String.eqb x y then s else t
  | Abs y T t1  => if String.eqb x y then t else Abs y T (subst x s t1)
  | App t1 t2   => App (subst x s t1) (subst x s t2)
  | TTrue       => TTrue
  | TFalse      => TFalse
  | If t1 t2 t3 => If (subst x s t1) (subst x s t2) (subst x s t3)
  end.

Notation "'[' x '↦' s ']' t" := (subst x s t) (at level 0, t at level 0).

Reserved Notation "t '-->' t'" (at level 40).

Inductive step : tm -> tm -> Prop :=
| E_App1    : forall t1 t1' t2,
    t1 --> t1' -> App t1 t2 --> App t1' t2
| E_App2    : forall v1 t2 t2',
    value v1 -> t2 --> t2' -> App v1 t2 --> App v1 t2'
| E_AppAbs  : forall x T t12 v2,
    value v2 -> App (Abs x T t12) v2 --> [x ↦ v2] t12
| E_IfTrue  : forall t2 t3, If TTrue t2 t3 --> t2
| E_IfFalse : forall t2 t3, If TFalse t2 t3 --> t3
| E_If      : forall t1 t1' t2 t3,
    t1 --> t1' -> If t1 t2 t3 --> If t1' t2 t3
where "t '-->' t'" := (step t t').

(* ---------- Typing contexts ---------- *)

Definition context := string -> option ty.

Definition empty : context := fun _ => None.

(* Γ, x:T *)
Definition update (Γ : context) (x : string) (T : ty) : context :=
  fun y => if String.eqb x y then Some T else Γ y.

Notation "Γ ',' x ':' T" := (update Γ x T) (at level 45, left associativity, x at next level).

(* ---------- The typing relation ---------- *)

Reserved Notation "Γ '⊢' t '∈' T" (at level 50, t at next level).

Inductive has_type : context -> tm -> ty -> Prop :=
| T_Var   : forall Γ x T,
    Γ x = Some T ->
    Γ ⊢ Var x ∈ T
| T_Abs   : forall Γ x T1 T2 t2,
    Γ , x : T1 ⊢ t2 ∈ T2 ->
    Γ ⊢ Abs x T1 t2 ∈ (T1 → T2)
| T_App   : forall Γ t1 t2 T11 T12,
    Γ ⊢ t1 ∈ (T11 → T12) ->
    Γ ⊢ t2 ∈ T11 ->
    Γ ⊢ App t1 t2 ∈ T12
| T_True  : forall Γ, Γ ⊢ TTrue ∈ Bool
| T_False : forall Γ, Γ ⊢ TFalse ∈ Bool
| T_If    : forall Γ t1 t2 t3 T,
    Γ ⊢ t1 ∈ Bool -> Γ ⊢ t2 ∈ T -> Γ ⊢ t3 ∈ T ->
    Γ ⊢ If t1 t2 t3 ∈ T
where "Γ '⊢' t '∈' T" := (has_type Γ t T).

(* ---------- Typing derivations ---------- *)

Example id_true : empty ⊢ App (Abs "x" Bool (Var "x")) TTrue ∈ Bool.
Proof.
  eapply T_App.
  - apply T_Abs. apply T_Var. reflexivity.
  - apply T_True.
Qed.

Example f_if :
  empty , "f" : (Bool → Bool) ⊢ App (Var "f") (If TFalse TTrue TFalse) ∈ Bool.
Proof.
  eapply T_App.
  - apply T_Var. reflexivity.
  - apply T_If; constructor.
Qed.

(* ---------- Self-application has no type ---------- *)

Lemma arrow_neq : forall T1 T2, T1 <> (T1 → T2).
Proof.
  induction T1 as [| T11 IH T12 _]; intros T2 H.
  - discriminate H.
  - injection H as H _. exact (IH _ H).
Qed.

Example self_app_untyped :
  ~ exists T1 T, empty ⊢ Abs "x" T1 (App (Var "x") (Var "x")) ∈ T.
Proof.
  intros [T1 [T H]].
  inversion H; subst.    (* only T_Abs:  x:T1 ⊢ x x ∈ T2 *)
  inversion H5; subst.   (* only T_App:  x:T1 ⊢ x ∈ T11 → T2  and  x:T1 ⊢ x ∈ T11 *)
  inversion H3; subst. inversion H6; subst. cbn in *.
  (* both look up T1:  T11 = T11 → T2 *)
  assert (E : T11 = (T11 → T2)) by congruence.
  exact (arrow_neq _ _ E).
Qed.

(* ---------- Uniqueness of types ---------- *)

Theorem type_unique : forall Γ t T T',
  Γ ⊢ t ∈ T -> Γ ⊢ t ∈ T' -> T = T'.
Proof.
  intros Γ t T T' H. generalize dependent T'.
  induction H; intros T' H'; inversion H'; subst.
  - congruence.
  - f_equal. auto.
  - match goal with Hf : Γ ⊢ t1 ∈ _ |- _ => apply IHhas_type1 in Hf end.
    congruence.
  - reflexivity.
  - reflexivity.
  - auto.
Qed.

(* ---------- Canonical forms ---------- *)

Lemma canonical_forms_bool : forall t,
  empty ⊢ t ∈ Bool -> value t -> t = TTrue \\/ t = TFalse.
Proof.
  intros t HT HV. destruct HV; inversion HT; auto.
Qed.

Lemma canonical_forms_fun : forall t T1 T2,
  empty ⊢ t ∈ (T1 → T2) -> value t -> exists x u, t = Abs x T1 u.
Proof.
  intros t T1 T2 HT HV. destruct HV; inversion HT; subst. eauto.
Qed.

(* ---------- Progress ---------- *)

Theorem progress : forall t T,
  empty ⊢ t ∈ T -> value t \\/ exists t', t --> t'.
Proof.
  intros t T HT. remember empty as Γ eqn:E.
  induction HT; subst.
  - (* T_Var: impossible in the empty context *) discriminate H.
  - (* T_Abs *) left. constructor.
  - (* T_App *) right.
    destruct (IHHT1 eq_refl) as [V1 | [t1' S1]].
    + destruct (IHHT2 eq_refl) as [V2 | [t2' S2]].
      * destruct (canonical_forms_fun _ _ _ HT1 V1) as [x [u ->]].
        exists ([x ↦ t2] u). apply E_AppAbs. exact V2.
      * exists (App t1 t2'). apply E_App2; assumption.
    + exists (App t1' t2). apply E_App1. exact S1.
  - (* T_True *)  left. constructor.
  - (* T_False *) left. constructor.
  - (* T_If *) right.
    destruct (IHHT1 eq_refl) as [V1 | [t1' S1]].
    + destruct (canonical_forms_bool _ HT1 V1) as [-> | ->].
      * exists t2. apply E_IfTrue.
      * exists t3. apply E_IfFalse.
    + exists (If t1' t2 t3). apply E_If. exact S1.
Qed.

(* ---------- Weakening and substitution ---------- *)

Definition includedin (Γ Γ' : context) :=
  forall x T, Γ x = Some T -> Γ' x = Some T.

Lemma includedin_update : forall Γ Γ' x T,
  includedin Γ Γ' -> includedin (Γ , x : T) (Γ' , x : T).
Proof.
  unfold includedin, update. intros Γ Γ' x T H y U.
  destruct (String.eqb x y); auto.
Qed.

Lemma weakening : forall Γ Γ' t T,
  includedin Γ Γ' -> Γ ⊢ t ∈ T -> Γ' ⊢ t ∈ T.
Proof.
  intros Γ Γ' t T H HT. generalize dependent Γ'.
  induction HT; intros Γ' H'; econstructor; eauto using includedin_update.
Qed.

Lemma weakening_empty : forall Γ t T,
  empty ⊢ t ∈ T -> Γ ⊢ t ∈ T.
Proof.
  intros Γ t T. apply weakening. discriminate.
Qed.

(* Preservation of types under substitution *)
Lemma substitution_preserves_typing : forall Γ x S t s T,
  Γ , x : S ⊢ t ∈ T ->
  empty ⊢ s ∈ S ->
  Γ ⊢ [x ↦ s] t ∈ T.
Proof.
  intros Γ x S t s T Ht Hs. generalize dependent T. generalize dependent Γ.
  induction t as [y | y U t1 IH | t1 IH1 t2 IH2 | | | t1 IH1 t2 IH2 t3 IH3];
    intros Γ T Ht; inversion Ht; subst; simpl.
  - (* Var *) unfold update in H1. destruct (String.eqb_spec x y).
    + injection H1 as <-. apply weakening_empty. exact Hs.
    + apply T_Var. exact H1.
  - (* Abs *) destruct (String.eqb_spec x y) as [<- | Hxy]; apply T_Abs.
    + (* x is shadowed *)
      eapply weakening; [| exact H4].
      unfold includedin, update. intros z U'.
      destruct (String.eqb x z); auto.
    + apply IH. eapply weakening; [| exact H4].
      unfold includedin, update. intros z U'.
      destruct (String.eqb_spec y z), (String.eqb_spec x z); congruence.
  - (* App *) eapply T_App; eauto.
  - constructor.
  - constructor.
  - apply T_If; eauto.
Qed.

(* ---------- Preservation ---------- *)

Theorem preservation : forall t t' T,
  empty ⊢ t ∈ T -> t --> t' -> empty ⊢ t' ∈ T.
Proof.
  intros t t' T HT. remember empty as Γ eqn:E.
  generalize dependent t'.
  induction HT; intros t' HE; subst; inversion HE; subst.
  - (* T_App, E_App1 *)   eapply T_App; eauto.
  - (* T_App, E_App2 *)   eapply T_App; eauto.
  - (* T_App, E_AppAbs *) inversion HT1; subst.
    eapply substitution_preserves_typing; eassumption.
  - (* T_If, E_IfTrue *)  assumption.
  - (* T_If, E_IfFalse *) assumption.
  - (* T_If, E_If *)      apply T_If; auto.
Qed.

(* ---------- Variants in Rocq: Inductive types ---------- *)

Module Variants.
  Inductive bool      := false | true.
  Inductive week      := Weekday | Weekend.
  Inductive optionNat := None | Some (n : Datatypes.nat).
  Inductive natList   := Nil | Cons (n : Datatypes.nat) (l : natList).
  Inductive nat       := Zero | Succ (n : nat).
End Variants.
`;export{n as default};
