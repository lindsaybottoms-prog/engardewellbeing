export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  sections: Array<{ heading?: string; paragraphs: string[] }>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'invisible-opponent-fencing-crohns-disease',
    title: 'The Invisible Opponent: Fencing with Crohn\'s Disease',
    date: '2026-07-06',
    category: 'Sport & Health',
    excerpt:
      'For most of my fencing career, I did not think of myself as ill. Looking back, I can see that separating those two identities helped me preserve my sense of self as an athlete — and also prevented me from recognising how much work was involved.',
    sections: [
      {
        paragraphs: [
          'For most of my fencing career, I did not think of myself as ill.',
          'That may sound strange. I had Crohn\'s disease, attended hospital appointments, took medication and experienced pain, fatigue and digestive symptoms. At times, I needed to know exactly where the nearest toilet was before I could think about anything else.',
          'Yet I would never have described myself as an ill athlete. I rarely declared my condition on forms, asked for special consideration or missed training because of it.',
          'I was a fencer. Crohn\'s disease was something I dealt with privately.',
          'Looking back, I can see that separating the two helped me preserve my identity as an athlete. It also prevented me from recognising how much work was involved in training and competing with a chronic illness.',
          'In 2014, while I was still competing internationally, I gave an interview about my experience of fencing with Crohn\'s disease. I intended to use the transcript to write an autoethnography, but the article was never completed. More than a decade later, I returned to the interview and found myself reading my own words very differently. Comments that once sounded like determination now also revealed denial, risk and the effort involved in keeping illness separate from my identity as an athlete. This blog combines that earlier voice with what I understand now, including the experiences of bowel surgery, hip replacement and returning to compete at world level.',
        ],
      },
      {
        heading: 'Keeping Crohn\'s separate from fencing',
        paragraphs: [
          'Fencing was not simply a hobby; it organised my life.',
          'Training shaped my week, competitions shaped my year, and many of my friendships, ambitions and routines were connected to the sport. I represented Great Britain and England, competed at World Cups and the Commonwealth Fencing Championships, and trained within a high-performance environment.',
          'Being an athlete meant being strong, disciplined, reliable and able to cope under pressure. In my mind, there was very little room within that identity for being ill.',
          'I knew I had Crohn\'s disease, but I did not want it to become part of who I was. More than anything, I did not want it to affect how coaches, teammates or selectors saw me.',
          'Because Crohn\'s is often invisible, I could decide how much other people knew. Unless I told someone, they might have had no idea what I was managing.',
          'If I was exhausted during training, I would say I was tired. If I needed to leave suddenly to use the toilet, I returned quickly and carried on. When someone asked whether I was all right, my answer was almost always the same:',
          '"I\'m fine."',
          'I did not believe I was hiding anything. This was simply how I had learned to manage my life.',
          'There was the person who attended hospital appointments, worried about food and managed symptoms, and then there was the athlete who trained, travelled and competed. I tried to keep those two versions of myself separate.',
          'My body, however, did not.',
        ],
      },
      {
        heading: 'The work nobody could see',
        paragraphs: [
          'Crohn\'s disease influenced almost every part of my sporting life, even when I did not acknowledge it.',
          'Before training or competition, I had to think carefully about what I could safely eat. Travelling made this more difficult because meals were less predictable and familiar foods were not always available. I also needed to know where the toilets were and whether I could reach them quickly.',
          'Fatigue was particularly difficult to interpret. I had to judge whether I was experiencing normal training tiredness or something more significant, although I rarely acknowledged that Crohn\'s disease might be responsible. Instead, I would reduce the intensity of a warm-up, change the focus of a session or take a short break and treat it as a normal training decision.',
          'Competitions could be especially challenging because a fencing event can last all day. Long periods of waiting are followed by bouts that demand intense physical and mental effort, and once the competition has started, there is often little flexibility.',
          'Adrenaline sometimes helped me push the symptoms into the background. At other times, fatigue affected my footwork, concentration, reactions and ability to maintain intensity.',
          'None of this was necessarily visible from the outside. An athlete can look healthy, warm up normally and stand on the piste ready to compete while privately managing pain, exhaustion or an urgent need to find a toilet.',
          'One of the clearest examples came after I was admitted to hospital with a bowel obstruction.',
          'I was discharged on a Monday and began treatment with anti-TNF medication. On Wednesday, I returned to work and delivered a lecture, and on Saturday I competed in a national fencing competition because I needed the result to help me qualify for the following year\'s Commonwealth Fencing Championships.',
          'I was determined to achieve it.',
          'I fenced until I was almost on the floor. I got the result, but I could barely breathe with exhaustion.',
          'At the time, I saw that experience as evidence of my commitment and determination. Looking back, I can also see the risk, the denial and a body that desperately needed time to recover.',
        ],
      },
      {
        heading: '"F*** you, Crohn\'s"',
        paragraphs: [
          'My attitude towards the disease was often simple:',
          '"F*** you, Crohn\'s."',
          'Fencing became a way of showing that the illness had not beaten me. Every training session completed, competition survived or bout won felt like a victory over Crohn\'s disease.',
          'I was fighting the person standing opposite me, but I was also fighting an invisible opponent inside my own body.',
          'That mindset was powerful because it gave me motivation and helped me feel that I still had some control when the disease itself was unpredictable. It also fitted naturally within sporting culture, where athletes are praised for their toughness, discipline and willingness to continue when things become difficult.',
          'There was, however, a problem. When illness becomes an opponent, resting can feel like surrender.',
          'I sometimes trained during flare-ups, competed while extremely fatigued and delayed making changes because I did not want Crohn\'s disease to interfere with my fencing. I called this resilience, and sometimes it was. At other times, it was resistance to accepting what my body needed.',
          'The distinction matters because, although we often describe resilient athletes as those who push through adversity, resilience may look very different for someone living with a chronic illness.',
          'It may mean adapting a training session, taking medication consistently or asking for help. It may mean taking a rest day, withdrawing from a competition or accepting that continuing at any cost is not always a sign of strength.',
        ],
      },
      {
        heading: 'When surgery changed everything',
        paragraphs: [
          'For many years, I could keep Crohn\'s disease largely hidden. Surgery made that much more difficult.',
          'When the doctors told me that an operation was inevitable, I was terrified. I was frightened of the procedure itself, but I was equally concerned about what it could mean for fencing.',
          'The possibility of waking up with a stoma particularly worried me. Would I still be able to fence? Could I wear the protective clothing comfortably? What would happen if I were hit by a sword during a bout?',
          'It felt as though I might lose not only part of my bowel, but also a central part of my identity.',
          'After surgery, I lost 15 kilograms in two weeks and experienced a clear loss of muscle mass. My body looked and felt completely different, while severe fatigue made even ordinary activities physically demanding.',
          'I did not have a stoma, but I developed bile acid malabsorption, which brought additional digestive symptoms and made access to a toilet even more important. Walking upstairs, teaching and completing basic fencing footwork suddenly required considerable effort.',
          'Before surgery, I had often treated my body as something that should simply perform. Afterwards, I had no choice but to pay attention to it.',
          'Recovery was not straightforward. I regularly overestimated what I could do because I was desperate to feel like an athlete again, but I had to relearn which foods I could tolerate, how much activity I could manage and how quickly fatigue would appear.',
          'I also had to rebuild strength and confidence gradually. For the first time, recovery itself became part of performance.',
          'Success was no longer measured only by results, fitness or how hard I could train. It was also measured by whether I could pace myself, listen to my body and stop before I reached complete exhaustion.',
        ],
      },
      {
        heading: 'A different understanding of resilience',
        paragraphs: [
          'Surgery changed the way I thought about resilience.',
          'Before the operation, resilience meant preventing Crohn\'s disease from affecting my fencing. It meant pushing through, refusing to give in and proving that I could continue.',
          'After surgery, resilience became more complicated. It involved adapting, resting and rebuilding slowly rather than trying to return immediately to the athlete I had been before.',
          'It also meant accepting that Crohn\'s disease was part of my life as an athlete, rather than a separate problem that could always be hidden.',
          'That acceptance did not make me less competitive, nor did it take away my identity as a fencer. In many ways, it allowed me to develop a healthier relationship with that identity.',
          'I began to understand that an athlete is not only someone who can push their body to its limit. An athlete is also someone who can recognise when that limit has changed and respond accordingly.',
        ],
      },
      {
        heading: 'The disease that keeps on giving',
        paragraphs: [
          'My bowel surgery was not the end of the physical challenges.',
          'Several years later, at the age of 44, I needed a total hip replacement because of severe osteoarthritis. Joint problems can be associated with Crohn\'s disease, although it is impossible to know exactly how much the condition, its treatment, years of high-level sport and other factors each contributed to the damage in my hip.',
          'By that point, it felt as though Crohn\'s was the disease that kept on giving.',
          'Once again, the medical problem affected far more than the part of my body being treated. The hip replacement interrupted my training, threatened my ability to compete and forced me to rebuild my identity as an athlete.',
          'This was also a particularly demanding stage of family life. My son was less than a year old, so rehabilitation had to be fitted around caring for a baby, disrupted sleep, work and the everyday demands of family life.',
          'Recovery did not take place in a protected high-performance environment. It happened in the middle of normal life.',
          'I also had a very limited qualification window.',
          'My first qualifying competition was only 14 weeks after the hip replacement, and the result had to count. I had just two competitions in which to gain the points required for selection for the Veteran World Championships.',
          'There was no option to use the first event simply as a cautious return or to wait until I felt completely ready.',
          'Fourteen weeks after major surgery, I needed not only to stand on a piste again, but to compete well enough for the result to matter.',
          'The rehabilitation therefore became a race against the competition calendar. I had to regain mobility, rebuild strength and gradually relearn the explosive movements fencing requires. Lunging, changing direction and trusting the operated leg did not return automatically simply because the surgery had been successful.',
          'There were moments when I had to dig extremely deep. I was balancing the recovery of a newly replaced hip with the demands of qualification, work and family life, while preparing my body to perform under pressure far sooner than I would have chosen.',
          'The experience I had gained after bowel surgery helped me approach this recovery differently. I still wanted to push myself, but I understood more clearly that progress depended on consistent rehabilitation, careful progression and listening to my body, rather than simply forcing it to perform.',
          'That first competition counted. I gained the points I needed across the two qualifying events and earned selection for the Veteran World Championships.',
          'At the Championships, I finished 11th in the individual women\'s épée event. Part of me was disappointed because, like most athletes, I always wanted more. Yet simply reaching the competition represented an achievement that had once seemed far from certain.',
          'The following day, our Great Britain women\'s épée team became veteran world champions.',
          'It was exactly one year since my hip replacement.',
          'That anniversary made the result particularly meaningful. One year earlier, I had been beginning the process of learning to walk and move confidently with a new hip while caring for a baby. Twelve months later, I was standing on the top step of a world championship podium with my teammates.',
          'I am proud of that achievement, but I do not see it simply as a triumphant story about defeating illness or overcoming surgery. The result was built on rehabilitation, medical care, family support, careful progression and a willingness to keep going when the outcome was uncertain.',
          'It also reinforced what I had gradually learned about resilience. Resilience is not always dramatic, and it does not always involve ignoring pain or refusing to stop.',
          'Sometimes it is found in the repetitive and largely invisible work of rehabilitation: completing the exercises, managing fatigue, tolerating setbacks, rebuilding confidence and returning again the next day.',
          'Crohn\'s disease, bowel surgery and a hip replacement have repeatedly forced me to renegotiate what my body can do and what being an athlete means to me.',
          'The disease may keep on giving, but each challenge has required me to find a new way of moving forward.',
        ],
      },
      {
        heading: 'What coaches and sporting organisations need to understand',
        paragraphs: [
          'My experience is personal and will not represent everyone who competes with Crohn\'s disease or another chronic condition. However, there are lessons that sport can learn from it.',
          'First, an athlete may be managing a significant health condition even when they appear completely well. Fatigue, nutrition, medication, pain, toilet access, travel and recovery may all influence their ability to train and compete, even though coaches and support staff cannot see those challenges.',
          'Second, athletes need to feel able to discuss health concerns without being viewed as unreliable, weak or less committed. Nobody should feel forced to disclose private medical information, but sporting environments should make it possible for athletes to ask for support or adjustments without fearing that it will affect selection or change how others see them.',
          'We also need to reconsider how we talk about resilience.',
          '"Pushing through" is not always brave, sensible or safe.',
          'For athletes living with chronic illness, resilience may involve making difficult decisions that are rarely celebrated publicly. These might include resting, changing a session, managing medication, withdrawing from an event or admitting that support is needed.',
          'Finally, returning to sport after surgery or major medical treatment involves far more than physical rehabilitation. Athletes may also need to rebuild trust in their bodies, adjust their expectations and renegotiate what it means to be an athlete.',
        ],
      },
      {
        heading: 'No longer hiding the invisible opponent',
        paragraphs: [
          'Crohn\'s disease has affected far more than my digestive system.',
          'It has influenced how I train, travel, recover and compete. It has shaped what I eat, where I go and what I tell other people, while also affecting how I understand strength, vulnerability and my identity as an athlete.',
          'For years, denying the impact of the disease helped me continue fencing. It also made it harder to recognise when I needed support.',
          'My "F*** you, Crohn\'s" mentality gave me focus and helped me achieve things of which I am immensely proud. At times, however, it encouraged me to fight my body rather than work with it.',
          'Bowel surgery and, later, a hip replacement forced me to develop a different relationship with my body. Returning to become a veteran world team champion exactly one year after my hip replacement required me to dig deeply, but it also depended on patience, rehabilitation, support and a willingness to rebuild gradually.',
          'I sometimes describe Crohn\'s as the disease that keeps on giving. Each time I think I have adjusted to one consequence, another challenge seems to appear.',
          'Yet these experiences have also changed my understanding of resilience.',
          'I no longer believe that resilience always means refusing to stop. Sometimes it means continuing, while at other times it means changing direction, accepting help or giving the body time to recover.',
          'Sometimes the strongest thing an athlete can do is acknowledge the invisible opponent standing beside them on the piste — and learn how to compete with it, rather than continually pretending it is not there.',
        ],
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
