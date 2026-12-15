const n=`(* Lecture 8: the Curry–Howard correspondence. Every snippet on the slides is here. *)

(* ---------- Proofs are terms ---------- *)

(* a proof by tactics … *)
Theorem k_tactics : forall A B : Prop, A -> B -> A.
Proof.
  intros A B a b.
  exact a.
Qed.

Print k_tactics.
(* k_tactics = fun (A B : Prop) (a : A) (_ : B) => a
     : forall A B : Prop, A -> B -> A *)

(* … is the same as writing the term *)
Definition k_term : forall A B : Prop, A -> B -> A :=
  fun A B a b => a.

(* ---------- The connectives are types ---------- *)

(* As in Rocq's standard library (Print and. Print or. Print True. Print False.):

Inductive and (A B : Prop) : Prop :=
| conj : A -> B -> A /\\ B.          (* pair *)

Inductive or (A B : Prop) : Prop :=
| or_introl : A -> A \\/ B           (* inl *)
| or_intror : B -> A \\/ B.          (* inr *)

Inductive True : Prop := I.         (* unit *)

Inductive False : Prop := .         (* empty *)
*)

Theorem and_comm_tactics : forall P Q : Prop, P /\\ Q -> Q /\\ P.
Proof.
  intros P Q H.
  destruct H as [p q].
  split.
  - exact q.
  - exact p.
Qed.

Definition and_comm_term : forall P Q : Prop, P /\\ Q -> Q /\\ P :=
  fun P Q H =>
    match H with
    | conj p q => conj q p
    end.

Definition or_comm_term : forall P Q : Prop, P \\/ Q -> Q \\/ P :=
  fun P Q H =>
    match H with
    | or_introl p => or_intror p
    | or_intror q => or_introl q
    end.

Definition false_elim : forall P : Prop, False -> P :=
  fun P f => match f with end.

(* ---------- Check: write the proof term ---------- *)

Definition imp_trans : forall A B C : Prop, (A -> B) -> (B -> C) -> A -> C :=
  fun A B C f g a => g (f a).

Definition ex_imp_ex :
  forall (X : Type) (P Q : X -> Prop),
    (exists x, P x) -> (forall x, P x -> Q x) -> exists x, Q x :=
  fun X P Q H f =>
    match H with
    | ex_intro _ x px => ex_intro _ x (f x px)
    end.

(* ---------- Cut elimination is evaluation ---------- *)

(* a proof with detours: introduce ⇒ and ∧, eliminate them at once *)
Definition detour : forall A B : Prop, A -> B -> A :=
  fun A B a b =>
    match conj ((fun x : A => x) a) b with   (* ∧I, then ∧E *)
    | conj x _ => x
    end.

Eval cbv in detour.
(* = fun (A B : Prop) (a : A) (_ : B) => a
     : forall A B : Prop, A -> B -> A *)

Example detour_is_k : detour = k_term.
Proof. reflexivity. Qed.
`;export{n as default};
