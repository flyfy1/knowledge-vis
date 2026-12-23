# The Tiny (小机): shared machine specification

The toy computer that rungs 3 to 6 of "Computing from First Principles" build together
(`specs/computing-first-principles-series.md` §3). Each essay copies the tables it needs into its own `models.js`
(no imports between pages) and pins them in its tests against the vectors below.

Status 2026-12-23 (independently reviewed; no operation, code or flag rule changed): the **ALU part is fixed** by F3 (`from-truth-tables-to-an-alu`). Everything under "Left for F5" is
open and belongs to the writer of `build-a-tiny-computer`. Change a fixed row only together with F3's models, tests and
prose (chapter 7 in both languages).

## 1. Fixed

Source column: "series" = given by the series design (§3 rule 1, §3.3, §3.5); "F3" = decided here.

| Item | Value | Source |
|---|---|---|
| Name | zh 小机, en the Tiny | series |
| Data width | 8 bits; `b7` is the highest bit, `b0` the lowest | series |
| Address width | 8 bits (256 addresses) | series |
| Registers visible to the ALU | one accumulator; operand A is the accumulator, operand B the other input | series; A/B roles F3 |
| Instruction shape | 4-bit opcode + 8-bit address | series (opcode values left for F5) |
| Flags | Z (zero), N (negative), C (carry); no overflow flag | series; "no V" F3 |

### 1.1 ALU operations

Inputs: A (8 bits), B (8 bits), `op` = `s2 s1 s0` (3 bits). Outputs: R (8 bits), Z, N, C. The ALU is combinational: it
stores nothing, and R and all three flags are always driven.

| op | Name | R | C |
|---|---|---|---|
| 000 | ADD | (A + B) mod 256 | carry out of bit 7: 1 if A + B ≥ 256 |
| 001 | SUB | (A − B) mod 256, computed as A + (NOT B) + 1 | carry out of bit 7: **1 if A ≥ B (no borrow), 0 if A < B (borrow)**, unsigned |
| 010 | AND | A AND B, bitwise | 0 |
| 011 | OR | A OR B, bitwise | 0 |
| 100 | XOR | A XOR B, bitwise | 0 |
| 101 | SHL | A shifted left by 1, 0 enters at bit 0; B ignored | old bit 7 of A |
| 110 | SHR | A shifted right by 1 (logical), 0 enters at bit 7; B ignored | old bit 0 of A |
| 111 | PASS | B; A ignored | 0 |

### 1.2 Flag rules (all eight operations)

- **Z** = 1 exactly when R = 0 (all eight bits), otherwise 0.
- **N** = bit 7 of R.
- **C** = the column above. It is never "unchanged": the ALU has no memory, so an operation without a carry gives 0.

Consequences to keep in the prose:

- There is no carry input: ADD does not add the old C.
- After SUB: equal ⇔ Z = 1; unsigned A < B ⇔ C = 0; unsigned A ≥ B ⇔ C = 1. This is the same convention as
  `switches-that-compute` ch8.
- N alone does **not** decide signed A < B: it is wrong for 16,384 of the 65,536 pairs (those where A − B overflows).
  The Tiny's "less than" is therefore unsigned and uses C.
- **Signed comparison needs no V.** Flip the top bit of both numbers, then compare unsigned: signed A < B ⇔ C = 0 after
  (A XOR 128) SUB (B XOR 128). Exact for all 65,536 pairs (checked in F3's tests). On the accumulator machine this is two
  extra XORs with the constant 128 and one temporary.
- The sign of a single number is N after any operation that delivers it (PASS included), and "is it zero" is Z. No
  subtraction is involved, so neither can be spoilt by overflow. A jump on N is therefore a sign test, never "less than".
- C never survives another ALU operation, because every operation drives it. PASS drives it to 0, so if F5 lets a load
  update the stored flags, a program must use C (jump on it) before its next load. A store need not go through the ALU.
- NOT A is XOR with 255. A comparison is SUB with R thrown away.
- Codes 000 to 011 are the same four operations, in the same order, as the ALU of `switches-that-compute` ch8. One
  difference: there C always shows the adder's carry; here C is 0 after AND and OR.

### 1.3 Why these codes

`s0` is the subtract line: it inverts B and is the carry-in. AND and XOR have `s0` = 0, so the adder's own generate (A AND
B) and propagate (A XOR B) signals serve as their rows, which saves 16 gates.

Gate-level reference (F3's netlist; two-input AND/OR/XOR and NOT each count 1 gate and 1 delay): ripple carry 182 gates,
depth 25; Kogge–Stone carry 233 gates, depth 17. Swapped gate for gate into NANDs, as `switches-that-compute` counts (NOT 1,
AND 2, OR 3, XOR 4), the ripple version is 479; that essay's own ALU, with four operations and two flags, is 281. These are results of that netlist, not part of the specification.

### 1.4 Test vectors

Decimal A, B and R. F3's `tests/models.cjs` reads this table and checks it, and checks the definition and both netlists for
all 8 × 65,536 inputs.

<!-- vectors:start -->
| op | A | B | R | Z | N | C |
|---|---|---|---|---|---|---|
| ADD | 0 | 0 | 0 | 1 | 0 | 0 |
| ADD | 100 | 27 | 127 | 0 | 0 | 0 |
| ADD | 100 | 28 | 128 | 0 | 1 | 0 |
| ADD | 255 | 1 | 0 | 1 | 0 | 1 |
| ADD | 200 | 100 | 44 | 0 | 0 | 1 |
| ADD | 255 | 255 | 254 | 0 | 1 | 1 |
| SUB | 0 | 0 | 0 | 1 | 0 | 1 |
| SUB | 10 | 1 | 9 | 0 | 0 | 1 |
| SUB | 5 | 7 | 254 | 0 | 1 | 0 |
| SUB | 0 | 1 | 255 | 0 | 1 | 0 |
| SUB | 0 | 255 | 1 | 0 | 0 | 0 |
| SUB | 128 | 1 | 127 | 0 | 0 | 1 |
| SUB | 100 | 156 | 200 | 0 | 1 | 0 |
| AND | 202 | 172 | 136 | 0 | 1 | 0 |
| AND | 240 | 15 | 0 | 1 | 0 | 0 |
| OR | 202 | 172 | 238 | 0 | 1 | 0 |
| OR | 0 | 0 | 0 | 1 | 0 | 0 |
| XOR | 202 | 172 | 102 | 0 | 0 | 0 |
| XOR | 90 | 90 | 0 | 1 | 0 | 0 |
| XOR | 90 | 255 | 165 | 0 | 1 | 0 |
| SHL | 1 | 77 | 2 | 0 | 0 | 0 |
| SHL | 128 | 0 | 0 | 1 | 0 | 1 |
| SHL | 193 | 0 | 130 | 0 | 1 | 1 |
| SHR | 1 | 77 | 0 | 1 | 0 | 1 |
| SHR | 128 | 0 | 64 | 0 | 0 | 0 |
| SHR | 255 | 0 | 127 | 0 | 0 | 1 |
| PASS | 99 | 0 | 0 | 1 | 0 | 0 |
| PASS | 0 | 200 | 200 | 0 | 1 | 0 |
<!-- vectors:end -->

## 2. Left for F5

Nothing here is decided. Notes in brackets are what the ALU makes possible, not decisions.

- The instruction table: which of the "about 12" instructions exist, their names, and all 4-bit opcode values
  [the ALU's 3-bit `op` could be three bits of the opcode: eight codes for ALU instructions, with PASS as the load, and
  eight left for store, jump, conditional jumps, halt and, if F6's pointers need them, indirect load and store].
- How 12 instruction bits sit in 8-bit memory, and whether an instruction can carry an immediate operand.
- Which instructions update the stored flags, and which leave them alone (loads, stores, jumps); the flag register itself.
  F3's prose says only that a load can go through PASS and refresh the flags on the way.
- Conditional jumps: which flags they test. (Series: jump on a flag is chapter 6 of F5.) [Z and C are enough for =, ≠, <
  and ≥, unsigned directly and signed by the top-bit rule in 1.2; > and ≤ swap the operands or test both flags. A jump on N
  is optional. F6's `while (n > 0)` is "Z = 0" if n is unsigned; if n is signed, it needs N as well.]
- Program counter, instruction register, control lines and the fetch / decode / execute sequence.
- Register, RAM and clocking details (shared with F4), reset values, the start address, input/output addresses, HALT.
- Which of the eight ALU operations the instruction set exposes; there is no multiply (F3 ch6 says rung 5 multiplies with a
  short program).
