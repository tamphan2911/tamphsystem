import type { Block, Choice, Paper } from "./types";

// Original items following the Aptis ESOL Advanced Guide for Teachers, pp. 8–11.
const grammar: [string, string[], number, string][] = [
  ["Only after the last witness had left ___ how little the two accounts had in common.", ["we realised", "did we realise", "had we realised"], 1, "Initial ‘only after’ triggers inversion in the main clause. Realisation follows the departure, so use the simple past."],
  ["Had the council taken our advice last year, we ___ for premises now.", ["wouldn’t be looking", "won’t have looked", "wouldn’t have looked"], 0, "A rejected past decision has a continuing present consequence. ‘Now’ calls for the progressive."],
  ["The map is believed ___ several times before it reached the archive.", ["being altered", "to be altering", "to have been altered"], 2, "The alterations preceded the reporting point, and someone altered the map. Use the perfect passive infinitive."],
  ["I’d sooner you ___ my name out of the minutes tomorrow.", ["leave", "left", "will leave"], 1, "After ‘would sooner’ with a different subject, the past form expresses a present or future preference."],
  ["Much ___ I admire her research, I cannot endorse the conclusion.", ["as", "although", "despite"], 0, "‘Much as’ introduces a concession followed by a finite clause. ‘Despite’ would need a noun phrase."],
  ["The museum owns two early proofs, neither of ___ has ever been displayed.", ["them", "whose", "which"], 2, "A preposition followed by ‘which’ links the non-defining clause to the two objects."],
  ["___ the original file, the technician had to reconstruct the table from a printout.", ["Having lost", "Having been lost", "To have lost"], 0, "The technician did the losing before starting the reconstruction. The perfect participle shares the main subject."],
  ["It was the duty manager ___ authorised the refund, though her deputy signed the receipt.", ["whom", "who", "whose"], 1, "The relative pronoun supplies the subject of ‘authorised’ in this cleft sentence."],
  ["You ___ all those chairs. We had a cupboard full of them, but thanks for bringing them.", ["mustn’t bring", "can’t have brought", "needn’t have brought"], 2, "The chairs were brought. ‘Needn’t have’ describes an unnecessary action that actually happened."],
  ["By the time the new wing opens in June, the clinic ___ in temporary rooms for a decade.", ["will have been operating", "would have operated", "has been operating"], 0, "The future reference point and the duration leading up to it call for the future perfect continuous."],
  ["So detailed ___ that the editor printed it as a separate booklet.", ["the appendix was", "was the appendix", "did the appendix"], 1, "Fronting ‘so’ plus an adjective in this result construction puts ‘was’ before the subject."],
  ["I remember ___ the gate. I can still hear the bolt sliding into place.", ["to lock", "to have locked", "locking"], 2, "The speaker recalls an experience. ‘Remember to lock’ means keeping a duty in mind."],
  ["The chair insisted that each proposal ___ on its own merits, regardless of its sponsor.", ["be judged", "judges", "has judged"], 0, "The demand takes a mandative subjunctive. The proposal receives the judgement, so the form is passive."],
  ["The second print run sold out in a week, ___ surprised even the author.", ["what", "that", "which"], 2, "The comment refers to the whole previous clause. Only ‘which’ works after this comma."],
  ["___ for a chance meeting at the station, the two musicians would never have recorded together.", ["Were it", "Had it not been", "If it were"], 1, "‘Had it not been for’ introduces a counterfactual past cause without ‘if’."],
  ["There is little prospect of the dispute ___ before the winter recess.", ["being resolved", "to resolve", "to be resolved"], 0, "‘Of’ selects an -ing clause. The dispute is the object of the act of resolving it."],
  ["No sooner had the lights gone out ___ the audience began to sing.", ["when", "until", "than"], 2, "Pair ‘no sooner’ with ‘than’. ‘Hardly’ would pair with ‘when’."],
  ["If the file ___ to arrive after the deadline, we would need a waiver.", ["were", "would", "had"], 0, "‘Were to’ sets up a remote future possibility. The conditional result appears in the main clause."],
  ["I wish I ___ a copy before I handed over the only signed original yesterday.", ["keep", "had kept", "would keep"], 1, "Regret about a completed past action uses ‘wish’ with the past perfect."],
  ["The committee could find no reason ___ the permit should be withheld.", ["which", "where", "why"], 2, "The gap identifies a reason, with a complete passive clause after it. ‘Why’ is equivalent to ‘for which’ here."],
  ["Not until the door closed ___ that my keys were on the other side.", ["did it occur to me", "it occurred to me", "to me it occurred"], 0, "A fronted negative time restriction triggers inversion in the main clause, after ‘closed’."],
  ["She denied ___ a fee for the introduction, although the invoice clearly bore her signature.", ["to have charged", "having charged", "to charge"], 1, "‘Deny’ takes an -ing complement. The perfect form places the alleged charge before the denial."],
  ["Rarely ___ such a convincing case for leaving a building untouched.", ["I have heard", "I did hear", "have I heard"], 2, "Initial ‘rarely’ places the auxiliary before the subject."],
  ["The guide spoke slowly so that even those at the back ___ follow the explanation.", ["could", "can have", "will"], 0, "The purpose relates to listeners’ ability at the time of a past talk."],
  ["She’s the only one of the applicants who ___ both the language test and the interview so far.", ["have passed", "has passed", "are passing"], 1, "‘The only one’ identifies a single successful person. ‘So far’ anchors the present perfect."],
];

function vocabulary(title: string, options: string[], items: [string, string, string][]): Block {
  return {
    title,
    text: "Select one match for each item. Five options are extra.",
    questions: items.map(([prompt, answer, explanation]) => ({
      prompt, options, correct: options.indexOf(answer), explanation,
    })),
  };
}

const vocabularySets = [
  vocabulary("Vocabulary · Find the nearest meaning", ["obscure", "scarce", "temporary", "unanimous", "meticulous", "compulsory", "reluctant", "plausible", "arbitrary", "fragile"], [
    ["painstaking", "meticulous", "Both describe unusually careful attention to detail."],
    ["provisional", "temporary", "A provisional timetable applies until a final one replaces it."],
    ["credible", "plausible", "Either can describe an explanation that seems believable."],
    ["mandatory", "compulsory", "A mandatory induction is required of every participant."],
    ["hesitant to agree", "reluctant", "Reluctance implies unwillingness or reservations about acting."],
  ]),
  vocabulary("Vocabulary · Match the definition", ["concession", "precedent", "incentive", "liability", "discrepancy", "contingency", "consensus", "threshold", "dilemma", "loophole"], [
    ["A previous decision used as a guide in a later case", "precedent", "A precedent supplies an example for deciding a similar case."],
    ["An ambiguity that allows someone to avoid a rule", "loophole", "A loophole permits conduct the rule was intended to prevent."],
    ["The level at which a change begins to take effect", "threshold", "Crossing a threshold triggers the change."],
    ["A difference between figures that should agree", "discrepancy", "A discrepancy is a mismatch between comparable records."],
    ["Something granted in response to a demand during negotiations", "concession", "Making a concession involves giving ground to the other side."],
  ]),
  vocabulary("Vocabulary · Complete the sentence", ["waived", "dispelled", "deferred", "retraced", "withstood", "fluctuated", "reconciled", "incurred", "resumed", "outweighed"], [
    ["The panel ___ its decision until the appeal had been heard.", "deferred", "Deferring a decision postpones it to a later date."],
    ["Despite the salt spray, the new coating ___ five winters without cracking.", "withstood", "The coating resisted a damaging influence over time."],
    ["The library ___ the late fee as a gesture of goodwill, so I owed nothing.", "waived", "To waive a fee is to give up the right to collect it."],
    ["The auditors finally ___ the conflicting totals by locating a duplicate entry.", "reconciled", "Reconciling figures means accounting for their difference."],
    ["The freight company ___ substantial costs when its only ship ran aground.", "incurred", "Incurring costs means becoming liable to pay them."],
  ]),
  vocabulary("Vocabulary · Choose the conventional pairing", ["pose", "bear", "cast", "draw", "strike", "keep", "raise", "meet", "hold", "reach"], [
    ["___ a delicate balance between speed and precision", "strike", "We strike a balance when we accommodate competing demands."],
    ["___ serious doubt on a witness’s account", "cast", "Evidence can cast doubt on the reliability of an account."],
    ["___ a cost overrun to a minimum", "keep", "‘Keep something to a minimum’ means limiting its extent."],
    ["___ a striking resemblance to an earlier design", "bear", "‘Bear a resemblance to’ is the conventional way to describe similarity."],
    ["___ a direct threat to a protected habitat", "pose", "To pose a threat is to constitute a danger."],
  ]),
  vocabulary("Vocabulary · Interpret the qualification", ["negligible", "implicit", "widespread", "tentative", "unprecedented", "mutual", "feasible", "redundant", "impartial", "irreversible"], [
    ["Both sides trusted the mediator to remain ___ despite intense lobbying.", "impartial", "The mediator must favour neither party."],
    ["The effect was measurable but so small that engineers considered it ___.", "negligible", "The effect exists but is too small to matter in practice."],
    ["The warning was ___ in the tone of the letter, never stated outright.", "implicit", "An implicit message must be inferred."],
    ["Our conclusions remain ___ pending an independent replication.", "tentative", "The findings are provisional and may change once checked."],
    ["The new sensor made the weekly manual inspection ___, so it was discontinued.", "redundant", "Another method performs the same function, removing the need for inspection."],
  ]),
];

export const coreMock: Paper = {
  id: "core",
  title: "Core · Grammar and vocabulary",
  titleVi: "Kiến thức ngôn ngữ · Ngữ pháp và từ vựng",
  minutes: 25,
  blocks: [
    ...Array.from({ length: 5 }, (_, i) => ({
      title: `Grammar · Questions ${i * 5 + 1}–${i * 5 + 5}`,
      questions: grammar.slice(i * 5, i * 5 + 5).map(([prompt, options, correct, explanation]): Choice => ({
        prompt, options, correct, explanation,
      })),
    })),
    ...vocabularySets,
  ],
};
