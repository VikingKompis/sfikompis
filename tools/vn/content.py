#!/usr/bin/env python3
"""Verbs and nouns section (tab vn). Edit here, run: python3 tools/vn/content.py && python3 tools/build.py
Writes src/data/VN.json. Verb: inf|pres|pret|sup|group|en|example sv|example en. Noun: en/ett|word|definite|plural|definite plural|en."""
import json,os
os.chdir(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
V='''
vara|är|var|varit|4|be|Det var svårt i början.|It was hard at first.
ha|har|hade|haft|4|have|Jag har haft samma jobb i fem år.|I have had the same job for five years.
bli|blir|blev|blivit|4|become|Jag blev glad när jag fick jobbet.|I was happy when I got the job.
få|får|fick|fått|4|get; be allowed to|Jag fick bra hjälp på vårdcentralen.|I got good help at the health centre.
göra|gör|gjorde|gjort|4|do, make|Kommunen har gjort parken fin.|The council has made the park nice.
kunna|kan|kunde|kunnat|4|can, be able to|Jag kunde inte komma i går.|I could not come yesterday.
vilja|vill|ville|velat|4|want to|Jag vill bo nära naturen.|I want to live close to nature.
ska|ska|skulle|—|4|will, shall; would|Jag skulle vilja ha fler bussar.|I would like more buses.
måste|måste|måste|—|4|must, have to|Man måste boka en tid.|You have to book an appointment.
böra|bör|borde|bort|4|ought to; borde = should|Kommunen borde bygga en lekplats.|The council should build a playground.
#
bo|bor|bodde|bott|3|live (somewhere)|Jag har bott här i fem år.|I have lived here for five years.
flytta|flyttar|flyttade|flyttat|1|move (home)|Vi flyttade hit förra året.|We moved here last year.
finnas|finns|fanns|funnits|4|exist; there is|Det finns en bra affär nära oss.|There is a good shop near us.
ligga|ligger|låg|legat|4|lie, be located|Biblioteket ligger i centrum.|The library is in the centre.
trivas|trivs|trivdes|trivts|2a|feel at home, like it|Jag trivs i mitt område.|I like it in my area.
behöva|behöver|behövde|behövt|2a|need|Vi behöver fler lägenheter.|We need more flats.
hjälpa|hjälper|hjälpte|hjälpt|2b|help|Min granne hjälpte mig att flytta.|My neighbour helped me move.
öppna|öppnar|öppnade|öppnat|1|open|En ny butik har öppnat här.|A new shop has opened here.
sakna|saknar|saknade|saknat|1|miss, lack|Jag saknar en park i området.|I miss having a park in the area.
hitta|hittar|hittade|hittat|1|find|Det är svårt att hitta en lägenhet.|It is hard to find a flat.
#
arbeta|arbetar|arbetade|arbetat|1|work|Jag har arbetat med många olika människor.|I have worked with many different people.
jobba|jobbar|jobbade|jobbat|1|work (everyday word)|Jag jobbade hemma i går.|I worked from home yesterday.
börja|börjar|började|börjat|1|start|Jag började på ett nytt jobb i våras.|I started a new job last spring.
sluta|slutar|slutade|slutat|1|stop, finish|Hon slutade klockan fem.|She finished at five.
söka|söker|sökte|sökt|2b|look for, apply for|Jag har sökt tre jobb.|I have applied for three jobs.
försöka|försöker|försökte|försökt|2b|try|Jag försöker komma i tid varje dag.|I try to be on time every day.
visa|visar|visade|visat|1|show|Kollegan visade hur man gör.|The colleague showed how to do it.
hinna|hinner|hann|hunnit|4|have time to, manage|Jag hann inte äta lunch.|I did not have time to eat lunch.
ringa|ringer|ringde|ringt|2a|call, phone|Chefen ringde mig i morse.|The manager called me this morning.
bestämma|bestämmer|bestämde|bestämt|2a|decide|Vi bestämde en tid för mötet.|We decided on a time for the meeting.
#
lära sig|lär sig|lärde sig|lärt sig|2a|learn|Jag har lärt mig mycket svenska.|I have learnt a lot of Swedish.
studera|studerar|studerade|studerat|1|study|Hon studerade på kvällarna.|She studied in the evenings.
läsa|läser|läste|läst|2b|read; study|Jag läser en artikel varje dag.|I read an article every day.
skriva|skriver|skrev|skrivit|4|write|Jag skrev ett mejl till kommunen.|I wrote an email to the council.
förstå|förstår|förstod|förstått|4|understand|Jag förstod inte frågan.|I did not understand the question.
bruka|brukar|brukade|brukat|1|usually do|Jag brukar öva på kvällen.|I usually practise in the evening.
lyssna|lyssnar|lyssnade|lyssnat|1|listen|Jag lyssnar på radio på bussen.|I listen to the radio on the bus.
fråga|frågar|frågade|frågat|1|ask|Fråga läraren om du inte förstår.|Ask the teacher if you do not understand.
svara|svarar|svarade|svarat|1|answer|Hon har inte svarat på mitt mejl.|She has not answered my email.
öva|övar|övade|övat|1|practise|Man måste öva lite varje dag.|You have to practise a little every day.
#
träffa|träffar|träffade|träffat|1|meet|Jag träffade min bästa vän på jobbet.|I met my best friend at work.
känna|känner|kände|känt|2a|feel; know (a person)|Jag känner alla mina grannar.|I know all my neighbours.
umgås|umgås|umgicks|umgåtts|4|spend time together|Vi umgås med familjen på helgen.|We spend time with the family at the weekend.
ta|tar|tog|tagit|4|take|Jag tog hand om barnen i går.|I took care of the children yesterday.
ge|ger|gav|gett|4|give|Min vän gav mig ett bra råd.|My friend gave me good advice.
växa|växer|växte|vuxit|4|grow|Jag växte upp i en liten stad.|I grew up in a small town.
leva|lever|levde|levt|2a|live, be alive|Vi lever ett lugnt liv här.|We live a quiet life here.
gilla|gillar|gillade|gillat|1|like|Barnen gillar att bada.|The children like swimming.
berätta|berättar|berättade|berättat|1|tell|Hon berättade om sin familj.|She told me about her family.
prata|pratar|pratade|pratat|1|talk|Vi pratar mycket med varandra.|We talk to each other a lot.
#
må|mår|mådde|mått|3|feel (health)|Jag mår bra när jag tränar.|I feel good when I exercise.
sova|sover|sov|sovit|4|sleep|Jag har sovit dåligt hela veckan.|I have slept badly all week.
äta|äter|åt|ätit|4|eat|Vi åt middag tillsammans.|We ate dinner together.
dricka|dricker|drack|druckit|4|drink|Man borde dricka mer vatten.|You should drink more water.
träna|tränar|tränade|tränat|1|exercise, train|Jag tränar tre gånger i veckan.|I exercise three times a week.
röra sig|rör sig|rörde sig|rört sig|2a|move, be active|Det är viktigt att röra sig varje dag.|It is important to be active every day.
orka|orkar|orkade|orkat|1|have the energy to|Jag orkade inte laga mat.|I did not have the energy to cook.
vila|vilar|vilade|vilat|1|rest|Du behöver vila mer.|You need to rest more.
undvika|undviker|undvek|undvikit|4|avoid|Jag undviker stress så mycket jag kan.|I avoid stress as much as I can.
hända|händer|hände|hänt|2a|happen|Vad har hänt?|What has happened?
#
resa|reser|reste|rest|2b|travel|Vi reste till Italien i somras.|We travelled to Italy last summer.
åka|åker|åkte|åkt|2b|go (by vehicle)|Jag åkte buss till jobbet.|I went to work by bus.
gå|går|gick|gått|4|walk, go|Vi gick i skogen i söndags.|We walked in the forest on Sunday.
komma|kommer|kom|kommit|4|come|Jag kom till Sverige för fem år sedan.|I came to Sweden five years ago.
se|ser|såg|sett|4|see|Vi såg en bra film i helgen.|We saw a good film at the weekend.
spela|spelar|spelade|spelat|1|play|Barnen spelar fotboll.|The children play football.
besöka|besöker|besökte|besökt|2b|visit|Vi har besökt många museer.|We have visited many museums.
njuta|njuter|njöt|njutit|4|enjoy|Jag njuter av naturen.|I enjoy nature.
uppleva|upplever|upplevde|upplevt|2a|experience|Jag vill uppleva något nytt.|I want to experience something new.
planera|planerar|planerade|planerat|1|plan|Vi planerade resan tillsammans.|We planned the trip together.
#
köpa|köper|köpte|köpt|2b|buy|Jag köpte en begagnad cykel.|I bought a used bike.
sälja|säljer|sålde|sålt|4|sell|Vi har sålt bilen.|We have sold the car.
betala|betalar|betalade|betalat|1|pay|Jag betalade räkningen i går.|I paid the bill yesterday.
kosta|kostar|kostade|kostat|1|cost|Biljetten kostade för mycket.|The ticket cost too much.
spara|sparar|sparade|sparat|1|save|Vi sparar pengar till en resa.|We are saving money for a trip.
handla|handlar|handlade|handlat|1|shop; handla om = be about|Jag handlade mat i lördags.|I shopped for food on Saturday.
låna|lånar|lånade|lånat|1|borrow, lend|Man kan låna böcker gratis.|You can borrow books for free.
tjäna|tjänar|tjänade|tjänat|1|earn|Hon tjänar mer nu.|She earns more now.
välja|väljer|valde|valt|4|choose|Jag valde det billigaste alternativet.|I chose the cheapest option.
jämföra|jämför|jämförde|jämfört|2a|compare|Jämför priserna innan du köper något.|Compare prices before you buy anything.
#
köra|kör|körde|kört|2a|drive|Hon körde barnen till skolan.|She drove the children to school.
cykla|cyklar|cyklade|cyklat|1|cycle|Fler borde cykla till jobbet.|More people should cycle to work.
stå|står|stod|stått|4|stand|Jag stod på bussen hela vägen.|I stood on the bus the whole way.
vänta|väntar|väntade|väntat|1|wait|Vi har väntat i en halvtimme.|We have waited for half an hour.
använda|använder|använde|använt|2a|use|Jag använder bilen för mycket.|I use the car too much.
minska|minskar|minskade|minskat|1|reduce, decrease|Vi måste minska trafiken.|We must reduce the traffic.
öka|ökar|ökade|ökat|1|increase|Priserna har ökat.|Prices have increased.
sortera|sorterar|sorterade|sorterat|1|sort|Alla borde sortera sina sopor.|Everyone should sort their rubbish.
slänga|slänger|slängde|slängt|2a|throw away|Vi slänger för mycket mat.|We throw away too much food.
fungera|fungerar|fungerade|fungerat|1|work, function|Bussarna fungerar bra här.|The buses work well here.
#
tycka|tycker|tyckte|tyckt|2b|think (opinion)|Jag tycker att det är en bra idé.|I think it is a good idea.
tro|tror|trodde|trott|3|think, believe (not sure)|Jag tror att det blir bättre.|I think it will get better.
tänka|tänker|tänkte|tänkt|2b|think (in your head); plan to|Jag har tänkt mycket på det.|I have thought about it a lot.
anse|anser|ansåg|ansett|4|consider (formal opinion)|Jag anser att skolan är viktigast.|I consider school most important.
säga|säger|sa|sagt|4|say|Hon sa att mötet var inställt.|She said the meeting was cancelled.
veta|vet|visste|vetat|4|know (a fact)|Jag visste inte det.|I did not know that.
hålla|håller|höll|hållit|4|hold; hålla med = agree|Jag håller med dig.|I agree with you.
föreslå|föreslår|föreslog|föreslagit|4|suggest|Jag föreslår att vi börjar nu.|I suggest that we start now.
förändra|förändrar|förändrade|förändrat|1|change|Mobilen har förändrat våra liv.|The mobile phone has changed our lives.
påverka|påverkar|påverkade|påverkat|1|affect, influence|Vädret påverkar hur jag mår.|The weather affects how I feel.
'''
N='''
ett|område|området|områden|områdena|area
en|granne|grannen|grannar|grannarna|neighbour
en|lägenhet|lägenheten|lägenheter|lägenheterna|flat
en|hyra|hyran|hyror|hyrorna|rent
en|affär|affären|affärer|affärerna|shop
en|vårdcentral|vårdcentralen|vårdcentraler|vårdcentralerna|health centre
ett|bibliotek|biblioteket|bibliotek|biblioteken|library
en|lekplats|lekplatsen|lekplatser|lekplatserna|playground
en|park|parken|parker|parkerna|park
en|kommun|kommunen|kommuner|kommunerna|council, municipality
en|service|servicen|—|—|service, services
ett|centrum|centrumet|centrum|centrumen|centre
#
ett|jobb|jobbet|jobb|jobben|job
en|arbetsplats|arbetsplatsen|arbetsplatser|arbetsplatserna|workplace
en|chef|chefen|chefer|cheferna|manager, boss
en|kollega|kollegan|kollegor|kollegorna|colleague
en|kund|kunden|kunder|kunderna|customer
en|lön|lönen|löner|lönerna|salary, pay
ett|möte|mötet|möten|mötena|meeting
en|uppgift|uppgiften|uppgifter|uppgifterna|task
en|erfarenhet|erfarenheten|erfarenheter|erfarenheterna|experience (what you have learnt)
en|ansökan|ansökan|ansökningar|ansökningarna|application
en|intervju|intervjun|intervjuer|intervjuerna|interview
en|arbetstid|arbetstiden|arbetstider|arbetstiderna|working hours
#
en|kurs|kursen|kurser|kurserna|course
en|lektion|lektionen|lektioner|lektionerna|lesson
en|lärare|läraren|lärare|lärarna|teacher
ett|språk|språket|språk|språken|language
ett|ord|ordet|ord|orden|word
en|läxa|läxan|läxor|läxorna|homework
ett|prov|provet|prov|proven|test
en|fråga|frågan|frågor|frågorna|question
ett|svar|svaret|svar|svaren|answer
en|utbildning|utbildningen|utbildningar|utbildningarna|education, training
ett|betyg|betyget|betyg|betygen|grade
ett|mål|målet|mål|målen|goal
#
en|familj|familjen|familjer|familjerna|family
ett|barn|barnet|barn|barnen|child
en|förälder|föräldern|föräldrar|föräldrarna|parent
en|vän|vännen|vänner|vännerna|friend
ett|syskon|syskonet|syskon|syskonen|sibling
en|relation|relationen|relationer|relationerna|relationship
ett|ansvar|ansvaret|—|—|responsibility
en|hjälp|hjälpen|—|—|help
en|fest|festen|fester|festerna|party
en|vardag|vardagen|vardagar|vardagarna|weekday; everyday life
en|tradition|traditionen|traditioner|traditionerna|tradition
ett|hem|hemmet|hem|hemmen|home
#
en|hälsa|hälsan|—|—|health
en|sjukvård|sjukvården|—|—|healthcare
en|läkare|läkaren|läkare|läkarna|doctor
ett|sjukhus|sjukhuset|sjukhus|sjukhusen|hospital
en|tid|tiden|tider|tiderna|time; appointment
en|sömn|sömnen|—|—|sleep
en|mat|maten|—|—|food
en|motion|motionen|—|—|exercise
en|stress|stressen|—|—|stress
en|vana|vanan|vanor|vanorna|habit
en|sjukdom|sjukdomen|sjukdomar|sjukdomarna|illness
ett|råd|rådet|råd|råden|piece of advice
#
en|fritid|fritiden|—|—|free time
ett|intresse|intresset|intressen|intressena|interest
en|semester|semestern|semestrar|semestrarna|holiday
en|resa|resan|resor|resorna|trip
en|natur|naturen|—|—|nature
en|film|filmen|filmer|filmerna|film
en|bok|boken|böcker|böckerna|book
en|musik|musiken|—|—|music
en|förening|föreningen|föreningar|föreningarna|club, association
en|aktivitet|aktiviteten|aktiviteter|aktiviteterna|activity
en|upplevelse|upplevelsen|upplevelser|upplevelserna|experience (something you live through)
en|helg|helgen|helger|helgerna|weekend
#
—|pengar|—|pengar|pengarna|money
ett|pris|priset|priser|priserna|price; prize
en|kostnad|kostnaden|kostnader|kostnaderna|cost
en|räkning|räkningen|räkningar|räkningarna|bill
en|rabatt|rabatten|rabatter|rabatterna|discount
ett|kvitto|kvittot|kvitton|kvittona|receipt
en|vara|varan|varor|varorna|product, item
en|butik|butiken|butiker|butikerna|shop
ett|lån|lånet|lån|lånen|loan
en|ekonomi|ekonomin|—|—|economy; finances
en|budget|budgeten|budgetar|budgetarna|budget
en|kvalitet|kvaliteten|kvaliteter|kvaliteterna|quality
#
en|buss|bussen|bussar|bussarna|bus
ett|tåg|tåget|tåg|tågen|train
en|bil|bilen|bilar|bilarna|car
en|cykel|cykeln|cyklar|cyklarna|bicycle
en|biljett|biljetten|biljetter|biljetterna|ticket
en|hållplats|hållplatsen|hållplatser|hållplatserna|bus stop
en|väg|vägen|vägar|vägarna|road, way
en|trafik|trafiken|—|—|traffic
en|kollektivtrafik|kollektivtrafiken|—|—|public transport
en|försening|förseningen|förseningar|förseningarna|delay
en|olycka|olyckan|olyckor|olyckorna|accident
ett|avstånd|avståndet|avstånd|avstånden|distance
#
en|miljö|miljön|miljöer|miljöerna|environment
ett|klimat|klimatet|klimat|klimaten|climate
en|luft|luften|—|—|air
ett|vatten|vattnet|—|—|water
en|energi|energin|—|—|energy
—|sopor|—|sopor|soporna|rubbish
en|återvinning|återvinningen|—|—|recycling
en|plast|plasten|plaster|plasterna|plastic
ett|utsläpp|utsläppet|utsläpp|utsläppen|emission
en|värld|världen|världar|världarna|world
en|lösning|lösningen|lösningar|lösningarna|solution
en|framtid|framtiden|—|—|future
#
ett|samhälle|samhället|samhällen|samhällena|society
en|människa|människan|människor|människorna|person, human
en|åsikt|åsikten|åsikter|åsikterna|opinion
en|fördel|fördelen|fördelar|fördelarna|advantage
en|nackdel|nackdelen|nackdelar|nackdelarna|disadvantage
ett|problem|problemet|problem|problemen|problem
ett|förslag|förslaget|förslag|förslagen|suggestion
ett|exempel|exemplet|exempel|exemplen|example
en|anledning|anledningen|anledningar|anledningarna|reason
en|skillnad|skillnaden|skillnader|skillnaderna|difference
en|möjlighet|möjligheten|möjligheter|möjligheterna|opportunity
en|nyhet|nyheten|nyheter|nyheterna|news item
'''
VT=[['De viktigaste','The most important'],['Boende','Housing'],['Jobbet','Work'],['Studier','Studies'],['Familj och vänner','Family and friends'],['Hälsa','Health'],['Resor och fritid','Travel and free time'],['Pengar','Money'],['Trafik och miljö','Traffic and environment'],['Åsikter','Opinions']]
TH=[
 (['Där jag bor','Where I live'],[['Vad tycker du om området där du bor?','What do you think of the area where you live?'],['Vilken service behöver ditt område?','What services does your area need?'],['Vad borde kommunen göra bättre?','What should the council do better?']],
  'Jag tycker om mitt område, eftersom det är lugnt och grannarna är trevliga. Biblioteket och affären ligger nära. Tyvärr finns det ingen lekplats. Därför tycker jag att kommunen borde bygga en i parken.','I like my area because it is quiet and the neighbours are nice. The library and the shop are close. Unfortunately there is no playground. So I think the council should build one in the park.'),
 (['Jobb','Work'],[['Vad är viktigt på en bra arbetsplats?','What matters in a good workplace?'],['Vilka råd ger du till någon som ska på intervju?','What advice would you give someone going to an interview?'],['Är det bra att jobba hemifrån?','Is it good to work from home?']],
  'För mig är kollegorna viktigast på en arbetsplats. Om man trivs orkar man mer. En bra chef lyssnar också på dig. Därför borde alla chefer ha möten med sina medarbetare.','For me colleagues matter most in a workplace. If you like it there, you have more energy. A good manager also listens to you. So all managers should have meetings with their staff.'),
 (['Studier och språk','Studies and language'],[['Hur lär man sig svenska bäst?','What is the best way to learn Swedish?'],['Är det bäst att studera i klassrum eller på distans?','Is it best to study in a classroom or online?'],['Ska elever få ha mobil på lektionen?','Should pupils be allowed phones in lessons?']],
  'Jag tror att man lär sig bäst när man pratar varje dag. På min kurs har vi två lektioner i veckan. Dessutom läser jag en artikel varje dag. Mitt råd är att ha ett litet mål för varje vecka.','I think you learn best when you talk every day. On my course we have two lessons a week. I also read an article every day. My advice is to have a small goal for each week.'),
 (['Familj och vänner','Family and friends'],[['Hur kan man få nya vänner i Sverige?','How can you make new friends in Sweden?'],['Vad är viktigt i en familj?','What matters in a family?'],['Hur kan man dela ansvaret hemma?','How can you share responsibility at home?']],
  'Det kan vara svårt att få nya vänner i Sverige. Mitt råd är att gå med i en förening. Själv träffade jag mina bästa vänner när vi tränade tillsammans. Man måste våga fråga först.','It can be hard to make new friends in Sweden. My advice is to join a club. I met my best friends when we exercised together. You have to dare to ask first.'),
 (['Hälsa','Health'],[['Vad gör du för att må bra?','What do you do to feel well?'],['Hur kan man minska stress?','How can you reduce stress?'],['Hur fungerar sjukvården där du bor?','How does healthcare work where you live?']],
  'För att må bra behöver man sömn, bra mat och motion. Jag promenerar varje dag, eftersom det minskar min stress. När jag inte orkar träna går jag en kort runda. Små vanor är bättre än stora planer.','To feel well you need sleep, good food and exercise. I walk every day because it reduces my stress. When I don’t have the energy to train I take a short walk. Small habits are better than big plans.'),
 (['Fritid och kultur','Free time and culture'],[['Vad gör du på din fritid?','What do you do in your free time?'],['Är det bäst att ha semester hemma eller resa bort?','Is it best to holiday at home or to travel?'],['Varför är det viktigt att ha ett intresse?','Why is it important to have an interest?']],
  'På min fritid är jag gärna ute i naturen. I somras reste vi till fjällen, och det var en fin upplevelse. En fördel med att vara hemma är att det är billigt. Men jag tycker att det är roligare att resa.','In my free time I like being out in nature. Last summer we went to the mountains and it was a lovely experience. One advantage of staying home is that it is cheap. But I think it is more fun to travel.'),
 (['Pengar och köp','Money and shopping'],[['Hur kan man spara pengar?','How can you save money?'],['Är det bäst att handla på nätet eller i butik?','Is it best to shop online or in a store?'],['Är det bra att köpa begagnat?','Is it good to buy second-hand?']],
  'Om man vill spara pengar borde man göra en budget. Jag skriver upp alla mina kostnader varje månad. Dessutom jämför jag priser innan jag köper något. Det bästa rådet är att vänta en dag innan man köper en dyr vara.','If you want to save money you should make a budget. I write down all my costs every month. I also compare prices before I buy anything. The best advice is to wait a day before buying something expensive.'),
 (['Trafik','Traffic'],[['Hur fungerar kollektivtrafiken där du bor?','How does public transport work where you live?'],['Borde fler människor cykla till jobbet?','Should more people cycle to work?'],['Hur kan trafiken bli säkrare?','How can traffic become safer?']],
  'Jag tar bussen till jobbet, eftersom hållplatsen ligger nära. Tyvärr är det ofta förseningar på vintern. Om fler människor tog bussen skulle det bli mindre trafik. Därför borde biljetterna vara billigare.','I take the bus to work because the stop is close. Unfortunately there are often delays in winter. If more people took the bus there would be less traffic. So tickets should be cheaper.'),
 (['Miljö','Environment'],[['Vad kan man göra för miljön i vardagen?','What can you do for the environment in daily life?'],['Varför är det viktigt att sortera sopor?','Why is it important to sort rubbish?'],['Vem har ansvar för miljön?','Who is responsible for the environment?']],
  'Alla kan göra något litet för miljön. Vi sorterar våra sopor och slänger nästan aldrig mat. Dessutom cyklar jag när vädret är bra. Men jag tycker att företagen också har ett stort ansvar.','Everyone can do something small for the environment. We sort our rubbish and almost never throw away food. I also cycle when the weather is good. But I think companies have a big responsibility too.'),
 (['Samhälle och åsikter','Society and opinions'],[['Vad är bra och dåligt med sociala medier?','What is good and bad about social media?'],['Hur kan man lära känna det svenska samhället?','How can you get to know Swedish society?'],['Vad är viktigast för att trivas i ett nytt land?','What matters most for feeling at home in a new country?']],
  'Det finns både fördelar och nackdelar med sociala medier. En fördel är att man kan ha kontakt med människor i andra länder. En nackdel är att det tar mycket tid. Enligt mig borde man ha telefonen i ett annat rum när man äter.','Social media has both advantages and disadvantages. One advantage is that you can keep in touch with people in other countries. One disadvantage is that it takes a lot of time. In my view you should keep your phone in another room when you eat.'),
]
# the four forms: [id, sv name, en name, what it is, how it looks, comes after, English test, examples]
FORMS=[
 ['inf','Infinitiv','to do',['Grundformen. Den säger vad man gör, men inte när.','The base form. It says what you do, but not when.'],
  ['Slutar nästan alltid på -a: springa, skriva, läsa. Korta verb slutar på en annan vokal: bo, gå, se, må. Några slutar på -s: trivas, finnas.','Almost always ends in -a: springa, skriva, läsa. Short verbs end in another vowel: bo, gå, se, må. A few end in -s: trivas, finnas.'],
  ['att, ska, vill, kan, måste, borde, brukar'],['Kan du sätta “to” framför på engelska? to run = att springa. Efter can, must och should kommer också grundformen: can run = kan springa.','Can you put “to” in front in English? to run = att springa. After can, must and should it is the base form too: can run = kan springa.'],
  [['Jag vill springa.','I want to run.'],['Det är roligt att springa.','It is fun to run. / Running is fun.']]],
 ['pres','Presens','do, am doing',['Nu, eller något du gör ofta.','Now, or something you do often.'],
  ['Slutar nästan alltid på -r: springer, pratar, bor. Undantag: vill, kan, ska, måste, vet, och verb på -s som trivs.','Almost always ends in -r: springer, pratar, bor. Exceptions: vill, kan, ska, måste, vet, and -s verbs such as trivs.'],
  ['nu, i dag, varje dag, ofta, alltid'],['Svenska har ingen -ing-form. I run och I am running är samma sak: jag springer.','Swedish has no -ing form. I run and I am running are the same: jag springer.'],
  [['Jag springer varje dag.','I run every day.'],['Jag springer nu.','I am running now.']]],
 ['pret','Preteritum','did',['Då. Det är klart och du vet när det hände.','Then. It is finished and you know when it happened.'],
  ['Slutar på -de, -te eller -dde: pratade, läste, bodde. Eller så byter verbet vokal och är kort: sprang, skrev, åt.','Ends in -de, -te or -dde: pratade, läste, bodde. Or the verb changes its vowel and is short: sprang, skrev, åt.'],
  ['i går, förra veckan, i somras, för två år sedan, när jag var liten'],['Som -ed på engelska: talked, walked. Eller som ran, wrote och ate.','Like -ed in English: talked, walked. Or like ran, wrote and ate.'],
  [['Jag sprang i går.','I ran yesterday.'],['Hon pratade med läraren.','She talked to the teacher.']]],
 ['sup','Supinum','have done',['Formen efter har och hade. Den står nästan aldrig ensam.','The form after har and hade. It almost never stands alone.'],
  ['Slutar alltid på -t: pratat, läst, bott, sprungit. Verb på -s får -ts: trivts.','Always ends in -t: pratat, läst, bott, sprungit. -s verbs get -ts: trivts.'],
  ['har, hade'],['Formen efter have eller had: I have run, I have written = jag har sprungit, jag har skrivit.','The form after have or had: I have run, I have written = jag har sprungit, jag har skrivit.'],
  [['Jag har sprungit tre gånger den här veckan.','I have run three times this week.'],['Jag hade redan ätit när hon kom.','I had already eaten when she came.']]],
]
# how to work out a form you do not know, from the present
GR=[
 ['1',['Presens slutar på -ar','Present ends in -ar'],'pratar','-ade','-at',['pratar','pratade','pratat'],['Den största gruppen, och nästan alla nya verb. Osäker? Gissa den här.','The biggest group, and nearly all new verbs. Not sure? Guess this one.']],
 ['2a',['Presens slutar på -er, eller på bara -r som kör','Present ends in -er, or just -r as in kör'],'ringer','-de','-t',['ringer','ringde','ringt'],['Ta bort -er. Vanlig ändelse: -de.','Take away -er. The usual ending is -de.']],
 ['2b',['Presens slutar på -er, och före står k, p, s, t eller x','Present ends in -er, with k, p, s, t or x before it'],'köper','-te','-t',['köper','köpte','köpt'],['Efter k, p, s, t och x blir det -te. Minns ordet “k-p-s-t-x”.','After k, p, s, t and x it is -te. Remember “k-p-s-t-x”.']],
 ['3',['Kort verb: vokal + r','Short verb: vowel + r'],'bor','-dde','-tt',['bor','bodde','bott'],['Få verb: bo, tro, må, nå, bero. Men gå, få, se, stå och ge är grupp 4.','Few verbs: bo, tro, må, nå, bero. But gå, få, se, stå and ge are group 4.']],
 ['4',['Vokalen byts, eller verbet är oregelbundet','The vowel changes, or the verb is irregular'],'skriver','—','-it',['skriver','skrev','skrivit'],['Går inte att räkna ut. Tänk på engelskan: är verbet oregelbundet där (write, wrote, written) är det ofta det på svenska också.','You can’t work these out. Think of English: if the verb is irregular there (write, wrote, written), it often is in Swedish too.']],
]
PAT=[['i → a → u',['dricka, drack, druckit','hinna, hann, hunnit','springa, sprang, sprungit'],'drink, drank, drunk'],
 ['i → e → i',['skriva, skrev, skrivit','undvika, undvek, undvikit','bli, blev, blivit'],'write, wrote, written'],
 ['u → ö → u',['njuta, njöt, njutit','sjunga, sjöng, sjungit','bjuda, bjöd, bjudit'],'sing, sang, sung'],
 ['å → i → å',['gå, gick, gått','få, fick, fått'],'go, went, gone']]
# which form? sentence, answer, options, why
FQ=[
 ['Jag vill ___ närmare jobbet.','bo',['bo','bor','bodde','bott'],['Efter vill: infinitiv.','After vill: infinitive.']],
 ['Vi ___ här i tio år nu.','har bott',['bor','bodde','har bott','bo'],['Det började då och fortsätter nu: har + supinum.','It started then and continues now: har + supine.']],
 ['Förra året ___ vi till Danderyd.','flyttade',['flytta','flyttar','flyttade','har flyttat'],['Förra året är en klar tid: preteritum.','Förra året is a finished time: past.']],
 ['Jag har aldrig ___ i Norge.','varit',['vara','är','var','varit'],['Efter har: supinum.','After har: supine.']],
 ['I går ___ jag ett mejl till kommunen.','skrev',['skriver','skrev','skrivit','har skrivit'],['I går är en klar tid: preteritum.','I går is a finished time: past.']],
 ['Man borde ___ mer vatten.','dricka',['dricka','dricker','drack','druckit'],['Efter borde: infinitiv.','After borde: infinitive.']],
 ['Hon ___ på jobbet just nu.','är',['vara','är','var','varit'],['Just nu: presens.','Right now: present.']],
 ['När jag var liten ___ jag i en by.','bodde',['bo','bor','bodde','har bott'],['När jag var liten är då: preteritum.','When I was little is then: past.']],
 ['Det är viktigt att ___ varje dag.','röra sig',['röra sig','rör sig','rörde sig','rört sig'],['Efter att: infinitiv.','After att: infinitive.']],
 ['Jag hade redan ___ när hon ringde.','ätit',['äta','äter','åt','ätit'],['Efter hade: supinum.','After hade: supine.']],
 ['Varje morgon ___ jag bussen.','tar',['ta','tar','tog','tagit'],['Varje morgon är en vana: presens.','Every morning is a habit: present.']],
 ['För två år sedan ___ hon jobb.','bytte',['byter','bytte','har bytt','byta'],['För två år sedan är en klar tid: preteritum.','Two years ago is a finished time: past.']],
 ['Kan du ___ mig?','hjälpa',['hjälpa','hjälper','hjälpte','hjälpt'],['Efter kan: infinitiv.','After kan: infinitive.']],
 ['Jag har inte ___ boken än.','läst',['läsa','läser','läste','läst'],['Efter har: supinum.','After har: supine.']],
]
# verbs that are NOT in the list, to test the rule: present, pret, sup, group, en
GQ=[['parkerar','parkerade','parkerat','1','park'],['mejlar','mejlade','mejlat','1','email'],['städar','städade','städat','1','clean'],['lagar','lagade','lagat','1','cook, repair'],['bokar','bokade','bokat','1','book'],
 ['stänger','stängde','stängt','2a','close'],['bygger','byggde','byggt','2a','build'],['följer','följde','följt','2a','follow'],['hör','hörde','hört','2a','hear'],['glömmer','glömde','glömt','2a','forget'],
 ['röker','rökte','rökt','2b','smoke'],['hjälper','hjälpte','hjälpt','2b','help'],['tänker','tänkte','tänkt','2b','think'],['åker','åkte','åkt','2b','go'],['kysser','kysste','kysst','2b','kiss'],
 ['når','nådde','nått','3','reach'],['beror','berodde','berott','3','depend'],['sår','sådde','sått','3','sow']]
GQ=[g for g in GQ if g[0] not in('hjälper','tänker','åker')]+[['tvättar','tvättade','tvättat','1','wash'],['leker','lekte','lekt','2b','play (children)'],['röstar','röstade','röstat','1','vote']]
NR=[
 [['En eller ett?','En or ett?'],['Ungefär tre av fyra ord är en-ord. Vet du inte: gissa en.','About three words in four are en-words. If you don’t know, guess en.'],
  [['en',['personer och yrken','people and jobs'],'en lärare, en granne, en kund','ett barn, ett syskon'],['en',['-ing, -het, -tion, -dom, -are','-ing, -het, -tion, -dom, -are'],'en räkning, en nyhet, en lektion, en sjukdom',''],['en',['ord på -a','words ending in -a'],'en fråga, en resa, en vana','ett hjärta, ett öga'],['ett',['-ande, -ende, -um, -eri','-ande, -ende, -um, -eri'],'ett meddelande, ett boende, ett centrum, ett bageri','']]]]
DF=[[['Bestämd form: “the”','Definite form: “the”'],['Svenska sätter “the” sist i ordet.','Swedish puts “the” at the end of the word.'],
  [['en-ord','-en, -n','bil → bilen, fråga → frågan'],['ett-ord','-et, -t','hus → huset, möte → mötet'],['plural','-na, -a, -en','bilar → bilarna, möten → mötena, hus → husen']]]]
PL=[
 ['-or',['en-ord på -a','en-words ending in -a'],'en fråga → två frågor',['Nästan alltid.','Almost always.']],
 ['-ar',['många korta en-ord, och ord på -ing, -dom, -e, -el','many short en-words, and words in -ing, -dom, -e, -el'],'en bil → två bilar, en räkning → två räkningar',['Vanligast för korta ord.','The most common for short words.']],
 ['-er',['en-ord med betoning på slutet, och ord på -het, -tion','en-words stressed at the end, and words in -het, -tion'],'en butik → två butiker, en nyhet → två nyheter',['Ofta internationella ord.','Often international words.']],
 ['-n',['ett-ord som slutar på vokal','ett-words ending in a vowel'],'ett möte → två möten',['Nästan alltid.','Almost always.']],
 ['—',['ett-ord som slutar på konsonant, och ord på -are','ett-words ending in a consonant, and words in -are'],'ett jobb → två jobb, en lärare → två lärare',['Ingen ändelse alls.','No ending at all.']],
]
# helper verbs (sub-tab hjalp). Same content as Erik's printed sheet "Helper verbs.docx".
HA=[('I will (plan)','Jag ska','Jag ska inte','Jag skulle','Jag ska ringa i morgon.'),
('I will (prediction)','Jag kommer att','Jag kommer inte att','–','Jag kommer att klara provet.'),
('I want to','Jag vill','Jag vill inte','Jag ville','Jag vill lära mig mer.'),
('I would like to','Jag skulle vilja','Jag skulle inte vilja','–','Jag skulle vilja boka en tid.'),
('I can / could','Jag kan','Jag kan inte','Jag kunde','Jag kunde inte komma i går.'),
('I must, have to','Jag måste','Jag behöver inte','Jag var tvungen att','Jag var tvungen att jobba.'),
('I am allowed to','Jag får','Jag får inte','Jag fick','Man får inte röka här.'),
('I should','Jag borde','Jag borde inte','Jag borde ha *','Jag borde träna mer.'),
('I need to','Jag behöver','Jag behöver inte','Jag behövde','Jag behöver öva varje dag.'),
('I usually','Jag brukar','Jag brukar inte','Jag brukade','Jag brukar gå till jobbet.'),
('I am going to, intend to','Jag tänker','Jag tänker inte','Jag tänkte','Jag tänker söka jobbet.'),
('I have time to','Jag hinner','Jag hinner inte','Jag hann','Jag hann inte äta lunch.'),
('I have the energy to','Jag orkar','Jag orkar inte','Jag orkade','Jag orkar inte laga mat.'),
('I dare to','Jag vågar','Jag vågar inte','Jag vågade','Jag vågar prata svenska nu.')]
HB=[('I should have','Jag borde ha','Jag borde inte ha','Jag borde ha ringt dig.'),
('I could have','Jag kunde ha','Jag kunde inte ha','Jag kunde ha hjälpt dig.'),
('I would have','Jag skulle ha','Jag skulle inte ha','Jag skulle ha köpt en billigare.'),
('I must have (I guess)','Jag måste ha','Jag kan inte ha','Jag måste ha glömt nyckeln.'),
('I may have','Jag kan ha','Jag kanske inte har','Jag kan ha sagt fel.'),
('I have been able to','Jag har kunnat','Jag har inte kunnat','Jag har inte kunnat sova.'),
('I have had to','Jag har varit tvungen att','Jag har inte behövt','Jag har varit tvungen att vänta.'),
('I have wanted to','Jag har velat','Jag har inte velat','Jag har alltid velat resa dit.'),
('I have had time to','Jag har hunnit','Jag har inte hunnit','Jag har inte hunnit läsa texten.')]
HC=[('usually','oftast','Jag äter oftast hemma.'),('especially','särskilt','Jag gillar särskilt sommaren.'),('above all','framför allt','Det är framför allt dyrt.'),('always','alltid','Jag tar alltid bussen.'),('often','ofta','Vi går ofta i skogen.'),('sometimes','ibland','Jag jobbar ibland hemma.'),('never','aldrig','Jag dricker aldrig kaffe.'),
('probably','nog, förmodligen','Det blir nog bra.'),('maybe','kanske','Jag kommer kanske i morgon.'),('actually','faktiskt','Det är faktiskt gratis.'),('unfortunately','tyvärr','Jag kan tyvärr inte komma.'),('gladly, like to','gärna','Jag läser gärna.'),('rather','hellre','Jag går hellre än kör.'),('preferably','helst','Jag bor helst i stan.')]
HR=[[['Inget “att” efter hjälpverbet. Bara kommer att och tvungen att har det.','No “att” after the helper verb. Only kommer att and tvungen att need it.'],'Jag vill resa.'],
 [['Inte står direkt efter första verbet.','Inte comes right after the first verb.'],'Jag kan inte komma.'],
 [['Efter eftersom, att och om står inte före verbet.','After eftersom, att and om, inte comes before the verb.'],'Jag stannar hemma, eftersom jag inte kan komma.'],
 [['Börjar meningen med ett annat ord står verbet ändå på plats två.','If another word starts the sentence, the verb still comes second.'],'I morgon ska jag ringa.'],
 [['I must not = jag får inte. I don’t have to = jag behöver inte.','I must not = jag får inte. I don’t have to = jag behöver inte.'],'Du får inte röka här, men du behöver inte gå hem.']]
# practice: English, Swedish with a gap, answer, options, why
HQ=[('I will call tomorrow.','Jag ___ ringa i morgon.','ska',['ska','skulle','borde','brukar'],['En plan: ska.','A plan: ska.']),
('I must not smoke here.','Jag ___ röka här.','får inte',['får inte','behöver inte','ska att','kan att'],['Förbud: får inte.','Not allowed: får inte.']),
('I don’t have to work today.','Jag ___ jobba i dag.','behöver inte',['behöver inte','får inte','vill inte','kan inte'],['Inget tvång: behöver inte.','No obligation: behöver inte.']),
('I should have called you.','Jag ___ ringt dig.','borde ha',['borde ha','borde','måste ha','ska ha'],['Borde ha + supinum.','Borde ha + the -t form.']),
('I could not come yesterday.','Jag ___ komma i går.','kunde inte',['kunde inte','kan inte','har inte','borde inte'],['I går: dåtid, kunde.','Yesterday: past, kunde.']),
('I had to wait.','Jag ___ vänta.','var tvungen att',['var tvungen att','måste ha','är tvungen','borde ha'],['Had to = var tvungen att.','Had to = var tvungen att.']),
('I usually walk to work.','Jag ___ gå till jobbet.','brukar',['brukar','oftast','tänker','brukade'],['En vana: brukar + grundform.','A habit: brukar + base form.']),
('I used to play football.','Jag ___ spela fotboll.','brukade',['brukade','brukar','skulle','ville'],['En vana förr: brukade.','A past habit: brukade.']),
('I would like to book a table.','Jag ___ boka ett bord.','skulle vilja',['skulle vilja','vill att','borde vilja','ska ha'],['Artigt: skulle vilja.','Polite: skulle vilja.']),
('I must have forgotten the key.','Jag ___ glömt nyckeln.','måste ha',['måste ha','borde ha','måste','ska ha'],['En gissning: måste ha + supinum.','A guess: måste ha + the -t form.']),
('I did not have time to eat.','Jag ___ äta.','hann inte',['hann inte','hinner inte','orkar inte','får inte'],['Hinner blir hann i dåtid.','Hinner becomes hann in the past.']),
('It will get better.','Det ___ bli bättre.','kommer att',['kommer att','ska att','kommer','brukade'],['Något du tror ska hända: kommer att.','Something you expect: kommer att.']),
('I have not been able to sleep.','Jag har inte ___ sova.','kunnat',['kunnat','kunde','kan','kunna'],['Efter har: kunnat.','After har: kunnat.']),
('You should exercise more.','Du ___ träna mer.','borde',['borde','borde att','borde ha','måste att'],['Ett råd: borde + grundform.','Advice: borde + base form.']),
('I especially like the summer.','Jag gillar ___ sommaren.','särskilt',['särskilt','oftast','tyvärr','hellre'],['Especially = särskilt, efter verbet.','Especially = särskilt, after the verb.'])]
for q in HQ: assert q[2] in q[3] and len(set(q[3]))==4 and '___' in q[1],q
def split(t,k):
    ps=[[l.split('|') for l in p.strip().split('\n')] for p in t.strip().split('\n#\n')]
    for p in ps:
        for r in p: assert len(r)==k,r
    return ps
VV,NN=split(V,8),split(N,6)
assert [len(p) for p in VV]==[10]*10 and [len(p) for p in NN]==[12]*10
assert len({v[0] for p in VV for v in p})==100 and len({n[1] for p in NN for n in p})==120
out=dict(V=VV,N=NN,VT=VT,TH=[dict(ti=a,q=b,sv=c,en=d) for a,b,c,d in TH],FORMS=FORMS,GR=GR,PAT=PAT,FQ=FQ,GQ=GQ,NR=NR,DF=DF,PL=PL,HA=HA,HB=HB,HC=HC,HR=HR,HQ=HQ)
for q in FQ: assert q[1] in q[2] and len(set(q[2]))==4,q
json.dump(out,open('src/data/VN.json','w'),ensure_ascii=False,indent=0)
print('VN.json',os.path.getsize('src/data/VN.json'))
