const n=`(* Lecture 7: polymorphism. Every snippet on the slides is here. *)
From Stdlib Require Import String List.
Import ListNotations.
Open Scope string_scope.

(* ---------- Polymorphism in Rocq ---------- *)

Module InRocq.

  (* the STLC way: one identity per type *)
  Definition idNat  (x : nat)  : nat  := x.
  Definition idBool (x : bool) : bool := x.

  (* one identity for all types: the type is an argument *)
  Definition id (X : Type) (x : X) : X := x.

  Check id : forall X : Type, X -> X.
  Check id nat 5 : nat.                 (* id [Nat] 5 *)

  Definition double (X : Type) (f : X -> X) (a : X) : X := f (f a).

  Definition doubleNat  := double nat.
  Definition doubleBool := double bool.

  Example double_S : doubleNat S 3 = 5.
  Proof. reflexivity. Qed.

  (* the type argument can be left to Rocq: it is inferred *)
  Check id _ 5.
  Arguments id {X} x.
  Check id 5.                          (* id [?X] 5, ?X := nat *)
  Check @id nat 5.                     (* explicit again *)

End InRocq.

(* ---------- Syntax ---------- *)

(* monotypes: no quantifier inside *)
Inductive ty : Type :=
| TVar  : string -> ty
| Bool  : ty
| Arrow : ty -> ty -> ty.

Notation "T1 → T2" := (Arrow T1 T2) (at level 30, right associativity).

(* polytypes: quantifiers only at the top *)
Inductive poly : Type :=
| Mono   : ty -> poly
| Forall : string -> poly -> poly.

Coercion Mono : ty >-> poly.

Inductive tm : Type :=
| Var    : string -> tm
| Abs    : string -> ty -> tm -> tm      (* λx:T. t *)
| App    : tm -> tm -> tm
| TAbs   : string -> tm -> tm            (* λX. t *)
| TApp   : tm -> ty -> tm                (* t [T] *)
| TTrue  : tm
| TFalse : tm
| If     : tm -> tm -> tm -> tm.

(* ---------- Type substitution ---------- *)

(* [X ↦ U] T *)
Fixpoint tsubst (X : string) (U T : ty) : ty :=
  match T with
  | TVar Y      => if String.eqb X Y then U else T
  | Bool        => Bool
  | Arrow T1 T2 => Arrow (tsubst X U T1) (tsubst X U T2)
  end.

(* [X ↦ U] P: a quantifier ∀X binds X, so the substitution stops there *)
Fixpoint psubst (X : string) (U : ty) (P : poly) : poly :=
  match P with
  | Mono T     => Mono (tsubst X U T)
  | Forall Y P => if String.eqb X Y then Forall Y P else Forall Y (psubst X U P)
  end.

Notation "'[' X ':=' U ']' P" := (psubst X U P) (at level 0, P at level 0).

(* ---------- Typing contexts: term and type variables ---------- *)

Inductive binding : Type :=
| TmBind : string -> ty -> binding     (* x : T *)
| TyBind : string -> binding.          (* X *)

Definition context := list binding.

Fixpoint lookup (Γ : context) (x : string) : option ty :=
  match Γ with
  | []              => None
  | TmBind y T :: Γ => if String.eqb x y then Some T else lookup Γ x
  | TyBind _ :: Γ   => lookup Γ x
  end.

Notation "Γ ',' x ':' T" := (TmBind x T :: Γ) (at level 45, left associativity, x at next level).
Notation "Γ ',,' X" := (TyBind X :: Γ) (at level 45, left associativity).

(* ---------- The typing relation ---------- *)

Reserved Notation "Γ '⊢' t '∈' P" (at level 50, t at next level).

Inductive has_type : context -> tm -> poly -> Prop :=
| T_Var   : forall Γ x T,
    lookup Γ x = Some T ->
    Γ ⊢ Var x ∈ T
| T_Abs   : forall Γ x (T1 T2 : ty) t2,
    Γ , x : T1 ⊢ t2 ∈ T2 ->
    Γ ⊢ Abs x T1 t2 ∈ (T1 → T2)
| T_App   : forall Γ t1 t2 (T11 T12 : ty),
    Γ ⊢ t1 ∈ (T11 → T12) ->
    Γ ⊢ t2 ∈ T11 ->
    Γ ⊢ App t1 t2 ∈ T12
| T_TAbs  : forall Γ X t2 P2,
    Γ ,, X ⊢ t2 ∈ P2 ->
    Γ ⊢ TAbs X t2 ∈ Forall X P2
| T_TApp  : forall Γ t1 X P12 T2,
    Γ ⊢ t1 ∈ Forall X P12 ->
    Γ ⊢ TApp t1 T2 ∈ [X := T2] P12
| T_True  : forall Γ, Γ ⊢ TTrue ∈ Bool
| T_False : forall Γ, Γ ⊢ TFalse ∈ Bool
| T_If    : forall Γ t1 t2 t3 (T : ty),
    Γ ⊢ t1 ∈ Bool -> Γ ⊢ t2 ∈ T -> Γ ⊢ t3 ∈ T ->
    Γ ⊢ If t1 t2 t3 ∈ T
where "Γ '⊢' t '∈' P" := (has_type Γ t P).

(* ---------- Typing derivations ---------- *)

Definition id := TAbs "X" (Abs "x" (TVar "X") (Var "x")).

Example id_poly :
  [] ⊢ id ∈ Forall "X" (TVar "X" → TVar "X").
Proof.
  apply T_TAbs.
  apply T_Abs.
  apply T_Var. reflexivity.
Qed.

Example id_bool :
  [] ⊢ App (TApp id Bool) TTrue ∈ Bool.
Proof.
  apply T_App with (T11 := Bool).
  - apply (T_TApp _ _ "X" (TVar "X" → TVar "X")).
    exact id_poly.
  - apply T_True.
Qed.

(* ---------- Prenex: no polymorphic arguments ---------- *)

(* An argument has a monotype: a term that needs a polytype for x does not type. *)
Example no_poly_arg : forall T P,
  ~ [] ⊢ Abs "x" T (TApp (Var "x") Bool) ∈ P.
Proof.
  intros T P H.
  inversion H; subst.     (* only T_Abs *)
  inversion H5; subst.    (* only T_TApp: x would need a ∀-type *)
  inversion H2.           (* but T_Var gives monotypes only *)
Qed.

(* ---------- Existential types in Rocq ---------- *)

Module Existentials.

  Record AF (X : Type) := { a : X ; f : X -> X }.

  (* {*Nat, {a=5, f=λx:Nat. succ x}} as {∃X, {a:X, f:X→X}} *)
  Definition p : { X : Type & AF X } :=
    existT AF nat {| a := 5 ; f := S |}.

  (* let {X, x} = p in ... : the client only knows some X *)
  Definition twice (q : { X : Type & AF X }) : { X : Type & AF X } :=
    match q with
    | existT _ X x => existT AF X {| a := f X x (f X x (a X x)) ; f := f X x |}
    end.

  (* An abstract counter: {∃X, {new:X, inc:X→X, get:X→Nat}} *)
  Record CounterOps (X : Type) := { new : X ; inc : X -> X ; get : X -> nat }.

  Definition Counter := { X : Type & CounterOps X }.

  Definition natCounter : Counter :=
    existT CounterOps nat {| new := 0 ; inc := S ; get := fun n => n |}.

  Definition listCounter : Counter :=
    existT CounterOps (list unit)
      {| new := [] ; inc := cons tt ; get := @length unit |}.

  (* a client: works for every implementation of the counter *)
  Definition three (c : Counter) : nat :=
    match c with
    | existT _ X ops => get X ops (inc X ops (inc X ops (inc X ops (new X ops))))
    end.

  Example three_nat  : three natCounter  = 3. Proof. reflexivity. Qed.
  Example three_list : three listCounter = 3. Proof. reflexivity. Qed.

  (* Rocq's sigma type is a *strong* sum: projT1 opens the package *)
  Example peek : projT1 natCounter = nat.
  Proof. reflexivity. Qed.

End Existentials.
`;export{n as default};
