#!/usr/bin/env python3
"""Talking points for the speaking part. Edit here, run: python3 tools/np/talk.py && python3 tools/build.py
Writes src/data/TL.json. Lines are "Swedish | English". "# word | word" starts a point; "#+" = our own extra factor (the "?" on the mind map).
"> " = questions to ask, "= " = how to agree on two, "~ " = opening, "! " = closing. r1-r6, d1-d5: Irina's file (national test 2012). r7: Skolverket's sample. d6, d7: our guesses."""
import json,os
os.chdir(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
T={}
T['r1']='''~ Vad roligt att du ska börja på sfi! Jag har läst svenska ganska länge, så jag har några tips. | How nice that you are starting sfi! I have studied Swedish for quite a while, so I have some tips.
# gå på alla lektioner | go to every lesson
Först och främst tycker jag att du ska gå på alla lektioner. | First of all I think you should go to every lesson.
Det är viktigt, eftersom gruppen lär sig något nytt varje gång. | It is important because the group learns something new every time.
När jag missade två lektioner var det svårt att komma tillbaka. | When I missed two lessons it was hard to come back.
# prata svenska på rasten | speak Swedish in the break
Mitt andra tips är att prata svenska på rasten. | My second tip is to speak Swedish in the break.
Många byter till sitt eget språk, men då tränar man inte. | Many people switch to their own language, but then you don't practise.
# repetera lite varje dag | revise a little every day
Det är bättre att repetera en kvart varje dag än tre timmar på söndagen. | It is better to revise for fifteen minutes every day than three hours on Sunday.
Själv repeterar jag nya ord på morgonen. | I revise new words in the morning myself.
# fråga läraren | ask the teacher
Fråga läraren när du inte förstår. | Ask the teacher when you don't understand.
Det finns inga dumma frågor, och de andra undrar ofta samma sak. | There are no stupid questions, and the others often wonder the same thing.
! Det viktigaste är att du inte ger upp. Det känns svårt i början, men det blir lättare. Lycka till! | The most important thing is not to give up. It feels hard at first, but it gets easier. Good luck!'''
T['r2']='''~ Grattis till praktikplatsen! Jag förstår att du är lite nervös, men det kommer att gå bra. | Congratulations on the work placement! I understand you are a bit nervous, but it will go well.
# komma i tid | be on time
Det viktigaste är att du kommer i tid varje dag. | The most important thing is that you are on time every day.
Åk till arbetsplatsen en dag innan, så att du vet hur lång tid det tar. | Travel to the workplace the day before, so you know how long it takes.
Om du blir sjuk måste du ringa direkt på morgonen. | If you get ill you must call first thing in the morning.
# ställa frågor | ask questions
Det kan vara en bra idé att skriva ner allt som är nytt. | It can be a good idea to write down everything new.
Fråga hellre en gång för mycket än att göra fel. | Better to ask once too often than to do it wrong.
# ta initiativ | take initiative
När du är klar med en uppgift kan du fråga vad du ska göra sedan. | When you finish a task you can ask what to do next.
Då ser chefen att du vill arbeta. | Then the manager sees that you want to work.
# fika med kollegorna | have coffee with your colleagues
Sitt med kollegorna på rasten, även om du inte förstår allt. | Sit with your colleagues in the break, even if you don't understand everything.
När jag började på mitt jobb lärde jag mig mest svenska vid kaffemaskinen. | When I started my job I learnt the most Swedish at the coffee machine.
! Kom ihåg att en praktikplats kan leda till ett riktigt jobb. Lycka till! | Remember that a placement can lead to a real job. Good luck!'''
T['r3']='''~ Vad kul att du ska på intervju! Jag har varit på många intervjuer, så jag kan ge dig några råd. | Great that you have an interview! I have been to many interviews, so I can give you some advice.
# läsa om företaget | read about the company
Mitt första råd är att läsa om företaget innan du går dit. | My first piece of advice is to read about the company before you go.
De frågar nästan alltid varför du vill jobba just där. | They nearly always ask why you want to work there.
# öva högt | practise aloud
Öva högt hemma tillsammans med en vän. | Practise aloud at home with a friend.
Då blir du lugnare, eftersom du redan har sagt meningarna en gång. | Then you are calmer, because you have already said the sentences once.
# ge exempel | give examples
Säg inte bara att du är noggrann, utan berätta om en gång när du var det. | Don't just say you are careful, tell them about a time when you were.
Ett bra exempel är bättre än tio fina ord. | One good example is better than ten fine words.
# göra ett bra intryck | make a good impression
Kom tio minuter för tidigt och ta med ditt cv. | Arrive ten minutes early and bring your CV.
Titta på personen, lyssna noga och le. | Look at the person, listen carefully and smile.
# fråga något själv | ask something yourself
Du borde också ställa en egen fråga, till exempel hur en vanlig dag ser ut. | You should also ask a question of your own, for example what a normal day looks like.
Då visar du att du är intresserad. | That shows you are interested.
! Det viktigaste är att vara dig själv. Om du inte får jobbet har du ändå fått bra träning. | The most important thing is to be yourself. If you don't get the job, you have still had good practice.'''
T['r4']='''~ En resa, vad härligt! Jag har också sparat till en resa, och jag har några tips som fungerade för mig. | A trip, how lovely! I have saved for a trip too, and I have some tips that worked for me.
# göra en budget | make a budget
Börja med att göra en budget. | Start by making a budget.
Skriv upp allt du köper i en månad, så ser du vart pengarna går. | Write down everything you buy for a month, and you will see where the money goes.
När jag gjorde det blev jag förvånad över hur mycket kaffet kostade. | When I did that I was surprised how much the coffee cost.
# laga mat hemma | cook at home
Mitt andra tips är att laga mat hemma och ta med matlåda till jobbet. | My second tip is to cook at home and take a packed lunch to work.
Om en lunch kostar 130 kronor blir det mycket pengar på en månad. | If a lunch costs 130 kronor, it adds up to a lot in a month.
# spara direkt | save straight away
Sätt in pengar på ett sparkonto samma dag som du får lön. | Put money in a savings account the same day you get paid.
Annars är det lätt att pengarna försvinner. | Otherwise the money easily disappears.
# sälja saker | sell things
Du kan också sälja kläder och möbler som du inte använder. | You can also sell clothes and furniture you don't use.
Det är bra både för dig och för miljön. | It is good both for you and for the environment.
# boka smart | book wisely
Om du bokar tidigt eller reser när det inte är skollov blir det billigare. | If you book early or travel outside the school holidays it is cheaper.
! Bestäm hur mycket du behöver och när du vill resa. Då är det lättare att hålla planen. | Decide how much you need and when you want to travel. Then it is easier to keep to the plan.'''
T['r5']='''~ Grattis! Det är en stor förändring, men också det bästa som finns. Jag har egna barn, så jag har några råd. | Congratulations! It is a big change, but also the best thing there is. I have children myself, so I have some advice.
# sova när barnet sover | sleep when the baby sleeps
Mitt första råd är att sova när barnet sover. | My first piece of advice is to sleep when the baby sleeps.
Man vill gärna städa då, men det kan vänta. | You want to clean then, but that can wait.
När vi fick vårt första barn var vi trötta hela tiden. | When we had our first child we were tired all the time.
# be om hjälp | ask for help
Var inte rädd för att be om hjälp. | Don't be afraid to ask for help.
Familj och vänner kan laga mat eller gå ut med barnvagnen en stund. | Family and friends can cook or take the pram out for a while.
# köpa begagnat | buy second-hand
Det är en bra idé att köpa kläder och möbler begagnat. | It is a good idea to buy clothes and furniture second-hand.
Barn växer så snabbt att kläderna nästan är nya. | Children grow so fast that the clothes are almost new.
# dela på ansvaret | share the responsibility
Jag tycker att båda föräldrarna ska dela på ansvaret. | I think both parents should share the responsibility.
I Sverige kan båda vara föräldralediga, och det är bra för barnet. | In Sweden both can be on parental leave, and that is good for the child.
# lita på sig själv | trust yourself
Alla kommer att ge dig råd, men du känner ditt barn bäst. | Everyone will give you advice, but you know your child best.
Om du är orolig kan du ringa barnavårdscentralen. | If you are worried you can call the child health centre.
! Njut av den första tiden, för den går väldigt fort. Allt behöver inte vara perfekt. | Enjoy the early days, because they go very fast. Everything doesn't have to be perfect.'''
T['r6']='''~ Vad bra att du vill lära dig svenska! Det tar tid, men det går. Så här gör jag. | Great that you want to learn Swedish! It takes time, but it can be done. This is what I do.
# lyssna varje dag | listen every day
Mitt viktigaste tips är att lyssna på svenska varje dag. | My most important tip is to listen to Swedish every day.
Själv lyssnar jag på nyheter på lätt svenska när jag promenerar. | I listen to news in easy Swedish when I walk.
I början förstår man bara några ord, men efter ett tag förstår man mer. | At first you only understand a few words, but after a while you understand more.
# våga säga fel | dare to make mistakes
Du måste våga prata, även om det blir fel. | You have to dare to speak, even if it goes wrong.
De flesta svenskar blir glada när man försöker. | Most Swedes are happy when you try.
Säg gärna: Kan vi prata svenska? Annars byter de till engelska. | Feel free to say: Can we speak Swedish? Otherwise they switch to English.
# lära sig ord i meningar | learn words in sentences
Skriv ner nya ord i hela meningar. | Write down new words in whole sentences.
Då minns man både ordet och hur det används. | Then you remember both the word and how it is used.
# hitta någon att prata med | find someone to talk to
Det kan vara en bra idé att gå till ett språkkafé. | It can be a good idea to go to a language café.
Där träffar man andra som också vill öva, och det är ofta gratis. | There you meet others who also want to practise, and it is often free.
! Ha ett litet mål för varje vecka, och var stolt när du klarar det. Du kommer att lyckas! | Have a small goal for each week, and be proud when you reach it. You will succeed!'''
T['r7']='''~ Det kan vara svårt att få nya vänner som vuxen, särskilt i ett nytt land. Men det finns många sätt. | It can be hard to make new friends as an adult, especially in a new country. But there are many ways.
# gå med i en förening | join a club
Mitt första råd är att gå med i en förening. | My first piece of advice is to join a club.
I Sverige träffas många genom ett intresse, till exempel sport eller musik. | In Sweden many people meet through an interest, for example sport or music.
Då har ni redan något att prata om. | Then you already have something to talk about.
# säga ja | say yes
Säg ja när någon frågar om du vill följa med på något. | Say yes when someone asks if you want to come along to something.
Om man säger nej två gånger slutar folk att fråga. | If you say no twice, people stop asking.
# ta första steget | take the first step
Du borde själv bjuda på en kopp kaffe. | You should invite someone for a cup of coffee yourself.
Många svenskar är blyga, men de blir glada om någon frågar. | Many Swedes are shy, but they are happy if someone asks.
# lära känna grannarna | get to know the neighbours
Hälsa på dina grannar och prata lite om vädret. | Say hello to your neighbours and chat a little about the weather.
Jag lärde känna min granne när jag lånade en stege. | I got to know my neighbour when I borrowed a ladder.
! Ha tålamod. En riktig vänskap tar tid, men den är värd det. | Be patient. A real friendship takes time, but it is worth it.'''
T['d1']='''~ Ska jag börja? Jag tycker att det finns flera viktiga faktorer för en bra fritid. | Shall I start? I think there are several important factors for good free time.
# motion | exercise
Jag tycker att motion är viktigt, eftersom man mår bättre när man rör på sig. | I think exercise is important because you feel better when you are active.
Det behöver inte vara gym. En promenad är också bra. | It doesn't have to be the gym. A walk is good too.
Själv promenerar jag nästan varje dag. | I walk almost every day myself.
# vänner och familj | friends and family
Enligt mig är vänner och familj viktigast. | In my view friends and family are most important.
Man kan göra nästan vad som helst om man är tillsammans med rätt personer. | You can do almost anything if you are with the right people.
# tv, medier och musik | TV, media and music
Musik är bra för att koppla av, men jag tror att många tittar för mycket på mobilen. | Music is good for relaxing, but I think many people look at their phones too much.
Det beror på hur mycket tid det tar. | It depends on how much time it takes.
#+ naturen | nature
En annan faktor är naturen. | Another factor is nature.
I Sverige är det gratis att gå i skogen, och man blir lugn där. | In Sweden it is free to walk in the forest, and you feel calm there.
#+ tid för sig själv | time for yourself
Man behöver också lite tid för sig själv. | You also need some time for yourself.
Om man planerar för mycket blir fritiden som ett jobb. | If you plan too much, free time becomes like a job.
> Hur viktigt är motion för dig? | How important is exercise for you?
> Vad gör du helst med dina vänner? | What do you most like doing with your friends?
> Tycker du att vi använder mobilen för mycket? | Do you think we use our phones too much?
= Jag föreslår vänner och familj som nummer ett. Kan vi ta motion som nummer två, eller tycker du att naturen är viktigare? | I suggest friends and family as number one. Can we take exercise as number two, or do you think nature is more important?'''
T['d2']='''~ Stress är vanligt i dag, både på jobbet och hemma. Vad tycker du är viktigast för att inte känna stress? | Stress is common today, both at work and at home. What do you think matters most for not feeling stressed?
# må bra | feel well
Jag tycker att man måste ta hand om kroppen först. | I think you have to take care of your body first.
Om man äter bra och rör på sig klarar man mer. | If you eat well and are active, you can handle more.
# planera sin tid | plan your time
Att planera sin tid är en viktig faktor. | Planning your time is an important factor.
Jag skriver alltid en lista på kvällen, och då sover jag bättre. | I always write a list in the evening, and then I sleep better.
Men man får inte planera för mycket, för då blir listan också stressande. | But you mustn't plan too much, because then the list is stressful too.
# avkoppling | relaxation
Alla behöver koppla av, men på olika sätt. | Everyone needs to relax, but in different ways.
En del läser, andra tränar eller lyssnar på musik. | Some read, others exercise or listen to music.
#+ sömn | sleep
Jag tror att sömn är den viktigaste faktorn. | I think sleep is the most important factor.
När jag har sovit dåligt blir jag stressad av små saker. | When I have slept badly, small things stress me.
#+ säga nej | say no
Man måste också våga säga nej ibland. | You also have to dare to say no sometimes.
Det är svårt på jobbet, men chefen vet inte att du har för mycket om du inte berättar det. | It is hard at work, but the manager doesn't know you have too much if you don't say so.
> Vad gör dig stressad? | What makes you stressed?
> Hur kopplar du av efter en lång dag? | How do you relax after a long day?
> Är det lätt för dig att säga nej? | Is it easy for you to say no?
= Ska vi säga att sömn och att planera sin tid är viktigast? Om man sover bra orkar man också planera. | Shall we say that sleep and planning your time matter most? If you sleep well you also have the energy to plan.'''
T['d3']='''~ Vi studerar ju båda två, så det här kan vi något om. Jag skulle vilja börja med motivation. | We are both students, so we know something about this. I would like to start with motivation.
# studieteknik | study technique
Jag tror att studieteknik är viktigare än man tror. | I think study technique is more important than people believe.
Det är bättre att läsa en halvtimme varje dag än fem timmar en gång i veckan. | It is better to study half an hour every day than five hours once a week.
# motivation | motivation
Utan motivation är det svårt att fortsätta. | Without motivation it is hard to continue.
Man behöver ett mål, till exempel ett jobb eller en utbildning. | You need a goal, for example a job or a course.
Mitt mål är att kunna prata svenska på alla möten. | My goal is to be able to speak Swedish in every meeting.
# lärarna | the teachers
En bra lärare förklarar tydligt och ger dig mod att prata. | A good teacher explains clearly and gives you the courage to speak.
Men läraren kan inte lära sig orden åt dig. | But the teacher can't learn the words for you.
#+ stöd hemma | support at home
En annan faktor är stöd hemma. | Another factor is support at home.
Om man har barn och jobb behöver man hjälp för att få tid att plugga. | If you have children and a job, you need help to get time to study.
#+ tid | time
Många lyckas inte eftersom de har för lite tid, inte för att de är dåliga på att studera. | Many people don't succeed because they have too little time, not because they are bad at studying.
> Hur pluggar du bäst, på morgonen eller på kvällen? | When do you study best, in the morning or in the evening?
> Vad gör du när du tappar motivationen? | What do you do when you lose motivation?
> Är läraren viktigare än motivationen, tycker du? | Is the teacher more important than motivation, do you think?
= För mig är motivation och studieteknik viktigast, för dem kan man påverka själv. Håller du med? | For me motivation and study technique matter most, because you can influence them yourself. Do you agree?'''
T['d4']='''~ Vad är viktigt för att trivas på sfi, tycker du? Jag tänker först på studiekamraterna. | What is important for enjoying sfi, do you think? I think first of the classmates.
# studiekamraterna | the classmates
Studiekamraterna är viktiga, eftersom vi hjälper varandra. | The classmates are important because we help each other.
När stämningen är bra vågar man prata mer. | When the atmosphere is good, you dare to speak more.
# lärarna | the teachers
Jag tycker att läraren är den viktigaste faktorn. | I think the teacher is the most important factor.
Min lärare är snäll och tålmodig, och därför är jag inte rädd för att göra fel. | My teacher is kind and patient, so I am not afraid of making mistakes.
# lokalerna | the premises
Lokalerna är inte lika viktiga för mig. | The premises are not as important to me.
Jag studerar på distans, så jag behöver bara en dator och ett tyst rum. | I study online, so I only need a computer and a quiet room.
Men om man läser i klassrum måste det vara ljust och lagom varmt. | But if you study in a classroom, it has to be bright and warm enough.
#+ tiderna | the times
En annan faktor är tiderna. | Another factor is the times.
Jag jobbar på dagen, så lektioner på kvällen passar mig bra. | I work during the day, so evening lessons suit me well.
#+ prata mycket | speak a lot
Jag tycker också att man borde få prata mer på lektionerna. | I also think you should get to speak more in the lessons.
Det är svårast att öva hemma. | That is the hardest thing to practise at home.
> Studerar du i klassrum eller på distans? | Do you study in a classroom or online?
> Vad skulle du vilja ändra på din kurs? | What would you like to change about your course?
> Hur ska en bra lärare vara? | What should a good teacher be like?
= Då är vi överens om läraren. Kan vi välja studiekamraterna som nummer två? | Then we agree on the teacher. Can we choose the classmates as number two?'''
T['d5']='''~ Det här är ett roligt ämne! Jag tror att en bra semester kan vara olika för olika personer. | This is a fun topic! I think a good holiday can be different for different people.
# resa bort | go away
Det är roligt att resa bort och se något nytt, men det är inte nödvändigt. | It is fun to go away and see something new, but it isn't necessary.
En nackdel är att det kan bli dyrt för en familj. | One disadvantage is that it can be expensive for a family.
Man kan ha en fin semester i Sverige också. | You can have a lovely holiday in Sweden too.
# koppla av | relax
Enligt mig är det viktigast att koppla av. | In my view relaxing is most important.
Om man svarar på jobbmejl varje dag är det ingen riktig semester. | If you answer work emails every day, it isn't a real holiday.
# träffa vänner och familj | meet friends and family
För mig som har familj i ett annat land är det här mycket viktigt. | For me, with family in another country, this is very important.
På semestern har man äntligen tid för varandra. | On holiday you finally have time for each other.
#+ vädret | the weather
Vädret är också en faktor, men man kan inte bestämma över det. | The weather is a factor too, but you can't control it.
Därför är det bra att ha en plan för regniga dagar. | So it is good to have a plan for rainy days.
#+ inte för många planer | not too many plans
Jag tycker att man ska ha några dagar utan planer. | I think you should have some days without plans.
Förra året försökte vi göra allt, och vi var tröttare när vi kom hem. | Last year we tried to do everything, and we were more tired when we got home.
> Måste man resa bort för att ha en bra semester? | Do you have to go away to have a good holiday?
> Hur var din bästa semester? | What was your best holiday like?
> Vill du helst ha sol eller äventyr? | Would you rather have sun or adventure?
= Vi har pratat om många faktorer. Ska vi säga att koppla av och träffa familjen är viktigast? | We have talked about many factors. Shall we say that relaxing and meeting family matter most?'''
T['d6']='''~ Jag trivs där jag bor, så jag kan börja. Det finns flera saker som gör ett område bra. | I like where I live, so I can start. Several things make an area good.
# grannarna | the neighbours
Trevliga grannar är viktigt, för då känner man sig trygg. | Nice neighbours are important, because then you feel safe.
Det räcker att man hälsar och hjälper varandra ibland. | It is enough to say hello and help each other sometimes.
# service | services
Jag tycker att det ska finnas en affär, en skola och en vårdcentral i närheten. | I think there should be a shop, a school and a health centre nearby.
Det är särskilt viktigt för äldre och för familjer utan bil. | It is especially important for older people and for families without a car.
# kollektivtrafik | public transport
Om bussen går ofta behöver man ingen bil. | If the bus runs often you don't need a car.
Kommunen borde ha fler bussar på kvällen. | The council should have more buses in the evening.
#+ grönområden | green areas
En annan faktor är parker och natur. | Another factor is parks and nature.
Barnen kan leka där, och vuxna kan promenera. | Children can play there, and adults can walk.
#+ hyran | the rent
Man får inte glömma vad det kostar att bo. | You mustn't forget what it costs to live there.
Det hjälper inte att området är fint om hyran är för hög. | It doesn't help that the area is nice if the rent is too high.
> Hur är det där du bor? | What is it like where you live?
> Vad saknar du i ditt område? | What do you miss in your area?
> Vill du helst bo i stan eller på landet? | Would you rather live in the city or in the country?
= Jag tycker att service och trygghet är viktigast. Vad säger du? | I think services and safety matter most. What do you say?'''
T['d7']='''~ De flesta är på jobbet åtta timmar om dagen, så det är viktigt att man trivs. | Most people are at work eight hours a day, so it is important to like it there.
# kollegorna | the colleagues
Bra kollegor är viktigare än man tror. | Good colleagues are more important than people think.
Om man kan skratta tillsammans klarar man också svåra dagar. | If you can laugh together, you can handle hard days too.
# chefen | the manager
En bra chef lyssnar och säger tydligt vad som är viktigt. | A good manager listens and says clearly what is important.
Jag tror att många slutar på grund av chefen, inte på grund av jobbet. | I think many people leave because of the manager, not because of the job.
# lönen | the pay
Lönen är viktig, men den är inte allt. | Pay is important, but it isn't everything.
Å ena sidan måste man betala hyran, å andra sidan vill man må bra. | On the one hand you have to pay the rent, on the other you want to feel well.
#+ arbetstiderna | the working hours
En annan faktor är arbetstiderna. | Another factor is the working hours.
Flexibla tider hjälper familjer med små barn. | Flexible hours help families with small children.
#+ lära sig nytt | learn new things
Man behöver också få utvecklas och lära sig nya saker. | You also need to develop and learn new things.
Annars blir det tråkigt efter några år. | Otherwise it gets boring after a few years.
> Vad är viktigast för dig på jobbet? | What matters most to you at work?
> Hur ska en bra chef vara? | What should a good manager be like?
> Är det bäst att jobba hemma eller på kontoret? | Is it best to work at home or in the office?
= Kan vi enas om kollegorna och chefen? Om de är bra trivs man, även om lönen inte är så hög. | Can we agree on the colleagues and the manager? If they are good you enjoy it, even if the pay isn't that high.'''
FR=[['Säg vad du tycker','Give your opinion',['Jag tycker att … | I think that …','Enligt mig är … viktigast. | In my view … matters most.','Jag tror att …, men jag är inte säker. | I think …, but I’m not sure.','Det beror på … | It depends on …']],
 ['Ge råd och förslag','Give advice and suggestions',['Det kan vara en bra idé att … | It can be a good idea to …','Mitt råd är att … | My advice is to …','Du borde … | You should …','Jag föreslår att vi … | I suggest that we …']],
 ['Prata om faktorer','Talk about factors',['Det finns flera viktiga faktorer. | There are several important factors.','Den viktigaste faktorn är … | The most important factor is …','En annan faktor är … | Another factor is …','… är inte lika viktigt. | … is not as important.']],
 ['Förklara och ge exempel','Explain and give examples',['Det är viktigt, eftersom … | It is important because …','Till exempel … | For example …','Själv brukar jag … | I usually … myself','När jag … | When I …']],
 ['Väg för och emot','Weigh up both sides',['En fördel är att …, men en nackdel är att … | One advantage is …, but one disadvantage is …','Å ena sidan …, å andra sidan … | On the one hand …, on the other …']],
 ['Svara din partner','Answer your partner',['Jag håller med dig. Dessutom … | I agree with you. Besides …','Jag förstår vad du menar, men … | I see what you mean, but …','Hur menar du? | How do you mean?','Vad tycker du? | What do you think?']],
 ['Bestäm er för två','Decide on two',['Ska vi säga att … och … är viktigast? | Shall we say that … and … matter most?','Då är vi överens. | Then we agree.']]]
SIM=[['Tips till någon som är ny i Sverige','Tips for someone new in Sweden','r7, r6'],['Tips till någon som ska börja ett nytt jobb','Tips for someone starting a new job','r2, r3'],['Tips till någon som är stressad','Tips for someone who is stressed','d2'],['Tips till någon som vill börja träna','Tips for someone who wants to exercise','d1, d2'],
 ['Tips till någon som ska flytta','Tips for someone who is moving','d6, r7'],['Tips för att leva billigare eller miljövänligt','Tips for living more cheaply or greener','r4'],['Vad är viktigt för en god hälsa?','What matters for good health?','d2, d1'],['Vad är viktigt i en familj eller vänskap?','What matters in a family or friendship?','r5, r7'],
 ['Vad är viktigt när man lär sig ett språk?','What matters when learning a language?','d3, r6'],['Vad är viktigt på en fest eller resa?','What matters for a party or a trip?','d5']]
W={'r1':'Din kompis ska börja på sfi|Your friend is starting sfi','r2':'Din kompis ska börja på en praktikplats|Your friend is starting a work placement','r3':'Din kompis ska gå på en anställningsintervju|Your friend is going to a job interview','r4':'Din kompis vill spara pengar till en resa|Your friend wants to save money for a trip','r5':'Din kompis ska snart få sitt första barn|Your friend is about to have their first child','r6':'Din kompis vill lära sig svenska|Your friend wants to learn Swedish','r7':'Någon vill träffa nya vänner|Someone wants to make new friends',
 'd1':'Vad är viktigt för att ha en bra fritid?|What matters for good free time?','d2':'Vad är viktigt för att inte känna stress?|What matters for not feeling stressed?','d3':'Vad är viktigt för att lyckas med sina studier?|What matters for succeeding in your studies?','d4':'Vad är viktigt för att trivas på sfi?|What matters for enjoying sfi?','d5':'Vad är viktigt för en bra semester?|What matters for a good holiday?','d6':'Vad är viktigt där man bor?|What matters where you live?','d7':'Vad är viktigt på en arbetsplats?|What matters in a workplace?'}
def sp(x): a,b=x.split(' | ');return [a.strip(),b.strip()]
out={}
for k,t in T.items():
    o=dict(ti=W[k].split('|'),pts=[],q=[]);cur=None
    for l in t.strip().split('\n'):
        if l.startswith('~ '):o['o']=sp(l[2:])
        elif l.startswith('! '):o['c']=sp(l[2:])
        elif l.startswith('= '):o['c']=sp(l[2:])
        elif l.startswith('> '):o['q'].append(sp(l[2:]))
        elif l[0]=='#':cur=dict(k=sp(l.lstrip('#+ ')),x=int(l[1]=='+'),s=[]);o['pts'].append(cur)
        else:cur['s'].append(sp(l))
    assert o['o'] and o['c'] and len(o['pts'])>=4 and all(p['s'] for p in o['pts']),k
    out[k]=o
fr=[[a,b,[sp(x) for x in c]] for a,b,c in FR]
json.dump(dict(T=out,FR=fr,SIM=SIM),open('src/data/TL.json','w'),ensure_ascii=False,indent=0)
if __name__=='__main__':
    for k,o in out.items():
        sv=[o['o'][0]]+[s[0] for p in o['pts'] for s in p['s']]+[o['c'][0]];print(k,len(o['pts']),'points',sum(len(s.split()) for s in sv),'words')
