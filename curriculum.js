// English Academy: 28-day individual learning paths (30 minutes per day).
// Content is matched to the authenticated student's studentId in student.js.
export const learningPlans = {
  mohammed: {
    level: "B1",
    target: "تثبيت B1 ثم التدرج نحو B2 والاستعداد المبكر لمهارات STEP",
    weeks: [
      { title: "الأسبوع 1: الدقة اللغوية", focus: "الأزمنة والروابط وبناء الجملة", days: [
        {title:"Present perfect vs. past simple",words:"experience (تجربة) · improve (يطوّر) · recently (مؤخرًا) · since (منذ) · already (بالفعل) · yet (حتى الآن)",grammar:"نستخدم present perfect للحديث عن تجربة أو نتيجة مرتبطة بالحاضر دون تحديد وقت منتهٍ: I have tried a new method. ونستخدم past simple مع وقت ماضٍ محدد وانتهى: I tried it yesterday. لاحظ: have/has + التصريف الثالث، أما الماضي البسيط فيأخذ التصريف الثاني.",reading:"Noura has studied English for four years. She has already learned many useful expressions, and she has recently started listening to short podcasts. Last month, she joined an online speaking group. She enjoyed the first meeting, but she made a few mistakes. Since then, she has practised twice a week, and her confidence has improved. She has not reached her goal yet, but she knows what to practise next.",listening:"I have learned a lot of English this year. I started a new routine in September. I have listened to a short English story every evening since then. Yesterday, I understood a whole story without translating every sentence. I have not spoken to a native speaker yet, but I am preparing to do that soon.",speakingLines:["I have learned several new English words this month.","I started practising English last week.","I have improved my reading since January."],speak:"تحدث لمدة دقيقة عن مهارة طورتها. اذكر تجربة دون تحديد وقت باستخدام present perfect، ثم اذكر حدثًا محددًا من الماضي باستخدام past simple.",task:"اكتب 6 جمل من واقعك: جملتين عن تجاربك باستخدام present perfect، وجملتين مع وقت ماضٍ محدد باستخدام past simple، وجملة فيها since، وجملة منفية فيها yet.",check:"اختر: I ___ my English book yesterday. (read / have read). ثم أكمل: She has studied here ___ 2022. واكتب سبب اختيارك.",
          readingQuestions:[
            {prompt:"How long has Noura studied English?",options:["For four years","For four weeks","Since last month"],answer:"For four years"},
            {prompt:"What did Noura join last month?",options:["An online speaking group","A science club","A writing competition"],answer:"An online speaking group"},
            {prompt:"How often has she practised since joining?",options:["Twice a week","Every day","Once a month"],answer:"Twice a week"},
            {prompt:"What can we infer about Noura?",options:["She is continuing to work towards her goal","She has stopped learning English","She has already reached every goal"],answer:"She is continuing to work towards her goal"}
          ],
          listeningQuestions:[
            {prompt:"When did the speaker start a new routine?",options:["In September","Yesterday","Last month"],answer:"In September"},
            {prompt:"What does the speaker listen to every evening?",options:["A short English story","A news report","A football programme"],answer:"A short English story"},
            {prompt:"What did the speaker understand yesterday?",options:["A whole story without translating every sentence","A conversation with a native speaker","A grammar lesson"],answer:"A whole story without translating every sentence"}
          ],
          reviewQuestions:[
            {prompt:"Which word means تجربة?",options:["experience","recently","yet"],answer:"experience"},
            {prompt:"Choose the correct sentence.",options:["She has improved.","She have improved.","She has improve."],answer:"She has improved."},
            {prompt:"Choose the sentence with a finished past time.",options:["I visited London in 2024.","I have visited London.","I have already visited London."],answer:"I visited London in 2024."},
            {prompt:"Complete: I have studied English ___ 2022.",options:["since","yesterday","last"],answer:"since"},
            {prompt:"What did Noura join last month?",options:["An online speaking group","A writing competition","A science club"],answer:"An online speaking group"},
            {prompt:"How often has Noura practised since joining?",options:["Twice a week","Every day","Once a month"],answer:"Twice a week"},
            {prompt:"Which sentence is correct?",options:["I have not finished yet.","I did not finished yet.","I has not finish yet."],answer:"I have not finished yet."},
            {prompt:"What did the speaker understand yesterday?",options:["A whole story without translating every sentence","A conversation with a native speaker","A grammar lesson"],answer:"A whole story without translating every sentence"}
          ]},
        {title:"Past continuous and interruptions",words:"while (بينما) · suddenly (فجأة) · interrupt (يقاطع) · notice (يلاحظ)",grammar:"نستخدم past continuous لوصف حدث كان مستمرًا في الماضي: was/were + verb-ing. ونستخدم past simple للحدث القصير الذي قطعه. غالبًا نستخدم while مع الحدث المستمر وwhen مع الحدث الذي وقع: While I was studying, the lights went out.",reading:"While Sara was preparing for her exam, the lights suddenly went out. She used her phone light and continued studying. When the electricity returned, she had already finished the exercise.",readingQuestions:[{prompt:"What was Sara doing when the lights went out?",options:["Preparing for her exam","Watching television","Cooking dinner"],answer:"Preparing for her exam"},{prompt:"What happened suddenly?",options:["The lights went out","The phone rang","The exam started"],answer:"The lights went out"},{prompt:"How did Sara continue studying?",options:["She used her phone light","She went to the library","She stopped studying"],answer:"She used her phone light"},{prompt:"What had Sara finished when the electricity returned?",options:["The exercise","The exam","The phone call"],answer:"The exercise"}],listening:"I was walking home when it started raining. I was carrying my books, so I ran to the nearest shop.",listeningQuestions:[{prompt:"Where was the speaker walking?",options:["Home","To the library","To school"],answer:"Home"},{prompt:"What happened while the speaker was walking?",options:["It started raining","The bus arrived","A friend called"],answer:"It started raining"},{prompt:"What was the speaker carrying?",options:["Books","A football","A shopping bag"],answer:"Books"}],reviewQuestions:[{prompt:"Choose the correct form: I ___ studying at 8 p.m.",options:["was","were","am"],answer:"was"},{prompt:"They ___ playing when the teacher arrived.",options:["was","were","are"],answer:"were"},{prompt:"Complete: She was ___ a book.",options:["read","reading","reads"],answer:"reading"},{prompt:"Choose the correct sentence.",options:["He were sleeping.","He was sleeping.","He sleeping."],answer:"He was sleeping."},{prompt:"Which word often introduces the longer background action?",options:["while","yesterday","because"],answer:"while"},{prompt:"I was having dinner ___ the phone rang.",options:["when","while","since"],answer:"when"},{prompt:"What was Sara doing when the lights went out?",options:["Preparing for her exam","Watching television","Cooking dinner"],answer:"Preparing for her exam"},{prompt:"Choose the sentence with an interruption.",options:["I was reading when the doorbell rang.","I read books every day.","I am reading now."],answer:"I was reading when the doorbell rang."}],speakingLines:["I was doing my homework when my friend called.","We were walking home while it was raining.","The lights went out while I was reading."],speak:"احكِ موقفًا حدث لك مستخدمًا while وwhen.",task:"اكتب قصة من 5 جمل تتضمن حدثًا مستمرًا وحدثين قاطعين.",check:"While we ___ dinner, the phone rang. (had / were having)."},
        {title:"Future forms and plans",words:"arrangement (ترتيب) · intention (نية) · likely (محتمل) · schedule (جدول)",grammar:"will للتوقع أو القرار اللحظي، going to للنية والدليل، وpresent continuous للترتيب المؤكد.",reading:"The school science fair is taking place next Thursday. Faisal is presenting a robot, and his team is going to demonstrate how it works. The teacher thinks the project will attract many visitors.",
          readingQuestions:[
            {prompt:"When is the science fair taking place?",options:["Next Thursday","Next Monday","Tomorrow"],answer:"Next Thursday"},
            {prompt:"What is Faisal presenting?",options:["A robot","A science poster","A new computer"],answer:"A robot"},
            {prompt:"What is his team going to demonstrate?",options:["How the robot works","How to build a school","How to grow plants"],answer:"How the robot works"},
            {prompt:"What does the teacher think about the project?",options:["It will attract many visitors","It will be cancelled","It needs no preparation"],answer:"It will attract many visitors"}
          ],
          reviewQuestions:[
            {prompt:"Which form is used for a prediction?",options:["will","was","has"],answer:"will"},
            {prompt:"Complete: We ___ visit the museum next week; we have already planned it.",options:["are going to","visited","have"],answer:"are going to"},
            {prompt:"Choose the correct arrangement.",options:["I'm meeting my group after school.","I meeting my group after school.","I meet my group yesterday."],answer:"I'm meeting my group after school."},
            {prompt:"What is Faisal presenting?",options:["A robot","A science poster","A new computer"],answer:"A robot"},
            {prompt:"When is the science fair?",options:["Next Thursday","Last Thursday","Every Thursday"],answer:"Next Thursday"},
            {prompt:"Choose the correct prediction.",options:["I think it will rain.","I think it raining.","I think it rains yesterday."],answer:"I think it will rain."},
            {prompt:"Which sentence expresses an intention?",options:["They are going to practise tonight.","They practised last night.","They practise every night."],answer:"They are going to practise tonight."},
            {prompt:"The teacher thinks the project ___ attract visitors.",options:["will","is","did"],answer:"will"}
          ],
          listening:"I'm meeting my group after school. We're going to finish the slides, and I think we will practise the presentation twice.",listeningQuestions:[{"prompt":"Who is the speaker meeting?","options":["Their group","Their teacher","Their family"],"answer":"Their group"},{"prompt":"What will the group do after school?","options":["Finish the slides","Play a match","Visit a museum"],"answer":"Finish the slides"},{"prompt":"What will the group finish after school?","options":["The slides","A poster","A report"],"answer":"The slides"}],speakingLines:["I will review my vocabulary tonight.","I am going to practise speaking this weekend.","I am meeting my study partner tomorrow."],speak:"اشرح خطتك للأسبوع القادم مستخدمًا الصيغ المستقبلية الثلاث.",task:"اكتب 6 جمل: توقعين، نيتين، وترتيبين محددين.",check:"Look at those clouds! It ___ rain. (will / is going to)."},
        {title:"Modals: obligation and advice",words:"requirement (متطلب) · ought to (ينبغي) · must (يجب) · permission (إذن)",grammar:"must/have to للضرورة، mustn't للمنع، don't have to لعدم الإلزام، should للنصيحة.",reading:"Students must submit their projects by Sunday. They don't have to print them because digital copies are accepted. They should check their sources, and they mustn't copy another student's work.",listening:"You should make a study plan. You don't have to study for hours, but you must practise regularly and avoid distractions.",listeningQuestions:[{"prompt":"What should the listener make?","options":["A study plan","A shopping list","A travel plan"],"answer":"A study plan"},{"prompt":"What must the listener do regularly?","options":["Practise","Travel","Sleep late"],"answer":"Practise"},{"prompt":"What must students avoid?","options":["Distractions","Regular practice","Planning"],"answer":"Distractions"}],speakingLines:["Students must respect school rules.","You should organise your study time.","We don't have to print every assignment."],readingQuestions:[{"prompt":"What is the deadline for the projects?","answer":"By Sunday","options":["By Sunday","By Monday","By Friday"]},{"prompt":"Why don't students have to print their projects?","answer":"Digital copies are accepted","options":["Digital copies are accepted","The projects are optional","The library is closed"]},{"prompt":"What should students check?","answer":"Their sources","options":["Their sources","Their uniforms","Their timetable"]},{"prompt":"What must students not do?","answer":"Copy another student's work","options":["Copy another student's work","Ask their teacher","Use digital copies"]}],reviewQuestions:[{"prompt":"Which modal gives advice?","answer":"should","options":["should","mustn't","can't"]},{"prompt":"Which phrase expresses obligation?","answer":"have to","options":["have to","don't have to","might not"]},{"prompt":"You ___ copy another student's work. (prohibition)","answer":"mustn't","options":["mustn't","don't have to","should"]},{"prompt":"It is optional, so you __ attend.","answer":"don't have to","options":["don't have to","mustn't","have to"]},{"prompt":"Which sentence gives advice?","answer":"You should check your answers.","options":["You should check your answers.","You mustn't check your answers.","You don't have to check your answers."]},{"prompt":"Students ___ submit the project by Sunday.","answer":"must","options":["must","mustn't","shouldn't"]},{"prompt":"What should students check in the reading?","answer":"Their sources","options":["Their sources","Their lunch","Their sports equipment"]},{"prompt":"What must students avoid while studying?","answer":"Distractions","options":["Distractions","Practice","Planning"]}],speak:"قدّم خمس نصائح لطالب يستعد لاختبار مهم.",task:"اكتب تعليمات قصيرة لمعمل المدرسة مستخدمًا must وmustn't وdon't have to.",check:"You ___ wear a uniform here; it is optional. (mustn't / don't have to)."},
        {title:"Articles and countability",words:"equipment (معدات) · advice (نصيحة) · research (بحث) · information (معلومات)",grammar:"الأسماء غير المعدودة لا تجمع عادة ولا تأتي مع a/an؛ استخدم some, much, a piece of.",reading:"Our school library has useful information about science. A student can borrow a book, use some equipment for a project, or ask for advice. The library also provides access to research websites.",listening:"I need some information about renewable energy and a few books for my project. I also need a piece of advice from my teacher.",listeningQuestions:[{"prompt":"What information does the speaker need?","options":["Information about renewable energy","Information about football","Information about travel"],"answer":"Information about renewable energy"},{"prompt":"Who will give the speaker advice?","options":["The teacher","A classmate","A parent"],"answer":"The teacher"},{"prompt":"What does the speaker need from the teacher?","options":["A piece of advice","A computer","A new uniform"],"answer":"A piece of advice"}],speakingLines:["I need some information for my science project.","I borrowed a book from the library.","My teacher gave me a piece of advice."],readingQuestions:[{"prompt":"What does the library provide?","answer":"Useful information about science","options":["Useful information about science","Sports equipment only","Cooking lessons"]},{"prompt":"What can a student borrow?","answer":"A book","options":["A book","A computer permanently","A laboratory"]},{"prompt":"What can a student use for a project?","answer":"Some equipment","options":["Some equipment","Many advices","An information"]},{"prompt":"What do research websites provide access to?","answer":"Research","options":["Research","School uniforms","Sports matches"]}],reviewQuestions:[{"prompt":"Which is an uncountable noun?","answer":"information","options":["information","book","chair"]},{"prompt":"Choose the correct phrase.","answer":"some advice","options":["some advice","an advice","many advice"]},{"prompt":"Choose the correct phrase.","answer":"a piece of information","options":["a piece of information","an information","informations"]},{"prompt":"Which noun is normally uncountable?","answer":"equipment","options":["equipment","desk","student"]},{"prompt":"Choose the correct sentence.","answer":"I need some research.","options":["I need some research.","I need a research.","I need many researches."]},{"prompt":"We bought ___ books.","answer":"a few","options":["a few","much","an"]},{"prompt":"The teacher gave me ___ useful advice.","answer":"some","options":["some","a","many"]},{"prompt":"Which is correct?","answer":"The equipment is ready.","options":["The equipment is ready.","The equipments are ready.","An equipment is ready."]}],speak:"صف ما تحتاجه لإنجاز مشروع مدرسي مع التمييز بين المعدود وغير المعدود.",task:"صحح: an advice / many information / equipments. ثم اكتب 4 أمثلة صحيحة.",check:"Which is correct? (a useful information / some useful information)."},
        {title:"Linking ideas clearly",words:"although (على الرغم من) · however (مع ذلك) · therefore (لذلك) · whereas (بينما)",grammar:"اربط التباين بـalthough/however، والنتيجة بـtherefore، والمقارنة بـwhereas.",reading:"Online learning is flexible because students can study at home. However, it requires self-discipline. Although videos are helpful, learners also need feedback. Therefore, a balanced plan is usually more effective.",listening:"Some students prefer studying alone, whereas others learn better in groups. Although both methods can work, regular practice is essential.",listeningQuestions:[{"prompt":"How do some students prefer to study?","options":["Alone","Only in groups","Outside"],"answer":"Alone"},{"prompt":"What does the speaker say is essential?","options":["Regular practice","Long holidays","Expensive books"],"answer":"Regular practice"},{"prompt":"What do learners need in addition to helpful videos?","options":["Feedback","Long holidays","More homework"],"answer":"Feedback"}],speakingLines:["Although the task was difficult, I completed it.","I enjoy reading; however, I also practise listening.","I planned my time; therefore, I finished early."],readingQuestions:[{"prompt":"Why is online learning flexible?","answer":"Students can study at home","options":["Students can study at home","It removes all tasks","It needs no internet"]},{"prompt":"What does online learning require?","answer":"Self-discipline","options":["Self-discipline","No feedback","Expensive equipment"]},{"prompt":"What do learners need besides videos?","answer":"Feedback","options":["Feedback","Long holidays","More games"]},{"prompt":"What is usually more effective?","answer":"A balanced plan","options":["A balanced plan","Studying without a plan","Avoiding practice"]}],reviewQuestions:[{"prompt":"Which linker introduces contrast?","answer":"however","options":["however","therefore","because"]},{"prompt":"Which linker introduces a result?","answer":"therefore","options":["therefore","although","whereas"]},{"prompt":"Choose the correct sentence.","answer":"Although it was late, we continued.","options":["Although it was late, we continued.","Although it was late, but we continued.","Therefore it was late, we continued."]},{"prompt":"Choose the best linker: It was raining; ___, we stayed inside.","answer":"therefore","options":["therefore","although","whereas"]},{"prompt":"Which word compares two contrasting facts?","answer":"whereas","options":["whereas","therefore","because"]},{"prompt":"___ she was tired, she finished the task.","answer":"Although","options":["Although","Therefore","Because of"]},{"prompt":"What does online learning require?","answer":"Self-discipline","options":["Self-discipline","No effort","No feedback"]},{"prompt":"What is essential for learning?","answer":"Regular practice","options":["Regular practice","Avoiding mistakes","Studying once"]}],speak:"قارن بين الدراسة الفردية والجماعية مستخدمًا ثلاثة روابط.",task:"اكتب فقرة من 80 كلمة تتضمن although وhowever وtherefore.",check:"___ the task was difficult, she completed it. (Although / Therefore)."},
        {title:"Weekly review 1",speakingLines:["I am a student and I live in Dammam.","I usually go to school in the morning.","I enjoy learning English with my friends."],words:"راجع مفردات الأيام 1–6",grammar:"راجع الأزمنة والـmodals والأسماء والروابط.",reading:"Good learners do not avoid difficult tasks. They notice their mistakes, ask questions, and try again. Progress is usually the result of small actions repeated over time.",listening:"This week, I have learned to organise my time. Yesterday, I corrected my writing, and tomorrow I am meeting my study partner.",listeningQuestions:[{"prompt":"What has the speaker learned to do this week?","options":["Organise their time","Cook new meals","Play an instrument"],"answer":"Organise their time"},{"prompt":"Who is the speaker meeting tomorrow?","options":["Their study partner","Their teacher","Their cousin"],"answer":"Their study partner"},{"prompt":"What is the speaker doing tomorrow?","options":["Meeting the study partner","Taking an exam","Visiting a museum"],"answer":"Meeting the study partner"}],readingQuestions:[{"prompt":"What do good learners do with difficult tasks?","options":["They try again","They avoid every task","They stop asking questions"],"answer":"They try again"},{"prompt":"What do learners do when they make mistakes?","options":["They notice them and ask questions","They ignore all feedback","They stop practising"],"answer":"They notice them and ask questions"},{"prompt":"What is progress usually the result of?","options":["Small actions repeated over time","One long study session","Avoiding difficult work"],"answer":"Small actions repeated over time"},{"prompt":"Which statement best summarises the passage?","options":["Persistence supports learning","Mistakes prevent progress","Questions should be avoided"],"answer":"Persistence supports learning"}],reviewQuestions:[{"prompt":"Choose the correct present perfect form.","options":["She has improved.","She have improved.","She has improve."],"answer":"She has improved."},{"prompt":"Choose the past continuous form.","options":["They were studying.","They was studying.","They studying."],"answer":"They were studying."},{"prompt":"Which modal gives advice?","options":["should","mustn't","did"],"answer":"should"},{"prompt":"Choose the correct uncountable noun phrase.","options":["some information","an information","many informations"],"answer":"some information"},{"prompt":"Choose the correct linker for contrast.","options":["although","therefore","because of"],"answer":"although"},{"prompt":"Which sentence uses a future arrangement?","options":["I'm meeting my group tomorrow.","I met my group yesterday.","I meet my group last week."],"answer":"I'm meeting my group tomorrow."},{"prompt":"Which sentence is correct?","options":["You don't have to print it.","You don't have print it.","You doesn't have to print it."],"answer":"You don't have to print it."},{"prompt":"Which word means جدول?","options":["schedule","likely","material"],"answer":"schedule"}],speak:"لخص ما تعلمته هذا الأسبوع في 90 ثانية.",task:"اختبار ذاتي: 10 جمل قواعد + فقرة 80 كلمة + مراجعة 20 كلمة.",check:"اكتب مثالًا صحيحًا لكل من present perfect وpast continuous وalthough."}
      ]},
      { title: "الأسبوع 2: توسيع التراكيب والفهم", focus: "المبني للمجهول والشرط والوصف", days: [
        {title:"Passive voice: present and past",words:"produce (ينتج) · discover (يكتشف) · process (عملية) · material (مادة)",grammar:"عند التركيز على الفعل أو المفعول: be + past participle. The bridge was built in 1990.",reading:"Plastic is used in many products. Some types are recycled, while others are sent to landfills. New materials are being developed to reduce pollution.",listening:"The first telephone was invented in the nineteenth century. Today, millions of messages are sent every minute.",listeningQuestions:[{"prompt":"When was the first telephone invented?","options":["In the nineteenth century","In the twentieth century","In the eighteenth century"],"answer":"In the nineteenth century"},{"prompt":"How often are messages sent today?","options":["Every minute","Every hour","Every day"],"answer":"Every minute"}],speak:"اشرح كيف يُصنع منتج أو كيف تُعاد تدوير مادة.",task:"حوّل 6 جمل من active إلى passive في المضارع والماضي.",check:"The letters ___ yesterday. (sent / were sent)."},
        {title:"First and second conditionals",words:"unless (ما لم) · consequence (نتيجة) · opportunity (فرصة) · possibility (احتمال)",grammar:"First conditional لنتيجة محتملة: If + present, will. Second conditional لافتراض: If + past, would.",reading:"If students practise every day, they will become more confident. If I had more free time, I would join an English conversation club.",listening:"If you finish your homework early, you will have time to relax. If I were you, I would review difficult vocabulary first.",listeningQuestions:[{"prompt":"What happens if you finish your homework early?","options":["You have time to relax","You must do it again","You go to school"],"answer":"You have time to relax"},{"prompt":"What does the speaker advise reviewing?","options":["Difficult vocabulary","Easy stories","Science notes"],"answer":"Difficult vocabulary"}],speak:"اذكر ثلاث نتائج محتملة وثلاثة افتراضات باستخدام if.",task:"اكتب 4 جمل first conditional و4 second conditional.",check:"If I ___ more time, I would read more. (have / had)."},
        {title:"Relative clauses",words:"whose (الذي له) · which (الذي لغير العاقل) · where (حيث) · who (الذي للعاقل)",grammar:"استخدم who للأشخاص وwhich للأشياء وwhere للأماكن وwhose للملكية.",reading:"The scientist who discovered the new method works at a university where young researchers receive support. The method, which saves energy, is now used in several factories.",listening:"I met a student whose project won a prize. She studies at a school which encourages scientific experiments.",listeningQuestions:[{"prompt":"What did the student's project do?","options":["It won a prize","It was cancelled","It came second"],"answer":"It won a prize"},{"prompt":"What does the school encourage?","options":["Scientific experiments","Sports competitions","Music lessons"],"answer":"Scientific experiments"}],speak:"صف شخصًا ومكانًا وشيئًا باستخدام relative clauses.",task:"ادمج 6 أزواج من الجمل في جمل موصولة.",check:"The book ___ I borrowed was excellent. (who / which)."},
        {title:"Comparatives and modifiers",words:"significantly (بشكل ملحوظ) · slightly (قليلًا) · compared with (مقارنة بـ) · efficient (فعّال)",grammar:"قارن باستخدام more/less أو -er، وقوِّ المقارنة بـmuch/far/slightly/significantly.",reading:"The new bus route is significantly faster than the old one. It is also slightly cheaper, although it is much busier during the morning.",listening:"Our second experiment was far more accurate than the first. The results were slightly different, but the method was much safer.",listeningQuestions:[{"prompt":"Which experiment was more accurate?","options":["The second experiment","The first experiment","Both were the same"],"answer":"The second experiment"},{"prompt":"Which method was safer?","options":["The method used in the second experiment","The first method","Neither method"],"answer":"The method used in the second experiment"}],speak:"قارن بين وسيلتي نقل أو طريقتي مذاكرة.",task:"اكتب 8 جمل مقارنة مستخدمًا 4 modifiers مختلفة.",check:"This task is ___ easier than the previous one. (much / many)."},
        {title:"Gerunds and infinitives",words:"avoid (يتجنب) · decide (يقرر) · suggest (يقترح) · manage (يتمكن)",grammar:"بعض الأفعال يتبعها gerund مثل enjoy/avoid، وأخرى infinitive مثل decide/hope؛ احفظها في سياق.",reading:"Mona enjoys reading short articles and hopes to study abroad. She avoids translating every word and has decided to practise speaking with a friend.",listening:"I suggested taking a short break. My friend agreed to review the vocabulary afterwards.",listeningQuestions:[{"prompt":"What did the speaker suggest?","options":["Taking a short break","Leaving the group","Changing the subject"],"answer":"Taking a short break"},{"prompt":"What did the friend agree to do?","options":["Review the vocabulary","Write a report","Take an exam"],"answer":"Review the vocabulary"}],speak:"تحدث عن عادات تعلمك مستخدمًا enjoy, avoid, decide, hope.",task:"اكتب 8 جمل بأفعال يتبعها gerund أو infinitive.",check:"He decided ___ a new course. (joining / to join)."},
        {title:"Reading: main idea and inference",words:"imply (يوحي) · evidence (دليل) · claim (ادعاء) · paragraph (فقرة)",grammar:"لا تبحث عن ترجمة كل كلمة؛ حدد الفكرة الرئيسة، ثم استدل من القرائن على المعنى.",reading:"Many cities are creating more bicycle lanes. Supporters say they reduce traffic and improve health. Critics argue that roads are already crowded. City planners must consider safety, cost, and public needs before making changes.",listening:"The speaker mentions benefits first, then presents a concern. The main point is not that bicycles solve every problem, but that planning can make transport safer.",listeningQuestions:[{"prompt":"What does the speaker present first?","options":["Benefits","A final conclusion","A personal complaint"],"answer":"Benefits"},{"prompt":"What is the main point about transport?","options":["Planning can make it safer","Bicycles solve every problem","Roads should be closed"],"answer":"Planning can make it safer"}],speak:"لخص النص في جملتين واذكر دليلًا يدعم الفكرة.",task:"استخرج الفكرة الرئيسة وتفصيلين واستنتاجًا من النص.",check:"What is the writer mainly discussing: cycling, city planning, or sports? Explain briefly."},
        {title:"Weekly review 2",words:"راجع مفردات الأسبوع الثاني",grammar:"راجع passive, conditionals, relative clauses, comparisons, gerunds.",reading:"Technology can make learning easier, but it cannot replace effort. Students who set clear goals are more likely to practise consistently and evaluate their progress.",listening:"If learners use technology wisely, they will find useful resources. However, they should compare sources and avoid distractions.",listeningQuestions:[{"prompt":"What can learners find if they use technology wisely?","options":["Useful resources","More distractions","Fewer books"],"answer":"Useful resources"},{"prompt":"What should learners compare?","options":["Sources","School uniforms","Travel plans"],"answer":"Sources"}],speak:"قدّم رأيًا منظمًا حول دور التقنية في التعلم.",task:"اختبار 12 سؤالًا متنوعًا وكتابة فقرة رأي من 100 كلمة.",check:"اكتب جملة passive وجملة شرطية وجملة موصولة."}
      ]},
      { title: "الأسبوع 3: مهارات أكاديمية وSTEP", focus: "القراءة التحليلية والمفردات في السياق", days: [
        {title:"Word families and word forms",words:"analyse / analysis / analytical · decide / decision · succeed / success",grammar:"حدد وظيفة الكلمة من موقعها: noun, verb, adjective, adverb.",reading:"A successful project requires careful planning. Researchers analyse information, make decisions, and present their findings clearly. Their work can be useful when the results are reliable.",listening:"The speaker explains that preparation is important, but successful performance also depends on careful analysis and clear communication.",listeningQuestions:[{"prompt":"What does successful performance depend on?","options":["Careful analysis and clear communication","Luck alone","Fast speaking only"],"answer":"Careful analysis and clear communication"},{"prompt":"What does the speaker say is important?","options":["Preparation","Avoiding practice","Working without a plan"],"answer":"Preparation"}],speak:"اشرح كيف تحول الفعل إلى اسم أو صفة مع أمثلة.",task:"أنشئ 8 عائلات كلمات واستخدم كل صيغة في جملة.",check:"Choose the noun: (accurate / accuracy / accurately)."},
        {title:"Vocabulary from context",words:"context (سياق) · approximate (تقريبي) · contrast (تباين) · indicate (يشير)",grammar:"استنتج معنى الكلمة من التعريف أو المثال أو التضاد المحيط بها.",reading:"The desert climate is harsh; temperatures can change dramatically between day and night. Despite these extreme conditions, several plants survive by storing water.",listening:"The word 'harsh' is explained by the extreme temperatures. The contrast helps listeners understand its meaning.",listeningQuestions:[{"prompt":"What does the word 'harsh' describe?","options":["Extreme temperatures","A friendly person","A quiet place"],"answer":"Extreme temperatures"},{"prompt":"What helps listeners understand the word?","options":["The contrast","The speaker's name","A list of numbers"],"answer":"The contrast"}],speak:"استنتج معنى كلمتين من سياق جملتين من إنشائك.",task:"ضع خطًا تحت القرائن في 5 جمل ثم خمن معنى الكلمة المستهدفة.",check:"In the passage, 'despite' is closest in meaning to (because of / although)."},
        {title:"Scanning and skimming",words:"scan (يمسح بحثًا) · skim (يقرأ سريعًا) · heading (عنوان) · specific (محدد)",grammar:"Skimming للفكرة العامة، scanning للبحث عن اسم أو رقم أو معلومة محددة.",reading:"Community Library: Open Sunday–Thursday, 8 a.m.–8 p.m. Membership is free for students. Members may borrow three books for two weeks. Computers are available on the first floor.",listening:"The library opens five days a week. Students can borrow three books, and computer access is on the first floor.",listeningQuestions:[{"prompt":"How many days a week does the library open?","options":["Five days","Three days","Seven days"],"answer":"Five days"},{"prompt":"Where can students use computers?","options":["On the first floor","In the garden","On the second floor"],"answer":"On the first floor"}],speak:"اشرح الفرق بين skimming وscanning ومتى تستخدم كل واحدة.",task:"استخرج الفكرة العامة ثم ابحث عن 4 معلومات محددة في النص خلال دقيقتين.",check:"How many books may a student borrow?"},
        {title:"Sentence structure and error detection",words:"subject (فاعل) · agreement (تطابق) · clause (جملة فرعية) · modifier (معدِّل)",grammar:"راجع subject–verb agreement، ترتيب الصفات، الضمائر، وحروف الجر الشائعة.",reading:"Each of the students has a different learning goal. The teacher gives them useful feedback because regular practice helps learners improve.",listening:"One of the main reasons students make mistakes is that they rush. Reading the whole sentence can reveal the correct structure.",listeningQuestions:[{"prompt":"Why do students make mistakes?","options":["They rush","They read too slowly","They ask questions"],"answer":"They rush"},{"prompt":"What can reveal the correct structure?","options":["Reading the whole sentence","Looking at one word only","Skipping the sentence"],"answer":"Reading the whole sentence"}],speak:"اشرح خطأً نحويًا وصححه مع ذكر السبب.",task:"صحح 10 جمل قصيرة، ثم اكتب 5 جمل سليمة من إنشائك.",check:"Each of the players ___ ready. (are / is)."},
        {title:"Listening for detail and attitude",words:"attitude (موقف) · purpose (غرض) · emphasis (تأكيد) · tone (نبرة)",grammar:"استمع للفكرة العامة أولًا، ثم الأرقام والأسباب والكلمات التي تكشف موقف المتحدث.",reading:"A school podcast can help students practise listening. Short episodes are useful because learners can repeat them and notice linking sounds.",listening:"I used to think podcasts were difficult. Now I choose short episodes about topics I enjoy, and I listen twice: first for the main idea, then for details.",listeningQuestions:[{"prompt":"What did the speaker use to think about podcasts?","options":["They were difficult","They were boring","They were too short"],"answer":"They were difficult"},{"prompt":"How many times does the speaker listen?","options":["Twice","Once","Three times"],"answer":"Twice"}],speak:"حدد رأي المتحدث وسبب تغير موقفه.",task:"استمع للنص مرتين عبر القراءة الصوتية أو قارئ الجهاز؛ سجل الفكرة وتفصيلين.",check:"Does the speaker's attitude become more positive or more negative?"},
        {title:"Writing a clear opinion paragraph",words:"argue (يجادل) · benefit (فائدة) · drawback (عيب) · conclusion (خاتمة)",grammar:"فقرة الرأي: topic sentence ثم reasons/examples ثم concluding sentence.",reading:"Learning a language online offers flexibility. Students can choose suitable times and repeat lessons. However, they need a routine and opportunities to communicate. Online learning works best when learners participate actively.",listening:"The speaker supports online learning but points out that students need discipline and interaction.",listeningQuestions:[{"prompt":"What does the speaker support?","options":["Online learning","Only classroom learning","No learning"],"answer":"Online learning"},{"prompt":"What do students need as well?","options":["Discipline and interaction","Long holidays","More homework only"],"answer":"Discipline and interaction"}],speak:"اعرض رأيك في التعلم الإلكتروني مع سببين ومثال.",task:"اكتب فقرة رأي من 100–120 كلمة مع رابطين على الأقل.",check:"حدد الجملة الرئيسة في فقرتك، ثم تحقق من وجود مثال وخاتمة."},
        {title:"Weekly review 3: STEP skills",words:"راجع كلمات السياق وعائلات الكلمات",grammar:"راجع تراكيب الجملة وأخطاء التطابق.",reading:"Healthy study habits include setting goals, reviewing information, and taking short breaks. A realistic schedule is more useful than a perfect plan that is never followed.",listening:"The speaker recommends short, regular sessions rather than studying for many hours without a break.",listeningQuestions:[{"prompt":"What kind of study sessions does the speaker recommend?","options":["Short, regular sessions","Very long sessions","One session a month"],"answer":"Short, regular sessions"},{"prompt":"What should learners avoid?","options":["Studying for hours without a break","Taking short breaks","Regular practice"],"answer":"Studying for hours without a break"}],speak:"لخص النص ثم أعط نصيحتين للمتعلمين.",task:"محاكاة مصغرة: 5 قراءة، 5 مفردات، 5 قواعد، 5 استماع.",check:"ما المهارة التي تحتاج إلى مزيد من التدريب؟ اذكر دليلًا من أدائك."}
      ]},
      { title: "الأسبوع 4: الدمج والاستعداد للمرحلة التالية", focus: "تطبيق متكامل وقياس التقدم", days: [
        {title:"Phrasal verbs in context",words:"carry out (ينفذ) · find out (يكتشف) · give up (يستسلم) · look into (يتحقق)",grammar:"تعلم الفعل المركب ضمن جملة كاملة، وانتبه إلى إمكانية فصل المفعول في بعض الأفعال.",reading:"The science club will carry out an experiment to find out how light affects plant growth. Students will look into previous research before they begin.",listening:"Don't give up when a task seems difficult. Find out what caused the problem and try a different approach.",listeningQuestions:[{"prompt":"What should you do when a task seems difficult?","options":["Don't give up","Stop immediately","Ignore the problem"],"answer":"Don't give up"},{"prompt":"What should you find out?","options":["What caused the problem","Who finished first","Where the task was printed"],"answer":"What caused the problem"}],speak:"استخدم أربعة أفعال مركبة في قصة قصيرة.",task:"اكتب 6 جمل بأفعال مركبة مختلفة.",check:"Which means investigate: give up / look into?"},
        {title:"Prepositions and collocations",words:"interested in · responsible for · depend on · contribute to",grammar:"تعلم حروف الجر مع الكلمات المرتبطة بها بدل حفظها منفصلة.",reading:"Good results depend on regular effort. Students are responsible for managing their time, and teachers can contribute to their progress by giving clear feedback.",listening:"I'm interested in science and responsible for organising our group notes. Our success depends on everyone doing their part.",listeningQuestions:[{"prompt":"What is the speaker interested in?","options":["Science","Music","History"],"answer":"Science"},{"prompt":"What does the group's success depend on?","options":["Everyone doing their part","One person working alone","Finishing early"],"answer":"Everyone doing their part"}],speak:"تحدث عن مسؤولياتك واهتماماتك مستخدمًا التراكيب الأربعة.",task:"أنشئ 8 collocations واكتب جملة لكل اثنين.",check:"She is interested ___ learning languages. (in / on)."},
        {title:"Complex sentences and punctuation",words:"semicolon (فاصلة منقوطة) · despite (بالرغم من) · whereas · consequently",grammar:"اربط الأفكار دون تكوين جمل طويلة غير واضحة؛ استخدم الفواصل وعلامات الترقيم.",reading:"The first plan was expensive; consequently, the team chose a simpler design. Despite the limited budget, the final model worked well.",listening:"The speaker contrasts two plans and explains the result using 'consequently'.",listeningQuestions:[{"prompt":"What does the speaker compare?","options":["Two plans","Two schools","Two experiments"],"answer":"Two plans"},{"prompt":"Which word is used to explain the result?","options":["Consequently","Although","Whereas"],"answer":"Consequently"}],speak:"صف مشكلة وحلين ونتيجة باستخدام روابط متنوعة.",task:"أعد كتابة 5 جمل قصيرة في فقرة مترابطة مع ترقيم صحيح.",check:"Choose the best connector: The road was closed; ___, we took another route. (however / therefore)."},
        {title:"Reading: reference and cohesion",words:"reference (إحالة) · pronoun (ضمير) · cohesive (مترابط) · refer to (يشير إلى)",grammar:"تتبع الضمائر وأدوات الإشارة لمعرفة الكلمة أو الفكرة التي تعود إليها.",reading:"Many students use flashcards to learn vocabulary. These cards can include a word, its meaning, and an example. This method is effective when learners review them regularly.",listening:"The phrase 'these cards' refers to flashcards, while 'this method' refers to reviewing vocabulary with them.",listeningQuestions:[{"prompt":"What does 'these cards' refer to?","options":["Flashcards","Playing cards","Postcards"],"answer":"Flashcards"},{"prompt":"What does 'this method' refer to?","options":["Reviewing vocabulary with flashcards","Writing a long essay","Listening to music"],"answer":"Reviewing vocabulary with flashcards"}],speak:"حدد مرجع الضمائر في نص قصير من اختيارك.",task:"استخرج 5 إحالات من النص واكتب مرجع كل واحدة.",check:"In the passage, what does 'this method' refer to?"},
        {title:"Mixed grammar challenge",words:"راجع كلمات الأسابيع الأربعة",grammar:"اختبر الأزمنة والشرط والمبني للمجهول والموصولات والروابط.",reading:"Although the competition was challenging, the team completed its project on time. The results were presented clearly, and the judges praised the students who had worked consistently.",listening:"The team had prepared for several weeks. If they had more time, they would improve the design, but they were satisfied with the final result.",listeningQuestions:[{"prompt":"How long had the team prepared?","options":["Several weeks","Two days","One year"],"answer":"Several weeks"},{"prompt":"How did the team feel about the final result?","options":["Satisfied","Disappointed","Surprised"],"answer":"Satisfied"}],speak:"اشرح تحديًا واجهته وكيف تعاملت معه باستخدام تراكيب متنوعة.",task:"حل 15 سؤالًا مختلطًا، وسجل سبب كل إجابة خاطئة.",check:"If she studies regularly, she ___ improve. (will / would)."},
        {title:"STEP mini mock",words:"مراجعة مفردات أكاديمية شائعة",grammar:"تطبيق متكامل دون مساعدة.",reading:"Urban green spaces provide several benefits. They offer places for exercise, reduce the effects of heat, and create habitats for wildlife. However, maintaining parks requires planning and resources. Cities should consider local needs when designing public spaces.",listening:"Some residents use parks for exercise, while others visit them to relax. The speaker says that well-planned green spaces can improve city life, but maintenance is important.",listeningQuestions:[{"prompt":"Why do some residents use parks?","options":["For exercise","For shopping","For work"],"answer":"For exercise"},{"prompt":"What can well-planned green spaces improve?","options":["City life","Internet speed","School grades"],"answer":"City life"}],speak:"لخص النص في 60 ثانية ثم اذكر رأيك.",task:"اختبار مصغر: 8 قراءة، 8 قواعد، 7 مفردات، 7 استماع. راجع الأخطاء بعد الحل.",check:"اذكر الفكرة الرئيسة للنص وتفصيلين يدعمانها."},
        {title:"Monthly reflection and next steps",words:"mastery (إتقان) · progress (تقدم) · strategy (استراتيجية) · consistency (استمرارية)",grammar:"حدد أكثر 3 تراكيب أتقنتها وتركيبًا يحتاج إلى مراجعة.",reading:"Progress is not always measured by a single test. Learners should consider accuracy, confidence, consistency, and their ability to use English in new situations.",listening:"I have become more confident this month. I still need to improve my grammar accuracy, so I will review my mistakes and practise speaking every week.",listeningQuestions:[{"prompt":"How does the speaker feel this month?","options":["More confident","Less confident","Uninterested"],"answer":"More confident"},{"prompt":"What will the speaker practise every week?","options":["Speaking","Drawing","Driving"],"answer":"Speaking"}],speak:"قدم تقريرًا شفهيًا عن تقدمك وأهداف الشهر القادم.",task:"أعد اختبار الأسبوع الأول وقارن الأداء، ثم اكتب خطة تحسين شخصية من 3 أهداف.",check:"ما الدليل الذي يثبت تقدمك؟ اذكر نتيجة أو مهارة أو مثالًا."}
      ]}
    ]
  },
  amer: {
    level: "A1",
    target: "تأسيس A1 بثبات ثم الانتقال إلى A2 وبناء قاعدة طويلة المدى لاختبار STEP",
    weeks: [
      {title:"الأسبوع 1: التعارف والجمل الأساسية",focus:"be, الضمائر، الأسماء، الأفعال اليومية",days:[
        {title:"Introducing yourself",speakingLines:["My name is Amer.","I am a middle school student.","I live with my family in Dammam."],words:"name (الاسم) · age (العمر) · student (طالب) · live (يسكن) · enjoy (يستمتع) · favourite (مفضّل)",grammar:"نستخدم am مع I، وare مع you/we/they، وis مع he/she/it. في التعريف بالنفس نرتب الجملة هكذا: الاسم، العمر، الصفة أو الدراسة، المدينة، ثم شيء نحبه. مثال: I am a student. I live in Dammam. I enjoy football.",reading:"Hello! My name is Adam. I am twelve years old, and I am a student. I live in Dammam with my family. My favourite subject is science. I enjoy playing football, and I like reading short stories. I study English every day because I want to speak with confidence.",listening:"Hi! My name is Adam. I am twelve years old. I am a student in middle school, and I live in Dammam. My favourite subject is science. I enjoy football, but I also like reading. I practise English for fifteen minutes every day.",speak:"قدّم نفسك في خمس جمل قصيرة: اسمك، عمرك، صفك، مدينتك، وشيء تحبه. حاول قول الجمل دون قراءة النص.",task:"اكتب خمس جمل عن نفسك. استخدم I am مرتين على الأقل، وأضف جملة تبدأ بـ I live وواحدة تبدأ بـ I enjoy أو I like. ثم اقرأ ما كتبت بصوت مسموع.",check:"Complete: My name ___ Amer. (am / is / are). ثم اختر: I ___ in Dammam. (live / lives). اشرح لماذا.",
          readingQuestions:[
            {prompt:"How old is Adam?",options:["Twelve years old","Ten years old","Fourteen years old"],answer:"Twelve years old"},
            {prompt:"Where does Adam live?",options:["In Dammam","In Riyadh","In Jeddah"],answer:"In Dammam"},
            {prompt:"What is Adam's favourite subject?",options:["Science","English","Math"],answer:"Science"},
            {prompt:"Why does Adam study English every day?",options:["He wants to speak with confidence","He wants to become a scientist","His family lives abroad"],answer:"He wants to speak with confidence"}
          ],
          listeningQuestions:[
            {prompt:"Where does the speaker live?",options:["In Dammam","In London","In Riyadh"],answer:"In Dammam"},
            {prompt:"What subject does the speaker like best?",options:["Science","Math","Art"],answer:"Science"},
            {prompt:"How long does the speaker practise English every day?",options:["Fifteen minutes","Five minutes","One hour"],answer:"Fifteen minutes"}
          ],
          reviewQuestions:[
            {prompt:"What does “favourite” mean?",options:["مفضّل","مدينة","عمر"],answer:"مفضّل"},
            {prompt:"Choose the correct sentence.",options:["I am a student.","I is a student.","I are a student."],answer:"I am a student."},
            {prompt:"Complete: She ___ twelve years old.",options:["am","is","are"],answer:"is"},
            {prompt:"Choose the correct sentence.",options:["I live in Dammam.","I lives in Dammam.","I living in Dammam."],answer:"I live in Dammam."},
            {prompt:"What is Adam's favourite subject?",options:["Science","English","Math"],answer:"Science"},
            {prompt:"What does Adam enjoy playing?",options:["Football","Tennis","Basketball"],answer:"Football"},
            {prompt:"Complete: They ___ students.",options:["is","am","are"],answer:"are"},
            {prompt:"Why does Adam practise English every day?",options:["To speak with confidence","To become a football player","To travel tomorrow"],answer:"To speak with confidence"}
          ]},
        {title:"Classroom objects and a/an",speakingLines:["This is a blue pencil.","That is an English book.","I have an orange ruler in my bag."],words:"book (كتاب) · pencil (قلم رصاص) · bag (حقيبة) · ruler (مسطرة)",grammar:"a قبل صوت ساكن وan قبل صوت متحرك: a book, an apple.",reading:"This is my classroom. I have a blue bag, a book, and an orange pencil case. The teacher has a computer.",listening:"I have a ruler and an English book. I need an eraser and a pencil.",listeningQuestions:[{"prompt":"Which two things does the speaker have?","options":["A ruler and an English book","A bag and a computer","An eraser and a pencil"],"answer":"A ruler and an English book"},{"prompt":"What does the speaker need?","options":["An eraser and a pencil","A ruler and a book","A bag and a ruler"],"answer":"An eraser and a pencil"},{"prompt":"Which item does the speaker need?","options":["An eraser","A ruler","A book"],"answer":"An eraser"}],speak:"سمِّ خمسة أشياء حولك مستخدمًا This is a أو This is an.",task:"ارسم أو اكتب 6 أشياء مع a/an.",check:"It is ___ apple. (a / an).",
          readingQuestions:[
            {prompt:"Where is the speaker?",options:["In the classroom","In the library","At home"],answer:"In the classroom"},
            {prompt:"What colour is the speaker's bag?",options:["Blue","Red","Green"],answer:"Blue"},
            {prompt:"What does the teacher have?",options:["A computer","A ruler","A football"],answer:"A computer"},
            {prompt:"What is orange?",options:["The pencil case","The school bag","The book"],answer:"The pencil case"}
          ],
          reviewQuestions:[
            {prompt:"I have ___ pencil.",options:["a","an","the"],answer:"a"},
            {prompt:"This is ___ eraser.",options:["a","an","the"],answer:"an"},
            {prompt:"Choose the correct sentence.",options:["She has an book.","She has a book.","She has a apple."],answer:"She has a book."},
            {prompt:"There is ___ orange in my bag.",options:["a","an","the"],answer:"an"},
            {prompt:"Choose the correct sentence.",options:["It is an ruler.","It is a ruler.","It is an book."],answer:"It is a ruler."},
            {prompt:"Which sentence uses a/an correctly?",options:["This is an apple.","This is a apple.","This is an pencil."],answer:"This is an apple."}
          ,{"prompt":"Choose the correct phrase.","options":["an English book","a English book","an book"],"answer":"an English book"},{"prompt":"Which word begins with a consonant sound?","options":["pencil","apple","orange"],"answer":"pencil"}]},
        {title:"Family and possessive adjectives",speakingLines:["My father is kind.","Her favourite subject is science.","Their children are students."],words:"father (أب) · mother (أم) · brother (أخ) · sister (أخت)",grammar:"نستخدم صفات الملكية قبل الاسم لتوضيح لمن ينتمي الشيء: my (لي)، your (لك)، his (له)، her (لها)، our (لنا)، their (لهم). لا نضع the أو a بين صفة الملكية والاسم: my brother وليس the my brother. مثال: Sara loves her family.",reading:"This is my family. My father is kind. My mother likes reading. I have one brother and one sister. Our home is in Dammam.",readingQuestions:[{prompt:"Who is kind?",options:["The father","The mother","The brother"],answer:"The father"},{prompt:"What does the mother like?",options:["Reading","Cooking","Football"],answer:"Reading"},{prompt:"How many brothers and sisters does the speaker have?",options:["One brother and one sister","Two brothers","Two sisters"],answer:"One brother and one sister"},{prompt:"Which word shows that the home belongs to the speaker and family?",options:["Our","Her","His"],answer:"Our"}],listening:"Her name is Sara. His name is Ali. Their children are students.",listeningQuestions:[{prompt:"What is the girl's name?",options:["Sara","Maha","Noura"],answer:"Sara"},{prompt:"What is the boy's name?",options:["Ali","Omar","Khalid"],answer:"Ali"},{prompt:"Who are the students?",options:["Their children","Their teachers","Their friends"],answer:"Their children"}],reviewQuestions:[{prompt:"Complete: I love ___ family.",options:["my","his","their"],answer:"my"},{prompt:"Ali has a sister. ___ sister is ten.",options:["His","Her","Our"],answer:"His"},{prompt:"Sara loves ___ mother.",options:["her","his","their"],answer:"her"},{prompt:"We live with ___ parents.",options:["our","their","your"],answer:"our"},{prompt:"The boys have ___ books.",options:["their","his","her"],answer:"their"},{prompt:"Choose the correct phrase.",options:["my brother","the my brother","a my brother"],answer:"my brother"},{prompt:"Ahmed is here. ___ father is a teacher.",options:["His","Her","Our"],answer:"His"},{prompt:"Which word means لنا؟",options:["our","your","their"],answer:"our"}],speak:"تحدث عن شخصين من أسرتك بجمل بسيطة.",task:"اكتب 5 جمل مستخدمًا my/his/her/our.",check:"Ali has a sister. ___ sister is ten. (His / Her)."},
        {title:"Daily routines and present simple",speakingLines:["I wake up at six o’clock.","I go to school in the morning.","I study English after lunch."],words:"wake up (يستيقظ) · go (يذهب) · study (يدرس) · sleep (ينام)",grammar:"المضارع البسيط للعادات. أضف s مع he/she/it: He plays.",reading:"I wake up at six. I go to school in the morning. I study English after lunch. I play with my friends and sleep at nine.",
          readingQuestions:[
            {prompt:"What time does the speaker wake up?",options:["At six","At seven","At nine"],answer:"At six"},
            {prompt:"When does the speaker go to school?",options:["In the morning","In the evening","At night"],answer:"In the morning"},
            {prompt:"When does the speaker study English?",options:["After lunch","Before breakfast","At midnight"],answer:"After lunch"},
            {prompt:"What does the speaker do before sleeping?",options:["Plays with friends","Goes to school","Eats breakfast"],answer:"Plays with friends"}
          ],
          reviewQuestions:[
            {prompt:"Complete: I ___ up at six.",options:["wake","wakes","waking"],answer:"wake"},
            {prompt:"Choose the correct sentence.",options:["He goes to school.","He go to school.","He going to school."],answer:"He goes to school."},
            {prompt:"Which verb means يستيقظ?",options:["wake up","sleep","study"],answer:"wake up"},
            {prompt:"Complete: She ___ English after lunch.",options:["studies","study","studying"],answer:"studies"},
            {prompt:"What time does the speaker wake up?",options:["At six","At eight","At nine"],answer:"At six"},
            {prompt:"Choose the correct sentence.",options:["They play with their friends.","They plays with their friends.","They playing with their friends."],answer:"They play with their friends."},
            {prompt:"Which word describes a daily habit?",options:["usually","yesterday","tomorrow"],answer:"usually"},
            {prompt:"Complete: Amer ___ breakfast before school.",options:["eats","eat","eating"],answer:"eats"}
          ],
          listening:"Amer gets up early. He eats breakfast and goes to school. He studies in the afternoon.",listeningQuestions:[{"prompt":"When does Amer get up?","options":["Early","Late at night","At lunchtime"],"answer":"Early"},{"prompt":"What does Amer do after breakfast?","options":["He goes to school","He plays football","He watches TV"],"answer":"He goes to school"},{"prompt":"When does Amer study?","options":["In the afternoon","Early in the morning","At midnight"],"answer":"In the afternoon"}],speak:"صف يومك باستخدام 5 أفعال.",task:"اكتب 5 جمل عن روتينك اليومي.",check:"She ___ to school every day. (go / goes)."},
        {title:"Numbers, time and days",speakingLines:["My lesson starts at four o’clock.","I do my homework at half past five.","Friday is my favourite day."],words:"Monday (الاثنين) · today (اليوم) · o'clock (تمام الساعة) · half past (والنصف)",grammar:"What time is it? It is seven o'clock. استخدم at مع الوقت.",reading:"Today is Monday. My English lesson is at four o'clock. I do my homework at five, and I play football at six.",listening:"The lesson starts at half past four. It finishes at five thirty.",listeningQuestions:[{"prompt":"When does the lesson start?","options":["At half past four","At four o'clock","At five thirty"],"answer":"At half past four"},{"prompt":"When does the lesson finish?","options":["At five thirty","At half past four","At six o'clock"],"answer":"At five thirty"},{"prompt":"What time does the lesson finish?","options":["At five thirty","At four o'clock","At six thirty"],"answer":"At five thirty"}],readingQuestions:[{"prompt":"What day is mentioned in the passage?","answer":"Monday","options":["Monday","Tuesday","Friday"]},{"prompt":"When is the English lesson?","answer":"At four o'clock","options":["At four o'clock","At five o'clock","At six o'clock"]},{"prompt":"When does the speaker do homework?","answer":"At five","options":["At five","At four","At seven"]},{"prompt":"What does the speaker do at six?","answer":"Plays football","options":["Plays football","Studies English","Goes to bed"]}],reviewQuestions:[{"prompt":"What time is 4:30?","answer":"Half past four","options":["Half past four","Quarter past four","Half past five"]},{"prompt":"Which preposition is used with clock times?","answer":"at","options":["at","in","on"]},{"prompt":"Complete: My class starts ___ seven.","answer":"at","options":["at","in","on"]},{"prompt":"Which is a day of the week?","answer":"Monday","options":["Monday","January","Summer"]},{"prompt":"What comes after Tuesday?","answer":"Wednesday","options":["Wednesday","Monday","Friday"]},{"prompt":"Choose the correct time phrase.","answer":"six o'clock","options":["six o'clock","six clock","six clocks"]},{"prompt":"How do we say 5:30?","answer":"Half past five","options":["Half past five","Half to five","Five past half"]},{"prompt":"Which sentence is correct?","answer":"My lesson is at four.","options":["My lesson is at four.","My lesson is in four.","My lesson is on four."]}],speak:"قل الوقت لثلاث ساعات مختلفة، واذكر يومك المفضل.",task:"اكتب جدولًا من 4 أنشطة مع الوقت واليوم.",check:"I go to bed ___ nine o'clock. (at / in)."},
        {title:"Likes and dislikes",speakingLines:["I enjoy reading short stories.","I don’t like noisy places.","I love playing football because it is exciting."],words:"like (يحب) · love (يعشق) · dislike (لا يحب) · because (لأن)",grammar:"I like + noun أو verb-ing: I like football / I like reading.",reading:"I like English because it is useful. I love playing football, but I don't like waking up late. My friend likes drawing.",listening:"I enjoy reading stories. I don't like noisy places because I cannot study.",listeningQuestions:[{"prompt":"What does the speaker enjoy?","options":["Reading stories","Playing noisy games","Watching films"],"answer":"Reading stories"},{"prompt":"Why doesn't the speaker like noisy places?","options":["Because they cannot study","Because they are crowded","Because they are far away"],"answer":"Because they cannot study"},{"prompt":"What kind of place helps the speaker study?","options":["A quiet place","A noisy place","A crowded street"],"answer":"A quiet place"}],readingQuestions:[{"prompt":"Why does the speaker like English?","answer":"Because it is useful","options":["Because it is useful","Because it is noisy","Because it is difficult"]},{"prompt":"What does the speaker love doing?","answer":"Playing football","options":["Playing football","Waking up late","Cooking"]},{"prompt":"What does the speaker dislike?","answer":"Waking up late","options":["Waking up late","Learning English","Playing football"]},{"prompt":"What does the speaker's friend like?","answer":"Drawing","options":["Drawing","Running","Singing"]}],reviewQuestions:[{"prompt":"Which verb form follows enjoy?","answer":"verb-ing","options":["verb-ing","to + verb","verb+s"]},{"prompt":"Choose the correct phrase.","answer":"I like reading.","options":["I like reading.","I like read.","I likes reading."]},{"prompt":"Complete: She ___ playing tennis.","answer":"likes","options":["likes","like","liking"]},{"prompt":"Choose the correct reason linker.","answer":"because","options":["because","but","or"]},{"prompt":"Which sentence is negative?","answer":"I don't like noise.","options":["I don't like noise.","I like noise.","She likes noise."]},{"prompt":"Complete: I enjoy ___ books.","answer":"reading","options":["reading","read","reads"]},{"prompt":"What does the speaker enjoy in the listening?","answer":"Reading stories","options":["Reading stories","Watching films","Playing games"]},{"prompt":"Why does the speaker avoid noisy places?","answer":"To study","options":["To study","To sleep outside","To play football"]}],speak:"قل 3 أشياء تحبها وشيئًا لا تحبه مع السبب.",task:"اكتب 5 جمل باستخدام like, love, don't like, because.",check:"I like ___ stories. (read / reading)."},
        {title:"Weekly review 1",words:"راجع كلمات الأيام 1–6",grammar:"راجع be وa/an والملكية والمضارع البسيط.",reading:"My name is Sami. I am a student. I live with my family. I go to school every day. I like English because I can use it to meet people.",listening:"Sami is a student. He lives with his family and studies English every day.",listeningQuestions:[{"prompt":"Who is Sami?","options":["A student","A teacher","A football player"],"answer":"A student"},{"prompt":"What does Sami do every day?","options":["Studies English","Visits his family","Plays tennis"],"answer":"Studies English"},{"prompt":"What is the speaker's next step?","options":["Meet the study partner","Stop learning","Change schools"],"answer":"Meet the study partner"}],speakingLines:["My name is Amer and I am a student.","I have a blue school bag and an English book.","I usually go to school in the morning."],readingQuestions:[{"prompt":"What is the main idea of the passage?","options":["Good learners improve by practising and learning from mistakes","Good learners never make mistakes","Learning only happens in one lesson"],"answer":"Good learners improve by practising and learning from mistakes"},{"prompt":"What do good learners do when they make mistakes?","options":["They notice them and try again","They stop learning","They hide their books"],"answer":"They notice them and try again"},{"prompt":"What is progress usually the result of?","options":["Small actions repeated over time","One difficult test","Buying new equipment"],"answer":"Small actions repeated over time"},{"prompt":"Which quality is shown by the learners?","options":["Persistence","Carelessness","Impatience"],"answer":"Persistence"}],reviewQuestions:[{"prompt":"Choose the correct form: I ___ a student.","options":["am","is","are"],"answer":"am"},{"prompt":"Choose the correct article: ___ English book.","options":["an","a","the"],"answer":"an"},{"prompt":"Sara loves ___ family.","options":["her","his","their"],"answer":"her"},{"prompt":"He ___ to school every day.","options":["goes","go","going"],"answer":"goes"},{"prompt":"Choose the correct sentence.","options":["I have a blue bag.","I has a blue bag.","I am have a blue bag."],"answer":"I have a blue bag."},{"prompt":"Which word gives a reason?","options":["because","but","or"],"answer":"because"},{"prompt":"What do good learners do after noticing a mistake?","options":["They try again","They stop","They forget the lesson"],"answer":"They try again"},{"prompt":"Choose the correct time phrase.","options":["at four o'clock","in four o'clock","on four o'clock"],"answer":"at four o'clock"}],speak:"قدم نفسك وروتينك في 45 ثانية.",task:"اختبار ذاتي: 10 كلمات و8 جمل قواعد وقراءة النص بصوت عالٍ.",check:"اكتب جملتين باستخدام am وis وجملتين باستخدام like."}
      ]},
      {title:"الأسبوع 2: وصف العالم من حولك",focus:"there is/are، الصفات، المكان، can",days:[
        {title:"My home: there is / there are",words:"kitchen (مطبخ) · bedroom (غرفة نوم) · garden (حديقة) · living room (غرفة جلوس)",grammar:"There is للمفرد وThere are للجمع.",reading:"My house is nice. There is a kitchen and a living room. There are three bedrooms. There is a small garden behind the house.",listening:"There is a table in the kitchen. There are two chairs next to it.",listeningQuestions:[{"prompt":"Where is the table?","options":["In the kitchen","In the bedroom","In the garden"],"answer":"In the kitchen"},{"prompt":"How many chairs are there?","options":["Two","Three","Four"],"answer":"Two"}],speak:"صف غرفتك باستخدام there is وthere are.",task:"اكتب 6 جمل تصف منزلك أو غرفتك.",check:"There ___ two windows. (is / are)."},
        {title:"Adjectives and colours",words:"big (كبير) · small (صغير) · clean (نظيف) · beautiful (جميل)",grammar:"الصفة تأتي قبل الاسم غالبًا: a big house, a blue bag.",reading:"I have a small blue bag. My school is big and clean. It has a beautiful library and a large playground.",listening:"The classroom is clean. The walls are white, and the desks are brown.",listeningQuestions:[{"prompt":"What colour are the classroom walls?","options":["White","Blue","Brown"],"answer":"White"},{"prompt":"What colour are the desks?","options":["Brown","White","Green"],"answer":"Brown"}],speak:"صف حقيبتك ومدرستك بثلاث صفات لكل واحدة.",task:"اكتب 5 أوصاف لأشياء حولك.",check:"Choose: a (red small / small red) car."},
        {title:"Places and prepositions",words:"next to (بجانب) · behind (خلف) · between (بين) · opposite (مقابل)",grammar:"استخدم in, on, under, next to, behind لوصف المكان.",reading:"The library is next to the school office. The playground is behind the classrooms. The bus stop is opposite the main gate.",listening:"The book is on the desk. The pencil is under the chair.",listeningQuestions:[{"prompt":"Where is the book?","options":["On the desk","Under the chair","In the bag"],"answer":"On the desk"},{"prompt":"Where is the pencil?","options":["Under the chair","On the desk","Behind the door"],"answer":"Under the chair"}],speak:"صف مكان ثلاثة أشياء في غرفتك.",task:"ارسم خريطة بسيطة واكتب 5 جمل عن المواقع.",check:"The bag is ___ the table. (under / between)."},
        {title:"Can and can't",words:"swim (يسبح) · draw (يرسم) · speak (يتحدث) · ride (يركب)",grammar:"can + الفعل الأساسي للقدرة: I can swim. النفي can't.",reading:"Maha can draw very well. Her brother can ride a bike, but he can't swim. They can speak Arabic and are learning English.",listening:"I can play chess, but I can't play the guitar. My sister can sing.",listeningQuestions:[{"prompt":"What can the speaker play?","options":["Chess","The guitar","The piano"],"answer":"Chess"},{"prompt":"What can the speaker's sister do?","options":["Sing","Swim","Draw"],"answer":"Sing"}],speak:"اذكر 3 أشياء تستطيع فعلها وشيئًا لا تستطيع فعله.",task:"اكتب 6 جمل باستخدام can وcan't.",check:"He can ___ football. (plays / play)."},
        {title:"Food and some/any",words:"rice (أرز) · apple (تفاحة) · water (ماء) · vegetables (خضراوات)",grammar:"some في الجمل المثبتة غالبًا، وany في السؤال والنفي.",reading:"For lunch, I eat rice and chicken. I drink water. I like apples and vegetables. I don't drink any cola during the week.",listening:"Are there any apples? Yes, there are some apples on the table.",listeningQuestions:[{"prompt":"What is on the table?","options":["Some apples","Some bananas","Some oranges"],"answer":"Some apples"},{"prompt":"Does the speaker ask about apples?","options":["Yes","No","The speaker asks about oranges"],"answer":"Yes"}],speak:"صف وجبة تحبها واسأل زميلك عن الطعام.",task:"اكتب قائمة طعام واستخدم some وany في 4 جمل.",check:"There aren't ___ bananas. (some / any)."},
        {title:"Present continuous",words:"reading (يقرأ الآن) · playing (يلعب الآن) · writing (يكتب) · listening (يستمع)",grammar:"am/is/are + verb-ing لشيء يحدث الآن.",reading:"Look at the park! A boy is riding a bike. Two girls are playing. A man is reading a book, and a dog is running.",listening:"I am doing my homework now. My brother is watching TV.",listeningQuestions:[{"prompt":"What is the speaker doing now?","options":["Doing homework","Watching TV","Playing football"],"answer":"Doing homework"},{"prompt":"What is the speaker's brother watching?","options":["TV","A film at the cinema","A football match"],"answer":"TV"}],speak:"صف ما يفعله أفراد أسرتك الآن.",task:"اكتب 5 جمل تبدأ بـI am أو He is أو They are.",check:"They ___ playing now. (is / are)."},
        {title:"Weekly review 2",words:"راجع كلمات الأماكن والطعام والقدرات",grammar:"راجع there is/are والصفات وحروف المكان وcan والمضارع المستمر.",reading:"There is a park near my home. Children can play there. Some people are walking, and others are sitting under the trees.",listening:"The park is behind the library. There are many trees, and children are playing.",listeningQuestions:[{"prompt":"Where is the park?","options":["Behind the library","Next to the school","Opposite the shop"],"answer":"Behind the library"},{"prompt":"What are the children doing?","options":["Playing","Reading","Sleeping"],"answer":"Playing"}],speak:"صف مكانًا تحبه في 45 ثانية.",task:"حل 10 أسئلة قصيرة واكتب فقرة من 5 جمل عن مكانك المفضل.",check:"اكتب مثالًا على there are ومثالًا على can ومثالًا على present continuous."}
      ]},
      {title:"الأسبوع 3: الحديث عن الماضي والخطط",focus:"الماضي البسيط، المستقبل، الأسئلة",days:[
        {title:"Past simple: was and were",words:"yesterday (أمس) · last week (الأسبوع الماضي) · happy (سعيد) · tired (متعب)",grammar:"was مع I/he/she، وwere مع you/we/they.",reading:"Yesterday was Friday. I was at home with my family. We were happy because my cousins were visiting us.",listening:"I was tired yesterday, but my friends were excited about the game.",listeningQuestions:[{"prompt":"How did the speaker feel yesterday?","options":["Tired","Bored","Angry"],"answer":"Tired"},{"prompt":"How did the speaker's friends feel?","options":["Excited","Tired","Sad"],"answer":"Excited"}],speak:"صف كيف كنت أمس وأين كنت.",task:"اكتب 5 جمل باستخدام was وwere.",check:"They ___ at school yesterday. (was / were)."},
        {title:"Past simple: regular verbs",words:"visited (زار) · watched (شاهد) · played (لعب) · cleaned (نظف)",grammar:"أضف -ed للأفعال المنتظمة في الماضي، وانتبه للنطق.",reading:"Last weekend, I visited my uncle. We watched a film, played a game, and cleaned the garden.",listening:"We played football yesterday. Then we watched a short film.",listeningQuestions:[{"prompt":"What did the speakers do?","options":["Played football","Went swimming","Visited a museum"],"answer":"Played football"},{"prompt":"What did they watch afterwards?","options":["A short film","A match","A music show"],"answer":"A short film"}],speak:"تحدث عن عطلة نهاية الأسبوع الماضية بثلاثة أفعال.",task:"اكتب 6 جمل عن أمس باستخدام أفعال منتظمة.",check:"Yesterday, I ___ my room. (clean / cleaned)."},
        {title:"Past simple: common irregular verbs",words:"went (ذهب) · ate (أكل) · saw (رأى) · bought (اشترى)",grammar:"احفظ الأفعال الشائعة غير المنتظمة: go/went, eat/ate, see/saw, buy/bought.",reading:"Last Saturday, we went to the beach. We ate sandwiches, saw a beautiful sunset, and bought ice cream.",listening:"I went to the shop and bought a notebook. Then I ate lunch at home.",listeningQuestions:[{"prompt":"Where did the speaker go?","options":["To the shop","To school","To the park"],"answer":"To the shop"},{"prompt":"What did the speaker buy?","options":["A notebook","A pencil case","A storybook"],"answer":"A notebook"}],speak:"احكِ عن رحلة قصيرة باستخدام went وate وsaw.",task:"اكتب 5 جمل بالماضي باستخدام أفعال غير منتظمة.",check:"She ___ a new book yesterday. (buy / bought)."},
        {title:"Questions with do/does/did",words:"what (ماذا) · where (أين) · when (متى) · why (لماذا)",grammar:"Do مع I/you/we/they، وdoes مع he/she، وdid للماضي؛ بعدها الفعل الأساسي.",reading:"Where do you live? I live in Dammam. What does your brother like? He likes football. What did you do yesterday? I studied English.",listening:"Did you visit your friend? Yes, I did. Does he play tennis? No, he doesn't.",listeningQuestions:[{"prompt":"Did the speaker visit a friend?","options":["Yes","No","The speaker does not say"],"answer":"Yes"},{"prompt":"Does the other person play tennis?","options":["No","Yes","Only on Fridays"],"answer":"No"}],speak:"اسأل وأجب عن 5 أسئلة عن الروتين والماضي.",task:"اكتب 6 أسئلة تبدأ بـDo/Does/Did/What/Where.",check:"___ she like English? (Do / Does)."},
        {title:"Future with going to",words:"tomorrow (غدًا) · plan (خطة) · visit (يزور) · study (يدرس)",grammar:"am/is/are going to + الفعل للتعبير عن خطة مستقبلية.",reading:"Tomorrow, I am going to study English. My family is going to visit my grandparents. We are going to have lunch together.",listening:"I'm going to play football after school. Then I'm going to do my homework.",listeningQuestions:[{"prompt":"What is the speaker going to do after school?","options":["Play football","Visit a friend","Go shopping"],"answer":"Play football"},{"prompt":"What will the speaker do after that?","options":["Do homework","Watch TV","Read a story"],"answer":"Do homework"}],speak:"اذكر ثلاث خطط للغد.",task:"اكتب 5 جمل عن خططك مستخدمًا going to.",check:"We are going to ___ our grandparents. (visit / visits)."},
        {title:"Object pronouns",words:"me (إياي) · him (إياه) · her (إياها) · them (إياهم)",grammar:"me, you, him, her, it, us, them تأتي بعد الفعل أو حرف الجر.",reading:"I have a friend called Faisal. I see him at school. He helps me with maths, and I help him with English.",listening:"My teacher knows us. We listen to her, and she helps them too.",listeningQuestions:[{"prompt":"Who does the teacher know?","options":["Us","Them only","Her family"],"answer":"Us"},{"prompt":"Who helps them?","options":["The teacher","The students","Their parents"],"answer":"The teacher"}],speak:"تحدث عن صديقك مستخدمًا him أو her أو them.",task:"استبدل الأسماء بضمائر المفعول في 6 جمل.",check:"I like Sara. I sit next to ___. (she / her)."},
        {title:"Weekly review 3",words:"راجع أفعال الماضي والأسئلة",grammar:"راجع was/were والماضي المنتظم وغير المنتظم وdo/does/did وgoing to.",reading:"Last week, I visited my cousin. Tomorrow, I am going to visit him again. We are going to play a game and study together.",listening:"Did you see your cousin? Yes, I did. Are you going to visit him tomorrow? Yes, I am.",listeningQuestions:[{"prompt":"Did the speaker see their cousin?","options":["Yes","No","Not mentioned"],"answer":"Yes"},{"prompt":"Are they going to visit the cousin tomorrow?","options":["Yes","No","Next week"],"answer":"Yes"}],speak:"قارن بين ما فعلته أمس وما ستفعله غدًا.",task:"اختبار قصير من 12 سؤالًا وفقرة من 6 جمل.",check:"اكتب سؤالًا في المضارع وسؤالًا في الماضي."}
      ]},
      {title:"الأسبوع 4: التواصل والفهم وبناء عادة التعلم",focus:"المراجعة والقراءة والاستماع والتعبير",days:[
        {title:"Daily English questions",words:"usually (عادة) · sometimes (أحيانًا) · never (أبدًا) · always (دائمًا)",grammar:"ظروف التكرار تأتي غالبًا قبل الفعل الأساسي وبعد be.",reading:"I usually walk to the bus stop. I sometimes listen to English stories. I always do my homework, and I never go to bed very late.",listening:"How often do you read? I usually read every day. Do you sometimes watch English videos? Yes, I do.",listeningQuestions:[{"prompt":"How often does the speaker usually read?","options":["Every day","Once a week","Never"],"answer":"Every day"},{"prompt":"Do they sometimes watch English videos?","options":["Yes","No","Only at school"],"answer":"Yes"}],speak:"صف عدد مرات قيامك بأربعة أنشطة.",task:"اكتب 6 جمل باستخدام always, usually, sometimes, never.",check:"I ___ play football on Fridays. (usually / am usually)."},
        {title:"Reading a short description",words:"quiet (هادئ) · friendly (ودود) · busy (مزدحم) · near (قريب)",grammar:"ابحث عن الكلمات المفتاحية والأسماء والصفات لفهم النص.",reading:"My town is busy but beautiful. There are many shops and parks. The people are friendly. My favourite place is a quiet park near my home.",listening:"The speaker likes the park because it is quiet and close to home.",listeningQuestions:[{"prompt":"What place does the speaker like?","options":["The park","The library","The sports centre"],"answer":"The park"},{"prompt":"Why does the speaker like it?","options":["It is quiet and close to home","It is very busy","It has a large shop"],"answer":"It is quiet and close to home"}],speak:"صف مدينتك أو حيّك في 5 جمل.",task:"اقرأ النص مرتين، ثم اكتب 3 معلومات صحيحة عنه.",check:"Where is the favourite place?"},
        {title:"Listening for names, numbers and places",words:"address (عنوان) · number (رقم) · station (محطة) · entrance (مدخل)",grammar:"ركز على الأرقام وأسماء الأماكن عند الاستماع، واطلب إعادة المعلومة إن لزم.",reading:"The sports centre is on King Road. It opens at 4 p.m. The entrance is beside the large supermarket.",listening:"My class starts at five fifteen. The sports centre is on King Road, next to the supermarket.",listeningQuestions:[{"prompt":"When does the class start?","options":["At five fifteen","At four thirty","At six o'clock"],"answer":"At five fifteen"},{"prompt":"Where is the sports centre?","options":["On King Road","On Green Street","Next to the school"],"answer":"On King Road"}],speak:"اقرأ معلومات المكان والوقت بوضوح ثم أعدها من الذاكرة.",task:"استخرج المكان والوقت والشارع من النص دون النظر إليه بعد الاستماع.",check:"What time does the class start?"},
        {title:"Describing people",words:"tall (طويل) · short (قصير) · kind (لطيف) · clever (ذكي)",grammar:"استخدم be + adjective: He is kind. واستخدم has got لوصف المظهر: She has got brown eyes.",reading:"My best friend is tall and friendly. He has short black hair. He is clever and funny. We play football together after school.",listening:"My sister is short. She has long hair and brown eyes. She is very kind.",listeningQuestions:[{"prompt":"How tall is the speaker's sister?","options":["She is short","She is tall","She is medium height"],"answer":"She is short"},{"prompt":"What colour are her eyes?","options":["Brown","Blue","Green"],"answer":"Brown"}],speak:"صف شخصًا تعرفه دون ذكر اسمه.",task:"اكتب 5 جمل عن شخص باستخدام is وhas got.",check:"She ___ long hair. (have got / has got)."},
        {title:"Simple instructions and sequence",words:"first (أولًا) · next (بعد ذلك) · then (ثم) · finally (أخيرًا)",grammar:"رتب التعليمات باستخدام first, next, then, finally.",reading:"How to make a sandwich: First, take two slices of bread. Next, add cheese. Then, add tomato. Finally, put the bread together.",listening:"First, wash your hands. Then, prepare the food. Finally, clean the table.",listeningQuestions:[{"prompt":"What should you do first?","options":["Wash your hands","Prepare the food","Clean the table"],"answer":"Wash your hands"},{"prompt":"What should you do finally?","options":["Clean the table","Wash your hands","Prepare the food"],"answer":"Clean the table"}],speak:"اشرح طريقة إعداد وجبة أو لعبة في أربع خطوات.",task:"اكتب 4 تعليمات مرتبة مستخدمًا كلمات التسلسل.",check:"Which word shows the last step? (First / Finally)."},
        {title:"My first English paragraph",words:"because (لأن) · and (و) · but (لكن) · also (أيضًا)",grammar:"اربط جملًا قصيرة باستخدام and, but, because.",reading:"My name is Amer. I am a student in the first intermediate grade. I live in Saudi Arabia. I like sports because they are fun, and I also enjoy learning English.",listening:"Amer is a student. He likes sports and enjoys learning English.",listeningQuestions:[{"prompt":"Who is Amer?","options":["A student","A teacher","A doctor"],"answer":"A student"},{"prompt":"What does Amer enjoy learning?","options":["English","Science","Maths"],"answer":"English"}],speak:"تحدث عن نفسك لمدة دقيقة باستخدام جمل مترابطة.",task:"اكتب فقرة من 6–8 جمل عن نفسك واهتماماتك.",check:"Join: I like English. It is useful. Use because."},
        {title:"Monthly review and next level check",words:"راجع أهم 40 كلمة تعلمتها",grammar:"راجع be، المضارع، الماضي، المستقبل، الأسئلة، المكان والضمائر.",reading:"Learning English takes time. A little practice every day can help. Read short texts, listen carefully, learn new words, and speak without fear of making mistakes.",listening:"I practise English for thirty minutes every day. I review old words and learn a few new words. I feel more confident now.",listeningQuestions:[{"prompt":"How long does the speaker practise English every day?","options":["Thirty minutes","Fifteen minutes","One hour"],"answer":"Thirty minutes"},{"prompt":"What does the speaker review?","options":["Old words","Only new grammar","Maths exercises"],"answer":"Old words"}],speak:"قدم نفسك وتحدث عن يومك وأمس وخطط الغد.",task:"اختبار ختامي: مفردات 10، قواعد 10، قراءة 5، استماع 5، وتسجيل حديث دقيقة.",check:"اكتب جملة عن اليوم، وجملة عن أمس، وجملة عن الغد."}
      ]}
    ]
  }
  ahmed: {
    "level": "B2",
    "target": "مسار B2 مستقل لمدة 28 يومًا: تطوير الدقة والطلاقة والقراءة التحليلية والاستماع والكتابة الأكاديمية والتواصل.",
    "weeks": [
      {
        "title": "الأسبوع 1: التواصل المتقدم",
        "focus": "الدقة والتراكيب المتقدمة",
        "days": [
          {
            "title": "Advanced present perfect",
            "words": "experience (خبرة) · achievement (إنجاز) · ongoing (مستمر) · evidence (دليل)",
            "grammar": "present perfect simple vs continuous",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "present perfect simple vs continuous",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "present perfect simple vs continuous",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "Maha has been researching urban gardens for three months. She has interviewed residents, compared planting methods and collected photographs. She has already published a short report, but she has not finished evaluating the results. Her work shows how a small community project can create lasting change.",
            "listening": "The speaker introduces advanced present perfect. One point highlighted is Three months. The speaker also refers to A short report. Another detail is Evaluating the results. The discussion concludes with Lasting change.",
            "speakingLines": [
              "The main issue is three months.",
              "One important point is a short report.",
              "I would argue that evaluating the results."
            ],
            "speak": "ناقش موضوع \"Advanced present perfect\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Advanced present perfect\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: present perfect simple vs continuous.",
            "readingQuestions": [
              {
                "prompt": "How long has Maha been researching?",
                "options": [
                  "Three months",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Three months"
              },
              {
                "prompt": "What has she already published?",
                "options": [
                  "A short report",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "A short report"
              },
              {
                "prompt": "What has she not finished?",
                "options": [
                  "Evaluating the results",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Evaluating the results"
              },
              {
                "prompt": "What can the project create?",
                "options": [
                  "Lasting change",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Lasting change"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Advanced present perfect",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Advanced present perfect"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Three months",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Three months"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Evaluating the results",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Evaluating the results"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "How long has Maha been researching?",
                "options": [
                  "Three months",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Three months"
              },
              {
                "prompt": "What has she already published?",
                "options": [
                  "A short report",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "A short report"
              },
              {
                "prompt": "What has she not finished?",
                "options": [
                  "Evaluating the results",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Evaluating the results"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Advanced present perfect",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Advanced present perfect"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Three months",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Three months"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "present perfect simple vs continuous",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "present perfect simple vs continuous",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Narrative tenses",
            "words": "incident (حادثة) · witness (شاهد) · sequence (تسلسل) · unexpected (غير متوقع)",
            "grammar": "past simple, past continuous and past perfect",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "past simple, past continuous and past perfect",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "past simple, past continuous and past perfect",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "When the museum guide arrived, the visitors had already gathered in the entrance hall. A technician was checking the sound system when the lights suddenly went out. Nobody panicked because the staff had prepared an emergency plan.",
            "listening": "The speaker introduces narrative tenses. One point highlighted is In the entrance hall. The speaker also refers to The sound system. Another detail is They went out. The discussion concludes with The staff had prepared a plan.",
            "speakingLines": [
              "The main issue is in the entrance hall.",
              "One important point is the sound system.",
              "I would argue that they went out."
            ],
            "speak": "ناقش موضوع \"Narrative tenses\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Narrative tenses\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: past simple, past continuous and past perfect.",
            "readingQuestions": [
              {
                "prompt": "Where had the visitors gathered?",
                "options": [
                  "In the entrance hall",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "In the entrance hall"
              },
              {
                "prompt": "What was the technician checking?",
                "options": [
                  "The sound system",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The sound system"
              },
              {
                "prompt": "What happened to the lights?",
                "options": [
                  "They went out",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "They went out"
              },
              {
                "prompt": "Why did nobody panic?",
                "options": [
                  "The staff had prepared a plan",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "The staff had prepared a plan"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Narrative tenses",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Narrative tenses"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "In the entrance hall",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "In the entrance hall"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "They went out",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "They went out"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "Where had the visitors gathered?",
                "options": [
                  "In the entrance hall",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "In the entrance hall"
              },
              {
                "prompt": "What was the technician checking?",
                "options": [
                  "The sound system",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The sound system"
              },
              {
                "prompt": "What happened to the lights?",
                "options": [
                  "They went out",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "They went out"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Narrative tenses",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Narrative tenses"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "In the entrance hall",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "In the entrance hall"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "past simple, past continuous and past perfect",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "past simple, past continuous and past perfect",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Future probability and plans",
            "words": "forecast (توقع) · deadline (موعد نهائي) · arrangement (ترتيب) · possibility (احتمال)",
            "grammar": "will, going to, present continuous and future continuous",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "will, going to, present continuous and future continuous",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "will, going to, present continuous and future continuous",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The research team is meeting the director on Tuesday. They are going to present their findings, and they expect the new system will reduce waiting times. By the end of the month, they will have completed the first stage.",
            "listening": "The speaker introduces future probability and plans. One point highlighted is On Tuesday. The speaker also refers to Their findings. Another detail is Waiting times. The discussion concludes with The first stage.",
            "speakingLines": [
              "The main issue is on tuesday.",
              "One important point is their findings.",
              "I would argue that waiting times."
            ],
            "speak": "ناقش موضوع \"Future probability and plans\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Future probability and plans\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: will, going to, present continuous and future continuous.",
            "readingQuestions": [
              {
                "prompt": "When is the team meeting the director?",
                "options": [
                  "On Tuesday",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "On Tuesday"
              },
              {
                "prompt": "What are they going to present?",
                "options": [
                  "Their findings",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Their findings"
              },
              {
                "prompt": "What may the new system reduce?",
                "options": [
                  "Waiting times",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Waiting times"
              },
              {
                "prompt": "What will they have completed by month end?",
                "options": [
                  "The first stage",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "The first stage"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Future probability and plans",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Future probability and plans"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "On Tuesday",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "On Tuesday"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Waiting times",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Waiting times"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "When is the team meeting the director?",
                "options": [
                  "On Tuesday",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "On Tuesday"
              },
              {
                "prompt": "What are they going to present?",
                "options": [
                  "Their findings",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Their findings"
              },
              {
                "prompt": "What may the new system reduce?",
                "options": [
                  "Waiting times",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Waiting times"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Future probability and plans",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Future probability and plans"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "On Tuesday",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "On Tuesday"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "will, going to, present continuous and future continuous",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "will, going to, present continuous and future continuous",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Conditionals review",
            "words": "consequence (نتيجة) · alternative (بديل) · regret (ندم) · outcome (حصيلة)",
            "grammar": "zero, first, second and third conditionals",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "zero, first, second and third conditionals",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "zero, first, second and third conditionals",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "A school introduced a recycling programme after students suggested ways to reduce waste. If everyone separates materials correctly, the school will send less rubbish to landfill. If the building had more space, it would include a larger sorting area.",
            "listening": "The speaker introduces conditionals review. One point highlighted is Students suggested ways to reduce waste. The speaker also refers to Less rubbish goes to landfill. Another detail is A larger sorting area. The discussion concludes with Regular participation.",
            "speakingLines": [
              "The main issue is students suggested ways to reduce waste.",
              "One important point is less rubbish goes to landfill.",
              "I would argue that a larger sorting area."
            ],
            "speak": "ناقش موضوع \"Conditionals review\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Conditionals review\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: zero, first, second and third conditionals.",
            "readingQuestions": [
              {
                "prompt": "Why did the school introduce the programme?",
                "options": [
                  "Students suggested ways to reduce waste",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Students suggested ways to reduce waste"
              },
              {
                "prompt": "What happens if everyone separates materials?",
                "options": [
                  "Less rubbish goes to landfill",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Less rubbish goes to landfill"
              },
              {
                "prompt": "What would the building include with more space?",
                "options": [
                  "A larger sorting area",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "A larger sorting area"
              },
              {
                "prompt": "What makes the programme more effective?",
                "options": [
                  "Regular participation",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Regular participation"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Conditionals review",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Conditionals review"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Students suggested ways to reduce waste",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Students suggested ways to reduce waste"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "A larger sorting area",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "A larger sorting area"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "Why did the school introduce the programme?",
                "options": [
                  "Students suggested ways to reduce waste",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Students suggested ways to reduce waste"
              },
              {
                "prompt": "What happens if everyone separates materials?",
                "options": [
                  "Less rubbish goes to landfill",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Less rubbish goes to landfill"
              },
              {
                "prompt": "What would the building include with more space?",
                "options": [
                  "A larger sorting area",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "A larger sorting area"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Conditionals review",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Conditionals review"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Students suggested ways to reduce waste",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Students suggested ways to reduce waste"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "zero, first, second and third conditionals",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "zero, first, second and third conditionals",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Modals of deduction",
            "words": "deduction (استنتاج) · clue (قرينة) · likely (مرجح) · unlikely (مستبعد)",
            "grammar": "must, might, could and can't for deduction",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "must, might, could and can't for deduction",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "must, might, could and can't for deduction",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The office is empty, but the lights are on and a laptop is still running. The manager must have left in a hurry. She might have gone to the meeting room, although she can't be far away because her phone is on the desk.",
            "listening": "The speaker introduces modals of deduction. One point highlighted is The laptop is still running and the office is empty. The speaker also refers to The meeting room. Another detail is Her phone is on the desk. The discussion concludes with An exam or workshop.",
            "speakingLines": [
              "The main issue is the laptop is still running and the office is empty.",
              "One important point is the meeting room.",
              "I would argue that her phone is on the desk."
            ],
            "speak": "ناقش موضوع \"Modals of deduction\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Modals of deduction\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: must, might, could and can't for deduction.",
            "readingQuestions": [
              {
                "prompt": "Why does the manager probably leave quickly?",
                "options": [
                  "The laptop is still running and the office is empty",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The laptop is still running and the office is empty"
              },
              {
                "prompt": "Where might she have gone?",
                "options": [
                  "The meeting room",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The meeting room"
              },
              {
                "prompt": "Why can't she be far away?",
                "options": [
                  "Her phone is on the desk",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Her phone is on the desk"
              },
              {
                "prompt": "What is one possible reason the library is quiet?",
                "options": [
                  "An exam or workshop",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "An exam or workshop"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Modals of deduction",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Modals of deduction"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The laptop is still running and the office is empty",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The laptop is still running and the office is empty"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Her phone is on the desk",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Her phone is on the desk"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "Why does the manager probably leave quickly?",
                "options": [
                  "The laptop is still running and the office is empty",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The laptop is still running and the office is empty"
              },
              {
                "prompt": "Where might she have gone?",
                "options": [
                  "The meeting room",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The meeting room"
              },
              {
                "prompt": "Why can't she be far away?",
                "options": [
                  "Her phone is on the desk",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Her phone is on the desk"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Modals of deduction",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Modals of deduction"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The laptop is still running and the office is empty",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The laptop is still running and the office is empty"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "must, might, could and can't for deduction",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "must, might, could and can't for deduction",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Passive reporting structures",
            "words": "reputation (سمعة) · claim (ادعاء) · source (مصدر) · evidence (أدلة)",
            "grammar": "It is said that / is believed to / is expected to",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "It is said that / is believed to / is expected to",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "It is said that / is believed to / is expected to",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The coastal town is known for its traditional markets. It is believed that the first market opened more than a century ago. Today, local products are sold to visitors, and the old buildings are being restored by the municipality.",
            "listening": "The speaker introduces passive reporting structures. One point highlighted is Its traditional markets. The speaker also refers to More than a century ago. Another detail is The old buildings. The discussion concludes with Next spring.",
            "speakingLines": [
              "The main issue is its traditional markets.",
              "One important point is more than a century ago.",
              "I would argue that the old buildings."
            ],
            "speak": "ناقش موضوع \"Passive reporting structures\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Passive reporting structures\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: It is said that / is believed to / is expected to.",
            "readingQuestions": [
              {
                "prompt": "What is the town known for?",
                "options": [
                  "Its traditional markets",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Its traditional markets"
              },
              {
                "prompt": "When is the first market believed to have opened?",
                "options": [
                  "More than a century ago",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "More than a century ago"
              },
              {
                "prompt": "What is being restored?",
                "options": [
                  "The old buildings",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The old buildings"
              },
              {
                "prompt": "When is the bridge expected to open?",
                "options": [
                  "Next spring",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Next spring"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Passive reporting structures",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Passive reporting structures"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Its traditional markets",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Its traditional markets"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "The old buildings",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "The old buildings"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What is the town known for?",
                "options": [
                  "Its traditional markets",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Its traditional markets"
              },
              {
                "prompt": "When is the first market believed to have opened?",
                "options": [
                  "More than a century ago",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "More than a century ago"
              },
              {
                "prompt": "What is being restored?",
                "options": [
                  "The old buildings",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The old buildings"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Passive reporting structures",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Passive reporting structures"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Its traditional markets",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Its traditional markets"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "It is said that / is believed to / is expected to",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "It is said that / is believed to / is expected to",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Relative clauses",
            "words": "feature (ميزة) · resident (مقيم) · facility (مرفق) · accessible (سهل الوصول)",
            "grammar": "defining and non-defining relative clauses",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "defining and non-defining relative clauses",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "defining and non-defining relative clauses",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The community centre, which opened last year, offers free classes for residents who want to develop practical skills. The building has a room whose equipment can be used for digital training, and there is a quiet area where learners can read.",
            "listening": "The speaker introduces relative clauses. One point highlighted is Last year. The speaker also refers to Residents who want practical skills. Another detail is The room's equipment. The discussion concludes with Ramps.",
            "speakingLines": [
              "The main issue is last year.",
              "One important point is residents who want practical skills.",
              "I would argue that the room's equipment."
            ],
            "speak": "ناقش موضوع \"Relative clauses\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Relative clauses\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: defining and non-defining relative clauses.",
            "readingQuestions": [
              {
                "prompt": "When did the centre open?",
                "options": [
                  "Last year",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Last year"
              },
              {
                "prompt": "Who can attend the classes?",
                "options": [
                  "Residents who want practical skills",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Residents who want practical skills"
              },
              {
                "prompt": "What can be used for digital training?",
                "options": [
                  "The room's equipment",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The room's equipment"
              },
              {
                "prompt": "What makes the entrance accessible?",
                "options": [
                  "Ramps",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Ramps"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Relative clauses",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Relative clauses"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Last year",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Last year"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "The room's equipment",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "The room's equipment"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "When did the centre open?",
                "options": [
                  "Last year",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Last year"
              },
              {
                "prompt": "Who can attend the classes?",
                "options": [
                  "Residents who want practical skills",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Residents who want practical skills"
              },
              {
                "prompt": "What can be used for digital training?",
                "options": [
                  "The room's equipment",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The room's equipment"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Relative clauses",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Relative clauses"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Last year",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Last year"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "defining and non-defining relative clauses",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "defining and non-defining relative clauses",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          }
        ]
      },
      {
        "title": "الأسبوع 2: التفكير والتحليل",
        "focus": "التحليل والاستدلال وفهم النصوص",
        "days": [
          {
            "title": "Gerunds and infinitives",
            "words": "commitment (التزام) · attempt (محاولة) · consider (يفكر في) · recommend (يوصي)",
            "grammar": "verb patterns with -ing and to-infinitive",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "verb patterns with -ing and to-infinitive",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "verb patterns with -ing and to-infinitive",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The volunteers considered organising a weekend event, but they decided to postpone it until the weather improved. They recommended inviting local artists and agreed to prepare a simple schedule. Nobody wanted to risk disappointing visitors.",
            "listening": "The speaker introduces gerunds and infinitives. One point highlighted is A weekend event. The speaker also refers to Until the weather improved. Another detail is Local artists. The discussion concludes with Practise with a partner.",
            "speakingLines": [
              "The main issue is a weekend event.",
              "One important point is until the weather improved.",
              "I would argue that local artists."
            ],
            "speak": "ناقش موضوع \"Gerunds and infinitives\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Gerunds and infinitives\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: verb patterns with -ing and to-infinitive.",
            "readingQuestions": [
              {
                "prompt": "What did the volunteers consider organising?",
                "options": [
                  "A weekend event",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "A weekend event"
              },
              {
                "prompt": "Why did they postpone it?",
                "options": [
                  "Until the weather improved",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Until the weather improved"
              },
              {
                "prompt": "What did they recommend inviting?",
                "options": [
                  "Local artists",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Local artists"
              },
              {
                "prompt": "What did the speaker decide to do?",
                "options": [
                  "Practise with a partner",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Practise with a partner"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Gerunds and infinitives",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Gerunds and infinitives"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "A weekend event",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "A weekend event"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Local artists",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Local artists"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What did the volunteers consider organising?",
                "options": [
                  "A weekend event",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "A weekend event"
              },
              {
                "prompt": "Why did they postpone it?",
                "options": [
                  "Until the weather improved",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Until the weather improved"
              },
              {
                "prompt": "What did they recommend inviting?",
                "options": [
                  "Local artists",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Local artists"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Gerunds and infinitives",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Gerunds and infinitives"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "A weekend event",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "A weekend event"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "verb patterns with -ing and to-infinitive",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "verb patterns with -ing and to-infinitive",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Articles and advanced quantifiers",
            "words": "quantity (كمية) · proportion (نسبة) · resource (مورد) · sufficient (كافٍ)",
            "grammar": "articles, few/a few, little/a little, amount/number",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "articles, few/a few, little/a little, amount/number",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "articles, few/a few, little/a little, amount/number",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The report found that a few neighbourhoods have excellent public transport, while very few have reliable evening services. There is little information about weekend demand, but a small amount of new data has helped planners make a more accurate estimate.",
            "listening": "The speaker introduces articles and advanced quantifiers. One point highlighted is A few neighbourhoods. The speaker also refers to Evening services. Another detail is Weekend demand. The discussion concludes with A small amount of new data.",
            "speakingLines": [
              "The main issue is a few neighbourhoods.",
              "One important point is evening services.",
              "I would argue that weekend demand."
            ],
            "speak": "ناقش موضوع \"Articles and advanced quantifiers\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Articles and advanced quantifiers\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: articles, few/a few, little/a little, amount/number.",
            "readingQuestions": [
              {
                "prompt": "Which neighbourhoods have excellent transport?",
                "options": [
                  "A few neighbourhoods",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "A few neighbourhoods"
              },
              {
                "prompt": "What service is unreliable in many areas?",
                "options": [
                  "Evening services",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Evening services"
              },
              {
                "prompt": "What is there little information about?",
                "options": [
                  "Weekend demand",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Weekend demand"
              },
              {
                "prompt": "What has helped planners?",
                "options": [
                  "A small amount of new data",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "A small amount of new data"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Articles and advanced quantifiers",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Articles and advanced quantifiers"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "A few neighbourhoods",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "A few neighbourhoods"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Weekend demand",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Weekend demand"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "Which neighbourhoods have excellent transport?",
                "options": [
                  "A few neighbourhoods",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "A few neighbourhoods"
              },
              {
                "prompt": "What service is unreliable in many areas?",
                "options": [
                  "Evening services",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Evening services"
              },
              {
                "prompt": "What is there little information about?",
                "options": [
                  "Weekend demand",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Weekend demand"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Articles and advanced quantifiers",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Articles and advanced quantifiers"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "A few neighbourhoods",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "A few neighbourhoods"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "articles, few/a few, little/a little, amount/number",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "articles, few/a few, little/a little, amount/number",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Cleft sentences and emphasis",
            "words": "emphasis (توكيد) · priority (أولوية) · contribution (مساهمة) · central (محوري)",
            "grammar": "What-clause and It-cleft for emphasis",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "What-clause and It-cleft for emphasis",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "What-clause and It-cleft for emphasis",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The team reviewed the project after receiving mixed feedback. What mattered most was the quality of communication, not the number of meetings. It was the clear timetable that helped everyone understand their responsibilities.",
            "listening": "The speaker introduces cleft sentences and emphasis. One point highlighted is The quality of communication. The speaker also refers to The number of meetings. Another detail is The clear timetable. The discussion concludes with The speaker's colleague.",
            "speakingLines": [
              "The main issue is the quality of communication.",
              "One important point is the number of meetings.",
              "I would argue that the clear timetable."
            ],
            "speak": "ناقش موضوع \"Cleft sentences and emphasis\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Cleft sentences and emphasis\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: What-clause and It-cleft for emphasis.",
            "readingQuestions": [
              {
                "prompt": "What mattered most to the team?",
                "options": [
                  "The quality of communication",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The quality of communication"
              },
              {
                "prompt": "What did not matter most?",
                "options": [
                  "The number of meetings",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The number of meetings"
              },
              {
                "prompt": "What helped everyone understand responsibilities?",
                "options": [
                  "The clear timetable",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The clear timetable"
              },
              {
                "prompt": "Who suggested a simpler method?",
                "options": [
                  "The speaker's colleague",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "The speaker's colleague"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Cleft sentences and emphasis",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Cleft sentences and emphasis"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The quality of communication",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The quality of communication"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "The clear timetable",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "The clear timetable"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What mattered most to the team?",
                "options": [
                  "The quality of communication",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The quality of communication"
              },
              {
                "prompt": "What did not matter most?",
                "options": [
                  "The number of meetings",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The number of meetings"
              },
              {
                "prompt": "What helped everyone understand responsibilities?",
                "options": [
                  "The clear timetable",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The clear timetable"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Cleft sentences and emphasis",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Cleft sentences and emphasis"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The quality of communication",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The quality of communication"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "What-clause and It-cleft for emphasis",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "What-clause and It-cleft for emphasis",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Reported speech and reporting verbs",
            "words": "account (رواية) · confirm (يؤكد) · deny (ينفي) · recommend (يوصي)",
            "grammar": "reported statements, questions and reporting verbs",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "reported statements, questions and reporting verbs",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "reported statements, questions and reporting verbs",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The spokesperson confirmed that the service would resume on Monday. She explained that engineers had identified the fault and denied that customer data had been affected. The company advised users to update the application.",
            "listening": "The speaker introduces reported speech and reporting verbs. One point highlighted is On Monday. The speaker also refers to The fault. Another detail is That customer data had been affected. The discussion concludes with Submit the assignment by Thursday.",
            "speakingLines": [
              "The main issue is on monday.",
              "One important point is the fault.",
              "I would argue that that customer data had been affected."
            ],
            "speak": "ناقش موضوع \"Reported speech and reporting verbs\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Reported speech and reporting verbs\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: reported statements, questions and reporting verbs.",
            "readingQuestions": [
              {
                "prompt": "When would the service resume?",
                "options": [
                  "On Monday",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "On Monday"
              },
              {
                "prompt": "What had engineers identified?",
                "options": [
                  "The fault",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The fault"
              },
              {
                "prompt": "What did the spokesperson deny?",
                "options": [
                  "That customer data had been affected",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "That customer data had been affected"
              },
              {
                "prompt": "What did the teacher remind students to do?",
                "options": [
                  "Submit the assignment by Thursday",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Submit the assignment by Thursday"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Reported speech and reporting verbs",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Reported speech and reporting verbs"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "On Monday",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "On Monday"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "That customer data had been affected",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "That customer data had been affected"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "When would the service resume?",
                "options": [
                  "On Monday",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "On Monday"
              },
              {
                "prompt": "What had engineers identified?",
                "options": [
                  "The fault",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The fault"
              },
              {
                "prompt": "What did the spokesperson deny?",
                "options": [
                  "That customer data had been affected",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "That customer data had been affected"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Reported speech and reporting verbs",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Reported speech and reporting verbs"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "On Monday",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "On Monday"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "reported statements, questions and reporting verbs",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "reported statements, questions and reporting verbs",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Linking and concession",
            "words": "contrast (تباين) · concession (تسليم) · whereas (بينما) · nevertheless (مع ذلك)",
            "grammar": "although, despite, whereas, nevertheless",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "although, despite, whereas, nevertheless",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "although, despite, whereas, nevertheless",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The first proposal was inexpensive, whereas the second offered greater flexibility. Although the cheaper option seemed attractive, it required frequent maintenance. Despite the higher initial cost, the second proposal may save money in the long term.",
            "listening": "The speaker introduces linking and concession. One point highlighted is The first proposal. The speaker also refers to Greater flexibility. Another detail is It needs less frequent maintenance. The discussion concludes with Workplaces are not easily accessible by bus.",
            "speakingLines": [
              "The main issue is the first proposal.",
              "One important point is greater flexibility.",
              "I would argue that it needs less frequent maintenance."
            ],
            "speak": "ناقش موضوع \"Linking and concession\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Linking and concession\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: although, despite, whereas, nevertheless.",
            "readingQuestions": [
              {
                "prompt": "Which proposal was less expensive?",
                "options": [
                  "The first proposal",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The first proposal"
              },
              {
                "prompt": "What did the second proposal offer?",
                "options": [
                  "Greater flexibility",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Greater flexibility"
              },
              {
                "prompt": "Why might the second proposal save money?",
                "options": [
                  "It needs less frequent maintenance",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "It needs less frequent maintenance"
              },
              {
                "prompt": "Why do some residents prefer cars?",
                "options": [
                  "Workplaces are not easily accessible by bus",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Workplaces are not easily accessible by bus"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Linking and concession",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Linking and concession"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The first proposal",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The first proposal"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "It needs less frequent maintenance",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "It needs less frequent maintenance"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "Which proposal was less expensive?",
                "options": [
                  "The first proposal",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The first proposal"
              },
              {
                "prompt": "What did the second proposal offer?",
                "options": [
                  "Greater flexibility",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Greater flexibility"
              },
              {
                "prompt": "Why might the second proposal save money?",
                "options": [
                  "It needs less frequent maintenance",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "It needs less frequent maintenance"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Linking and concession",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Linking and concession"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The first proposal",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The first proposal"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "although, despite, whereas, nevertheless",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "although, despite, whereas, nevertheless",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Phrasal verbs in context",
            "words": "investigate (يحقق) · postpone (يؤجل) · discover (يكتشف) · implement (ينفذ)",
            "grammar": "separable and inseparable phrasal verbs",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "separable and inseparable phrasal verbs",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "separable and inseparable phrasal verbs",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The researchers carried out a survey to find out why residents were using the park less often. They came across several safety concerns and decided not to put off the improvements. The council will look into the suggestions next week.",
            "listening": "The speaker introduces phrasal verbs in context. One point highlighted is To find out why park use had fallen. The speaker also refers to Safety concerns. Another detail is The improvements. The discussion concludes with Next week.",
            "speakingLines": [
              "The main issue is to find out why park use had fallen.",
              "One important point is safety concerns.",
              "I would argue that the improvements."
            ],
            "speak": "ناقش موضوع \"Phrasal verbs in context\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Phrasal verbs in context\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: separable and inseparable phrasal verbs.",
            "readingQuestions": [
              {
                "prompt": "Why did researchers carry out a survey?",
                "options": [
                  "To find out why park use had fallen",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "To find out why park use had fallen"
              },
              {
                "prompt": "What concerns did they discover?",
                "options": [
                  "Safety concerns",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Safety concerns"
              },
              {
                "prompt": "What did they decide not to postpone?",
                "options": [
                  "The improvements",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The improvements"
              },
              {
                "prompt": "When will the council examine suggestions?",
                "options": [
                  "Next week",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Next week"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Phrasal verbs in context",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Phrasal verbs in context"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "To find out why park use had fallen",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "To find out why park use had fallen"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "The improvements",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "The improvements"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "Why did researchers carry out a survey?",
                "options": [
                  "To find out why park use had fallen",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "To find out why park use had fallen"
              },
              {
                "prompt": "What concerns did they discover?",
                "options": [
                  "Safety concerns",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Safety concerns"
              },
              {
                "prompt": "What did they decide not to postpone?",
                "options": [
                  "The improvements",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The improvements"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Phrasal verbs in context",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Phrasal verbs in context"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "To find out why park use had fallen",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "To find out why park use had fallen"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "separable and inseparable phrasal verbs",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "separable and inseparable phrasal verbs",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Collocations and word formation",
            "words": "accurate (دقيق) · accuracy (دقة) · significant (ملحوظ) · evaluate (يقيّم)",
            "grammar": "common academic collocations and prefixes/suffixes",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "common academic collocations and prefixes/suffixes",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "common academic collocations and prefixes/suffixes",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The committee evaluated the proposal using clear criteria. It found a significant improvement in accuracy after the team introduced a new checking process. The final decision was based on reliable evidence rather than personal preference.",
            "listening": "The speaker introduces collocations and word formation. One point highlighted is The proposal. The speaker also refers to Accuracy. Another detail is Reliable evidence. The discussion concludes with Their claims.",
            "speakingLines": [
              "The main issue is the proposal.",
              "One important point is accuracy.",
              "I would argue that reliable evidence."
            ],
            "speak": "ناقش موضوع \"Collocations and word formation\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Collocations and word formation\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: common academic collocations and prefixes/suffixes.",
            "readingQuestions": [
              {
                "prompt": "What did the committee evaluate?",
                "options": [
                  "The proposal",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The proposal"
              },
              {
                "prompt": "What improved significantly?",
                "options": [
                  "Accuracy",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Accuracy"
              },
              {
                "prompt": "What was the decision based on?",
                "options": [
                  "Reliable evidence",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Reliable evidence"
              },
              {
                "prompt": "What should speakers support with examples?",
                "options": [
                  "Their claims",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Their claims"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Collocations and word formation",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Collocations and word formation"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The proposal",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The proposal"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Reliable evidence",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Reliable evidence"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What did the committee evaluate?",
                "options": [
                  "The proposal",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The proposal"
              },
              {
                "prompt": "What improved significantly?",
                "options": [
                  "Accuracy",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Accuracy"
              },
              {
                "prompt": "What was the decision based on?",
                "options": [
                  "Reliable evidence",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Reliable evidence"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Collocations and word formation",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Collocations and word formation"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The proposal",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The proposal"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "common academic collocations and prefixes/suffixes",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "common academic collocations and prefixes/suffixes",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          }
        ]
      },
      {
        "title": "الأسبوع 3: الطلاقة والإقناع",
        "focus": "التواصل والإقناع والتعبير المنظم",
        "days": [
          {
            "title": "Academic reading: argument and evidence",
            "words": "argument (حجة) · counterargument (حجة مضادة) · reliable (موثوق) · source (مصدر)",
            "grammar": "distinguishing claims, reasons and evidence",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "distinguishing claims, reasons and evidence",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "distinguishing claims, reasons and evidence",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "Some people argue that remote work increases productivity because employees avoid commuting. However, this claim depends on the type of job and the quality of communication. A recent survey supports the view that flexibility helps many workers, but it also reports difficulties for new employees who need guidance.",
            "listening": "The speaker introduces academic reading: argument and evidence. One point highlighted is It can increase productivity. The speaker also refers to Employees avoid commuting. Another detail is Difficulties for new employees. The discussion concludes with Teamwork.",
            "speakingLines": [
              "The main issue is it can increase productivity.",
              "One important point is employees avoid commuting.",
              "I would argue that difficulties for new employees."
            ],
            "speak": "ناقش موضوع \"Academic reading: argument and evidence\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Academic reading: argument and evidence\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: distinguishing claims, reasons and evidence.",
            "readingQuestions": [
              {
                "prompt": "What is the main claim about remote work?",
                "options": [
                  "It can increase productivity",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "It can increase productivity"
              },
              {
                "prompt": "What reason is given?",
                "options": [
                  "Employees avoid commuting",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Employees avoid commuting"
              },
              {
                "prompt": "What does the survey also report?",
                "options": [
                  "Difficulties for new employees",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Difficulties for new employees"
              },
              {
                "prompt": "What can become harder without regular contact?",
                "options": [
                  "Teamwork",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Teamwork"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Academic reading: argument and evidence",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Academic reading: argument and evidence"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "It can increase productivity",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "It can increase productivity"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Difficulties for new employees",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Difficulties for new employees"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What is the main claim about remote work?",
                "options": [
                  "It can increase productivity",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "It can increase productivity"
              },
              {
                "prompt": "What reason is given?",
                "options": [
                  "Employees avoid commuting",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Employees avoid commuting"
              },
              {
                "prompt": "What does the survey also report?",
                "options": [
                  "Difficulties for new employees",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Difficulties for new employees"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Academic reading: argument and evidence",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Academic reading: argument and evidence"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "It can increase productivity",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "It can increase productivity"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "distinguishing claims, reasons and evidence",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "distinguishing claims, reasons and evidence",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Listening for attitude and implication",
            "words": "attitude (موقف) · implication (دلالة) · hesitant (متردد) · enthusiastic (متحمس)",
            "grammar": "inference, tone and speaker attitude",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "inference, tone and speaker attitude",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "inference, tone and speaker attitude",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "During the meeting, Lina praised the design but sounded hesitant about the delivery date. She implied that the team needed more time, although she did not directly request an extension. Her colleague understood the concern and suggested reviewing the schedule.",
            "listening": "The speaker introduces listening for attitude and implication. One point highlighted is The design. The speaker also refers to The delivery date. Another detail is The team needed more time. The discussion concludes with Reviewing the schedule.",
            "speakingLines": [
              "The main issue is the design.",
              "One important point is the delivery date.",
              "I would argue that the team needed more time."
            ],
            "speak": "ناقش موضوع \"Listening for attitude and implication\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Listening for attitude and implication\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: inference, tone and speaker attitude.",
            "readingQuestions": [
              {
                "prompt": "What did Lina praise?",
                "options": [
                  "The design",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The design"
              },
              {
                "prompt": "What made her hesitant?",
                "options": [
                  "The delivery date",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The delivery date"
              },
              {
                "prompt": "What did she imply?",
                "options": [
                  "The team needed more time",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The team needed more time"
              },
              {
                "prompt": "What did her colleague suggest?",
                "options": [
                  "Reviewing the schedule",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Reviewing the schedule"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Listening for attitude and implication",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Listening for attitude and implication"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The design",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The design"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "The team needed more time",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "The team needed more time"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What did Lina praise?",
                "options": [
                  "The design",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The design"
              },
              {
                "prompt": "What made her hesitant?",
                "options": [
                  "The delivery date",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The delivery date"
              },
              {
                "prompt": "What did she imply?",
                "options": [
                  "The team needed more time",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The team needed more time"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Listening for attitude and implication",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Listening for attitude and implication"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The design",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The design"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "inference, tone and speaker attitude",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "inference, tone and speaker attitude",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "The passive and causative",
            "words": "maintenance (صيانة) · service (خدمة) · technician (فني) · inspection (فحص)",
            "grammar": "have/get something done",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "have/get something done",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "have/get something done",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The school had its computers upgraded during the holiday. Several devices were repaired by a specialist, and the network is being tested before students return. The administration will have the security system inspected next month.",
            "listening": "The speaker introduces the passive and causative. One point highlighted is Its computers. The speaker also refers to A specialist. Another detail is The network. The discussion concludes with Next month.",
            "speakingLines": [
              "The main issue is its computers.",
              "One important point is a specialist.",
              "I would argue that the network."
            ],
            "speak": "ناقش موضوع \"The passive and causative\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"The passive and causative\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: have/get something done.",
            "readingQuestions": [
              {
                "prompt": "What did the school have upgraded?",
                "options": [
                  "Its computers",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Its computers"
              },
              {
                "prompt": "Who repaired several devices?",
                "options": [
                  "A specialist",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "A specialist"
              },
              {
                "prompt": "What is being tested?",
                "options": [
                  "The network",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The network"
              },
              {
                "prompt": "When will the security system be inspected?",
                "options": [
                  "Next month",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Next month"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "The passive and causative",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "The passive and causative"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Its computers",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Its computers"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "The network",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "The network"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What did the school have upgraded?",
                "options": [
                  "Its computers",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Its computers"
              },
              {
                "prompt": "Who repaired several devices?",
                "options": [
                  "A specialist",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "A specialist"
              },
              {
                "prompt": "What is being tested?",
                "options": [
                  "The network",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The network"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "The passive and causative",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "The passive and causative"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Its computers",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Its computers"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "have/get something done",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "have/get something done",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Advanced modal perfects",
            "words": "responsibility (مسؤولية) · criticism (انتقاد) · unnecessary (غير ضروري) · possibility (إمكانية)",
            "grammar": "should have, could have, needn't have",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "should have, could have, needn't have",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "should have, could have, needn't have",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The team submitted the report late because nobody checked the final date. They should have confirmed the deadline earlier. They needn't have printed every page, because the client had requested a digital copy.",
            "listening": "The speaker introduces advanced modal perfects. One point highlighted is Nobody checked the final date. The speaker also refers to Confirmed the deadline earlier. Another detail is A digital copy. The discussion concludes with Another task.",
            "speakingLines": [
              "The main issue is nobody checked the final date.",
              "One important point is confirmed the deadline earlier.",
              "I would argue that a digital copy."
            ],
            "speak": "ناقش موضوع \"Advanced modal perfects\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Advanced modal perfects\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: should have, could have, needn't have.",
            "readingQuestions": [
              {
                "prompt": "Why was the report late?",
                "options": [
                  "Nobody checked the final date",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Nobody checked the final date"
              },
              {
                "prompt": "What should the team have done?",
                "options": [
                  "Confirmed the deadline earlier",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Confirmed the deadline earlier"
              },
              {
                "prompt": "What did the client request?",
                "options": [
                  "A digital copy",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "A digital copy"
              },
              {
                "prompt": "Why could the speaker not join?",
                "options": [
                  "Another task",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Another task"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Advanced modal perfects",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Advanced modal perfects"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Nobody checked the final date",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Nobody checked the final date"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "A digital copy",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "A digital copy"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "Why was the report late?",
                "options": [
                  "Nobody checked the final date",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Nobody checked the final date"
              },
              {
                "prompt": "What should the team have done?",
                "options": [
                  "Confirmed the deadline earlier",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Confirmed the deadline earlier"
              },
              {
                "prompt": "What did the client request?",
                "options": [
                  "A digital copy",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "A digital copy"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Advanced modal perfects",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Advanced modal perfects"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Nobody checked the final date",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Nobody checked the final date"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "should have, could have, needn't have",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "should have, could have, needn't have",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Vocabulary: nuance and register",
            "words": "register (مستوى الأسلوب) · nuance (فرق دقيق) · appropriate (ملائم) · formal (رسمي)",
            "grammar": "formal, neutral and informal choices",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "formal, neutral and informal choices",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "formal, neutral and informal choices",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The editor changed several informal expressions to make the report more appropriate for a professional audience. The meaning remained the same, but the revised wording sounded more precise and respectful. Choosing the right register depends on the reader and purpose.",
            "listening": "The speaker introduces vocabulary: nuance and register. One point highlighted is To suit a professional audience. The speaker also refers to The meaning. Another detail is More precise and respectful. The discussion concludes with Reader and purpose.",
            "speakingLines": [
              "The main issue is to suit a professional audience.",
              "One important point is the meaning.",
              "I would argue that more precise and respectful."
            ],
            "speak": "ناقش موضوع \"Vocabulary: nuance and register\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Vocabulary: nuance and register\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: formal, neutral and informal choices.",
            "readingQuestions": [
              {
                "prompt": "Why did the editor change expressions?",
                "options": [
                  "To suit a professional audience",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "To suit a professional audience"
              },
              {
                "prompt": "What remained the same?",
                "options": [
                  "The meaning",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The meaning"
              },
              {
                "prompt": "How did the revised wording sound?",
                "options": [
                  "More precise and respectful",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "More precise and respectful"
              },
              {
                "prompt": "What does register depend on?",
                "options": [
                  "Reader and purpose",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Reader and purpose"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Vocabulary: nuance and register",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Vocabulary: nuance and register"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "To suit a professional audience",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "To suit a professional audience"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "More precise and respectful",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "More precise and respectful"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "Why did the editor change expressions?",
                "options": [
                  "To suit a professional audience",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "To suit a professional audience"
              },
              {
                "prompt": "What remained the same?",
                "options": [
                  "The meaning",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The meaning"
              },
              {
                "prompt": "How did the revised wording sound?",
                "options": [
                  "More precise and respectful",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "More precise and respectful"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Vocabulary: nuance and register",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Vocabulary: nuance and register"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "To suit a professional audience",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "To suit a professional audience"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "formal, neutral and informal choices",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "formal, neutral and informal choices",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Writing: opinion essay",
            "words": "thesis (أطروحة) · viewpoint (وجهة نظر) · supporting point (نقطة داعمة) · conclusion (خاتمة)",
            "grammar": "thesis, topic sentences and supporting evidence",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "thesis, topic sentences and supporting evidence",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "thesis, topic sentences and supporting evidence",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "A strong opinion essay presents a clear position and supports it with relevant reasons. Each paragraph should develop one main point, include an example and connect logically to the thesis. A balanced conclusion recognises limitations without weakening the central argument.",
            "listening": "The speaker introduces writing: opinion essay. One point highlighted is A clear position. The speaker also refers to One main point. Another detail is An example. The discussion concludes with Limitations.",
            "speakingLines": [
              "The main issue is a clear position.",
              "One important point is one main point.",
              "I would argue that an example."
            ],
            "speak": "ناقش موضوع \"Writing: opinion essay\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Writing: opinion essay\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: thesis, topic sentences and supporting evidence.",
            "readingQuestions": [
              {
                "prompt": "What should an opinion essay present?",
                "options": [
                  "A clear position",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "A clear position"
              },
              {
                "prompt": "What should each paragraph develop?",
                "options": [
                  "One main point",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "One main point"
              },
              {
                "prompt": "What should support each claim?",
                "options": [
                  "An example",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "An example"
              },
              {
                "prompt": "What can a balanced conclusion recognise?",
                "options": [
                  "Limitations",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Limitations"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Writing: opinion essay",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Writing: opinion essay"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "A clear position",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "A clear position"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "An example",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "An example"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What should an opinion essay present?",
                "options": [
                  "A clear position",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "A clear position"
              },
              {
                "prompt": "What should each paragraph develop?",
                "options": [
                  "One main point",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "One main point"
              },
              {
                "prompt": "What should support each claim?",
                "options": [
                  "An example",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "An example"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Writing: opinion essay",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Writing: opinion essay"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "A clear position",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "A clear position"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "thesis, topic sentences and supporting evidence",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "thesis, topic sentences and supporting evidence",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Writing: problem and solution",
            "words": "challenge (تحدٍ) · measure (إجراء) · address (يعالج) · prevent (يمنع)",
            "grammar": "problem-solution structure and cause/effect",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "problem-solution structure and cause/effect",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "problem-solution structure and cause/effect",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "Traffic congestion has increased around the school because many families arrive at the same time. One possible measure is to introduce staggered arrival times. As a result, vehicles would be spread across a longer period, reducing pressure at the entrance.",
            "listening": "The speaker introduces writing: problem and solution. One point highlighted is Traffic congestion. The speaker also refers to Many families arrive at the same time. Another detail is Staggered arrival times. The discussion concludes with Food waste.",
            "speakingLines": [
              "The main issue is traffic congestion.",
              "One important point is many families arrive at the same time.",
              "I would argue that staggered arrival times."
            ],
            "speak": "ناقش موضوع \"Writing: problem and solution\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Writing: problem and solution\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: problem-solution structure and cause/effect.",
            "readingQuestions": [
              {
                "prompt": "What has increased around the school?",
                "options": [
                  "Traffic congestion",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Traffic congestion"
              },
              {
                "prompt": "Why has it increased?",
                "options": [
                  "Many families arrive at the same time",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Many families arrive at the same time"
              },
              {
                "prompt": "What measure is suggested?",
                "options": [
                  "Staggered arrival times",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Staggered arrival times"
              },
              {
                "prompt": "What could schools measure?",
                "options": [
                  "Food waste",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Food waste"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Writing: problem and solution",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Writing: problem and solution"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Traffic congestion",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Traffic congestion"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Staggered arrival times",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Staggered arrival times"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What has increased around the school?",
                "options": [
                  "Traffic congestion",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Traffic congestion"
              },
              {
                "prompt": "Why has it increased?",
                "options": [
                  "Many families arrive at the same time",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Many families arrive at the same time"
              },
              {
                "prompt": "What measure is suggested?",
                "options": [
                  "Staggered arrival times",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Staggered arrival times"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Writing: problem and solution",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Writing: problem and solution"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Traffic congestion",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Traffic congestion"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "problem-solution structure and cause/effect",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "problem-solution structure and cause/effect",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          }
        ]
      },
      {
        "title": "الأسبوع 4: الإتقان والاستقلالية",
        "focus": "دمج المهارات والاستعداد لتقييم B2",
        "days": [
          {
            "title": "Speaking: agreeing and disagreeing",
            "words": "perspective (منظور) · qualify (يقيّد) · clarify (يوضح) · acknowledge (يقر)",
            "grammar": "polite disagreement and qualifying opinions",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "polite disagreement and qualifying opinions",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "polite disagreement and qualifying opinions",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "Effective discussion involves listening carefully, acknowledging useful points and explaining disagreement respectfully. Speakers can qualify their opinions by saying that a suggestion works in some situations but not in others.",
            "listening": "The speaker introduces speaking: agreeing and disagreeing. One point highlighted is Listening carefully. The speaker also refers to Respectfully. Another detail is Qualify them. The discussion concludes with Learners needing immediate support.",
            "speakingLines": [
              "The main issue is listening carefully.",
              "One important point is respectfully.",
              "I would argue that qualify them."
            ],
            "speak": "ناقش موضوع \"Speaking: agreeing and disagreeing\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Speaking: agreeing and disagreeing\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: polite disagreement and qualifying opinions.",
            "readingQuestions": [
              {
                "prompt": "What does effective discussion involve?",
                "options": [
                  "Listening carefully",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Listening carefully"
              },
              {
                "prompt": "How should disagreement be explained?",
                "options": [
                  "Respectfully",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Respectfully"
              },
              {
                "prompt": "What can speakers do to their opinions?",
                "options": [
                  "Qualify them",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Qualify them"
              },
              {
                "prompt": "Who may not suit online lessons?",
                "options": [
                  "Learners needing immediate support",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Learners needing immediate support"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Speaking: agreeing and disagreeing",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Speaking: agreeing and disagreeing"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Listening carefully",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Listening carefully"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Qualify them",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Qualify them"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What does effective discussion involve?",
                "options": [
                  "Listening carefully",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Listening carefully"
              },
              {
                "prompt": "How should disagreement be explained?",
                "options": [
                  "Respectfully",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Respectfully"
              },
              {
                "prompt": "What can speakers do to their opinions?",
                "options": [
                  "Qualify them",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Qualify them"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Speaking: agreeing and disagreeing",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Speaking: agreeing and disagreeing"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Listening carefully",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Listening carefully"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "polite disagreement and qualifying opinions",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "polite disagreement and qualifying opinions",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Listening: following complex explanations",
            "words": "signpost (إشارة تنظيمية) · sequence (تسلسل) · summary (ملخص) · contrast (مقارنة)",
            "grammar": "signposting and summarising",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "signposting and summarising",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "signposting and summarising",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The presenter first explains the problem, then compares two possible approaches. In contrast to the first method, the second requires more preparation but produces more consistent results. In conclusion, the choice depends on available time and resources.",
            "listening": "The speaker introduces listening: following complex explanations. One point highlighted is The problem. The speaker also refers to More preparation. Another detail is More consistent results. The discussion concludes with Time and resources.",
            "speakingLines": [
              "The main issue is the problem.",
              "One important point is more preparation.",
              "I would argue that more consistent results."
            ],
            "speak": "ناقش موضوع \"Listening: following complex explanations\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Listening: following complex explanations\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: signposting and summarising.",
            "readingQuestions": [
              {
                "prompt": "What does the presenter explain first?",
                "options": [
                  "The problem",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The problem"
              },
              {
                "prompt": "What does the second method require?",
                "options": [
                  "More preparation",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "More preparation"
              },
              {
                "prompt": "What does it produce?",
                "options": [
                  "More consistent results",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "More consistent results"
              },
              {
                "prompt": "What does the choice depend on?",
                "options": [
                  "Time and resources",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Time and resources"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Listening: following complex explanations",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Listening: following complex explanations"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The problem",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The problem"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "More consistent results",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "More consistent results"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What does the presenter explain first?",
                "options": [
                  "The problem",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The problem"
              },
              {
                "prompt": "What does the second method require?",
                "options": [
                  "More preparation",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "More preparation"
              },
              {
                "prompt": "What does it produce?",
                "options": [
                  "More consistent results",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "More consistent results"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Listening: following complex explanations",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Listening: following complex explanations"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The problem",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The problem"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "signposting and summarising",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "signposting and summarising",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Integrated skills: research and summary",
            "words": "paraphrase (يعيد الصياغة) · source (مصدر) · finding (نتيجة) · cite (يوثق)",
            "grammar": "paraphrasing and avoiding plagiarism",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "paraphrasing and avoiding plagiarism",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "paraphrasing and avoiding plagiarism",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "A research summary should present the main findings in new wording while preserving the original meaning. Writers need to identify the central idea, remove minor details and acknowledge the source. Copying sentences without citation is not acceptable academic practice.",
            "listening": "The speaker introduces integrated skills: research and summary. One point highlighted is The main findings. The speaker also refers to The original meaning. Another detail is Minor details. The discussion concludes with To acknowledge the source.",
            "speakingLines": [
              "The main issue is the main findings.",
              "One important point is the original meaning.",
              "I would argue that minor details."
            ],
            "speak": "ناقش موضوع \"Integrated skills: research and summary\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Integrated skills: research and summary\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: paraphrasing and avoiding plagiarism.",
            "readingQuestions": [
              {
                "prompt": "What should a research summary present?",
                "options": [
                  "The main findings",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The main findings"
              },
              {
                "prompt": "What should writers preserve?",
                "options": [
                  "The original meaning",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The original meaning"
              },
              {
                "prompt": "What should writers remove?",
                "options": [
                  "Minor details",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Minor details"
              },
              {
                "prompt": "Why is citation necessary?",
                "options": [
                  "To acknowledge the source",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "To acknowledge the source"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Integrated skills: research and summary",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Integrated skills: research and summary"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The main findings",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The main findings"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Minor details",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Minor details"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What should a research summary present?",
                "options": [
                  "The main findings",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "The main findings"
              },
              {
                "prompt": "What should writers preserve?",
                "options": [
                  "The original meaning",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "The original meaning"
              },
              {
                "prompt": "What should writers remove?",
                "options": [
                  "Minor details",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Minor details"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Integrated skills: research and summary",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Integrated skills: research and summary"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "The main findings",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "The main findings"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "paraphrasing and avoiding plagiarism",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "paraphrasing and avoiding plagiarism",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Advanced vocabulary: idioms and metaphor",
            "words": "turning point (نقطة تحول) · obstacle (عقبة) · insight (فهم عميق) · perspective (منظور)",
            "grammar": "idioms in context and figurative meaning",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "idioms in context and figurative meaning",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "idioms in context and figurative meaning",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "For the project, receiving honest feedback was a turning point. It helped the team see the problem from a different perspective and avoid a costly mistake. Although the deadline was tight, they kept an eye on quality.",
            "listening": "The speaker introduces advanced vocabulary: idioms and metaphor. One point highlighted is Receiving honest feedback. The speaker also refers to A costly mistake. Another detail is The deadline. The discussion concludes with The details.",
            "speakingLines": [
              "The main issue is receiving honest feedback.",
              "One important point is a costly mistake.",
              "I would argue that the deadline."
            ],
            "speak": "ناقش موضوع \"Advanced vocabulary: idioms and metaphor\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Advanced vocabulary: idioms and metaphor\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: idioms in context and figurative meaning.",
            "readingQuestions": [
              {
                "prompt": "What was a turning point for the team?",
                "options": [
                  "Receiving honest feedback",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Receiving honest feedback"
              },
              {
                "prompt": "What did feedback help them avoid?",
                "options": [
                  "A costly mistake",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "A costly mistake"
              },
              {
                "prompt": "What was tight?",
                "options": [
                  "The deadline",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The deadline"
              },
              {
                "prompt": "What did they learn to monitor?",
                "options": [
                  "The details",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "The details"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Advanced vocabulary: idioms and metaphor",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Advanced vocabulary: idioms and metaphor"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Receiving honest feedback",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Receiving honest feedback"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "The deadline",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "The deadline"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What was a turning point for the team?",
                "options": [
                  "Receiving honest feedback",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Receiving honest feedback"
              },
              {
                "prompt": "What did feedback help them avoid?",
                "options": [
                  "A costly mistake",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "A costly mistake"
              },
              {
                "prompt": "What was tight?",
                "options": [
                  "The deadline",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "The deadline"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Advanced vocabulary: idioms and metaphor",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Advanced vocabulary: idioms and metaphor"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Receiving honest feedback",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Receiving honest feedback"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "idioms in context and figurative meaning",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "idioms in context and figurative meaning",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "Mixed grammar and error correction",
            "words": "consistency (اتساق) · agreement (توافق) · revise (يراجع) · precise (دقيق)",
            "grammar": "tense consistency, agreement and sentence structure",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "tense consistency, agreement and sentence structure",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "tense consistency, agreement and sentence structure",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "The editor revised the article because several sentences shifted between past and present without a clear reason. She also corrected subject-verb agreement and replaced vague expressions with precise language. The revised version was easier to follow.",
            "listening": "The speaker introduces mixed grammar and error correction. One point highlighted is Tense shifts and language errors. The speaker also refers to Subject-verb agreement. Another detail is Vague expressions. The discussion concludes with Awkward sentence structure.",
            "speakingLines": [
              "The main issue is tense shifts and language errors.",
              "One important point is subject-verb agreement.",
              "I would argue that vague expressions."
            ],
            "speak": "ناقش موضوع \"Mixed grammar and error correction\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"Mixed grammar and error correction\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: tense consistency, agreement and sentence structure.",
            "readingQuestions": [
              {
                "prompt": "Why did the editor revise the article?",
                "options": [
                  "Tense shifts and language errors",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Tense shifts and language errors"
              },
              {
                "prompt": "What agreement did she correct?",
                "options": [
                  "Subject-verb agreement",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Subject-verb agreement"
              },
              {
                "prompt": "What did she replace?",
                "options": [
                  "Vague expressions",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Vague expressions"
              },
              {
                "prompt": "What can reading aloud reveal?",
                "options": [
                  "Awkward sentence structure",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Awkward sentence structure"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Mixed grammar and error correction",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Mixed grammar and error correction"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Tense shifts and language errors",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Tense shifts and language errors"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Vague expressions",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Vague expressions"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "Why did the editor revise the article?",
                "options": [
                  "Tense shifts and language errors",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Tense shifts and language errors"
              },
              {
                "prompt": "What agreement did she correct?",
                "options": [
                  "Subject-verb agreement",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "Subject-verb agreement"
              },
              {
                "prompt": "What did she replace?",
                "options": [
                  "Vague expressions",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "Vague expressions"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "Mixed grammar and error correction",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "Mixed grammar and error correction"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Tense shifts and language errors",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Tense shifts and language errors"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "tense consistency, agreement and sentence structure",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "tense consistency, agreement and sentence structure",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "B2 mock assessment and reflection",
            "words": "fluency (طلاقة) · accuracy (دقة) · strategy (استراتيجية) · reflection (تأمل)",
            "grammar": "integrated B2 grammar and communication",
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "integrated B2 grammar and communication",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "integrated B2 grammar and communication",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reading": "A successful language learner combines regular practice with reflection. After completing a task, the learner identifies what was effective, notices recurring errors and chooses a specific goal for the next session. Progress becomes clearer when evidence is collected over time.",
            "listening": "The speaker introduces b2 mock assessment and reflection. One point highlighted is Practice and reflection. The speaker also refers to What was effective. Another detail is By collecting evidence over time. The discussion concludes with Opinions.",
            "speakingLines": [
              "The main issue is practice and reflection.",
              "One important point is what was effective.",
              "I would argue that by collecting evidence over time."
            ],
            "speak": "ناقش موضوع \"B2 mock assessment and reflection\" لمدة دقيقتين. قدّم رأيك، وادعمه بسببين ومثال، ثم اذكر وجهة نظر مختلفة وردّ عليها باحترام.",
            "task": "اكتب فقرة من 120–150 كلمة حول \"B2 mock assessment and reflection\". استخدم التراكيب المستهدفة، وأدوات ربط متنوعة، ومثالًا يدعم فكرتك.",
            "check": "اشرح باختصار متى تستخدم القاعدة التالية: integrated B2 grammar and communication.",
            "readingQuestions": [
              {
                "prompt": "What does a successful learner combine?",
                "options": [
                  "Practice and reflection",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Practice and reflection"
              },
              {
                "prompt": "What should the learner identify after a task?",
                "options": [
                  "What was effective",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "What was effective"
              },
              {
                "prompt": "How does progress become clearer?",
                "options": [
                  "By collecting evidence over time",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "By collecting evidence over time"
              },
              {
                "prompt": "What should the speaker support with reasons?",
                "options": [
                  "Opinions",
                  "A personal preference",
                  "An unrelated event"
                ],
                "answer": "Opinions"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "B2 mock assessment and reflection",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "B2 mock assessment and reflection"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Practice and reflection",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Practice and reflection"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "By collecting evidence over time",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "By collecting evidence over time"
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What does a successful learner combine?",
                "options": [
                  "Practice and reflection",
                  "The report gives no information",
                  "It is not mentioned"
                ],
                "answer": "Practice and reflection"
              },
              {
                "prompt": "What should the learner identify after a task?",
                "options": [
                  "What was effective",
                  "A different method",
                  "The project was cancelled"
                ],
                "answer": "What was effective"
              },
              {
                "prompt": "How does progress become clearer?",
                "options": [
                  "By collecting evidence over time",
                  "A previous decision",
                  "A new location"
                ],
                "answer": "By collecting evidence over time"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "B2 mock assessment and reflection",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "B2 mock assessment and reflection"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Practice and reflection",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Practice and reflection"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "integrated B2 grammar and communication",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "integrated B2 grammar and communication",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "B2 final integrated challenge",
            "words": "synthesise (يلخص ويربط) · evaluate (يقيّم) · justify (يبرر) · coherent (مترابط) · refine (يحسّن)",
            "grammar": "ادمج التراكيب التي تعلمتها خلال المسار: الأزمنة المتقدمة، الشرط، المبني للمجهول، الجمل الموصولة، أدوات الربط، الأفعال الناقصة، والتعبير عن الرأي. اختر التركيب وفق المعنى والسياق، وراجع الدقة والاتساق.",
            "reading": "A regional education centre introduced a mentoring programme to help adult learners improve their digital skills. During the first six months, participants attended practical workshops and received individual feedback. Although some learners initially lacked confidence, most became more independent after completing real-world tasks. The evaluation found that regular support was more effective than occasional lectures. The centre now plans to expand the programme, provided that sufficient funding is available. Its next priority is to measure long-term outcomes rather than relying only on attendance figures.",
            "listening": "The speaker introduces b2 final integrated challenge. One point highlighted is Adult learners' digital skills. The speaker also refers to Regular practical support and feedback. Another detail is Long-term outcomes. The discussion concludes with Sufficient funding.",
            "speakingLines": [
              "The strongest evidence comes from the evaluation results.",
              "Although the programme was effective, further measurement is needed.",
              "I would recommend expanding it if sufficient funding were available."
            ],
            "speak": "قدّم عرضًا شفهيًا من دقيقتين إلى ثلاث دقائق: لخّص المشكلة، قيّم الحل، اذكر دليلًا، اعرض قيدًا أو وجهة نظر مخالفة، ثم قدم توصية مبررة.",
            "task": "اكتب مقالًا من 180–220 كلمة تقيّم فيه برنامجًا تعليميًا أو مبادرة مجتمعية. استخدم مقدمة واضحة، حجتين مدعومتين، وجهة نظر مخالفة، وخاتمة متوازنة.",
            "check": "راجع فقرتك وحدد مثالًا واحدًا على تركيب متقدم، وأداة ربط، وجملة تعبر عن احتمال أو نتيجة.",
            "readingQuestions": [
              {
                "prompt": "What was the programme designed to improve?",
                "options": [
                  "Adult learners' digital skills",
                  "Children's sports performance",
                  "The centre's transport system"
                ],
                "answer": "Adult learners' digital skills"
              },
              {
                "prompt": "What helped learners become more independent?",
                "options": [
                  "Regular practical support and feedback",
                  "Occasional lectures only",
                  "Attendance without activities"
                ],
                "answer": "Regular practical support and feedback"
              },
              {
                "prompt": "What does the centre want to measure next?",
                "options": [
                  "Long-term outcomes",
                  "The number of posters",
                  "The length of each workshop"
                ],
                "answer": "Long-term outcomes"
              },
              {
                "prompt": "What condition is attached to expanding the programme?",
                "options": [
                  "Sufficient funding",
                  "A new building in another city",
                  "Fewer participants"
                ],
                "answer": "Sufficient funding"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "B2 final integrated challenge",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "B2 final integrated challenge"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Adult learners' digital skills",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Adult learners' digital skills"
              },
              {
                "prompt": "Which detail is mentioned later in the recording?",
                "options": [
                  "Long-term outcomes",
                  "A weather forecast",
                  "A personal address"
                ],
                "answer": "Long-term outcomes"
              }
            ],
            "grammarQuestions": [
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "ادمج التراكيب التي تعلمتها خلال المسار: الأزمنة المتقدمة، الشرط، المبني للمجهول، الجمل الموصولة، أدوات الربط، الأفعال الناقصة، والتعبير عن الرأي. اختر التركيب وفق المعنى والسياق، وراجع الدقة والاتساق.",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "ادمج التراكيب التي تعلمتها خلال المسار: الأزمنة المتقدمة، الشرط، المبني للمجهول، الجمل الموصولة، أدوات الربط، الأفعال الناقصة، والتعبير عن الرأي. اختر التركيب وفق المعنى والسياق، وراجع الدقة والاتساق.",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              },
              {
                "prompt": "How can you demonstrate independent control of today's grammar?",
                "options": [
                  "Write an original sentence using it correctly",
                  "Copy a sentence without understanding it",
                  "Avoid using the structure"
                ],
                "answer": "Write an original sentence using it correctly",
                "explanation": "إنشاء مثال جديد يختبر قدرتك على استخدام القاعدة."
              }
            ],
            "reviewQuestions": [
              {
                "prompt": "What was the programme designed to improve?",
                "options": [
                  "Adult learners' digital skills",
                  "Children's sports performance",
                  "The centre's transport system"
                ],
                "answer": "Adult learners' digital skills"
              },
              {
                "prompt": "What helped learners become more independent?",
                "options": [
                  "Regular practical support and feedback",
                  "Occasional lectures only",
                  "Attendance without activities"
                ],
                "answer": "Regular practical support and feedback"
              },
              {
                "prompt": "What does the centre want to measure next?",
                "options": [
                  "Long-term outcomes",
                  "The number of posters",
                  "The length of each workshop"
                ],
                "answer": "Long-term outcomes"
              },
              {
                "prompt": "What topic does the speaker introduce?",
                "options": [
                  "B2 final integrated challenge",
                  "A sports result",
                  "A travel advertisement"
                ],
                "answer": "B2 final integrated challenge"
              },
              {
                "prompt": "Which point does the speaker highlight?",
                "options": [
                  "Adult learners' digital skills",
                  "An unrelated event",
                  "A different subject"
                ],
                "answer": "Adult learners' digital skills"
              },
              {
                "prompt": "Which grammar focus is being practised in this lesson?",
                "options": [
                  "ادمج التراكيب التي تعلمتها خلال المسار: الأزمنة المتقدمة، الشرط، المبني للمجهول، الجمل الموصولة، أدوات الربط، الأفعال الناقصة، والتعبير عن الرأي. اختر التركيب وفق المعنى والسياق، وراجع الدقة والاتساق.",
                  "Unrelated vocabulary practice",
                  "Pronunciation only"
                ],
                "answer": "ادمج التراكيب التي تعلمتها خلال المسار: الأزمنة المتقدمة، الشرط، المبني للمجهول، الجمل الموصولة، أدوات الربط، الأفعال الناقصة، والتعبير عن الرأي. اختر التركيب وفق المعنى والسياق، وراجع الدقة والاتساق.",
                "explanation": "هذا هو محور القاعدة المحدد لهذا الدرس."
              },
              {
                "prompt": "What should guide your choice of this structure?",
                "options": [
                  "The meaning and context of the sentence",
                  "The length of the word only",
                  "The first option you see"
                ],
                "answer": "The meaning and context of the sentence",
                "explanation": "اختيار التراكيب في مستوى B2 يعتمد على المعنى والسياق."
              },
              {
                "prompt": "What is the best way to check whether you have used the target structure accurately?",
                "options": [
                  "Read the complete sentence and check its meaning",
                  "Ignore the subject and tense",
                  "Choose a form without reading"
                ],
                "answer": "Read the complete sentence and check its meaning",
                "explanation": "راجع الجملة كاملة وتحقق من توافق الصيغة مع المعنى."
              }
            ]
          },
          {
            "title": "B2 final integrated challenge",
            "words": "synthesise (يلخص ويربط) · evaluate (يقيّم) · justify (يبرر) · coherent (مترابط) · refine (يحسّن)",
            "grammar": "ادمج التراكيب التي تعلمتها خلال المسار: الأزمنة المتقدمة، الشرط، المبني للمجهول، الجمل الموصولة، أدوات الربط، الأفعال الناقصة، والتعبير عن الرأي. اختر التركيب وفق المعنى والسياق، وراجع الدقة والاتساق.",
            "reading": "A regional education centre introduced a mentoring programme to help adult learners improve their digital skills. During the first six months, participants attended practical workshops and received individual feedback. Although some learners initially lacked confidence, most became more independent after completing real-world tasks. The evaluation found that regular support was more effective than occasional lectures. The centre now plans to expand the programme, provided that sufficient funding is available. Its next priority is to measure long-term outcomes rather than relying only on attendance figures.",
            "listening": "The centre reviewed its mentoring programme after six months. The evaluation suggested that practical workshops and individual feedback had helped learners become more independent. However, the team noted that attendance alone could not demonstrate long-term success. They recommended tracking how confidently participants use digital tools in everyday situations.",
            "speakingLines": [
              "The strongest evidence comes from the evaluation results.",
              "Although the programme was effective, further measurement is needed.",
              "I would recommend expanding it if sufficient funding were available."
            ],
            "speak": "قدّم عرضًا شفهيًا من دقيقتين إلى ثلاث دقائق: لخّص المشكلة، قيّم الحل، اذكر دليلًا، اعرض قيدًا أو وجهة نظر مخالفة، ثم قدم توصية مبررة.",
            "task": "اكتب مقالًا من 180–220 كلمة تقيّم فيه برنامجًا تعليميًا أو مبادرة مجتمعية. استخدم مقدمة واضحة، حجتين مدعومتين، وجهة نظر مخالفة، وخاتمة متوازنة.",
            "check": "راجع فقرتك وحدد مثالًا واحدًا على تركيب متقدم، وأداة ربط، وجملة تعبر عن احتمال أو نتيجة.",
            "readingQuestions": [
              {
                "prompt": "What was the programme designed to improve?",
                "options": [
                  "Adult learners' digital skills",
                  "Children's sports performance",
                  "The centre's transport system"
                ],
                "answer": "Adult learners' digital skills"
              },
              {
                "prompt": "What helped learners become more independent?",
                "options": [
                  "Regular practical support and feedback",
                  "Occasional lectures only",
                  "Attendance without activities"
                ],
                "answer": "Regular practical support and feedback"
              },
              {
                "prompt": "What does the centre want to measure next?",
                "options": [
                  "Long-term outcomes",
                  "The number of posters",
                  "The length of each workshop"
                ],
                "answer": "Long-term outcomes"
              },
              {
                "prompt": "What condition is attached to expanding the programme?",
                "options": [
                  "Sufficient funding",
                  "A new building in another city",
                  "Fewer participants"
                ],
                "answer": "Sufficient funding"
              }
            ],
            "listeningQuestions": [
              {
                "prompt": "What did the team review?",
                "options": [
                  "The mentoring programme",
                  "A sports competition",
                  "A transport service"
                ],
                "answer": "The mentoring programme"
              },
              {
                "prompt": "What could not demonstrate long-term success on its own?",
                "options": [
                  "Attendance figures",
                  "Individual feedback",
                  "Practical workshops"
                ],
                "answer": "Attendance figures"
              },
              {
                "prompt": "What did the team recommend tracking?",
                "options": [
                  "How confidently participants use digital tools",
                  "How many rooms the centre has",
                  "How long the lectures last"
                ],
                "answer": "How confidently participants use digital tools"
              }
            ],
            "grammarQuestions": [
              {
                "prompt": "Which sentence expresses a condition for a future plan?",
                "options": [
                  "The centre will expand if funding is available.",
                  "The centre expanded yesterday.",
                  "The centre is larger than before."
                ],
                "answer": "The centre will expand if funding is available.",
                "explanation": "نستخدم الشرط الأول لشرط محتمل في المستقبل."
              },
              {
                "prompt": "Which phrase introduces a contrast?",
                "options": [
                  "Although the programme was effective",
                  "Because the programme was effective",
                  "For example the programme"
                ],
                "answer": "Although the programme was effective",
                "explanation": "Although تقدم جملة تنازلية تبين التباين."
              },
              {
                "prompt": "Which sentence uses the passive voice?",
                "options": [
                  "The programme was evaluated after six months.",
                  "The team evaluates the programme.",
                  "Learners attend workshops."
                ],
                "answer": "The programme was evaluated after six months.",
                "explanation": "was evaluated مبني للمجهول."
              },
              {
                "prompt": "Which expression gives a recommendation?",
                "options": [
                  "I would recommend expanding it.",
                  "It was expanded last year.",
                  "It is located nearby."
                ],
                "answer": "I would recommend expanding it.",
                "explanation": "I would recommend صيغة مهذبة لتقديم توصية."
              }
            ]
          }
        ]
      }
    ]
  },
};