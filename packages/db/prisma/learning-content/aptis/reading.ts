import type { Block, Paper } from "./types";

// Original passages. Task formats follow the British Council's Aptis ESOL
// Advanced Guide for Teachers (2025), pp. 6 and 12–14.
// https://www.britishcouncil.org/sites/default/files/aptis_esol_advanced_guide_for_teachers_2023.pdf

function opinions(
  title: string,
  writers: Record<string, string>,
  items: [prompt: string, writer: string, explanation: string][],
): Block {
  const options = Object.keys(writers);
  return {
    title: `Part 1 · ${title}`,
    text: [
      "Match each statement to one writer. You can choose a writer more than once.",
      ...Object.entries(writers).map(([name, text]) => `${name} — ${text}`),
    ].join("\n\n"),
    questions: items.map(([prompt, writer, explanation]) => ({
      prompt, options, correct: options.indexOf(writer), explanation,
    })),
  };
}

function headings(
  title: string,
  options: string[],
  paragraphs: [text: string, correct: number, explanation: string][],
): Block {
  return {
    title: `Part 2 · ${title}`,
    text: [
      "Choose the heading that best sums up each paragraph. Use each heading once at most. One heading will be left over.",
      ...paragraphs.map(([text], i) => `${i + 1}. ${text}`),
    ].join("\n\n"),
    questions: paragraphs.map(([, correct, explanation], i) => ({
      prompt: `Paragraph ${i + 1}`, options, correct, explanation,
    })),
  };
}

function gaps(
  title: string,
  text: string,
  items: [excerpt: string, options: [string, string, string], correct: number, explanation: string][],
): Block {
  return {
    title,
    text,
    questions: items.map(([excerpt, options, correct, explanation], i) => ({
      prompt: `Gap ${i + 1} · ${excerpt}`, options, correct, explanation,
    })),
  };
}

const marginalia = opinions(
  "Should a library keep readers’ notes in its books?",
  {
    Ruth: "The girl who had my copy of Middlemarch before me had pencilled a little fish beside every passage she thought fishy. It took me sixty pages to work that out. By then I was spotting her fish before I’d even read the sentence and bracing myself for a deception. I’d love to have her round for tea once I’ve finished the book. Until then, could somebody slip her observations into an envelope at the back?",
    Joel: "At our branch any pencilled comment we come across gets rubbed out. A critic whose name appears on the jacket, meanwhile, gets six pages at the front to tell me how to read the novel. I’ve yet to hear a convincing defence of that distinction. The lady who delivers my post has a better ear for dialogue than half the people who write introductions for a living. Give her a margin to write in and see what happens.",
    Amira: "I used to argue for preserving every scribble. Then we were given the school library of a village down the coast. The names in the flyleaves made it possible to work out whose mother a boy was referring to in a rather unkind joke. All the parties concerned still live there. We’ve kept those volumes intact in the reserve collection, where a researcher can consult them by arrangement. I’d be loath to see them on the open shelves.",
    Dan: "Pencil marks are the least of our worries. Our best evidence of how a book was used is often a cracked spine where generations of cooks have propped it open at the same recipe. We send it away for a handsome new binding and that evidence disappears. Photograph the thing before it goes. If there’s a correction in the margin, by all means get that in the shot too.",
  },
  [
    ["Who thinks an ordinary reader might have a better claim to be heard than an established commentator?", "Joel", "Joel rates the postal worker’s judgement above that of several professional critics and questions their privileged position."],
    ["Who would welcome a previous reader’s interpretation at a later stage?", "Ruth", "The invitation to tea is conditional on finishing the novel. The envelope would let Ruth delay the encounter."],
    ["Who believes that improving a book’s appearance can erase the history of its use?", "Dan", "Rebinding erases the physical trace of which pages were repeatedly used. Joel discusses the removal of written comments specifically."],
    ["Who revised an opinion after finding that an unnamed individual could be recognised?", "Amira", "Amira links the joke to a particular mother through names elsewhere in the books. That discovery changed her position on unrestricted access."],
    ["Who objects to different rules being applied to similar contributions?", "Joel", "Both the introduction and the marginal note interpret the book, yet the library preserves only one of them."],
    ["Who found that interpreting a symbol had an unwelcome effect on their expectations?", "Ruth", "Once Ruth deciphers the fish, she anticipates deception before reading the marked sentences."],
    ["Who values marks that nobody deliberately set out to make?", "Dan", "The crease builds up incidentally as cooks use the recipe. Dan treats that as stronger evidence than an annotation."],
  ],
);

const harbour = headings(
  "Whose time was it?",
  [
    "How a rumour acquired official standing",
    "A practical reason for an apparent fault",
    "The case for leaving a dispute on display",
    "An unexpected benefit of a cancelled order",
    "A familiar landmark with an unfamiliar audience",
    "The price of being a minute late",
    "Putting an old grievance to the test",
    "A decision about who could see the evidence",
  ],
  [
    [
      "In almost every postcard of Bell Quay the clock looks out to sea. Look up at the real thing from the deck of the morning ferry and all you see is a blank wall with an iron bracket. For decades the town’s most successful commercial artist took the liberty of moving the dial round the corner. From its actual position, high on the east face of the customs house, it was visible to just two groups of people. One was the queue of men waiting at the dock gate. The other consisted of the clerks who decided which of them would work that day.",
      4, "The postcards imply that sailors needed the clock. The actual sight lines identify a different public, the men at the gate and the clerks.",
    ],
    [
      "According to the terms of employment, a man had to present his brass tally at the window before the minute hand touched the six. The clerk would then slide a shutter across, sometimes catching a sleeve in the process. A late arrival might still obtain a place on the afternoon shift, though the better jobs would be gone by then. Even if he got nothing, he had to wait until the last tally had been handed back. To a man who had already paid his fare across the estuary, the difference between an indoor shift handling silk and three hours in the rain unloading timber could amount to the best part of a week’s rent.",
      5, "The shutter establishes the deadline. The rest of the paragraph measures its consequences in lost work and rent.",
    ],
    [
      "There was, it was said, a lever under the clerk’s desk by which a touch of the knee could advance the hands. At first the story appears only in the letters column of a weekly paper. A reader had signed himself ‘One who knows’ and declined the editor’s invitation to elaborate. The local history society repeated it in a pamphlet, attributing it to ‘contemporary accounts’. A footnote in the council’s application for funds to restore the building cited the pamphlet. By the time the grant came through, the architect was under a contractual obligation to preserve a device whose existence nobody on the project had thought to question.",
      0, "Successive citations turn an allegation into a contractual requirement. The search for physical proof comes later.",
    ],
    [
      "The desk had long since gone, but the room beneath it had an original plaster ceiling. Any rod linking desk and tower would have had to pass through that ceiling or run along the skirting board. A conservator spent a week up a ladder with a lamp held almost flat against the plaster, looking for the faint ridge that would betray a repair. Down below, a joiner eased off the boards one by one. Neither found so much as a redundant nail hole. Even the little cupboard in the corner, a favourite with amateur detectives, yielded only a pair of stiff leather gloves. The mechanism itself, however, did have a curious tendency to gain time.",
      6, "Two searches test the alleged connection. The final sentence introduces a separate finding that the next paragraph explains.",
    ],
    [
      "A surviving page of instructions advised the keeper to let the clock run as much as two minutes fast towards the end of the week. Every Sunday he had to stop it to wind a heavy chain back on to its drum. This took about two minutes, by the end of which, with a little luck, the town and the docks would agree again. Slowing the movement to improve its accuracy on Saturday would have left the clock behind for most of the following week. The arrangement was quite deliberate.",
      1, "The weekly gain compensated for the time lost during winding. The keeper was following a workable routine.",
    ],
    [
      "When the building reopened, visitors could inspect the movement by booking a place on a tour of the tower. The climb involved seventy steps and a final scramble through a hatch. A retired docker who had campaigned for the restoration got as far as the first landing. His complaint prompted the trustees to reconsider a proposal they had dismissed as an extravagance. Today a camera above the drum relays a live picture to a screen at street level, close enough for a child to follow the progress of a single link. On winding days there is usually a small crowd waiting by the screen when the keeper arrives.",
      7, "The docker’s difficulty makes the trustees reconsider access. The camera lets people examine the mechanism without climbing.",
    ],
    [
      "The brass plaque by the screen still carries the words of a man who swore he had seen the clerk’s knee move. Several trustees wanted the quotation removed when the conservator reported back. The curator persuaded them to put a summary of her findings alongside it. For a labourer crossing the river on a Saturday, she argued, the hands really could be ahead of the clock he had consulted on shore. To dismiss the account outright would be to lose a remarkably precise description of an injustice, however wide of the mark its explanation might be.",
      2, "The curator separates the real experience of losing time from an unproven explanation. Keeping both accounts lets visitors see that distinction.",
    ],
  ],
);

const programme = gaps(
  "Part 3 · An interval at the theatre",
  `Choose the phrase that best completes each gap in the article.

On the opening night of a new play at the Larch Theatre, an usher put a stack of programmes on the bar as the audience came out for the interval. By the time the bell rang, every copy had gone. The manager, who had spent the afternoon fielding complaints about a fault in the printer, suddenly wondered whether the delay had done more to [1] than a whole season of special offers. On a good night he generally took half the print run home.

The printed interview with the director had given away a fairly significant turn in the plot of the first act. A few regulars had learnt from experience to [2]. One of them had even started a collection of programmes still sealed in their paper bands. It was tempting to conclude that the interval suited everybody.

For the next production the manager tried a little experiment. On Friday he put the stack out before the play and on Saturday he waited until the interval. The difference in sales was negligible. His deputy pointed out that this time the programmes had been [3]. At the Larch you can get a drink without going anywhere near the box office, where programmes used to be sold. You can hardly do so without leaning an elbow on the bar.

It was a relief to the manager to find that he could [4] and still expect to sell most of the copies. A dozen patrons had written in to say how much they missed looking up the cast as the lights went down.

There has been one concession to the original theory. These days the director’s interview comes on a folded sheet tucked inside the cover. The paper band, once a feature of the whole programme, now [5].`,
  [
    ["the delay had done more to ___", ["fill the seats", "shift the stock", "boost demand for drinks"], 1, "The stock in question is the print run. Every programme sold, but there is no information about seat occupancy or sales of drinks."],
    ["regulars had learnt from experience to ___", ["book a seat near the bar", "seek out the director’s comments", "resist an early look inside"], 2, "The sealed copies and the risk of learning the plot early point to avoiding a premature read."],
    ["this time the programmes had been ___", ["beside the drinks on both nights", "at the box office on both nights", "moved at the interval each night"], 0, "The deputy identifies the constant feature that distinguished the experiment from ordinary sales. Every customer ordering a drink passed the stack."],
    ["he could ___ and still expect to sell", ["cut the print run in half", "resume selling before the curtain rose", "keep the bar closed until the interval"], 1, "Time made little difference once the stack was on the bar. Restoring early sales also meets the patrons’ requests for cast lists."],
    ["the paper band now ___", ["holds just the insert closed", "serves as a voucher for a drink", "lists the names of the cast"], 0, "The original theory was that readers feared spoilers. Sealing only the interview leaves the cast list available immediately."],
  ],
);

const swifts = gaps(
  "Part 4 · Birds in the old quarter",
  `Read both accounts before choosing a phrase for each gap. Details in one account can settle a question raised in the other.

Article A · The survey organiser

When we put out a call for records of nesting swifts we expected a handful of replies from people with binoculars. What arrived at the office on Monday was a roll of tracing paper tied up with a shoelace. It came from a woman who had spent fifteen years [1]. She had marked each entrance she saw a bird use with a tiny triangle. For some streets we now had a record going back well before the council began paying for annual counts.

There was a catch. The new survey was concerned with the fate of nesting sites after roofs had been repaired. The old drawings could establish that birds had used a building at some point, but to establish the sequence we also needed to [2]. An odd detail in the bottom corner of each sheet came to our rescue. Her former employer, it turned out, had insisted on being able to trace every sketch back to the client.

One street in particular repaid the effort. Here the council had announced a modest gain in the number of occupied houses. Once we put our two sets of records side by side, we felt bound to [3]. We sent the figures to the woman who had supplied the drawings. Her reply was a single line asking whether we had ever tried counting birds from the top deck of a bus.

Article B · The woman with the drawings

I drew shopfronts for an architectural practice. Our clients wanted to see how a new sign would look against the full height of a building, right up to the chimney pots. I had a soft spot for the swifts and my boss let me keep the working copies, provided I [4]. You can still see the job numbers. The survey people used those to find the weeks in which I’d made my visits in the firm’s daybooks. The council had already supplied the dates of the building work.

I was pleased they’d taken the trouble. Their table for Mill Street showed that the count had gone up from eight houses to ten. The trouble was that the two additions were [5]. On my drawings you can see the same triangles there a good six years before the first official visit. I worked from the upstairs window of the bakery opposite. The council’s volunteers stood on the pavement below, where the shop awnings cut off their view.

The organisers have taken up my suggestion about [6]. On summer evenings a double-decker now makes a circuit of the quarter with the keenest members of the local bird club sitting upstairs.`,
  [
    ["spent fifteen years ___", ["checking repairs for the council", "counting birds for a local club", "illustrating proposals for businesses"], 2, "Article B identifies the job as drawing buildings to show clients how their proposed signs would look. Recording swifts was incidental."],
    ["we also needed to ___", ["date the original observations", "identify the roofing contractor", "locate the council’s work orders"], 0, "Article B says the repair dates were already available. Job numbers led to entries giving the dates of the artist’s visits."],
    ["we felt bound to ___", ["attribute the increase to the repairs", "question whether the gain was real", "revise the latest total upwards"], 1, "The two apparent additions in B already had birds years earlier. This weakens the inference of an increase without challenging the latest count."],
    ["provided I ___", ["left the identifying references intact", "removed all traces of the birds", "sent the originals to the council"], 0, "The surviving job numbers identify the drawings in the firm’s records. The triangles and the organiser’s surprise at receiving the roll rule out the other conditions."],
    ["the two additions were ___", ["outside the original survey area", "among the last houses to be repaired", "sites earlier observers had overlooked"], 2, "The triangles predate the official count. An obstructed view explains how two existing sites could appear to be new."],
    ["my suggestion about ___", ["bringing in more professional observers", "changing the observers’ vantage point", "extending the count into the autumn"], 1, "A mentions the top deck and B explains the problem with the view from below. The bus gives volunteers the height they need."],
  ],
);

export const readingPractice: Paper[] = [
  { id: "opinions", title: "Opinion matching · Reading between the lines", titleVi: "Ghép ý kiến · Đọc hiểu hàm ý", minutes: 10, blocks: [marginalia] },
  { id: "headings", title: "Paragraph headings · The harbour clock", titleVi: "Ghép tiêu đề · Đồng hồ bến cảng", minutes: 20, blocks: [harbour] },
  { id: "global", title: "Global understanding · The theatre experiment", titleVi: "Đọc hiểu toàn bài · Thử nghiệm tại nhà hát", minutes: 12, blocks: [programme] },
  { id: "paired", title: "Reading across two texts · The swift survey", titleVi: "Đọc đối chiếu hai văn bản · Khảo sát chim yến", minutes: 18, blocks: [swifts] },
];

const returnsDesk = opinions(
  "A week on the returns desk for every new designer?",
  {
    Theo: "You’d be surprised how often a perfectly serviceable kettle comes back because someone can’t get the lid off. I spent my first week showing people where to press. Only when I got back to the studio did I realise what an opportunity I’d missed. Had I kept my mouth shut for another thirty seconds, I’d have seen where they expected the catch to be. I’d send every recruit down there, with strict instructions to sit on their hands.",
    Frances: "I learnt a great deal on the desk, chiefly about my colleagues. They can take a queue of angry customers and have them laughing by the time they get their money back. Apparently the plan is for these same people to write a report on every recruit who comes through. We’ve just turned down their request for an extra pair of hands on Saturdays. I’d love to know where they’re going to find the time.",
    Leon: "Our last two launches were six months apart. The first lot of trainees spent their week knee-deep in faulty toasters. The next lot barely saw a toaster at all. At the end of the year we wondered why one group did so much better on the practical test, which involved, you guessed it, a toaster. I’d sooner give both groups the same dozen recordings of real encounters. We’ve a drawer full of them already.",
    Priya: "One man at the desk complained that his new radio had too many buttons. I mentioned it over lunch and by Friday we had a proposal to cut the number in half. Where, I wondered, were the thousands of people who’d bought the thing precisely because they could tune it without going through a menu? I spent the following week ringing a few of them up. Make that part of the placement and I’ll happily sign off on it.",
  },
  [
    ["Who thinks variations in the placement could put some recruits at a disadvantage in a later assessment?", "Leon", "Only one cohort had repeated exposure to the exact product used in the practical test."],
    ["Who would support the scheme if recruits also sought out a group unlikely to visit the desk?", "Priya", "Her support depends on contacting satisfied buyers whose preferences go unheard at the returns desk."],
    ["Who regrets having been too quick to offer assistance?", "Theo", "By explaining the catch immediately, Theo lost the chance to observe where customers expected it to be."],
    ["Who expresses admiration for the way staff defuse tension?", "Frances", "Turning a queue of angry customers into people who are laughing demonstrates this ability."],
    ["Who believes an existing resource could provide a more consistent alternative?", "Leon", "Giving every trainee the same recordings would remove the timing advantage. The recordings are already available."],
    ["Who questions whether a new duty is compatible with a recent staffing decision?", "Frances", "The proposed reporting work would fall to staff who have just been refused extra help."],
    ["Who was concerned by the speed with which a single comment influenced a design proposal?", "Priya", "The suggestion to halve the number of buttons appeared within days of one complaint, before anyone checked other buyers’ preferences."],
  ],
);

const orchard = headings(
  "An apple called June",
  [
    "An incentive to keep a troublesome tree",
    "A familiar name with several claimants",
    "The unwritten part of a recipe",
    "How an export market disappeared",
    "Two meanings of a successful harvest",
    "A test that settled only half the question",
    "An unlikely source of new customers",
    "The danger of a well-intentioned guarantee",
  ],
  [
    [
      "Ask for a June apple at the Saturday market in Werden and you are quite likely to be asked which one. At the river end of the market you will be handed a little yellow fruit with a skin so thin that a thumbprint soon turns brown on it. Up the hill the apple is red, nearly as big as a grapefruit and hard enough to survive a fall on to the cobbles. A third stall sells both under a single label. When a local college offered to establish a collection of the valley’s surviving fruit varieties, the students set aside one space for June. By lunchtime they needed a row.",
      1, "The market stalls sell visibly different fruit under the same name. The students’ extra space illustrates how many competing examples there are.",
    ],
    [
      "Leaf samples went off to a laboratory. A month later the students could say with some confidence that the apples in their row represented four distinct varieties, two of which also grew under other names across the border. They had rather hoped to announce which was the original June at the autumn fair. Here the laboratory was of little assistance. A comparison of genetic material could establish that two trees were effectively copies of one another. Whether the first person to sell their fruit under a particular name had done so in Werden or a hundred miles away was a question for somebody with access to old bills of sale.",
      5, "The laboratory distinguished the varieties but could not determine which first bore the name June. The two questions require different evidence.",
    ],
    [
      "The distinction mattered to an association of growers about to launch a box bearing a gold seal and the words ‘Genuine Werden June’. A single, precisely defined fruit would be easier to promote abroad. The association had even paid a photographer to capture the red apple in the act of falling into a basket. But a seal awarded exclusively to growers of that fruit would give the other three varieties the uncomfortable status of imitations in their own valley. A scheme conceived to preserve local diversity might, within a generation, have reduced it considerably. The boxes stayed at the printer’s.",
      7, "An exclusive seal could undermine the very diversity the growers hoped to protect. Export was still a plan, so there was no established overseas market to lose.",
    ],
    [
      "Meanwhile a student named Eva took a basket of the yellow apples to her grandmother. In an old exercise book she had found a family recipe for a clear jelly calling for ‘a bowl of Junes, a cup of water and as much sugar as they’ll take’. Her grandmother tipped the contents of the basket on to the table and immediately sent Eva out again. Half the fruit, she explained, had to be picked while the pips were still white. The rest had to be ripe enough to scent the kitchen overnight. It had never occurred to anybody in the family to put that on paper.",
      2, "The list of ingredients leaves out a crucial combination of ripeness levels. The grandmother supplies the missing knowledge.",
    ],
    [
      "On the farms where the yellow June survived, Eva kept hearing that the previous season had been a disaster. Her own figures, taken from the weighbridge at the packing shed, suggested a record crop. Both accounts made sense once she discovered how the fruit was sold. For a fortnight the growers had waited for a buyer with a refrigerated van. By the time one came, the weight of fruit passing through the shed was impressive, but the proportion still fit for the table was tiny. The rest fetched a few coins a sack at the cider press, scarcely enough to cover the cost of picking.",
      4, "Eva measured the crop by weight, whereas the growers judged the season by what the fruit earned. Both descriptions can be accurate.",
    ],
    [
      "It was a potter who first asked Eva for a regular supply of the jelly. She had taken a jar along to a meeting to discuss making ceramic labels for the college orchard. He served some at a weekend class, where a visiting baker spread it over a warm almond tart and found that it set to a fine, almost invisible glaze. A photograph of the tart in the bakers’ trade bulletin produced a flurry of enquiries. Before the ceramic labels had emerged from the kiln, three bakeries had placed orders for the entire contents of Eva’s modest larder.",
      6, "A meeting about labels leads through the potter’s class to a trade audience for the jelly. The commercial connection was accidental.",
    ],
    [
      "These days a small kitchen on the edge of the valley pays by the bucket for yellow Junes at two stages of ripeness. The earliest delivery comes from a tree that leans so far across a farm track that the driver of the milk lorry has to fold in a wing mirror to get past. For years the farmer had meant to take a saw to it once the rush of summer was over. Last winter he finally got round to doing something about the obstruction. He moved the fence on the opposite side of the track back a metre.",
      0, "A reliable buyer makes the awkward tree worth keeping. The farmer’s choice to move the fence reveals the change without spelling it out.",
    ],
  ],
);

const shortcut = gaps(
  "Part 3 · The path through College Square",
  `Choose the phrase that best completes each gap in the article.

Every autumn a pale diagonal line appeared in the grass of College Square. The gardeners would put up a low fence. By Christmas the line would have acquired a graceful curve at either end, tracing the precise route a pedestrian had to take to [1]. A visiting architect once used a photograph of the square to illustrate a lecture on the futility of telling people where to walk.

The following spring the college laid a gravel path along the diagonal. The architect returned in October, hoping for a second photograph with which to conclude her lecture. She had already drafted the caption. In it she urged her audience to let the public settle the matter once and for all before committing a penny to construction. What she found obliged her to [2]. A fresh scar crossed the lawn several metres to the north of the new path.

In August the college had quietly [3]. A small notice on the old building directed students to a temporary entrance beside the bicycle sheds. Anyone hurrying from the bus stop to an early class now had an excellent reason to leave the gravel almost as soon as they set foot on it.

The grounds committee, anxious to avoid a second expensive mistake, proposed waiting until the building work was finished. This struck the head gardener as [4]. By then there would be very little turf left to save. She had a store of short wooden sections that gardeners used to get wheelbarrows across wet flowerbeds.

These have proved so popular that the committee has just ordered another dozen. The architect’s lecture now ends with a photograph taken on the first morning of term. It shows two gardeners [5], each carrying a piece of the path under one arm.`,
  [
    ["a pedestrian had to take to ___", ["avoid the wettest grass", "get round the barrier", "reach a second gate"], 1, "The new curves appear at both ends after the fence goes up. They trace the walkers’ detour around the obstruction."],
    ["what she found obliged her to ___", ["rethink her closing argument", "acknowledge the path’s lasting success", "bring forward her next visit"], 0, "The architect expected permanent paving to solve the problem. A new track and a different final photograph show why her conclusion changed."],
    ["the college had quietly ___", ["resurfaced the bicycle compound", "diverted the bus service", "moved the way into the building"], 2, "The notice directs students to a temporary entrance. The sheds mark the new destination, while the bus stop remains the starting point."],
    ["struck the head gardener as ___", ["an attractive saving", "a costly form of caution", "a useful opportunity to reseed"], 1, "The committee wants to save money by waiting. The gardener expects delay to cost the remaining turf."],
    ["it shows two gardeners ___", ["adjusting the route to suit the walkers", "collecting the last of the old fencing", "setting out a permanent kerb"], 0, "The wooden sections make it possible to move the walking surface as routes change. The pieces being carried are parts of the path itself."],
  ],
);

const translations = gaps(
  "Part 4 · A detective novel in translation",
  `Read both accounts before choosing a phrase for each gap. Use evidence from both writers.

Article A · The translator

In the opening chapter of The Empty Landing, a woman telephones a hotel and asks to be put through to a guest. The operator stays on the line just long enough to hear her greet him. In the language of the original, the operator can tell from her choice of pronoun that the two are [1]. An English reader gets no such assistance from the word ‘you’. The temptation was to have the caller use the man’s first name. Unfortunately, as my editor was quick to point out, that would [2].

I found a way round it halfway through the book, when the detective interviews a boy who used to deliver bread to the hotel. A phrase the boy uses gave me just what I needed for the first chapter. My editor agreed to the transfer on condition that I [3]. I was reluctant to tamper with a scene I’d spent a fortnight getting right. But when I read both conversations aloud I could hear exactly what she meant.

There was one further complication. A line near the end of the book referred to a feature of the hotel that had disappeared by the time the novel was published. I had a photograph of the place in front of me as I worked. For once it would have been better to leave it in the drawer.

Article B · The editor

A good mystery plays fair. At the end of this one the detective can explain exactly how the operator knew the caller and the guest were on intimate terms. The reader ought to have had the same chance. Equally, it matters that the first name of the man in room eleven is [4]. The moment it appears, a reader with a decent memory will recognise the signature on a letter in the prologue.

I loved the translator’s idea of borrowing ‘my old rascal’ from the delivery boy. In the mouth of the caller, it did the work of the original pronoun beautifully. What worried me was that readers of detective stories attach great significance to [5]. We eventually gave the boy a different term of affection. Nothing in the plot connects him to the woman.

Our only serious disagreement concerned a second staircase. The translator wanted to [6]. I pointed out that the photograph he was relying on had been taken just after the hotel underwent extensive alterations. The author, who had set the action a decade earlier, was entitled to send the detective up the back stairs. In the end that was exactly what we let him do.`,
  [
    ["the two are ___", ["strangers of equal rank", "rehearsing an agreed exchange", "personally very close"], 2, "The editor expressly identifies the relationship the operator inferred. The translator needs an English way to convey that intimacy."],
    ["using the man’s first name would ___", ["give away the identity of a letter writer", "make the caller sound unusually distant", "lead the operator to choose the wrong room"], 0, "Article B explains that the name would link the guest to the signature in the prologue. Familiarity should be apparent before identity is revealed."],
    ["on condition that I ___", ["introduced the delivery boy sooner", "rewrote part of the later interview", "repeated the expression in the final chapter"], 1, "The editor says the boy was given a replacement expression. His original words had moved to the first chapter."],
    ["the first name of the man in room eleven is ___", ["printed incorrectly in the letter", "known only to the operator", "withheld during the opening call"], 2, "A identifies the rejected first-name solution. B explains why delaying that name protects the mystery. The signature already exists in the prologue."],
    ["readers attach great significance to ___", ["an unusual expression occurring twice", "a change of speaker midway through a call", "a detective addressing a witness informally"], 0, "The transfer described in A risked leaving the same distinctive phrase in two mouths. Readers might infer a connection the plot does not support."],
    ["the translator wanted to ___", ["bring the action forward by a decade", "remove the reference to the back stairs", "include an illustration of the building"], 1, "A says the photograph showed a later version of the hotel. B explains why the editor defended the earlier staircase and retained the detective’s route."],
  ],
);

export const readingMock: Paper = {
  id: "reading",
  title: "Reading · Four parts",
  titleVi: "Đọc · Bốn phần",
  minutes: 60,
  blocks: [returnsDesk, orchard, shortcut, translations],
};
