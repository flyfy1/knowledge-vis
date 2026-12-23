# Existing trig lesson · Round13 bounded amendment

No prior localBRIEF present; this documents onlythe existing S1/S4/S6 tangent correction,not a newcourse. Independent source/design gate archived before this file at specs/reviews/tangent-domain-design-20261026.md.

Readerknows: circlecoordinates andsin/cos. Onequestion: when does the x=1 intersection fail toexist,and when is it merelyoutsideview? Inputθradians internally; nativeS4degrees fullturn. Findtan=sin/cos ifcos≠0,undefined at90°+180°k. S1coordinatecard/classification,S4ray/height/readout,S6currentmarker sharetangentAt. Exactknownquarterturns canonical; noepsilonregion andno thresholdturninglargefinite into∞. δfromcanonicalpole and≈sixsig operands explain displayprecision. S1specialvalues onlycanonicalstate; nearpointer snapping remains explicitoriginalbehavior.

Try89.9°/90°/90.1°:finitepositive/undefined/finitenegative. Repeat+180°andcontrastsign. S4show±3.3,S6±3.4; clippedarrows/gapsareviewlimits,notdomain. KeepNaNgapplotalgorithm; donotjoinacrosspole. S4range0..360stepany; arrows.1°/Shift1°,S1/S6arrows1°/Shift10°,Home/End0. Strict existing.1°grid representation usesintegerticks; off-gridpointerstates are notroundedonloadorstep. ExistingTRIG.set rejectsnonfinite/unknownkeyswithoutstatechange.

Finitevaluequotientcomputedfromunroundedcoordinates; roundedoperandstringsarenotanexactarithmeticidentity. Exactcanonicalcos0andtan:null aretruthful exports. Domain/period/one-sidedlimit sourcesOpenStax7.4/8.2. No measurementorexactreal-arithmetic claim.

ReadinghistoryreusesknowledgeGeometryReading v1 lesson:trig for S1θ/unit,S4θ,S6θ/chain; validatesboundedfinitephase/enum/bool,mergesforeignfields,debouncespreview180ms;nativepointerends/handledkeyup/change/preset/unit/chain/playcommitsavesynchronously,links/pagehidearesupplemental. S6documentrebuildrestorespaused/currentpoint,notoldtrace;RAMbfcachemayretainitsowntrace; noquiz/mastery/profile. Otherwave/audio algorithms retainexistingbehavior.

Reuseexistingtokens/controls/loop. 48pxtargets,3pxfocus,EN/ZH320/2x/forcedcolors,actualkeyboard/pointer/touch/navigation checks; no newgraphnode/controller/page/dependency. Sources/tests/independentreviewandlimits in verificationreport.

## Codex tangent-state bridge — 2026-10-28

Step 4 now previews the three states around the pole: finite, undefined, and finite negative.
This helps separate the domain break from a value merely leaving the visible canvas.

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 covers more of what people look for (radians, signs, reference angles, amplitude and phase), so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

Kept from the earlier lesson: cosine as the horizontal position a quarter turn ahead (#step3, now a small table), the Ferris wheel (now a worked example) and the piston (a sentence). Dropped: its sound player, the three waves on one console and the second circle; the Fourier lesson has the chained circles.
Not carried over: the earlier text said the piston lingers near the top of its stroke. With a rod of finite length it lingers near the bottom.
New: a direct answer, sin and cos of 150 degrees worked out, a chart of 17 angles, the signs by quadrant, degrees to radians, questions.
Anchors: 0 unit circle, 1 coordinates, 2 sine wave, 3 cosine, 4 tangent, 5 amplitude, frequency and phase, 6 adding waves, 7 summary, 8 radians, 9 quadrants, 10 chart, 11 questions. Shown in the order 0, 1, 10, 9, 8, 2, 3, 4, 5, 6, 11, 7.
Source opened: OpenStax Precalculus 2e, 5.2 (definition, reference angles, special values). The chart is checked row by row in tests/core.cjs.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| One point draws sine, cosine and tangent together | restored after step 4 (spin.js) |
| Piston against a pure cosine | restored in step 5; the first edition said the piston lingers at the top, which its own formula contradicts, so the lab shows the share of the turn in the lower half |
| Ferris wheel scene | covered by the circle and wave of step 5 and by the worked example |
| Spin turned into sound | covered by the sound waves page, linked in step 5 |
| Second circle on the first | covered by the Fourier page |
| Link to refraction | restored in step 1 |
| The chart had a radian column before radians were explained | the section on radians now stands before the chart; anchors unchanged |
| Sine and cosine defined twice in a row | the second definition removed |
