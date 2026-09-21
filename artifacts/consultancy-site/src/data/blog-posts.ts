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
  {
    slug: 'family-fencing-and-work-finding-room-for-all-three',
    title: 'Family, fencing and work: finding room for all three',
    date: '2026-09-20',
    category: 'Life & Sport',
    excerpt:
      'I came away from my first senior satellite fencing competition in 11 years wanting more. I am still working out how to make room for that, alongside family life, work and everything else I love.',
    sections: [
      {
        paragraphs: [
          `I have just competed at my first senior satellite fencing competition in 11 years. I loved it, and I came away wanting more.`,
          `I know I can do better. I want to train more, compete more and see what I can still achieve. It is exciting to feel that desire so strongly.`,
          `But I also came home wondering how on earth I could fit any more in.`,
          `I have a two-year-old son and a daughter who is about to turn seven. I love them and want to be there as they grow up. I work full time in a job I love and give a huge amount of myself to. And I still have ambitions in fencing.`,
          `The difficult thing is that I want time for all of it. An extra training session would be lovely, but the time has to come from somewhere. Usually, that means less time with the children, a later bedtime or squeezing something else into an already full day.`,
          `Most mornings start with getting the children up, dressed and fed. Then I become the crazy lady walking two sausage dogs, pushing my son in the pram and accompanying my daughter to school.`,
          `Getting through the school involves carrying the dogs while pushing the pram. Thankfully, people often help. I must be quite a sight. But there isn’t time to do the school run, come home, walk the dogs and then start work. So we all go together.`,
          `It is a fairly accurate picture of how I manage a lot of my life: trying to get several things done at once and being grateful when someone lends a hand.`,
          `After work, there is dinner. I enjoy cooking and cook every evening, often making various versions to accommodate the fussiness of all of us. The children need feeding, the dishes need washing, the dogs need walking and there is homework to do, although thankfully not much at this age.`,
          `There are also moments I want to enjoy without one eye on the clock. I love my daughter’s desire to learn and hearing her read each night. I want to be present for those things. They matter to me.`,
          `By the time the children are eventually in bed and the dogs have been walked, there is very little energy left in the tank.`,
          `I still get to a fencing lesson and to training. I fit fitness into my working day, helped enormously by having a gym next to my office. I know how fortunate I am to have that.`,
          `But every option has a compromise. If I train earlier, before the children go to bed, I know they miss me. If I train later, I am already tired and the evening gets pushed back further. If I go away to compete, I get something I really want, but I also miss time at home that I want too.`,
          `That is the bit I find difficult. I can be excited about going fencing and still feel pulled towards being at home. I can love an evening with the children and still wish I had been able to train.`,
          `And fitting training into the diary is only part of it. There also needs to be room to recover.`,
          `A training session might fit into an hour between other commitments. Recovery is harder to find space for when the rest of the day is full, the jobs still need doing and sleep doesn’t come easily.`,
          `Over the summer, when a lot of the usual pressures were off, I watched my heart rate variability, or HRV, increase. Within days of returning to my routine, it had dropped to incredibly low levels again. The numbers don’t tell the whole story, but the change was striking alongside how I felt.`,
          `I struggle with insomnia, which makes everything harder. I am also “that age”, with the added joy of overheating when I would really like to be asleep.`,
          `Then there is Crohn’s disease and a fatigue I find difficult to describe. Some days, the energy available feels very different from the energy the day requires. I can feel that if I want to fence, I have to push through the tiredness. But I also have to work out when I need to rest. That is another decision to make when I am already tired.`,
          `As an exercise and health sciences professor, I spend a lot of time thinking about exercise and health. Knowing that recovery matters doesn’t magically create the time or the sleep needed for it.`,
          `What this competition reminded me is that my ambition is still very much there. I loved being back in that environment. I came away thinking about what I could improve and when I could compete again.`,
          `And that makes the balancing act feel even harder, because I have had a reminder of something I want more of.`,
          `I don’t have a neat answer. Some weeks I manage it better than others. I am grateful for my family, my work and the opportunity to keep fencing, and I still find it exhausting trying to give enough to each of them.`,
          `I don’t think we give enough thought to athletes pursuing sporting dreams alongside raising children and working full time. Behind a result are all the things that made getting to the competition possible: school runs, work commitments, meals, bedtime stories, help from other people and training squeezed into the gaps. There is also the tiredness that arrives at the competition with you.`,
          `I want to watch my children grow up. I want to give my best at work. And I want to find out what I can still achieve in fencing.`,
          `I came away from my first senior satellite in 11 years wanting more. I am still working out how to make room for that, alongside everything else I love.`,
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
