import type { Block, Paper, ResponseTask } from "./types";

// Original prompts and fictional data. Task lengths and pacing follow the
// British Council Aptis ESOL Advanced Guide for Teachers, pp. 20, 22 and 25.
type Answer = Pick<ResponseTask, "prompt" | "model" | "review">;

function conversation(group: string, replies: [Answer, Answer, Answer]): Block {
  return {
    title: "Part 1 · Group discussion",
    text: `You have joined ${group}. Reply to each member in complete sentences. Allow about 10 minutes for all three messages.`,
    responses: replies.map((reply) => ({ ...reply, words: [30, 40] })),
  };
}

function email(text: string, model: string, review: string): Block {
  return {
    title: "Part 2 · Formal email",
    text,
    responses: [{
      prompt: "Write a formal reply. Include every point in your notes and explain how you feel about the situation. Allow about 15 minutes.",
      words: [120, 150],
      model,
      review,
    }],
  };
}

function article(text: string, model: string, review: string): Block {
  return {
    title: "Part 3 · Website article",
    text,
    responses: [{
      prompt: "Write an engaging article for the website. Use the notes and figures in your own words and explain why they matter to readers. Allow about 20 minutes.",
      words: [180, 220],
      model,
      review,
    }],
  };
}

const photography = conversation("a street photography group", [
  {
    prompt: "Lin — I keep coming home with hundreds of shots I never look at again. Which photo have you kept the longest, and why?",
    model: "I still have a blurry picture of my father buying breakfast in the rain. The café closed years ago, but the angle of his umbrella takes me straight back to those Saturday mornings.",
    review: "Can Lin tell which picture you chose and why it survived? Replace a general claim about nostalgia with one detail only you would remember.",
  },
  {
    prompt: "Felix — A stranger asked me to erase a picture I’d taken in a busy square. How would you handle that?",
    model: "I’d delete it while they watched. Even if they barely featured in the shot, they might have good reasons for keeping a low profile. I’d feel awkward asking them to justify themselves.",
    review: "Give Felix a definite action. Check that the hypothetical situation stays hypothetical and that your reason takes the stranger’s perspective into account.",
  },
  {
    prompt: "Rosa — We’re considering a prize for the most popular photo each month. Do you think a public vote would be fair?",
    model: "Only if we hid the photographers’ names. Otherwise, those of us with large followings could win on the strength of our contacts alone. An anonymous shortlist would give newcomers a fighting chance.",
    review: "Look for a condition, a reason and a practical consequence. Could another member implement your suggestion without asking what you meant by ‘fair’?",
  },
]);

const exchange = conversation("a neighbourhood skill exchange", [
  {
    prompt: "Imani — What could you teach a neighbour in a single afternoon? I’d love to know how you picked it up.",
    model: "I could show someone how to take up a pair of trousers by hand. My aunt taught me when I started work and discovered that a tailor’s bill would swallow my first day’s wages.",
    review: "Give one teachable skill and its origin. Check the sequence of past tenses and the possessive forms in your anecdote.",
  },
  {
    prompt: "Oscar — I’m about to teach my first class. What should I do if some learners race ahead and others get stuck?",
    model: "Keep an optional challenge up your sleeve for anyone who finishes early. That buys you time to help people privately, which I’d certainly appreciate if I were struggling in front of my neighbours.",
    review: "Trace how your suggestion helps both groups. Keep the tone conversational and make sure every pronoun has a clear reference.",
  },
  {
    prompt: "Mai — We count an hour of anyone’s time as one credit. Should people with professional qualifications earn more?",
    model: "I’d stick with equal credits. A qualified chef might save me an hour in the kitchen, but a neighbour who can calm my nervous dog would make a whole weekend away possible.",
    review: "Use a comparison that tests the rule. Make sure the reader can infer why a qualification alone might undervalue a contribution.",
  },
]);

const pool = email(
  `Dear swimmer,

Our leisure centre is reviewing its new booking system. How well did it work on your last visit? Did our staff resolve any difficulties? What change would make it easier for you to book again?

Yours sincerely,
Helen Grant, Centre Manager

Your notes
1. Monday evening lane booked and paid for, confirmation arrived after the session.
2. Receptionist found payment, could only offer a place in the crowded public pool.
3. Show a booking number immediately on screen and let users save it.`,
  `Dear Ms Grant,

Thank you for inviting feedback. I was disappointed to miss my usual training session on Monday evening, despite having paid in advance for a lane.

When I arrived, I was still waiting for an email confirming my booking. The receptionist kindly traced the payment but could only offer me a place in the public pool. It was so crowded that swimming lengths would have been virtually impossible. By the time the confirmation reached me, my session had already ended.

Could the website display a reference number as soon as payment goes through, with an option to save it? That would give swimmers evidence of their booking even if the email were delayed, and would spare reception staff the trouble of searching through transactions.

Yours sincerely,
Alex Tran`,
  "Check the order of payment, arrival and confirmation. The receptionist deserves credit even though the remedy was inadequate. Does your request cover both displaying and saving the number?",
);

const archive = email(
  `Dear contributor,

To celebrate the tenth anniversary of our oral history project, we plan to put all interviews online next month. Please tell us how you feel about the proposal, whether we may use your recording and how we should acknowledge you.

Kind regards,
Ravi Shah, Archive Director

Your notes
1. Delighted that relatives abroad could listen. Original agreement covered on-site listening only.
2. Remove final five minutes about former colleagues. Need to hear edited version before consenting.
3. Credit first name only. Ask for a link to the finished collection.`,
  `Dear Mr Shah,

I was delighted to hear that the anniversary collection may be available online. Several relatives overseas have long been keen to hear my account of life at the factory.

As my original agreement covered listening on the premises only, I would appreciate the opportunity to review the recording before authorising wider access. In particular, could you please remove the final five minutes, in which I discuss former colleagues? I would be happy to consider publication once I have heard the edited version.

If we proceed, please credit me by my first name alone. I would also be grateful if you could send me a link to the collection when it goes live so that I can share it with my family.

Yours sincerely,
An Nguyen`,
  "Read your reply as the director. Would you know what to cut, which permission is still pending and how to credit the speaker? Check for accidental consent in the opening or close.",
);

const tools = article(
  `The local news site Our Street wants a feature on libraries that lend household equipment. Readers are wondering whether to join.

Reporting notes
• Annual membership covers most loans. Equipment includes drills, sewing machines and carpet cleaners.
• Fewer purchases and less storage at home. Weekend queues and a fee for damaged items.
• All three branches opened last year. Figures cover their first twelve months.

Branch — members / loans / annual fee
Harbour — 600 / 1,800 / £20
Hill Road — 250 / 1,500 / £30
West End — 400 / 1,600 / £20`,
  `Who needs a drill for life?

You want two holes in a wall. Are you prepared to give up a cupboard shelf for the next decade to get them? For residents with more ambition than storage space, our new lending libraries offer a tempting deal.

An annual fee covers most of what you can borrow, from power drills to sewing machines. Even a carpet cleaner can go back the moment the guests have gone. That could save you the cost of several purchases, provided you can get hold of the equipment when you need it.

Which branch would you pick? Harbour handled the most loans in its first year, at 1,800. Yet its members borrowed just three items each on average. At Hill Road the figure was six, despite a £30 subscription, half as much again as the £20 charged at both other branches. West End sat between the two with four loans per member.

Before joining, ask how long the weekend queue is for the one tool you really want. And inspect it carefully when you collect it. A charge for damage could make those two holes surprisingly expensive.`,
  "Check that you distinguish total loans from loans per member. The model compares branches fairly and returns to its opening image. Does your ending help a reader make a decision?",
);

const evenings = article(
  `The website After Hours wants a feature about an experiment with late museum opening. Its readers include families and people who work irregular shifts.

Reporting notes
• In May, the city museum stayed open until 9 pm on Thursdays. Other days unchanged.
• Free entry throughout April and May. A popular dinosaur exhibition opened on 1 May.
• Visitor comments mention quieter galleries after dinner and poor bus connections home.
• Staff need extra pay for evenings.

Average Thursday visits by arrival time
Before 5 pm — April 480, May 420
5 pm onwards — April closed, May 180`,
  `A dinosaur to yourself after dinner?

If your shift ends just as the museum usually locks its doors, Thursday may finally be your day. Throughout May, visitors could wander among the city’s newest dinosaur exhibits until nine in the evening. Some even reported having a pleasantly quiet gallery to explore after dinner.

The museum certainly attracted a crowd over the day as a whole. An average of 600 people came through the doors each Thursday in May, up a quarter on April. Of those, 180 arrived from five onwards. A few familiar faces may simply have switched slots, though, as daytime attendance fell by 60.

Would another month of late openings draw the same numbers? Admission was free in both months, but the dinosaurs arrived on the very day the experiment began. Their pulling power makes it hard to tell how much credit the new hours deserve.

There’s also the small matter of getting home. Families who struggled to catch a bus might welcome an earlier evening tour. Before committing to extra wages for a whole season, the museum could try one such tour and find out who comes back once the novelty wears off.`,
  "Verify the average Thursday total and the comparison with April. Have you accounted for the exhibition when interpreting the figures? Offer a practical implication for someone who would actually visit.",
);

export const writingPractice: Paper[] = [
  { id: "street-photography", title: "Group replies · Street photography", titleVi: "Phản hồi trong nhóm · Nhiếp ảnh đường phố", minutes: 10, blocks: [photography] },
  { id: "skill-exchange", title: "Group replies · Trading skills", titleVi: "Phản hồi trong nhóm · Trao đổi kỹ năng", minutes: 10, blocks: [exchange] },
  { id: "lane-booking", title: "Formal reply · A missed swim", titleVi: "Thư trang trọng · Lỡ buổi bơi", minutes: 15, blocks: [pool] },
  { id: "archive-consent", title: "Formal reply · Permission to publish", titleVi: "Thư trang trọng · Quyền công bố bản ghi", minutes: 15, blocks: [archive] },
  { id: "tool-library", title: "Website article · Borrowing tools", titleVi: "Bài viết cho trang web · Mượn dụng cụ", minutes: 20, blocks: [tools] },
  { id: "museum-evenings", title: "Website article · A night at the museum", titleVi: "Bài viết cho trang web · Buổi tối ở bảo tàng", minutes: 20, blocks: [evenings] },
];

export const writingMock: Paper = {
  id: "writing",
  title: "Writing · Full test",
  titleVi: "Viết · Đề thi đầy đủ",
  minutes: 45,
  blocks: [
    conversation("a club for people who enjoy long train journeys", [
      {
        prompt: "Mei — The last time I missed a connection I ended up having a wonderful afternoon. When has a travel delay surprised you?",
        model: "A signal failure once stranded me in a tiny coastal town. While I was looking for somewhere to charge my phone, I stumbled across a puppet show and stayed for the whole performance.",
        review: "Identify the delay and the unexpected outcome. Does your choice of past simple and continuous make their relationship clear?",
      },
      {
        prompt: "Jakub — I’m travelling overnight for the first time next week. What’s the one thing you’d pack, and why?",
        model: "Take a small cloth bag for anything you’ll need in the night. Once the lights go out, rummaging through a suitcase in a shared compartment is a surprisingly good way to make enemies.",
        review: "Check that you recommended one item and gave a reason specific to an overnight journey. Read it aloud for a friendly, direct tone.",
      },
      {
        prompt: "Asha — Some railway companies are introducing carriages where conversation is discouraged. Would that make your journey more enjoyable?",
        model: "On the way home, definitely. I’d welcome a little peace after a busy trip. Heading out, though, I’d miss the chance to pick up tips from people who know the area well.",
        review: "Make your personal preference clear. If you qualify it, explain precisely what would change your mind.",
      },
    ]),
    email(
      `Dear exhibitor,

Building work means that our spring design fair will move from the town hall to the sports centre. Does the new location suit you? Can you set up on Friday evening? What support will you need from us?

Yours sincerely,
Julia Ellis, Events Coordinator

Your notes
1. Pleased about extra space but concerned about distance from station for visitors.
2. Teaching until 7 pm on Friday. Ask for access at 7 am on Saturday instead.
3. Need two power sockets for lamps and a table away from direct sunlight. Explain why.`,
      `Dear Ms Ellis,

Thank you for letting me know about the change of venue. While I welcome the extra space at the sports centre, I am concerned that the distance from the station may deter visitors arriving by train. Could the fair website include directions from the nearest bus stop?

Unfortunately, I will be teaching until seven on Friday evening. Would it be possible for me to enter the building at seven on Saturday morning instead? An hour should be sufficient to assemble my display.

I would be grateful if you could reserve a table out of direct sunlight, as glare makes the detail in my prints difficult to see. I will also need two power sockets for the lamps I use to illuminate the work evenly.

Yours sincerely,
Minh Le`,
      "Check both times and both equipment requests. Look for an explicit reason for the table position, a polite alternative to Friday and a measured reaction to the move.",
    ),
    article(
      `The food website City Plate wants an article for diners about cafés replacing disposable takeaway cups with a shared return scheme.

Research notes
• £2 deposit per cup, refunded at any participating café. No app needed.
• All returned cups washed centrally. Daily collections by van.
• Customers like being able to return cups elsewhere. Some complain about queues.
• Three cafés tracked each month’s batch for seven days after issue.

Month — cups issued / cups returned within seven days
January — 1,000 / 800
February — 1,500 / 1,125
March — 2,000 / 1,400`,
      `Where did your coffee cup go?

Somewhere in town, a cupboard may be filling up with little £2 investments. That’s what you leave behind every time you walk out of a participating café with a reusable cup. Bring it back and you get your deposit in full.

The clever bit is where you can take it. Buy your coffee near the office and drop the empty cup off at another café on the scheme near home. You can even leave your phone in your pocket. Customers appreciate that flexibility, although some have found themselves queuing twice for the same coffee.

How well is it working? Three cafés issued twice as many cups in March as in January. They also got 1,400 back within a week in March, compared with 800 in January. Look a little closer, though, and the share coming back that quickly slipped from 80 per cent to 75 in February and 70 in March.

Those figures leave open the possibility of later returns. Meanwhile, a van comes round daily to collect cups for washing at a central site. Next time you pass a participating café, check your bag. There may be a refund in there.`,
      "Recalculate the three return rates. Does your article distinguish a late return from a lost cup? Check that you explain how a reader can recover the deposit and avoid claiming a proven environmental benefit.",
    ),
  ],
};
