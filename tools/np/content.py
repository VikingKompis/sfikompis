"""Source for src/data/NP.json (exam section). Edit here, run: python3 tools/np/content.py, then tools/build.py."""
import json,re
# paragraph: [role, text, [bullets answered]]   roles: h=greeting/headline i=intro m=middle s=ending u=sign-off
T=[]
def task(key,set_,n,kind,tt,task,bul,paras,src=None):
    T.append(dict(key=key,set=set_,n=n,kind=kind,tt=tt,task=task,bul=bul,p=paras,**({'src':src} if src else {})))
IN,FO='Informell text','Formell text'
task('p1_1',1,1,IN,'mejl','Din vän Lina ska börja en kurs på kvällstid och undrar hur det var när du gick din senaste kurs. Skriv ett mejl till Lina. Berätta vilken kurs du gick och hur det var. Ge henne två råd och förklara varför. Avsluta med ett förslag på när ni kan ses.',
 ['Berätta vilken kurs du gick och hur det var','Ge två råd och förklara varför','Föreslå när ni kan ses'],
 [['h','Hej Lina!',[]],
  ['i','Tack för ditt mejl! Vad roligt att du ska börja en kurs på kvällarna. Du undrade hur det var när jag gick min senaste kurs, så nu ska jag berätta.',[]],
  ['m','Förra hösten gick jag en kurs i datorkunskap. Vi träffades två kvällar i veckan och lärde oss att använda olika program. I början var det ganska jobbigt, eftersom jag var trött efter jobbet. Men läraren var duktig och gruppen var trevlig, så efter några veckor längtade jag dit.',[0]],
  ['m','Jag har två råd till dig. Först och främst tycker jag att du ska göra läxorna samma kväll. Annars samlas de på hög, och då blir man stressad. Dessutom är det bra att lära känna någon i gruppen. Då kan ni hjälpa varandra när något är svårt, och det blir roligare att gå dit.',[1]],
  ['s','Ska vi ses och ta en fika på lördag? Då kan jag visa dig mina anteckningar, om du vill. Hör av dig om det passar!',[2]],
  ['u','Kram,\nAlex',[]]])
task('p1_2',1,2,FO,'brev','Kommunen vill veta vad invånarna tycker om kollektivtrafiken. Skriv ett brev till kommunen. Beskriv hur du själv reser i vardagen och vad som fungerar bra eller dåligt. Diskutera sedan mer allmänt varför kollektivtrafiken är viktig för samhället. Ge ett förslag på en förbättring.',
 ['Beskriv hur du reser och vad som fungerar bra eller dåligt','Diskutera varför kollektivtrafiken är viktig för samhället','Ge ett förslag på en förbättring'],
 [['h','Hej!',[]],
  ['i','Jag heter Alex Berg och bor i Norrby. Jag skriver till er eftersom ni vill veta vad invånarna tycker om kollektivtrafiken.',[]],
  ['m','Jag åker buss till jobbet varje dag. På morgonen fungerar det bra, för bussarna går ofta och kommer nästan alltid i tid. På kvällen är det tyvärr sämre. När jag slutar sent måste jag ibland vänta i fyrtio minuter, och efter klockan elva går det inga bussar alls. Då måste jag ta en taxi hem, trots att det är dyrt.',[0]],
  ['m','Kollektivtrafiken är viktig för hela samhället. Om fler åker buss blir det mindre trafik och renare luft i staden. Dessutom är det många som inte har bil, till exempel ungdomar och äldre. De behöver bussen för att kunna ta sig till skolan, jobbet eller läkaren.',[1]],
  ['m','Därför föreslår jag att kommunen inför en nattbuss på fredagar och lördagar. Ni kan börja med en linje och se hur många som använder den. På så sätt kostar det inte så mycket i början.',[2]],
  ['s','Tack för att ni läser mitt brev. Jag hoppas att ni vill tänka på mitt förslag.',[]],
  ['u','Med vänliga hälsningar,\nAlex Berg',[]]])
task('p2_1',2,1,IN,'mejl','Du har just börjat på ett nytt jobb eller en ny praktikplats. Skriv ett mejl till en vän. Berätta vad du gör på jobbet och hur dina kollegor är. Beskriv vad du tycker om arbetsplatsen och förklara varför. Fråga också hur din vän har det.',
 ['Berätta vad du gör på jobbet','Beskriv hur dina kollegor är','Säg vad du tycker om arbetsplatsen och varför','Fråga hur din vän har det'],
 [['h','Hej Sara!',[]],
  ['i','Det var länge sedan vi hördes. Jag skriver för att berätta en rolig sak: jag har fått ett nytt jobb!',[]],
  ['m','Sedan två veckor arbetar jag i köket på ett hotell. Jag börjar klockan sex och hjälper till med frukosten. Först kokar jag kaffe och skär frukt, och sedan diskar jag. I början gjorde jag många misstag, men nu känner jag mig säkrare.',[0]],
  ['m','Mina kollegor är väldigt trevliga. De kommer från olika länder, så vi pratar svenska med varandra hela dagen. När jag inte förstår något förklarar de en gång till. Min chef är också bra, eftersom hon alltid lyssnar på oss.',[1]],
  ['m','Jag trivs bra på arbetsplatsen. Det bästa är att jag lär mig nya ord varje dag. Det enda som är jobbigt är att jag måste gå upp klockan fem, trots att jag är en kvällsmänniska. Därför lägger jag mig tidigt nuförtiden.',[2]],
  ['s','Hur har du det? Har du fått svar på din ansökan? Skriv snart och berätta! Vi kanske kan ses nästa helg, när jag är ledig.',[3]],
  ['u','Kram,\nAlex',[]]])
task('p2_2',2,2,FO,'insandare','En lokaltidning frågar sina läsare: Ska alla arbetsplatser erbjuda flexibla arbetstider? Skriv en insändare. Berätta om dina egna erfarenheter. Diskutera för- och nackdelar för både anställda och arbetsgivare. Avsluta med din åsikt.',
 ['Berätta om dina egna erfarenheter','Diskutera fördelar','Diskutera nackdelar','Avsluta med din åsikt'],
 [['h','Flexibla arbetstider är bra, men inte för alla',[]],
  ['i','Ska alla arbetsplatser erbjuda flexibla arbetstider? Det är en viktig fråga, eftersom många har svårt att få ihop arbete och familj.',[]],
  ['m','Själv har jag flexibel arbetstid på mitt jobb. Jag kan börja mellan klockan sju och nio, och det hjälper mig mycket. På morgonen hinner jag lämna barnen på förskolan utan att stressa. Förut hade jag fasta tider, och då kom jag ofta för sent.',[0]],
  ['m','Det finns flera fördelar. De anställda kan anpassa jobbet efter sitt liv och slipper åka i rusningstrafiken. Arbetsgivaren får dessutom nöjdare personal, och då stannar folk kanske längre på företaget.',[1]],
  ['m','Å andra sidan finns det nackdelar. Det kan vara svårt för chefen att planera möten om alla arbetar olika tider. I vissa yrken fungerar det inte alls. På ett sjukhus måste det till exempel alltid finnas personal på plats.',[2]],
  ['s','Sammanfattningsvis tycker jag att alla arbetsplatser borde undersöka om det är möjligt. Men det ska inte vara ett krav, eftersom alla jobb är olika.',[3]],
  ['u','Alex, Norrby',[]]])
task('p3_1',3,1,IN,'mejl','Din kusin Ali ska flytta till Sverige med sin familj och har frågat dig om skola och förskola för barnen. Skriv ett mejl. Berätta hur det fungerar. Beskriv vad som är bra att tänka på. Ge två konkreta tips och förklara varför de är bra.',
 ['Berätta hur skola och förskola fungerar','Beskriv vad som är bra att tänka på','Ge två konkreta tips och förklara varför'],
 [['h','Hej Ali!',[]],
  ['i','Vad roligt att ni ska flytta hit! Du frågade om skola och förskola för barnen, så här kommer lite information.',[]],
  ['m','I Sverige kan barn gå på förskola från ett års ålder. Där leker de, äter lunch och lär sig svenska tillsammans med andra barn. Det år när barnen fyller sex börjar de i förskoleklass. Skolan är gratis, och alla elever får lunch varje dag.',[0]],
  ['m','Det finns några saker som är bra att tänka på. Man söker plats i förskolan hos kommunen, och ibland är det kö. Därför ska ni ansöka så tidigt som möjligt. När våra barn skulle börja fick vi vänta i tre månader, trots att vi hade ansökt i tid.',[1]],
  ['m','Jag har också två konkreta tips. För det första tycker jag att ni ska fråga om modersmålsundervisning, så att barnen inte glömmer sitt språk. För det andra är det viktigt att gå på föräldramötena. Även om ni inte förstår allt lär ni känna lärarna och de andra föräldrarna.',[2]],
  ['s','Hör av dig om du har fler frågor! Jag kan gärna följa med när ni ska besöka skolan. Vi längtar efter er!',[]],
  ['u','Hälsningar,\nAlex',[]]])
task('p3_2',3,2,FO,'brev','Din kommun vill minska mängden sopor. Skriv ett brev till kommunen. Berätta vad du själv gör för miljön och vad som är svårt. Diskutera varför det är viktigt att alla tar ansvar. Ge minst ett förslag på hur kommunen kan göra det lättare för invånarna.',
 ['Berätta vad du gör för miljön och vad som är svårt','Diskutera varför alla ska ta ansvar','Ge minst ett förslag till kommunen'],
 [['h','Hej!',[]],
  ['i','Jag heter Alex Berg och bor i Norrby. Jag har läst att ni vill minska mängden sopor, och jag vill gärna berätta vad jag tycker.',[]],
  ['m','Hemma försöker vi göra det vi kan för miljön. Vi sorterar plast, papper och glas, och vi köper ofta begagnade kläder. Förra året slutade vi också att köpa vatten på flaska. Det som är svårt är att återvinningsstationen ligger två kilometer bort. Dessutom är kärlen ofta fulla när man kommer dit.',[0]],
  ['m','Jag tycker att det är viktigt att alla tar ansvar. Om bara några få sorterar blir det ingen stor skillnad, men om alla hjälps åt kan vi återvinna mycket mer. Det är bra för naturen, och det sparar pengar åt kommunen. Våra barn ska också kunna leva i en ren stad.',[1]],
  ['m','Därför har jag två förslag. För det första kan ni tömma kärlen oftare, särskilt efter helgerna. För det andra behövs det fler stationer nära bostäderna. Då skulle fler människor orka sortera.',[2]],
  ['s','Tack för att ni lyssnar på oss invånare. Jag ser fram emot att höra vad ni bestämmer.',[]],
  ['u','Med vänliga hälsningar,\nAlex Berg',[]]])
task('n4_1',4,1,IN,'mejl','Din vän Samira har skrivit att hon sover dåligt och känner sig stressad. Skriv ett mejl till henne. Berätta om en gång när du själv var stressad. Ge henne minst två råd och förklara varför de hjälper. Föreslå något ni kan göra tillsammans.',
 ['Berätta om en gång när du var stressad','Ge minst två råd och förklara varför de hjälper','Föreslå något ni kan göra tillsammans'],
 [['h','Hej Samira!',[]],
  ['i','Tack för ditt mejl! Jag blev orolig när jag läste att du sover dåligt och känner dig stressad. Du är inte ensam, för jag har varit med om samma sak.',[]],
  ['m','För två år sedan hade jag alldeles för mycket att göra på jobbet. Jag arbetade varje kväll och glömde att äta ordentligt. Till slut kunde jag inte sova, och jag blev arg på alla hemma. Då förstod jag att jag måste ändra mina vanor.',[0]],
  ['m','Mitt första råd är att du lägger bort mobilen en timme innan du ska sova. När jag slutade läsa jobbmejl i sängen somnade jag mycket snabbare, eftersom hjärnan fick vila. Mitt andra råd är att du går en promenad varje dag. Man behöver inte träna hårt, men frisk luft gör att kroppen slappnar av.',[1]],
  ['s','Ska vi ta en långpromenad i skogen på söndag? Vi kan ta med oss kaffe och prata i lugn och ro. Ring mig när du vill!',[2]],
  ['u','Kram,\nAlex',[]]])
task('n4_2',4,2,FO,'brev','Din hyresvärd planerar att göra om gården till en parkeringsplats. Skriv till hyresvärden. Berätta hur du använder gården i dag. Förklara varför gården är viktig för dem som bor i huset. Ge ett förslag på en annan lösning.',
 ['Berätta hur du använder gården i dag','Förklara varför gården är viktig för dem som bor i huset','Ge ett förslag på en annan lösning'],
 [['h','Hej!',[]],
  ['i','Jag heter Alex Berg och bor på Skolgatan 8. Jag skriver till er eftersom jag har hört att ni vill göra om vår gård till en parkeringsplats.',[]],
  ['m','Min familj och jag använder gården nästan varje dag. På sommaren äter vi middag där tillsammans med våra grannar, och barnen leker på gräset. I maj planterade vi blommor och grönsaker. När vi flyttade hit för tre år sedan var gården en av anledningarna till att vi valde just det här huset.',[0]],
  ['m','Gården är viktig för alla som bor här. Det är där vi lär känna varandra. Flera äldre grannar har svårt att gå långt, och för dem är gården det enda stället där de kan sitta ute. Om den försvinner kommer många att känna sig mer ensamma. Dessutom blir det både mer buller och sämre luft.',[1]],
  ['m','Jag förstår att det behövs fler parkeringsplatser. Men jag föreslår att ni använder den tomma marken bakom garaget i stället. Där finns det plats för minst tio bilar, och då kan vi behålla gården.',[2]],
  ['s','Jag skulle gärna vilja träffa er och diskutera frågan. Tack på förhand för ert svar.',[]],
  ['u','Med vänliga hälsningar,\nAlex Berg',[]]])
task('n5_1',5,1,IN,'mejl','Din vän Omar vill lära sig svenska snabbare och har bett dig om hjälp. Skriv ett mejl till honom. Berätta hur du själv har lärt dig svenska. Beskriv vad som var svårast. Ge två tips och förklara varför de fungerar.',
 ['Berätta hur du har lärt dig svenska','Beskriv vad som var svårast','Ge två tips och förklara varför de fungerar'],
 [['h','Hej Omar!',[]],
  ['i','Vad kul att du vill lära dig svenska snabbare! Jag minns precis hur det känns i början, så jag hjälper dig gärna.',[]],
  ['m','När jag kom till Sverige kunde jag bara säga hej och tack. Först gick jag en kurs två kvällar i veckan. Samtidigt började jag lyssna på radio på bussen, fast jag bara förstod några få ord. Efter några månader blev det mycket lättare.',[0]],
  ['m','Det svåraste för mig var att våga prata. Jag var rädd för att säga fel, och därför bytte jag ofta till engelska. En dag bad jag mina kollegor att bara prata svenska med mig. Det var jobbigt, men det hjälpte mycket.',[1]],
  ['m','Här är mina två bästa tips. Först och främst ska du använda språket varje dag, även om det bara är i tio minuter. Man glömmer snabbt om man har långa pauser. Dessutom tycker jag att du ska skriva ner nya ord i hela meningar. Då lär du dig hur orden används.',[2]],
  ['s','Vill du träna med mig? Vi kan ses på tisdagar och bara prata svenska. Hör av dig!',[]],
  ['u','Hälsningar,\nAlex',[]]])
task('n5_2',5,2,FO,'insandare','Läs Karins insändare. Skriv ett svar till tidningen. Berätta om du håller med Karin eller inte. Diskutera vilka fördelar och nackdelar det finns med hennes förslag. Ge ett eget förslag.',
 ['Säg om du håller med Karin eller inte','Diskutera fördelar','Diskutera nackdelar','Ge ett eget förslag'],
 [['h','Låt butikerna ha öppet på söndagar',[]],
  ['i','Karin skriver att alla butiker borde ha stängt på söndagar. Jag förstår hur hon tänker, men jag håller inte med henne.',[0]],
  ['m','Det finns förstås fördelar med Karins förslag. De som arbetar i butik skulle få en gemensam ledig dag, och det är viktigt att få vara med sin familj. Många av oss handlar dessutom mer än vi behöver. En lugn dag i veckan skulle kanske vara bra för både plånboken och miljön.',[1]],
  ['m','Men nackdelarna är större. Många arbetar långa dagar och hinner inte handla under veckan. Själv arbetade jag på kvällarna i flera år, och då var söndagen den enda dagen när jag kunde köpa mat i lugn och ro. Det finns också studenter som behöver ett extrajobb på helgen för att klara sig.',[2]],
  ['m','I stället för att stänga helt kan butikerna ha öppet kortare tid, till exempel mellan klockan elva och fyra. De som arbetar på söndagar borde också få högre lön och vara lediga varannan helg. Då blir det rättvist för alla.',[3]],
  ['s','Vi behöver inte välja mellan vila och öppna butiker. Med bättre arbetstider kan vi få både och.',[]],
  ['u','Alex, Norrby',[]]],
 src='Stäng butikerna på söndagar!\nFörr var söndagen en lugn dag. Man träffade släkten, åt en god middag och vilade. Nu springer alla runt i butikerna, och de som arbetar där får aldrig vara lediga med sin familj. Behöver vi verkligen handla sju dagar i veckan? Jag tycker att alla butiker borde ha stängt på söndagar.\nKarin, 58 år')

SK=[ # text-type skeletons
 dict(id='mejl',ti=['Informellt mejl','Informal email'],sub=['Till en vän eller släkting. Uppgift 1 på provet.','To a friend or relative. Task 1 on the test.'],ex='p1_1',
  rows=[['h',['Hälsning','Greeting'],'Hej …!'],
   ['i',['Inledning, 2–3 meningar: varför skriver du?','Introduction, 2–3 sentences: why are you writing?'],'Tack för ditt mejl! Vad roligt att du … Du undrade …, så nu ska jag berätta.'],
   ['m',['Punkt 1, 4–6 meningar: berätta (dåtid)','Bullet 1, 4–6 sentences: tell the story (past tense)'],'Förra året … I början var det …, eftersom … Men efter ett tag …'],
   ['m',['Punkt 2, 4–6 meningar: ge råd och förklara varför','Bullet 2, 4–6 sentences: give advice and say why'],'Jag har två råd till dig. Först och främst tycker jag att du ska … Då … Dessutom är det bra att …, eftersom …'],
   ['s',['Avslutning, 2–3 meningar: förslag eller fråga','Ending, 2–3 sentences: suggestion or question'],'Ska vi ses på …? Hör av dig om det passar!'],
   ['u',['Hälsningsfras och namn','Sign-off and name'],'Kram, / Hälsningar,\n…']]),
 dict(id='brev',ti=['Formellt mejl eller brev','Formal email or letter'],sub=['Till kommunen, hyresvärden, skolan eller chefen.','To the council, landlord, school or manager.'],ex='p1_2',
  rows=[['h',['Hälsning','Greeting'],'Hej!'],
   ['i',['Inledning: vem är du och varför skriver du?','Introduction: who are you and why are you writing?'],'Jag heter … och bor i … Jag skriver till er eftersom …'],
   ['m',['Punkt 1: din egen situation (jag)','Bullet 1: your own situation (I)'],'Jag … varje dag. Det fungerar bra när … Tyvärr är det svårt att …, eftersom …'],
   ['m',['Punkt 2: allmänt, för alla (man, många, samhället)','Bullet 2: in general, for everyone (one, many, society)'],'… är viktigt för hela samhället. Om fler …, blir det … Dessutom finns det många som …'],
   ['m',['Punkt 3: ditt förslag','Bullet 3: your suggestion'],'Därför föreslår jag att ni … På så sätt … Då skulle …'],
   ['s',['Avslutning: tacka och hoppas','Ending: thank them and hope'],'Tack på förhand för ert svar. Jag hoppas att ni …'],
   ['u',['Hälsningsfras och hela namnet','Sign-off and full name'],'Med vänliga hälsningar,\n… …']]),
 dict(id='insandare',ti=['Insändare','Letter to the editor'],sub=['Du argumenterar i en tidning eller svarar på en annan insändare.','You argue a case in a newspaper or reply to another letter.'],ex='p2_2',
  rows=[['h',['Rubrik: din åsikt i en kort mening','Headline: your opinion in one short sentence'],'Låt … / … är bra, men inte för alla'],
   ['i',['Inledning: ämnet och vad du tycker','Introduction: the topic and what you think'],'… skriver att … Jag förstår hur hon tänker, men jag håller inte med.'],
   ['m',['Fördelar, med förklaring och exempel','Advantages, with a reason and an example'],'Det finns flera fördelar. För det första … För det andra …'],
   ['m',['Nackdelar, med egen erfarenhet','Disadvantages, with your own experience'],'Å andra sidan finns det nackdelar. Själv … Till exempel …'],
   ['m',['Ditt förslag eller din lösning','Your suggestion or solution'],'I stället för att … kan man … Då …'],
   ['s',['Avslutning: säg din åsikt en gång till','Ending: state your opinion once more'],'Sammanfattningsvis tycker jag att …, eftersom …'],
   ['u',['Signatur: namn och ort','Signature: name and place'],'…, …']]),
 dict(id='artikel',ti=['Text till en tidning','Text for a newspaper'],sub=['Du beskriver något, till exempel ett problem, och föreslår en lösning.','You describe something, such as a problem, and suggest a solution.'],ex=None,
  rows=[['h',['Rubrik','Headline'],'Arg och irriterad i trafiken'],
   ['i',['Inledning, 2 meningar: led in läsaren','Introduction, 2 sentences: lead the reader in'],'Jag skulle vilja berätta om … Jag …, men …'],
   ['m',['Problem 1 och lösning 1','Problem 1 and solution 1'],'Jag blir irriterad när … Det är ett problem, eftersom … Man borde …'],
   ['m',['Problem 2 och lösning 2','Problem 2 and solution 2'],'En annan sak som stör mig är att … Kommunen skulle kunna …'],
   ['s',['Avslutning: en tanke om framtiden','Ending: a thought about the future'],'Alla måste göra sitt bästa. Jag hoppas att … i framtiden.'],
   ['u',['Namn och ort','Name and place'],'…, …']])]

STEP=[ # the 4-sentence paragraph
 [['Säg saken','Make the point'],'Det svåraste för mig var att våga prata.'],
 [['Förklara varför','Explain why'],'Jag bytte ofta till engelska, eftersom jag var rädd för att säga fel.'],
 [['Ge ett exempel','Give an example'],'En dag bad jag mina kollegor att bara prata svenska med mig.'],
 [['Säg vad det ledde till','Say what it led to'],'Därför blev jag mycket säkrare efter några veckor.']]

CLOCK=[ # 45 minutes per text
 ['0–5',['Läs uppgiften två gånger. Stryk under varje verb: berätta, beskriv, förklara, föreslå. Numrera punkterna.','Read the task twice. Underline every verb: tell, describe, explain, suggest. Number the bullets.']],
 ['5–10',['Planera: ett stycke per punkt. Skriv tre stödord per stycke.','Plan: one paragraph per bullet. Three key words per paragraph.']],
 ['10–35',['Skriv. En tom rad mellan styckena. Korta, säkra meningar slår långa och trassliga.','Write. A blank line between paragraphs. Short, safe sentences beat long, tangled ones.']],
 ['35–45',['Kontrollera i fem varv, i samma ordning varje gång.','Check in five passes, in the same order every time.']]]
PASS5=[
 [['Punkterna','Bullets'],['Peka på stycket som svarar på varje punkt. Står det varför? Saknas något, skriv till det.','Point at the paragraph that answers each bullet. Does it say why? If anything is missing, add it.']],
 [['Verbet på plats 2','Verb in second place'],['Börjar meningen med tid eller plats? Då kommer verbet före jag. I dag skriver jag …','Does the sentence start with time or place? Then the verb comes before jag. I dag skriver jag …']],
 [['Bisats','Subordinate clause'],['Efter att, eftersom, när, om och som: inte, redan och alltid står före verbet. … eftersom jag redan kan …','After att, eftersom, när, om and som: inte, redan and alltid go before the verb. … eftersom jag redan kan …']],
 [['Grundform efter hjälpverb','Base form after helper verbs'],['Efter ska, vill, kan, måste, brukar, försöka och att: använda, bli, prata. Aldrig använder, blir, pratar.','After ska, vill, kan, måste, brukar, försöka and att: använda, bli, prata. Never använder, blir, pratar.']],
 [['En, ett och stor bokstav','En, ett and capitals'],['Ett nytt ord, en ny kurs. Stor bokstav och punkt i varje mening.','Ett nytt ord, en ny kurs. A capital letter and a full stop in every sentence.']]]
CRIT=[ # official rubric, own words
 [['Innehåll','Content'],['Alla punkter är besvarade och utvecklade.','Every bullet is answered and developed.']],
 [['Mottagare','Reader'],['Tonen passar den jag skriver till.','The tone suits the reader.']],
 [['Begriplig','Clear'],['En svensk läsare förstår allt utan att gissa.','A Swedish reader understands it all without guessing.']],
 [['Struktur','Structure'],['Inledning, stycken och avslutning syns tydligt.','Introduction, paragraphs and ending are easy to see.']],
 [['Samband','Linking'],['Minst fyra olika bindeord. Jag byter mellan namn, hon och den.','At least four different linking words. I switch between names, hon and den.']],
 [['Ordförråd','Vocabulary'],['Jag varierar orden och upprepar inte bra hela tiden.','I vary my words and don’t keep repeating bra.']],
 [['Grammatik','Grammar'],['Rätt tempus. Någon mening börjar med annat än jag.','The right tense. Some sentences start with something other than jag.']],
 [['Stavning och tecken','Spelling and punctuation'],['Punkt, stor bokstav och stavning som går att förstå.','Full stops, capitals and spelling that can be understood.']]]

M=lambda q,a,o,sv,en:dict(q=q,a=a,o=[a]+o,f=[sv,en])
Rinf=['Efter hjälpverb och efter att: grundform (infinitiv).','After a helper verb and after att: base form (infinitive).']
Rsub=['Efter att kommer ett subjekt här. Då behövs presens, inte grundform.','Here att is followed by a subject. Then you need the present tense, not the base form.']
Rb=['I en bisats står inte, redan, alltid och aldrig före verbet.','In a subordinate clause inte, redan, alltid and aldrig go before the verb.']
Rv=['Verbet står alltid på plats 2 i en huvudsats.','The verb is always in second place in a main clause.']
def mm(rows,r): return [M(q,a,o,*(x if x else r)) for q,a,o,x in rows]
DR=[
 dict(id='inf',ti=['Grundform efter hjälpverb','Base form after helper verbs'],sub=['ska använda, vill bli, att skriva','ska använda, vill bli, att skriva'],q=mm([
  ('Jag ska försöka ___ tre av tipsen.','använda',['använder','använt'],None),
  ('Jag vill också ___ en del av samhället.','bli',['blir','blivit'],None),
  ('Det bästa sättet är att ___ orden ofta.','använda',['använder','använde'],None),
  ('Kan du ___ mig med läxan?','hjälpa',['hjälper','hjälpt'],None),
  ('Vi måste ___ mer på miljön.','tänka',['tänker','tänkt'],None),
  ('Jag brukar ___ på radio på bussen.','lyssna',['lyssnar','lyssnade'],None),
  ('Du borde ___ med din chef.','prata',['pratar','pratat'],None),
  ('Jag slutade ___ jobbmejl i sängen.','läsa',['läser','läste'],None),
  ('Det är viktigt att ___ frukost.','äta',['äter','ätit'],None),
  ('Det är viktigt att alla ___ ansvar.','tar',['ta','tagit'],Rsub),
  ('Jag hoppas att ni ___ mitt förslag.','gillar',['gilla','gillat'],Rsub),
  ('Han började ___ svenska förra året.','studera',['studerar','studerade'],None)],Rinf)),
 dict(id='biff',ti=['Ordföljd i bisats','Word order in subordinate clauses'],sub=['eftersom jag redan kan','eftersom jag redan kan'],q=mm([
  ('Det är lätt, eftersom jag ___ många ord.','redan kan',['kan redan'],None),
  ('Hon säger att hon ___ tid.','inte har',['har inte'],None),
  ('Jag blir trött när jag ___ på helgen.','inte får vila',['får inte vila','får vila inte'],None),
  ('Om du ___ svaret kan du fråga mig.','inte vet',['vet inte'],None),
  ('Jag har en kollega som ___ för sent.','alltid kommer',['kommer alltid'],None),
  ('Vi bor kvar, trots att huset ___ så fint.','inte är',['är inte'],None),
  ('Jag tycker att man ___ bilen till jobbet.','inte ska ta',['ska inte ta','ska ta inte'],None),
  ('Han ringde, eftersom han ___ mejlet.','aldrig hade fått',['hade aldrig fått','hade fått aldrig'],None),
  ('Jag vet att det ___ svårt i början.','ofta är',['är ofta'],None),
  ('Jag tar bussen, men jag ___ om det.','tycker inte',['inte tycker'],['Men binder ihop två huvudsatser. Då står inte efter verbet.','Men joins two main clauses. Then inte goes after the verb.'])],Rb)),
 dict(id='v2',ti=['Verbet på plats 2','Verb in second place'],sub=['I dag skriver jag','I dag skriver jag'],q=mm([
  ('Välj rätt mening.','I dag skriver jag ett mejl.',['I dag jag skriver ett mejl.','I dag ett mejl jag skriver.'],None),
  ('Välj rätt mening.','Förra året flyttade vi till Norrby.',['Förra året vi flyttade till Norrby.','Förra året till Norrby vi flyttade.'],None),
  ('Välj rätt mening.','Därför föreslår jag en nattbuss.',['Därför jag föreslår en nattbuss.','Därför en nattbuss jag föreslår.'],None),
  ('Välj rätt mening.','När jag kom hem lagade jag mat.',['När jag kom hem jag lagade mat.','När kom jag hem lagade jag mat.'],['Hela bisatsen är plats 1. Sedan kommer verbet: lagade jag.','The whole clause is place 1. Then comes the verb: lagade jag.']),
  ('Välj rätt mening.','Dessutom är det billigare.',['Dessutom det är billigare.','Dessutom billigare det är.'],None),
  ('Välj rätt mening.','Eftersom det regnade stannade vi hemma.',['Eftersom det regnade vi stannade hemma.','Eftersom regnade det stannade vi hemma.'],['Hela bisatsen är plats 1. Sedan kommer verbet: stannade vi.','The whole clause is place 1. Then comes the verb: stannade vi.']),
  ('Välj rätt mening.','På kvällen går det inga bussar.',['På kvällen det går inga bussar.','På kvällen inga bussar det går.'],None),
  ('Välj rätt mening.','Själv har jag flexibel arbetstid.',['Själv jag har flexibel arbetstid.','Själv flexibel arbetstid jag har.'],None)],Rv),
  b=['Förra hösten gick jag en kurs i svenska','På sommaren äter vi middag på gården','Om du vill kan jag hjälpa dig','Tyvärr har jag inte tid på lördag','Efter några veckor kände jag mig säkrare','Därför tycker jag att förslaget är bra']),
 dict(id='verb',ti=['Verbformer i dåtid','Past verb forms'],sub=['skrev, gick, blev, har skrivit','skrev, gick, blev, har skrivit'],
  t=[['I går ___ jag ett mejl. (skriva)','skrev'],['Förra året ___ jag en kurs. (gå)','gick'],['Vi ___ mycket trötta efter resan. (bli)','blev'],['I lördags ___ jag på en bra idé. (komma)','kom'],['Hon ___ mig med läxan i går. (hjälpa)','hjälpte'],['När jag var liten ___ jag på landet. (bo)','bodde'],['I somras ___ vi i sjön varje dag. (bada)','badade'],['Jag har ___ fem mejl i dag. (skriva)','skrivit'],['Jag har ___ mig mycket den här veckan. (lära sig)','lärt'],['Vi har ___ i Sverige i fem år. (vara)','varit'],['Jag ___ inte vad jag skulle säga. (veta)','visste'],['Han ___ att han var sjuk. (säga)','sa','sade']],
  q=mm([
  ('Jag var trött, eftersom jag ___ dåligt hela natten.','hade sovit',['sov','har sovit'],['Det hände före en annan sak i dåtid: hade + supinum.','It happened before something else in the past: hade + supine.']),
  ('Jag köpte biljetter, för vi ___ åka på semester veckan efter.','skulle',['ska','hade'],['Framtid sett från dåtid: skulle + grundform.','Future seen from the past: skulle + base form.']),
  ('När jag ___ färdigt skickade jag brevet.','hade skrivit',['har skrivit','skriver'],['Först skrev jag, sedan skickade jag: hade + supinum.','First I wrote, then I sent it: hade + supine.']),
  ('Jag ___ i Sverige sedan 2021.','har bott',['bodde','hade bott'],['Det gäller fortfarande: har + supinum.','It is still true: har + supine.'])],Rv)),
 dict(id='enett',ti=['En, ett och adjektiv','En, ett and adjectives'],sub=['ett nytt ord, en bra idé','ett nytt ord, en bra idé'],q=mm([
  ('Jag lärde mig ___ i dag.','ett nytt ord',['en ny ord','ett ny ord'],None),
  ('Jag har ___ till kommunen.','ett bra förslag',['en bra förslag','ett bra förslaget'],None),
  ('Det är ___ för många.','ett stort problem',['en stor problem','ett stor problem'],None),
  ('Vi måste hitta ___.','en annan lösning',['ett annat lösning','en annat lösning'],None),
  ('Jag har fått ___.','ett nytt jobb',['en ny jobb','ett ny jobb'],None),
  ('Vi hade ___ i går.','ett viktigt möte',['en viktig möte','ett viktig möte'],None),
  ('Jag vill bli en del av ___.','det svenska samhället',['svenska samhället','det svensk samhälle'],['Bestämd form med adjektiv: det + svenska + samhället.','Definite form with an adjective: det + svenska + samhället.']),
  ('___ är att jag har för lite tid.','Det största problemet',['Största problemet','Den största problemet'],['Bestämd form med adjektiv: det + största + problemet.','Definite form with an adjective: det + största + problemet.']),
  ('Jag har ___ att berätta.','två viktiga saker',['två viktig saker','två viktigt saker'],['Plural: adjektivet slutar på -a.','Plural: the adjective ends in -a.']),
  ('Hon har ___ från sin tid i Norge.','många goda minnen',['många god minnen','mycket goda minnen'],['Många med saker man kan räkna. Plural: -a.','Många with things you can count. Plural: -a.'])],['Kolla om ordet är en eller ett. Ett-ord: nytt, stort, viktigt.','Check whether the word is en or ett. Ett words: nytt, stort, viktigt.'])),
 dict(id='ord',ti=['Ord som ofta blir fel','Words that often go wrong'],sub=['enda, minst, tycker, tror','enda, minst, tycker, tror'],q=mm([
  ('Det är det ___ sättet som fungerar för mig.','enda',['endast','bara'],['Enda står före ett substantiv: det enda sättet. Endast och bara betyder only som adverb.','Enda goes before a noun: det enda sättet. Endast and bara mean only as adverbs.']),
  ('Jag ska använda ___ tre av tipsen.','minst',['minstens','mindre'],['At least heter minst eller åtminstone.','At least is minst or åtminstone.']),
  ('Jag ___ att filmen var bra.','tycker',['tror','tänker'],['Tycker = din åsikt. Tror = du vet inte säkert. Tänker = planerar eller funderar.','Tycker = your opinion. Tror = you are not sure. Tänker = plan or think about.']),
  ('Jag ___ att det regnar i morgon.','tror',['tycker','tänker'],['Du vet inte säkert, alltså tror.','You are not sure, so tror.']),
  ('Jag ___ många som bor här.','känner',['vet','kan'],['Känner en person, vet ett faktum, kan ett språk.','Känner a person, vet a fact, kan a language.']),
  ('Jag vill ___ svenska snabbt.','lära mig',['lära','studera mig'],['Lära sig = learn. Lära (någon) = teach.','Lära sig = learn. Lära (someone) = teach.']),
  ('___ jag var liten bodde vi i ett annat land.','När',['Om','Då att'],['När = det hände. Om = kanske.','När = it happened. Om = maybe.']),
  ('Det är lättare att förstå än att prata ___.','själv',['min själv','mig själv'],['Själv står ensamt här: prata själv.','Själv stands alone here: prata själv.'])],Rv))]

ADV=lambda id,ti,help_,model=None:dict(id=id,typ='rad',ti=ti,task=ti,help=help_,model=model)
TA=[
 ADV('r1','Din kompis ska börja på sfi. Vilka tips ger du?',['Gå på alla lektioner','Prata svenska på rasten','Repetera en kvart varje dag','Fråga när du inte förstår'],
  'Min kompis ska börja på sfi, och jag har några tips. Först och främst tycker jag att du ska gå på alla lektioner. När jag missade några veckor var det svårt att komma tillbaka, eftersom gruppen hade lärt sig så mycket. Mitt andra tips är att prata svenska på rasten. Många byter till sitt eget språk, men då tränar man inte. Själv började jag prata med en klasskamrat från ett annat land, och det hjälpte mig jättemycket. Till sist vill jag säga att du ska repetera lite varje dag. En kvart räcker. Det viktigaste är att inte ge upp, även om det känns svårt i början. Jag hoppas att det går bra för dig!'),
 ADV('r2','Din kompis ska börja på en praktikplats. Vilka tips ger du?',['Kom i tid','Ställ frågor','Ta egna initiativ','Lär känna kollegorna på fikarasten']),
 ADV('r3','Din kompis ska gå på en anställningsintervju. Vilka tips ger du?',['Läs om företaget','Öva svar högt','Ta med cv och betyg','Berätta om något du är bra på, med ett exempel'],
  'Du ska gå på en anställningsintervju, och jag förstår att du är nervös. Det var jag också första gången. Mitt första råd är att läsa om företaget innan du går dit. Då kan du svara när de frågar varför du vill jobba just där. Dessutom ska du öva högt hemma. Jag brukar öva med en vän som ställer frågor. På intervjun är det bra att ge exempel. Säg inte bara att du är noggrann, utan berätta om en gång när du var det. Kom gärna tio minuter för tidigt, för det ger ett bra intryck. Till sist: ställ egna frågor. Då visar du att du är intresserad. Lycka till!'),
 ADV('r4','Din kompis vill spara pengar till en resa. Vilka tips ger du?',['Gör en budget','Laga mat hemma','Sätt in pengar samma dag som lönen kommer','Sälj saker du inte använder']),
 ADV('r5','Din kompis ska snart få sitt första barn. Vilka tips ger du?',['Sov när barnet sover','Be om hjälp','Köp begagnade saker','Dela på ansvaret']),
 ADV('r6','Din kompis vill lära sig svenska. Vilka tips ger du?',['Lyssna på radio varje dag','Skriv nya ord i meningar','Våga säga fel','Hitta någon att prata med'])]
PAR=lambda id,ti,kort,extra,partner:dict(id=id,typ='par',ti=ti,task=ti,help=[*kort,'? '+extra[0],'? '+extra[1]],partner=partner)
TA+=[
 PAR('d1','Vad är viktigt för att ha en bra fritid?',['motion','vänner och familj','tv, medier och musik'],['naturen','tid för sig själv'],['Hur viktigt är motion för dig?','Vad gör du helst med vänner?','Finns det något som saknas på kartan?','Vilka två saker är viktigast, tycker du?']),
 PAR('d2','Vad är viktigt för att inte känna stress?',['må bra','planera sin tid','avkoppling'],['sömn','säga nej ibland'],['Brukar du planera din tid?','Hur kopplar du av?','Vad gör dig stressad?','Kan vi enas om två saker?']),
 PAR('d3','Vad är viktigt för att lyckas med sina studier?',['studieteknik','motivation','lärarna'],['stöd hemma','tillräckligt med tid'],['Hur pluggar du bäst?','Är läraren viktigare än motivationen?','Vad gör du när du tappar lusten?','Vilka två faktorer väljer vi?']),
 PAR('d4','Vad är viktigt för att trivas på sfi?',['studiekamraterna','lärarna','lokalerna'],['tiderna','att få prata mycket'],['Hur viktiga är studiekamraterna?','Spelar lokalerna någon roll?','Vad skulle du vilja ändra?','Vilka två är viktigast?']),
 PAR('d5','Vad är viktigt för en bra semester?',['resa bort','koppla av','träffa vänner och familj'],['bra väder','att inte ha för mycket att göra'],['Måste man resa bort?','Vad gör du för att koppla av?','Hur var din bästa semester?','Kan vi komma överens om två saker?'])]
TSTEP=[
 [['Öppna','Open'],'Du ska … Jag har några tips till dig.'],
 [['Tips 1, varför, eget exempel','Tip 1, why, own example'],'Först och främst tycker jag att du ska …, eftersom … När jag …'],
 [['Tips 2, varför, eget exempel','Tip 2, why, own example'],'Mitt andra tips är att … Själv brukar jag …'],
 [['Tips 3 eller en varning','Tip 3 or a warning'],'Glöm inte att … Annars …'],
 [['Avsluta','Close'],'Det viktigaste är att … Lycka till!']]
TPH=[
 [['Starta','Start'],['Ska jag börja?','Vad tycker du är viktigast?','Jag skulle vilja börja med …']],
 [['Hålla med','Agree'],['Jag håller med dig.','Precis, och dessutom …','Det tycker jag också, eftersom …']],
 [['Säga emot','Disagree'],['Jag förstår vad du menar, men …','Jag håller inte riktigt med.','Det beror på …']],
 [['Fråga vidare','Keep it going'],['Hur menar du?','Kan du ge ett exempel?','Har du varit med om det själv?']],
 [['Om du fastnar','If you get stuck'],['Vad heter det …?','Jag menar en sak som man använder för att …','Kan du säga det en gång till?']],
 [['Komma överens','Agree on a result'],['Ska vi säga att … och … är viktigast?','Då är vi överens.','Kan vi välja två?']]]
HL=dict(
 hora=[['Läs frågorna innan ljudet börjar. Stryk under vem, när, var och varför.','Read the questions before the audio starts. Underline who, when, where and why.'],
  ['Första gången: vad handlar det om? Andra gången: detaljerna.','First time: what is it about? Second time: the details.'],
  ['Svaret kommer ofta efter men, däremot, fast och egentligen. Det första du hör är ofta fel svar.','The answer often comes after men, däremot, fast and egentligen. The first thing you hear is often the wrong answer.'],
  ['Lyssna efter samma sak med andra ord: billigast = kostar minst.','Listen for the same thing in other words: billigast = kostar minst.'],
  ['Missade du ett svar? Gissa och gå vidare. Lämna aldrig en tom ruta.','Missed an answer? Guess and move on. Never leave a blank.']],
 lasa=[['Läs frågan först och leta sedan i texten.','Read the question first, then search the text.'],
  ['Ett svar som använder exakt samma ord som texten kan vara en fälla. Kontrollera betydelsen.','An answer that uses exactly the same words as the text can be a trap. Check the meaning.'],
  ['Skriv bara det som frågan ber om. Skriver du mer kan det bli fel.','Write only what the question asks for. Writing more can make it wrong.'],
  ['Para ihop: ta de lätta först och stryk dem.','Matching: do the easy ones first and cross them out.'],
  ['Fastna inte mer än två minuter på en fråga. Gå tillbaka sist.','Don’t spend more than two minutes on one question. Come back at the end.']])
CARD=[ # course on one card
 [['Verbet på plats 2','Verb in second place'],['Tid eller plats först? Verbet kommer direkt efter.','Time or place first? The verb comes right after.'],'I går skrev jag ett brev.','I går jag skrev ett brev.'],
 [['Bisats','Subordinate clause'],['Inte, redan, alltid före verbet.','Inte, redan, alltid before the verb.'],'… eftersom jag inte har tid.','… eftersom jag har inte tid.'],
 [['Hjälpverb och att','Helper verbs and att'],['Sedan kommer grundformen.','Then comes the base form.'],'Jag vill bli bättre.','Jag vill blir bättre.'],
 [['Berätta i dåtid','Tell it in the past'],['Preteritum för det som är slut. Har + supinum om det gäller än.','Past tense for what is over. Har + supine if it still applies.'],'Jag flyttade hit 2021. Jag har bott här i fem år.','Jag har flyttat hit 2021.'],
 [['Före något i dåtid','Before something in the past'],['Hade + supinum.','Hade + supine.'],'Jag var trött, eftersom jag hade sovit dåligt.','Jag var trött, eftersom jag har sovit dåligt.'],
 [['En eller ett','En or ett'],['Adjektivet följer ordet: ny, nytt, nya.','The adjective follows the noun: ny, nytt, nya.'],'ett nytt förslag, nya förslag','en ny förslag'],
 [['Bestämd form','Definite form'],['Den, det eller de + adjektiv på -a + bestämt ord.','Den, det or de + adjective in -a + definite noun.'],'det stora problemet','stora problemet'],
 [['Sin eller hans, hennes','Sin or hans, hennes'],['Sin, sitt, sina = subjektets egen.','Sin, sitt, sina = belonging to the subject.'],'Hon ringde sin chef.','Hon ringde hennes chef. (en annans)'],
 [['Tidsuttryck','Time expressions'],['För … sedan = då. I = hur länge. Om = framtid.','För … sedan = ago. I = for how long. Om = in the future.'],'för två år sedan, i två år, om två år','två år sedan']]
LINK=[
 [['Lägga till','Add'],['dessutom','också','för det andra']],
 [['Förklara','Explain'],['eftersom','därför att','på grund av']],
 [['Resultat','Result'],['därför','så','på så sätt','då']],
 [['Motsats','Contrast'],['men','däremot','trots att','å andra sidan']],
 [['Exempel','Example'],['till exempel','själv brukar jag','en gång']],
 [['Ordning','Order'],['först','sedan','efter ett tag','till slut']],
 [['Avsluta','Close'],['sammanfattningsvis','till sist','det viktigaste är att']]]
CH=[
 ['Bostad',[['en hyresrätt','a rented flat'],['en hyresvärd','a landlord'],['en bostadskö','a housing queue'],['en granne','a neighbour'],['ett område','an area'],['trivas','feel at home'],['flytta','move'],['lugn','quiet, calm']],['Jag trivs bra där jag bor, eftersom området är lugnt.','Det är svårt att hitta en billig bostad i en stor stad.']],
 ['Hälsa',[['en vana','a habit'],['sömn','sleep'],['stress','stress'],['träna','exercise'],['må bra','feel well'],['en läkare','a doctor'],['vila','rest'],['röra på sig','be active']],['För att må bra måste man både röra på sig och vila.','Mitt råd är att du bokar en tid hos en läkare.']],
 ['Fritid och resor',[['en upplevelse','an experience'],['en semester','a holiday'],['koppla av','relax'],['njuta av','enjoy'],['naturen','nature'],['ett intresse','an interest'],['umgås','spend time together'],['ha råd med','be able to afford']],['På fritiden brukar jag vara i naturen, eftersom det är avkopplande.','Vi hade inte råd med en dyr resa, så vi stannade i Sverige.']],
 ['Skola',[['en utbildning','an education'],['ett betyg','a grade'],['motivation','motivation'],['ansvar','responsibility'],['lyckas','succeed'],['ett mål','a goal'],['stöd','support'],['plugga','study']],['Det är lättare att lyckas om man har ett tydligt mål.','Alla elever behöver stöd, både hemma och i skolan.']],
 ['Pengar',[['en lön','a salary'],['en utgift','an expense'],['en budget','a budget'],['spara','save'],['låna','borrow'],['en räkning','a bill'],['onödig','unnecessary'],['dyr','expensive']],['Jag sparar lite varje månad, även om det inte är så mycket.','Mitt tips är att göra en budget och ta bort onödiga utgifter.']],
 ['Miljö',[['återvinna','recycle'],['sortera','sort'],['utsläpp','emissions'],['klimatet','the climate'],['hållbar','sustainable'],['begagnad','second-hand'],['minska','reduce'],['påverka','affect']],['Om alla sorterar sina sopor minskar utsläppen.','Vi kan alla påverka klimatet genom små förändringar.']],
 ['Arbete',[['en anställd','an employee'],['en arbetsgivare','an employer'],['en erfarenhet','an experience'],['en ansökan','an application'],['en kollega','a colleague'],['samarbeta','cooperate'],['utvecklas','develop'],['arbetstid','working hours']],['Jag trivs på jobbet, eftersom mina kollegor är trevliga.','Det är viktigt att få utvecklas och lära sig nya saker.']],
 ['Språk',[['ett modersmål','a first language'],['uttal','pronunciation'],['våga','dare'],['ett misstag','a mistake'],['förbättra','improve'],['flytande','fluent'],['träna','practise'],['betyda','mean']],['Man lär sig snabbare om man vågar göra misstag.','Jag lär mig nya ord genom att använda dem i egna meningar.']],
 ['Familj',[['ett förhållande','a relationship'],['en uppväxt','an upbringing'],['uppfostra','bring up'],['stötta','support'],['trygghet','security'],['bråka','argue'],['dela på ansvaret','share responsibility'],['uppskatta','appreciate']],['I vår familj delar vi på ansvaret hemma.','Det viktigaste är att man lyssnar på varandra.']]]

# ---- day plan. items: [minutes, sv, en, action]
D=lambda d,ti,why,items,done:dict(d=d,ti=ti,why=why,items=items,done=done)
DAYS=[
 D('2026-12-30',['Lär dig skelettet','Learn the skeleton'],['En punkt som saknas kan ge noll, även om svenskan är bra. Därför börjar vi med strukturen.','One missing bullet can mean zero, even with good Swedish. So we start with the structure.'],[
  [20,'Läs Skriva: skelettet, 4-stegsstycket och klockan','Read Skriva: the skeleton, the 4-step paragraph and the clock','seg:skriva'],
  [10,'Strukturdrill: vilken punkt saknas?','Structure drill: which bullet is missing?','struct'],
  [45,'Skriv mejlet till Lina för hand, med mallen framme','Write the email to Lina by hand, with the template open','w:p1_1'],
  [20,'Lyssna på nyheter på lätt svenska','Listen to news in easy Swedish','news']],['En text med alla punkter besvarade och minst 150 ord','One text with every bullet answered and at least 150 words']),
 D('2026-12-31',['Lätt dag: planera, skriv inte','Light day: plan, don’t write'],['Att planera på fem minuter är en egen färdighet. Nyårsafton räcker det med den.','Planning in five minutes is a skill of its own. On New Year’s Eve that is enough.'],[
  [10,'Gör bara planen till två uppgifter: 5 minuter var, ett stycke per punkt','Plan two tasks only: 5 minutes each, one paragraph per bullet','seg:skriva'],
  [10,'Drill: grundform efter hjälpverb','Drill: base form after helper verbs','d:inf'],
  [20,'Lyssna, utan text','Listen, without text','news']],['Två planer på papper','Two plans on paper']),
 D('2027-01-01',['Den formella texten','The formal text'],['Uppgift 2 har alltid en allmän del. Den missar många.','Task 2 always has a general part. Many people miss it.'],[
  [10,'Läs mallen Formellt mejl och exemplet','Read the Formal email template and its example','seg:skriva'],
  [45,'Skriv brevet till kommunen för hand','Write the letter to the council by hand','w:p1_2'],
  [10,'Drill: verbet på plats 2','Drill: verb in second place','d:v2'],
  [15,'Tala: tips till en kompis som börjar på sfi','Speaking: tips for a friend starting sfi','t:r1']],['Ett stycke om dig och ett stycke om samhället','One paragraph about you and one about society']),
 D('2027-01-02',['Första riktiga skrivprovet','First real writing test'],['Två texter på 90 minuter är halva utmaningen. Känn på tiden nu.','Two texts in 90 minutes is half the challenge. Feel the time now.'],[
  [90,'Skriva på tid: set 2, båda texterna','Timed writing: set 2, both texts','set:2'],
  [15,'Bedöm med de åtta kraven','Mark it against the eight criteria','seg:skriva'],
  [35,'Höra: övningsprov 1','Listening: practice test 1','mock:p1:hora']],['Båda texterna klara på 90 minuter, även om de inte är perfekta','Both texts finished in 90 minutes, even if they aren’t perfect']),
 D('2027-01-03',['Reparera','Repair'],['Man blir bättre av att skriva om, inte av att skriva nytt hela tiden.','You improve by rewriting, not by always writing something new.'],[
  [30,'Skriv om gårdagens svagaste text','Rewrite yesterday’s weaker text','w:p2_2'],
  [10,'Drill: ordföljd i bisats','Drill: word order in subordinate clauses','d:biff'],
  [20,'Kursen på ett kort: grammatiken och Kapitel 1, Bostad','Course on one card: the grammar and Kapitel 1, Bostad','seg:kurs'],
  [15,'Tala: diskutera stress','Speaking: discuss stress','t:d2']],['En text som är tydligt bättre än i går','A text that is clearly better than yesterday’s']),
 D('2027-01-04',['Insändaren','The letter to the editor'],['Argumentera: för, emot, förslag. Samma skelett varje gång.','Argue: for, against, suggestion. The same skeleton every time.'],[
  [10,'Läs mallen Insändare och exemplet','Read the Letter to the editor template and its example','seg:skriva'],
  [45,'Skriv svaret till Karin','Write the reply to Karin','w:n5_2'],
  [10,'Drill: verbformer i dåtid','Drill: past verb forms','d:verb'],
  [20,'Lyssna, utan text','Listen, without text','news']],['Rubrik, fördelar, nackdelar, förslag, åsikt','Headline, advantages, disadvantages, suggestion, opinion']),
 D('2027-01-05',['Utan mall','Without the template'],['På provet finns ingen mall. Skriv skelettet ur minnet.','There is no template on the test. Write the skeleton from memory.'],[
  [5,'Skriv ner skelettet ur minnet på ett tomt papper','Write the skeleton from memory on a blank sheet',None],
  [45,'Skriv mejlet till Ali, utan mall och ordbok','Write the email to Ali, with no template or dictionary','w:p3_1'],
  [10,'Drill: en, ett och adjektiv','Drill: en, ett and adjectives','d:enett'],
  [15,'Tala: tips inför en anställningsintervju','Speaking: tips for a job interview','t:r3']],['Skelettet sitter utan att du tittar','You know the skeleton without looking']),
 D('2027-01-06',['Generalrepetition 1','Dress rehearsal 1'],['Röd dag. Gör tre delar i rad och känn hur trött du blir.','Public holiday. Do three parts in a row and feel how tired you get.'],[
  [90,'Läsa: övningsprov 2 på tid','Reading: practice test 2, timed','mock:p2:lasa'],
  [35,'Höra: övningsprov 2','Listening: practice test 2','mock:p2:hora'],
  [90,'Skriva på tid: set 4, båda texterna','Timed writing: set 4, both texts','set:4']],['Alla tre delar samma dag. Ta rast mellan dem.','All three parts in one day. Take breaks between them.']),
 D('2027-01-07',['Fråga läraren','Ask the teacher'],['Sista lektionen före provet. Använd den.','The last lesson before the test. Use it.'],[
  [30,'Skriv om den svagaste texten från i går','Rewrite the weaker text from yesterday','w:n4_2'],
  [90,'Lektion 17.00–18.30. Ta med frågorna till läraren','Lesson 17.00–18.30. Bring the questions for the teacher','fraga'],
  [10,'Drill: ord som ofta blir fel','Drill: words that often go wrong','d:ord']],['Du vet tid, plats, ordning och om ordbok är tillåten','You know the time, place, order and whether dictionaries are allowed']),
 D('2027-01-08',['Snabbhet','Speed'],['Kort dag efter en lång vecka. Träna starten och slutet.','A short day after a long week. Practise the start and the finish.'],[
  [30,'Planera och skriv bara inledning och avslutning till sopbrevet','Plan the rubbish letter, then write only its introduction and ending','w:p3_2'],
  [10,'Blandad drill','Mixed drill','d:mix'],
  [15,'Tala: diskutera studier','Speaking: discuss studies','t:d3'],
  [20,'Lyssna, utan text','Listen, without text','news']],['En plan på fem minuter och en inledning på tre','A plan in five minutes and an introduction in three']),
 D('2027-01-09',['Generalrepetition 2','Dress rehearsal 2'],['Sista skrivprovet på tid. Allt för hand, utan hjälp.','The last timed writing test. All by hand, no help.'],[
  [90,'Skriva på tid: set 3, båda texterna','Timed writing: set 3, both texts','set:3'],
  [30,'Tala: ett råd och en diskussion, gärna med någon som pratar svenska','Speaking: one advice task and one discussion, ideally with a Swedish speaker','seg:tala'],
  [35,'Höra: övningsprov 3','Listening: practice test 3','mock:p3:hora']],['Två texter med alla punkter, inom tiden','Two texts with every bullet, within the time']),
 D('2027-01-10',['Laga det sista','Fix the last things'],['Inget nytt från och med nu. Bara dina egna fel.','Nothing new from now on. Only your own mistakes.'],[
  [45,'Skriv mejlet till Omar som ett sista test','Write the email to Omar as a final check','w:n5_1'],
  [15,'Blandad drill','Mixed drill','d:mix'],
  [20,'Kursen på ett kort: läs meningarna högt','Course on one card: read the sentences aloud','seg:kurs'],
  [15,'Tala: diskutera fritid','Speaking: discuss leisure','t:d1']],['Högst tre språkfel av samma sort','No more than three language errors of the same kind']),
 D('2027-01-11',['Vila och packa','Rest and pack'],['Fyrtio minuter, sedan är du klar.','Forty minutes, then you are done.'],[
  [15,'Läs dina två bästa texter högt','Read your two best texts aloud','seg:skriva'],
  [10,'Skriv skelettet och de fem varven ur minnet','Write the skeleton and the five passes from memory',None],
  [10,'Lyssna på en nyhetssändning','Listen to one news programme','news'],
  [5,'Packa: legitimation, kallelsen, pennor, vatten, mat och en vanlig klocka (mobil och smartklocka är inte tillåtna)','Pack: ID, the call-up letter, pens, water, food and an ordinary watch (phones and smartwatches aren’t allowed)',None]],['Väskan är packad och du lägger dig i tid','The bag is packed and you go to bed on time']),
 D('2027-01-12',['Provdagen','Test day'],['Du kan formatet. Svara på punkterna.','You know the format. Answer the bullets.'],[
  [5,'När du får kladdpapper: skriv ner skelettet och de fem varven','When you get scrap paper: write down the skeleton and the five passes',None],
  [45,'Skriva, text 1: planera 5, skriv, kontrollera 10','Writing, text 1: plan 5, write, check 10',None],
  [45,'Skriva, text 2: samma sak. Lämna aldrig den tom','Writing, text 2: the same. Never leave it empty',None],
  [5,'Tala: titta på din partner, fråga och kom överens','Speaking: look at your partner, ask questions and agree',None]],['Alla punkter besvarade i båda texterna','Every bullet answered in both texts'])]
ASK='''Hej Irina!

Tack för all information och alla tips. Jag har några frågor inför provet den 12 januari:

1. Vilken tid börjar vi och vilken är adressen?
2. I vilken ordning kommer delarna, och hur lång tid har vi på varje del?
3. Skriver vi för hand eller på dator?
4. Får man använda ordbok?
5. Vem blir min samtalspartner på delprovet Tala?

Kan jag också skicka en eller två texter till dig före provet, så att du kan titta på strukturen?

Med vänliga hälsningar,
Erik'''
# daily word pack from the verbs and nouns section (appended last, so ticks already saved keep their place)
for i,x in enumerate(DAYS[:10]): x['items'].append([15,f'Ord: paket {i+1}, 10 verb och 12 substantiv',f'Words: pack {i+1}, 10 verbs and 12 nouns',f'vn:{i+1}'])
for x in DAYS[10:12]: x['items'].append([10,'Ord: öva paketen som gick sämst','Words: practise your weakest packs','vn:verb'])
out=dict(T=T,SK=SK,STEP=STEP,CLOCK=CLOCK,PASS5=PASS5,CRIT=CRIT,DR=DR,TA=TA,TSTEP=TSTEP,TPH=TPH,HL=HL,CARD=CARD,LINK=LINK,CH=CH,DAYS=DAYS,ASK=ASK)
json.dump(out,open('src/data/NP.json','w'),ensure_ascii=False,indent=0)
# keep the three mock exams in step: same tasks and full-length models
p='src/data.json';import subprocess
raw=open(p,encoding='utf-8').read();d=json.loads(raw)
IND=len(raw.split('\n')[1])-len(raw.split('\n')[1].lstrip(' '))
by={t['key']:t for t in T}
for m in d['MK']['mocks']:
    for t in m['skriva']:
        x=by[f"{m['id']}_{t['n']}"];t['task']=x['task'];t['model']='\n\n'.join(q[1] for q in x['p'])
d['MK']['info']['parts'][2][1]='Två texter. Uppgift 1 är informell (till exempel ett mejl till en vän). Uppgift 2 är mer formell och har en allmän del. Räkna med 90 minuter och 150–250 ord per text.'
json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=IND)
for t in T:
    w=sum(len(x[1].split()) for x in t['p']);mids=[len(re.findall(r'[.!?](?:\s|$)',x[1])) for x in t['p'] if x[0]=='m']
    cov=sorted({b for x in t['p'] for b in x[2]});assert cov==list(range(len(t['bul']))),t['key']
    print(t['key'],w,'words; sentences per middle paragraph',mids)
for g in DR: print(g['id'],len(g.get('q',[]))+len(g.get('t',[]))+len(g.get('b',[])))
for x in DAYS: print(x['d'],sum(i[0] for i in x['items']),'min')
