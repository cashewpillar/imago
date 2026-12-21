// Books for books-v2.html (experimental). The page only draws what is in here.
//
// - key: short readable name, used in the page address (#key). Keep it unique.
// - year: shown as given, so a string like "c. 170 AD" is fine.
// - claim: the book's one key claim. Shown in the table and as the top line of the outline.
// - outline: markdown, skimmable. A nested list, two spaces per level.
//     - chapter title
//       - that chapter's one key claim
//   Only `-` bullets, **bold** and *italic* are understood.
window.BOOKS_V2 = [
  {
    key: 'amusing-ourselves-to-death',
    title: 'Amusing Ourselves to Death',
    author: 'Neil Postman',
    year: 1985,
    claim: 'Television turns all public discourse into entertainment, so we are being ruined by what we love: Huxley, not Orwell, was right.',
    outline: `
- **Television turns public discourse into entertainment, and a culture that loves its distractions loses the ability to think.**
  - **1. The Medium Is the Metaphor**
    - Each medium shapes what a culture can think and say, and ours has made entertainment the metaphor for everything.
  - **2. Media as Epistemology**
    - What counts as truth depends on the medium it travels in, so television quietly redefines truth as what entertains.
  - **3. Typographic America**
    - Early America was a print culture: its politics, religion and commerce all ran on the written word.
  - **4. The Typographic Mind**
    - Print rewarded sequential, rational argument, so public talk could be long, serious and coherent.
  - **5. The Peek-a-Boo World**
    - The telegraph and the photograph cut information loose from context, making news irrelevant, impotent and incoherent.
  - **6. The Age of Show Business**
    - Television cannot carry serious ideas, because it presents everything as entertainment.
  - **7. "Now ... This"**
    - TV news is a stream of unconnected fragments, built to be watched and forgotten, not understood.
  - **8. Shuffle Off to Bethlehem**
    - Religion on television becomes show business, and the real danger is television shows becoming the content of religion.
  - **9. Reach Out and Elect Someone**
    - Politics on television is image-making, so voters judge style instead of ideas.
  - **10. Teaching as an Amusing Activity**
    - Television teaches that learning should be fun, which undermines the school as a place of effort and language.
  - **11. The Huxleyan Warning**
    - The defence is to teach people how media shape thought, so they can see the culture they are in.
`
  },
  {
    key: 'meditations',
    title: 'Meditations',
    author: 'Marcus Aurelius',
    year: 'c. 170 AD',
    claim: 'You control your judgments, not events, so do your duty as a social, rational being and accept what nature brings, death included.',
    // The twelve books are loose notes to himself, not argued chapters, so each claim below is that book's dominant theme.
    outline: `
- **Events can't harm a mind that judges well: do your duty to others, accept what nature brings, and keep death in view.**
  - **Book I**
    - Your character is borrowed from the people who shaped you, so name what you owe each of them.
  - **Book II**
    - Expect difficult people each morning, since they err from ignorance and are kin made to cooperate, and life is too brief to waste on anger.
  - **Book III**
    - Time is short and the mind may fail before the body, so act now and keep the divinity within you untroubled.
  - **Book IV**
    - You can retreat into your own mind at any time, and it turns whatever opposes it into fuel.
  - **Book V**
    - Rise to the work of a human being and ignore blame, since only your own wrongdoing can harm you.
  - **Book VI**
    - Your opinion disturbs you, not the thing itself, and whether the universe is order or chance your duty is the same.
  - **Book VII**
    - Nothing is new and externals can't touch your mind, so keep your principles alive and do good without wanting a return.
  - **Book VIII**
    - Drop the wish for reputation and do what your nature requires, teaching others or bearing with them.
  - **Book IX**
    - Injustice and lying go against nature, and doing good is its own reward, as seeing is for the eye.
  - **Book X**
    - Bear what you are formed to bear, and meet death as a natural, kindly separation.
  - **Book XI**
    - The rational soul governs itself: break things into parts to see what they are worth, and stay ready to leave.
  - **Book XII**
    - Everything you seek is available now through your own ruling mind, and leaving life is like stepping off a stage you did not build.
`
  },
  {
    key: 'range',
    title: 'Range: Why Generalists Triumph in a Specialized World',
    author: 'David Epstein',
    year: 2019,
    claim: 'In a complex, unpredictable world, breadth, late specialization and outside perspective beat early, narrow specialization.',
    outline: `
- **Early specialization wins only in tidy, repetitive fields; everywhere else, range, sampling and outside ideas carry the day.**
  - **Introduction: Roger vs. Tiger**
    - Tiger Woods is the exception, a narrow head start in a rule-bound game, while Roger Federer sampled many sports and specialized late, which is the common path.
  - **1. The Cult of the Head Start**
    - Early, intense focus pays off in kind domains like chess and golf, but most fields are not like that.
  - **2. How the Wicked World Was Made**
    - In wicked environments, where rules are unclear and feedback is misleading, rising modern intelligence comes from transferable, conceptual thinking, not drilled procedure.
  - **3. When Less of the Same Is More**
    - Top performers usually try many things first, and a "sampling period" helps them find a better fit before they commit.
  - **4. Learning, Fast and Slow**
    - Struggle, spacing and mixing topics feel slower, but they build knowledge that lasts and transfers.
  - **5. Thinking Outside Experience**
    - Broad analogies and the "outside view" let you solve problems that look new by matching them to different cases.
  - **6. The Trouble with Too Much Grit**
    - Persistence matters less than match quality, so quitting a poor fit is a smart move, not a failure.
  - **7. Flirting with Your Possible Selves**
    - You find who you are by trying things, not by planning, so stay flexible and let your goals change.
  - **8. The Outsider Advantage**
    - Problems that stump insiders are often solved by outsiders from nearby fields who bring different tools.
  - **9. Lateral Thinking with Withered Technology**
    - Cheap, well-understood technology used in a new way can beat cutting-edge specialization, as Nintendo found.
  - **10. Fooled by Expertise**
    - Narrow experts are poor forecasters when the world is complex, while broad, open-minded "foxes" predict better.
  - **11. Learning to Drop Your Familiar Tools**
    - Experts cling to methods that worked before, so teams must be ready to unlearn them when the situation changes.
  - **12. Deliberate Amateurs**
    - Keep exploring as an amateur, because breadth and side pursuits feed the best specialist work.
`
  },
  {
    key: 'sapiens',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    year: 2011,
    claim: 'Humans rule the earth because we cooperate in large numbers around shared fictions like gods, nations and money, and each revolution has made us more powerful but not clearly happier.',
    // Harari groups the 20 chapters into four parts; the part is named in the first chapter of each group.
    outline: `
- **Shared fictions let strangers cooperate in huge numbers, which made Sapiens the dominant species, though not necessarily a happier one.**
  - **1. An Animal of No Significance**
    - Part 1, the Cognitive Revolution: Sapiens were an unremarkable ape among several human species until a leap in thinking about 70,000 years ago made us rulers of the earth, so fast that we are still insecure and dangerous.
  - **2. The Tree of Knowledge**
    - About 70,000 years ago language let us talk about things that do not exist, and shared myths let us cooperate in large groups.
  - **3. A Day in the Life of Adam and Eve**
    - Little is known of forager life, but it was probably healthier, more varied and more leisurely than we assume.
  - **4. The Flood**
    - As Sapiens spread across the world, they wiped out most large animals and many other human species.
  - **5. History's Biggest Fraud**
    - Part 2, the Agricultural Revolution: farming gave more food and more people, but a harder, worse life for the average individual.
  - **6. Building Pyramids**
    - Farming created surpluses and futures to plan for, and imagined orders like hierarchies and empires to organise them.
  - **7. Memory Overload**
    - Brains could not hold all the data of large societies, so writing and number systems arose to store it.
  - **8. There Is No Justice in History**
    - Imagined hierarchies like caste, race and gender feel natural but are invented, and they keep themselves in place.
  - **9. The Arrow of History**
    - Part 3, the Unification of Humankind: many small cultures merged over time, and history points toward one global society.
  - **10. The Scent of Money**
    - Money is the most universal story, a shared trust that lets strangers trade with no common belief.
  - **11. Imperial Visions**
    - Empires were the main engine of unification, spreading their culture and rule, and most of us are descended from them.
  - **12. The Law of Religion**
    - Religions that claim universal truth and try to convert unified people more than the local gods before them.
  - **13. The Secret of Success**
    - History is chaotic and has no direction we can predict, so success is better explained by luck and circumstance than by merit or design.
  - **14. The Discovery of Ignorance**
    - Part 4, the Scientific Revolution: it began when people admitted they did not know the answers and set out to find them.
  - **15. The Marriage of Science and Empire**
    - European empires and science fed each other, with conquest funding research and research enabling conquest.
  - **16. The Capitalist Creed**
    - Capitalism rests on faith that profit should be reinvested in growth, which drove exploration, credit and expansion.
  - **17. The Wheels of Industry**
    - The Industrial Revolution turned energy into a vast new supply and remade the economy, time and daily life.
  - **18. A Permanent Revolution**
    - Modern states and markets have replaced the family and community as what we depend on, leaving us freer but more individual.
  - **19. And They Lived Happily Ever After**
    - Despite huge gains in power, there is no evidence we are happier, since happiness depends on expectations and biology more than conditions.
  - **20. The End of Homo Sapiens**
    - Biotech, AI and cyborg engineering may soon let us redesign ourselves, ending Homo sapiens as we know it.
  - **Afterword: The Animal That Became a God**
    - We have become the most powerful species, yet remain dissatisfied and unsure what we want.
`
  }
];
