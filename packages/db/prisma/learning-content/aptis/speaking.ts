import type { Block, Paper, ResponseTask } from "./types";

// Original tasks. The timing and presentation format follow the British
// Council Aptis ESOL Advanced Guide for Teachers, pp. 29–36.
// https://www.britishcouncil.org/sites/default/files/aptis_esol_advanced_guide_for_teachers_2023.pdf
type Turn = Pick<ResponseTask, "prompt" | "model" | "review">;
type ThreePoints = [string, string, string];

function pictures(images: NonNullable<Block["images"]>, turns: [Turn, Turn, Turn]): Block[] {
  return turns.map((turn, index) => ({
    title: `Part 1 · Picture comparison · ${index + 1} of 3`,
    images,
    responses: [{ ...turn, speakSeconds: 45 }],
  }));
}

function longTurn(questions: ThreePoints, model: string, review: string): Block {
  return {
    title: "Part 2 · Personal experience and opinion",
    text: questions.map((question, i) => `${i + 1}. ${question}`).join("\n"),
    responses: [{
      prompt: "Address all three questions in one continuous response. You may take brief notes during preparation.",
      prepSeconds: 60,
      speakSeconds: 120,
      model,
      review,
    }],
  };
}

function presentation(
  topic: string,
  supporting: ThreePoints,
  opposing: ThreePoints,
  model: string,
  review: string,
  followUp: Turn,
): Block[] {
  return [
    {
      title: "Part 3 · Presentation",
      text: `${topic}\n\nFor\n• ${supporting.join("\n• ")}\n\nAgainst\n• ${opposing.join("\n• ")}`,
      responses: [{
        prompt: "Choose two points on each side and develop them into a balanced presentation. A follow-up question comes immediately afterwards.",
        prepSeconds: 60,
        speakSeconds: 90,
        model,
        review,
      }],
    },
    {
      title: "Part 3 · Follow-up",
      responses: [{ ...followUp, speakSeconds: 45 }],
    },
  ];
}

const workspaces = pictures(
  [
    { src: "solo", alt: "A woman types on a laptop beside a window, with an open notebook on her desk." },
    { src: "team", alt: "Three colleagues gather around a table as one points to a document covered with sticky notes." },
  ],
  [
    {
      prompt: "Compare what the people in these two pictures are doing and where they are working.",
      model: "Both pictures show people working at a table, although the tables are being put to quite different uses. On the left, a woman’s typing on her laptop with a notebook open beside her. The bookshelves and the blanket over her chair give the room a rather homely feel. In the other picture, three people have spread their work across a shared table in what looks like a modern office. One of them is pointing something out with a pen, and the other two seem to be following her explanation.",
      review: "Listen for a comparison within the first ten seconds. Identify a visible detail from each scene and a phrase that signals when you are making an inference.",
    },
    {
      prompt: "Which of these settings would you choose for the early stages of a difficult project? Why?",
      model: "I’d start at the shared table, especially if the brief was a bit vague. I once spent a whole morning drafting a report before I realised that the person who’d asked for it wanted a set of slides. Had we sat down together for ten minutes, we’d have spotted that straight away. Once we’d agreed what we were trying to produce, though, I’d be quite keen to retreat to that quiet desk. I find it difficult to get a first draft down while people are looking over my shoulder.",
      review: "Check that you answered the question about the early stages. If you used an example, listen for a clear link back to your choice. Replay any rushed conditional.",
    },
    {
      prompt: "How might a company change if staff were free to decide when, if ever, to come into the office?",
      model: "I suspect you’d see little pockets of people who were very well connected to one another but knew hardly anyone outside their circle. Colleagues who already got on would arrange to come in on the same day. A new recruit might turn up on a Tuesday and find a floor full of empty desks. Over time, that could affect who gets offered interesting work. A manager might well think of the familiar face across the table before someone equally capable they’d only ever met on screen.",
      review: "Can you hear the steps from an individual choice to an organisational consequence? Check how you used stress on ‘might’ or ‘could’ to avoid making a prediction sound certain.",
    },
  ],
);

const commuting = pictures(
  [
    { src: "cycle", alt: "A helmeted cyclist rides along a marked lane beside cars and a bus on a city street." },
    { src: "train", alt: "Passengers sit or stand in a busy train carriage, several reading or looking at their phones." },
  ],
  [
    {
      prompt: "Describe and compare the two journeys shown in these pictures.",
      model: "These could be two stages of the same morning commute. The cyclist’s wearing a backpack, just like the man standing in the carriage. He’s got a marked lane to himself for the moment, although there’s a fair amount of traffic alongside him. The passengers, by contrast, are packed fairly close together. What strikes me is the difference in where people are looking. The rider’s eyes are fixed on the road ahead, whereas several of the people on the train are absorbed in whatever they’re reading.",
      review: "Find one shared detail and one contrast that connect the pictures directly. Check that your listener can tell which person ‘he’ refers to throughout.",
    },
    {
      prompt: "For someone who has just moved to a large city, what might be difficult about each way of travelling?",
      model: "On a bike, I think the tricky bit would be knowing where a perfectly good cycle path suddenly comes to an end. A map might show the shortest route without telling you that it involves crossing four lanes of traffic. On the train, you’re spared that decision, but you still have to work out where to change. I’ve been caught out by stations with almost identical names, especially when the announcements were drowned out by the noise of the carriage. I’d leave myself plenty of time either way.",
      review: "Did you give a newcomer a distinct difficulty for each mode of travel? Listen for clear word endings in phrases like ‘paths’, ‘lanes’ and ‘names’.",
    },
    {
      prompt: "If employers stopped insisting on fixed starting times, how might that affect travel across a city?",
      model: "You might have a much longer rush hour, oddly enough, but a less crowded one. People who could wait until ten would have a pretty strong incentive to do so if it meant getting a seat. That would free up space for people who had to be somewhere at nine. I’m less sure you’d notice much difference around schools. As long as parents have to get children to the gate at a particular time, a good deal of that traffic is likely to stay exactly where it is.",
      review: "Check that your prediction includes a reason and a limit. Replay the first sentence and see whether the contrast between duration and crowding is audible.",
    },
  ],
);

const changingMinds = longTurn(
  [
    "Tell me about a time when you changed your mind in front of other people.",
    "How did their reaction affect you?",
    "When, if ever, does changing a decision undermine a leader’s credibility?",
  ],
  `I’d spent weeks persuading the rest of a theatre group to put on a play outdoors. We had permission to use a beautiful courtyard and, as I kept pointing out, we wouldn’t have to pay a penny in rent. At the final planning meeting, someone asked where the audience would go if it rained. I’d assumed we could move into the hall next door. Then the caretaker opened his diary and showed us a wedding booking for the very same evening.

I remember feeling my face get hot. I was the one who’d talked everyone into this, and now I was going to have to ask them to spend money on a theatre. To my surprise, a couple of people looked visibly relieved when I suggested it. One said she’d been worrying about the weather for days. That bothered me more than losing the courtyard. I’d been so enthusiastic that people had felt awkward raising objections.

As for leaders, I think what damages their credibility is pretending the previous decision never happened. If someone can tell me what’s changed, whose advice they took and what the reversal is going to cost, I’m usually prepared to give them the benefit of the doubt. I’m much less forgiving if they quietly change course and leave everyone else to explain the mess.`,
  "On replay, note when the story turns into reflection and when the broader judgement begins. Is the reaction doing real work in your argument? Try the final answer again with a different condition for losing trust.",
);

const fairness = longTurn(
  [
    "Describe an occasion when someone made an exception to a rule for you.",
    "How did you feel about accepting that exception?",
    "How can organisations allow flexibility while treating people fairly?",
  ],
  `A few years ago I was due to take part in a charity run. You had to collect your number in person by six the evening before, and my train was delayed. By the time I arrived, the volunteers were packing the last of the boxes into a van. One of them recognised the name on my ticket, climbed in and somehow managed to fish out my envelope.

At first I was just grateful. I’d persuaded half the office to sponsor me, and the thought of explaining why I hadn’t even made it to the start was pretty awful. Then I found out that a friend who’d been on the same train had read the rules, assumed there was no point in asking and gone straight home. I remember feeling distinctly uncomfortable when I saw her on Monday.

It seems to me that a lot depends on whether people know an exception is available. If the organisers had announced that anyone delayed could collect a number on the morning of the race, my friend would have had exactly the same chance as I did. Of course, you can’t anticipate every problem. But you can publish a way of asking for help, keep a record of what you decide and use those decisions to guide the next volunteer faced with a similar request.`,
  "Listen for a shift in feeling and what caused it. Can someone infer a general principle from your example? Check the verb forms around any imagined alternative to the past.",
);

const shortWeek = presentation(
  "Employers should cut the working week to four days without reducing pay.",
  ["Better recovery between shifts", "Easier recruitment", "Less time spent in meetings"],
  ["Higher staffing costs", "More pressure on working days", "Fewer opportunities for training"],
  `Imagine advertising a job with a three-day weekend every week. For a small firm that can’t compete with the salaries offered by bigger employers, that could be a powerful way of attracting people. There’s a benefit for existing staff too. A full day to deal with errands or caring responsibilities might finally leave them with a weekend in which they could switch off.

But suppose you run a nursery. You still need enough adults in the room on a Friday, even if half your team have the day off. Hiring extra staff to cover those hours could put a considerable strain on the budget. And in an office where there’s no money for cover, the same five days’ work might simply be squeezed into four. Anyone who’s spent a Thursday evening racing to meet a deadline will know how exhausting that can be.

So before offering that attractive contract, I’d ask employers to identify precisely which tasks could go or who would take them on.`,
  "Can you name two distinct benefits and two costs from your recording? Listen for a change of pace when you switch sides. Give each point a mechanism or example before moving on.",
  {
    prompt: "Some say a shorter working week would only benefit people who already have good jobs. How far do you agree?",
    model: "There’s a risk of that, particularly if each employer gets to decide whether to offer it. The people with the most bargaining power would probably get first refusal. But the word ‘only’ goes a bit too far for me. Think of a hotel that struggles to keep its housekeeping staff. If an extra day off persuaded experienced cleaners to stay, the savings on recruitment might cover some of the cost. I’d want to see what happened to their daily workload before calling it a benefit, though.",
    review: "Did your first sentence address the new claim? Check whether your example tests the word ‘only’ and whether your conclusion adds something to the presentation.",
  },
);

const freeAdmission = presentation(
  "Public art galleries should offer free entry to every exhibition.",
  ["Access for families on tight budgets", "More repeat visits", "Extra customers for nearby shops"],
  ["Loss of income for conservation", "Crowding at popular shows", "A greater burden on taxpayers"],
  `Think about taking three children to see an exhibition when you’ve no idea whether they’ll last ten minutes or two hours. If money’s tight, that’s quite a gamble. Free entry removes it. It also gives people who live nearby a reason to come back. You could spend a lunch break looking closely at a single painting, knowing you could see the rest another day.

The difficulty lies in that word ‘every’. When a gallery borrows a famous collection, ticket sales can help pay for the painstaking work of looking after its own paintings. Lose that income and a fragile picture may have to stay in storage for years. Then there’s the experience of seeing the show itself. If the room is so full that all you can see is the back of someone’s head, free entry is a fairly hollow victory.

I’d be inclined to reserve some free timed places at every special exhibition and keep the permanent rooms open to everyone without charge.`,
  "Identify the two arguments on each side before evaluating your conclusion. Does the example about the popular show develop a different drawback from the funding problem? Check how you stressed the key word in the motion.",
  {
    prompt: "A gallery’s success should be measured mainly by how many people visit it. What do you think?",
    model: "I’d use the figure as a starting point. If a gallery doubled its attendance, I’d certainly want to know what it had done right. But a head count can’t tell you whether a school group went away curious enough to try painting or simply filed past the pictures on the way to the café. I’d ask a sample of visitors a week later what had stayed with them. Even a few of those conversations might tell the curator more than another month of counting tickets.",
    review: "State how much weight you give attendance. Listen for an alternative measure and a reason it would tell the gallery something new.",
  },
);

export const speakingPractice: Paper[] = [
  { id: "workspaces", title: "Picture comparison · Working alone or together", titleVi: "So sánh tranh · Làm việc một mình hay theo nhóm", minutes: 3, blocks: workspaces },
  { id: "commuting", title: "Picture comparison · Crossing the city", titleVi: "So sánh tranh · Đi lại trong thành phố", minutes: 3, blocks: commuting },
  { id: "changing-minds", title: "Long turn · Changing your mind", titleVi: "Bài nói dài · Thay đổi quan điểm", minutes: 3, blocks: [changingMinds] },
  { id: "fairness", title: "Long turn · Fairness and exceptions", titleVi: "Bài nói dài · Công bằng và ngoại lệ", minutes: 3, blocks: [fairness] },
  { id: "short-week", title: "Presentation and follow-up · Four working days", titleVi: "Thuyết trình và trả lời câu hỏi · Tuần làm việc bốn ngày", minutes: 4, blocks: shortWeek },
  { id: "free-admission", title: "Presentation and follow-up · Free exhibitions", titleVi: "Thuyết trình và trả lời câu hỏi · Triển lãm miễn phí", minutes: 4, blocks: freeAdmission },
];

export const speakingMock: Paper = {
  id: "speaking",
  title: "Speaking · Full test",
  titleVi: "Nói · Đề thi đầy đủ",
  minutes: 12,
  blocks: [
    ...pictures(
      [
        { src: "market", alt: "A shopper holding a piece of fruit speaks to a vendor at an outdoor produce stall." },
        { src: "aisle", alt: "A shopper with a trolley looks up at rows of packaged goods in a supermarket aisle." },
      ],
      [
        {
          prompt: "Compare the two shopping experiences you can see in these pictures.",
          model: "Both shoppers seem to be in the middle of choosing something, but they’ve got rather different sources of information. At the open-air stall, the woman’s holding a piece of fruit and chatting to the man behind the counter. They’re both smiling, so I wonder if she shops there regularly. In the supermarket the man’s got both hands on his trolley and he’s looking up at a shelf of packaged goods. He appears to be making up his own mind, perhaps comparing the prices on the shelf.",
          review: "Identify a visible action and a plausible inference for each picture. Check that you have linked the scenes through a common idea and kept speculation tentative.",
        },
        {
          prompt: "In which place would it be easier to shop for a meal you had never cooked before? Why?",
          model: "I’d head for the market if I were tackling an unfamiliar recipe. I once needed a green mango for a salad and had absolutely no idea how firm it ought to feel. The stallholder picked one out for me and even showed me how to slice it. I can see the attraction of a supermarket if you’ve got a long list and very little time, but I’d happily spend an extra half hour shopping if it meant I could ask someone a few questions along the way.",
          review: "Can you hear a clear choice, a specific cooking problem and an explanation of how the setting helps? Listen for the pause before you acknowledge the alternative.",
        },
        {
          prompt: "What might a neighbourhood lose or gain if most people began ordering their groceries online?",
          model: "One thing we might lose is the chance to notice when somebody’s gone missing from their usual routine. If an elderly neighbour stopped coming to the market, a stallholder who saw her every morning might ask after her. A different delivery driver each week would be unlikely to notice. On the other hand, a reliable delivery service could help that same neighbour stay in her own home for longer if carrying heavy bags became difficult. I think both effects could be felt on the very same street.",
          review: "Trace one consequence of each kind back to online ordering. Where did you place the emphasis that helped your listener recognise the change in perspective?",
        },
      ],
    ),
    longTurn(
      [
        "Describe a time when you gave up something valuable to help someone else.",
        "How did you feel about your decision afterwards?",
        "Should people who make sacrifices for others expect recognition?",
      ],
      `The first thing that comes to mind is a ticket I gave away. A pianist I’d wanted to hear for years was playing one concert in my city. I’d bought a seat months in advance. A couple of days before the concert, my sister rang to say she’d been offered an evening interview for a job in another time zone. Could I look after her little boy? I sent the ticket to a friend and spent the evening building a railway on the kitchen floor.

I wish I could say I forgot all about the concert. In fact, when my friend sent me a picture of the stage, I felt a real pang of regret. Later that night my sister told me it was the first conversation she’d had in weeks in which she’d been able to finish a sentence. That made me feel much better about the choice I’d made.

I think there’s a difference between expecting thanks and expecting a reward. A quiet acknowledgement matters, particularly when the same person keeps stepping in and everyone starts to take their time for granted. But if I’d spent the evening calculating what my sister owed me in return, I’d have found it very difficult to call it a gift. For me, knowing she’d noticed was enough.`,
      "Mark the moment where your answer turns from experience to opinion. Check whether the listener understands the cost to you, how your feelings developed and where you draw the line on recognition.",
    ),
    ...presentation(
      "Cities should turn their central streets into permanent pedestrian zones.",
      ["More space for community events", "Less noise for residents", "More passing trade for shops"],
      ["Difficulties for people with limited mobility", "Traffic diverted into residential streets", "Higher delivery costs"],
      `If you lived above a busy junction, the first thing you’d notice about a pedestrian zone might be the chance to sleep with the windows open. Getting rid of engines and horns could make a real difference to the people who live in the centre. There’s also the space you gain. A street that’s currently two rows of parked cars could host a Saturday market or an evening concert without anyone having to apply for a road closure each time.

Of course, the traffic has to go somewhere. A family living just outside the zone might suddenly find that their quiet street had become the quickest route across town. And for anyone who can only walk a short distance, losing the option of a taxi to the door could put a favourite restaurant completely out of reach.

I’d try the arrangement for a few weekends first. That would give the city time to test accessible drop-off points and see which side streets were taking the strain.`,
      "Count two developed points on each side. Did you make it clear who benefits and who might pay a price? Check that your final proposal follows from those arguments.",
      {
        prompt: "People who live in the city centre should have the final say over how its streets are used. Do you agree?",
        model: "I’d give residents a strong voice, particularly on things that affect them every night, like the hours when a street can host live music. I’d hesitate to give them a veto, though. Take the people who travel in before dawn to open the cafés and clean the offices. A change to the first bus stop of the day could add twenty minutes to their journey. I’d want those workers represented whenever a decision was being made about access, regardless of their home address.",
        review: "Does your opening distinguish consultation from the final decision? Check that you supplied a fresh example of someone whose interests might otherwise be missed.",
      },
    ),
  ],
};
