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
        {title:"Passive voice: present and past",words:"produce (ينتج) · discover (يكتشف) · process (عملية) · material (مادة)",grammar:"عند التركيز على الفعل أو المفعول: be + past participle. The bridge was built in 1990.",reading:"Plastic is used in many products. Some types are recycled, while others are sent to landfills. New materials are being developed to reduce pollution.",listening:"The first telephone was invented in the nineteenth century. Today, millions of messages are sent every minute.",listeningQuestions:[{"prompt":"When was the first telephone invented?","options":["In the nineteenth century","In the twentieth century","In the eighteenth century"],"answer":"In the nineteenth century"},{"prompt":"How often are messages sent today?","options":["Every minute","Every hour","Every day"],"answer":"Every minute"}],speak:"اشرح كيف يُصنع منتج أو كيف تُعاد تدوير مادة.",task:"حوّل 6 جمل من active إلى passive في المضارع والماضي.",check:"The letters ___ yesterday. (sent / were sent).",speakingLines:["The first telephone was invented in the nineteenth century.","Today, millions of messages are sent every minute."]},
        {title:"First and second conditionals",words:"unless (ما لم) · consequence (نتيجة) · opportunity (فرصة) · possibility (احتمال)",grammar:"First conditional لنتيجة محتملة: If + present, will. Second conditional لافتراض: If + past, would.",reading:"If students practise every day, they will become more confident. If I had more free time, I would join an English conversation club.",listening:"If you finish your homework early, you will have time to relax. If I were you, I would review difficult vocabulary first.",listeningQuestions:[{"prompt":"What happens if you finish your homework early?","options":["You have time to relax","You must do it again","You go to school"],"answer":"You have time to relax"},{"prompt":"What does the speaker advise reviewing?","options":["Difficult vocabulary","Easy stories","Science notes"],"answer":"Difficult vocabulary"}],speak:"اذكر ثلاث نتائج محتملة وثلاثة افتراضات باستخدام if.",task:"اكتب 4 جمل first conditional و4 second conditional.",check:"If I ___ more time, I would read more. (have / had).",speakingLines:["If you finish your homework early, you will have time to relax.","If I were you, I would review difficult vocabulary first."]},
        {title:"Relative clauses",words:"whose (الذي له) · which (الذي لغير العاقل) · where (حيث) · who (الذي للعاقل)",grammar:"استخدم who للأشخاص وwhich للأشياء وwhere للأماكن وwhose للملكية.",reading:"The scientist who discovered the new method works at a university where young researchers receive support. The method, which saves energy, is now used in several factories.",listening:"I met a student whose project won a prize. She studies at a school which encourages scientific experiments.",listeningQuestions:[{"prompt":"What did the student's project do?","options":["It won a prize","It was cancelled","It came second"],"answer":"It won a prize"},{"prompt":"What does the school encourage?","options":["Scientific experiments","Sports competitions","Music lessons"],"answer":"Scientific experiments"}],speak:"صف شخصًا ومكانًا وشيئًا باستخدام relative clauses.",task:"ادمج 6 أزواج من الجمل في جمل موصولة.",check:"The book ___ I borrowed was excellent. (who / which).",speakingLines:["I met a student whose project won a prize.","She studies at a school which encourages scientific experiments."]},
        {title:"Comparatives and modifiers",words:"significantly (بشكل ملحوظ) · slightly (قليلًا) · compared with (مقارنة بـ) · efficient (فعّال)",grammar:"قارن باستخدام more/less أو -er، وقوِّ المقارنة بـmuch/far/slightly/significantly.",reading:"The new bus route is significantly faster than the old one. It is also slightly cheaper, although it is much busier during the morning.",listening:"Our second experiment was far more accurate than the first. The results were slightly different, but the method was much safer.",listeningQuestions:[{"prompt":"Which experiment was more accurate?","options":["The second experiment","The first experiment","Both were the same"],"answer":"The second experiment"},{"prompt":"Which method was safer?","options":["The method used in the second experiment","The first method","Neither method"],"answer":"The method used in the second experiment"}],speak:"قارن بين وسيلتي نقل أو طريقتي مذاكرة.",task:"اكتب 8 جمل مقارنة مستخدمًا 4 modifiers مختلفة.",check:"This task is ___ easier than the previous one. (much / many).",speakingLines:["Our second experiment was far more accurate than the first.","The results were slightly different, but the method was much safer."]},
        {title:"Gerunds and infinitives",words:"avoid (يتجنب) · decide (يقرر) · suggest (يقترح) · manage (يتمكن)",grammar:"بعض الأفعال يتبعها gerund مثل enjoy/avoid، وأخرى infinitive مثل decide/hope؛ احفظها في سياق.",reading:"Mona enjoys reading short articles and hopes to study abroad. She avoids translating every word and has decided to practise speaking with a friend.",listening:"I suggested taking a short break. My friend agreed to review the vocabulary afterwards.",listeningQuestions:[{"prompt":"What did the speaker suggest?","options":["Taking a short break","Leaving the group","Changing the subject"],"answer":"Taking a short break"},{"prompt":"What did the friend agree to do?","options":["Review the vocabulary","Write a report","Take an exam"],"answer":"Review the vocabulary"}],speak:"تحدث عن عادات تعلمك مستخدمًا enjoy, avoid, decide, hope.",task:"اكتب 8 جمل بأفعال يتبعها gerund أو infinitive.",check:"He decided ___ a new course. (joining / to join).",speakingLines:["I suggested taking a short break.","My friend agreed to review the vocabulary afterwards."]},
        {title:"Reading: main idea and inference",words:"imply (يوحي) · evidence (دليل) · claim (ادعاء) · paragraph (فقرة)",grammar:"لا تبحث عن ترجمة كل كلمة؛ حدد الفكرة الرئيسة، ثم استدل من القرائن على المعنى.",reading:"Many cities are creating more bicycle lanes. Supporters say they reduce traffic and improve health. Critics argue that roads are already crowded. City planners must consider safety, cost, and public needs before making changes.",listening:"The speaker mentions benefits first, then presents a concern. The main point is not that bicycles solve every problem, but that planning can make transport safer.",listeningQuestions:[{"prompt":"What does the speaker present first?","options":["Benefits","A final conclusion","A personal complaint"],"answer":"Benefits"},{"prompt":"What is the main point about transport?","options":["Planning can make it safer","Bicycles solve every problem","Roads should be closed"],"answer":"Planning can make it safer"}],speak:"لخص النص في جملتين واذكر دليلًا يدعم الفكرة.",task:"استخرج الفكرة الرئيسة وتفصيلين واستنتاجًا من النص.",check:"What is the writer mainly discussing: cycling, city planning, or sports? Explain briefly.",speakingLines:["The speaker mentions benefits first, then presents a concern.","The main point is not that bicycles solve every problem, but that planning can make transport safer."]},
        {title:"Weekly review 2",words:"راجع مفردات الأسبوع الثاني",grammar:"راجع passive, conditionals, relative clauses, comparisons, gerunds.",reading:"Technology can make learning easier, but it cannot replace effort. Students who set clear goals are more likely to practise consistently and evaluate their progress.",listening:"If learners use technology wisely, they will find useful resources. However, they should compare sources and avoid distractions.",listeningQuestions:[{"prompt":"What can learners find if they use technology wisely?","options":["Useful resources","More distractions","Fewer books"],"answer":"Useful resources"},{"prompt":"What should learners compare?","options":["Sources","School uniforms","Travel plans"],"answer":"Sources"}],speak:"قدّم رأيًا منظمًا حول دور التقنية في التعلم.",task:"اختبار 12 سؤالًا متنوعًا وكتابة فقرة رأي من 100 كلمة.",check:"اكتب جملة passive وجملة شرطية وجملة موصولة.",speakingLines:["If learners use technology wisely, they will find useful resources.","However, they should compare sources and avoid distractions."]}
      ]},
      { title: "الأسبوع 3: مهارات أكاديمية وSTEP", focus: "القراءة التحليلية والمفردات في السياق", days: [
        {title:"Word families and word forms",words:"analyse / analysis / analytical · decide / decision · succeed / success",grammar:"حدد وظيفة الكلمة من موقعها: noun, verb, adjective, adverb.",reading:"A successful project requires careful planning. Researchers analyse information, make decisions, and present their findings clearly. Their work can be useful when the results are reliable.",listening:"The speaker explains that preparation is important, but successful performance also depends on careful analysis and clear communication.",listeningQuestions:[{"prompt":"What does successful performance depend on?","options":["Careful analysis and clear communication","Luck alone","Fast speaking only"],"answer":"Careful analysis and clear communication"},{"prompt":"What does the speaker say is important?","options":["Preparation","Avoiding practice","Working without a plan"],"answer":"Preparation"}],speak:"اشرح كيف تحول الفعل إلى اسم أو صفة مع أمثلة.",task:"أنشئ 8 عائلات كلمات واستخدم كل صيغة في جملة.",check:"Choose the noun: (accurate / accuracy / accurately).",speakingLines:["A successful project requires careful planning.","Researchers analyse information, make decisions, and present their findings clearly.","Their work can be useful when the results are reliable."]},
        {title:"Vocabulary from context",words:"context (سياق) · approximate (تقريبي) · contrast (تباين) · indicate (يشير)",grammar:"استنتج معنى الكلمة من التعريف أو المثال أو التضاد المحيط بها.",reading:"The desert climate is harsh; temperatures can change dramatically between day and night. Despite these extreme conditions, several plants survive by storing water.",listening:"The word 'harsh' is explained by the extreme temperatures. The contrast helps listeners understand its meaning.",listeningQuestions:[{"prompt":"What does the word 'harsh' describe?","options":["Extreme temperatures","A friendly person","A quiet place"],"answer":"Extreme temperatures"},{"prompt":"What helps listeners understand the word?","options":["The contrast","The speaker's name","A list of numbers"],"answer":"The contrast"}],speak:"استنتج معنى كلمتين من سياق جملتين من إنشائك.",task:"ضع خطًا تحت القرائن في 5 جمل ثم خمن معنى الكلمة المستهدفة.",check:"In the passage, 'despite' is closest in meaning to (because of / although).",speakingLines:["The word 'harsh' is explained by the extreme temperatures.","The contrast helps listeners understand its meaning."]},
        {title:"Scanning and skimming",words:"scan (يمسح بحثًا) · skim (يقرأ سريعًا) · heading (عنوان) · specific (محدد)",grammar:"Skimming للفكرة العامة، scanning للبحث عن اسم أو رقم أو معلومة محددة.",reading:"Community Library: Open Sunday–Thursday, 8 a.m.–8 p.m. Membership is free for students. Members may borrow three books for two weeks. Computers are available on the first floor.",listening:"The library opens five days a week. Students can borrow three books, and computer access is on the first floor.",listeningQuestions:[{"prompt":"How many days a week does the library open?","options":["Five days","Three days","Seven days"],"answer":"Five days"},{"prompt":"Where can students use computers?","options":["On the first floor","In the garden","On the second floor"],"answer":"On the first floor"}],speak:"اشرح الفرق بين skimming وscanning ومتى تستخدم كل واحدة.",task:"استخرج الفكرة العامة ثم ابحث عن 4 معلومات محددة في النص خلال دقيقتين.",check:"How many books may a student borrow?",speakingLines:["The library opens five days a week.","Students can borrow three books, and computer access is on the first floor."]},
        {title:"Sentence structure and error detection",words:"subject (فاعل) · agreement (تطابق) · clause (جملة فرعية) · modifier (معدِّل)",grammar:"راجع subject–verb agreement، ترتيب الصفات، الضمائر، وحروف الجر الشائعة.",reading:"Each of the students has a different learning goal. The teacher gives them useful feedback because regular practice helps learners improve.",listening:"One of the main reasons students make mistakes is that they rush. Reading the whole sentence can reveal the correct structure.",listeningQuestions:[{"prompt":"Why do students make mistakes?","options":["They rush","They read too slowly","They ask questions"],"answer":"They rush"},{"prompt":"What can reveal the correct structure?","options":["Reading the whole sentence","Looking at one word only","Skipping the sentence"],"answer":"Reading the whole sentence"}],speak:"اشرح خطأً نحويًا وصححه مع ذكر السبب.",task:"صحح 10 جمل قصيرة، ثم اكتب 5 جمل سليمة من إنشائك.",check:"Each of the players ___ ready. (are / is).",speakingLines:["One of the main reasons students make mistakes is that they rush.","Reading the whole sentence can reveal the correct structure."]},
        {title:"Listening for detail and attitude",words:"attitude (موقف) · purpose (غرض) · emphasis (تأكيد) · tone (نبرة)",grammar:"استمع للفكرة العامة أولًا، ثم الأرقام والأسباب والكلمات التي تكشف موقف المتحدث.",reading:"A school podcast can help students practise listening. Short episodes are useful because learners can repeat them and notice linking sounds.",listening:"I used to think podcasts were difficult. Now I choose short episodes about topics I enjoy, and I listen twice: first for the main idea, then for details.",listeningQuestions:[{"prompt":"What did the speaker use to think about podcasts?","options":["They were difficult","They were boring","They were too short"],"answer":"They were difficult"},{"prompt":"How many times does the speaker listen?","options":["Twice","Once","Three times"],"answer":"Twice"}],speak:"حدد رأي المتحدث وسبب تغير موقفه.",task:"استمع للنص مرتين عبر القراءة الصوتية أو قارئ الجهاز؛ سجل الفكرة وتفصيلين.",check:"Does the speaker's attitude become more positive or more negative?",speakingLines:["I used to think podcasts were difficult.","Now I choose short episodes about topics I enjoy, and I listen twice: first for the main idea, then for details."]},
        {title:"Writing a clear opinion paragraph",words:"argue (يجادل) · benefit (فائدة) · drawback (عيب) · conclusion (خاتمة)",grammar:"فقرة الرأي: topic sentence ثم reasons/examples ثم concluding sentence.",reading:"Learning a language online offers flexibility. Students can choose suitable times and repeat lessons. However, they need a routine and opportunities to communicate. Online learning works best when learners participate actively.",listening:"The speaker supports online learning but points out that students need discipline and interaction.",listeningQuestions:[{"prompt":"What does the speaker support?","options":["Online learning","Only classroom learning","No learning"],"answer":"Online learning"},{"prompt":"What do students need as well?","options":["Discipline and interaction","Long holidays","More homework only"],"answer":"Discipline and interaction"}],speak:"اعرض رأيك في التعلم الإلكتروني مع سببين ومثال.",task:"اكتب فقرة رأي من 100–120 كلمة مع رابطين على الأقل.",check:"حدد الجملة الرئيسة في فقرتك، ثم تحقق من وجود مثال وخاتمة.",speakingLines:["Learning a language online offers flexibility.","Students can choose suitable times and repeat lessons.","However, they need a routine and opportunities to communicate."]},
        {title:"Weekly review 3: STEP skills",words:"راجع كلمات السياق وعائلات الكلمات",grammar:"راجع تراكيب الجملة وأخطاء التطابق.",reading:"Healthy study habits include setting goals, reviewing information, and taking short breaks. A realistic schedule is more useful than a perfect plan that is never followed.",listening:"The speaker recommends short, regular sessions rather than studying for many hours without a break.",listeningQuestions:[{"prompt":"What kind of study sessions does the speaker recommend?","options":["Short, regular sessions","Very long sessions","One session a month"],"answer":"Short, regular sessions"},{"prompt":"What should learners avoid?","options":["Studying for hours without a break","Taking short breaks","Regular practice"],"answer":"Studying for hours without a break"}],speak:"لخص النص ثم أعط نصيحتين للمتعلمين.",task:"محاكاة مصغرة: 5 قراءة، 5 مفردات، 5 قواعد، 5 استماع.",check:"ما المهارة التي تحتاج إلى مزيد من التدريب؟ اذكر دليلًا من أدائك.",speakingLines:["Healthy study habits include setting goals, reviewing information, and taking short breaks.","A realistic schedule is more useful than a perfect plan that is never followed."]}
      ]},
      { title: "الأسبوع 4: الدمج والاستعداد للمرحلة التالية", focus: "تطبيق متكامل وقياس التقدم", days: [
        {title:"Phrasal verbs in context",words:"carry out (ينفذ) · find out (يكتشف) · give up (يستسلم) · look into (يتحقق)",grammar:"تعلم الفعل المركب ضمن جملة كاملة، وانتبه إلى إمكانية فصل المفعول في بعض الأفعال.",reading:"The science club will carry out an experiment to find out how light affects plant growth. Students will look into previous research before they begin.",listening:"Don't give up when a task seems difficult. Find out what caused the problem and try a different approach.",listeningQuestions:[{"prompt":"What should you do when a task seems difficult?","options":["Don't give up","Stop immediately","Ignore the problem"],"answer":"Don't give up"},{"prompt":"What should you find out?","options":["What caused the problem","Who finished first","Where the task was printed"],"answer":"What caused the problem"}],speak:"استخدم أربعة أفعال مركبة في قصة قصيرة.",task:"اكتب 6 جمل بأفعال مركبة مختلفة.",check:"Which means investigate: give up / look into?",speakingLines:["Don't give up when a task seems difficult.","Find out what caused the problem and try a different approach."]},
        {title:"Prepositions and collocations",words:"interested in · responsible for · depend on · contribute to",grammar:"تعلم حروف الجر مع الكلمات المرتبطة بها بدل حفظها منفصلة.",reading:"Good results depend on regular effort. Students are responsible for managing their time, and teachers can contribute to their progress by giving clear feedback.",listening:"I'm interested in science and responsible for organising our group notes. Our success depends on everyone doing their part.",listeningQuestions:[{"prompt":"What is the speaker interested in?","options":["Science","Music","History"],"answer":"Science"},{"prompt":"What does the group's success depend on?","options":["Everyone doing their part","One person working alone","Finishing early"],"answer":"Everyone doing their part"}],speak:"تحدث عن مسؤولياتك واهتماماتك مستخدمًا التراكيب الأربعة.",task:"أنشئ 8 collocations واكتب جملة لكل اثنين.",check:"She is interested ___ learning languages. (in / on).",speakingLines:["I'm interested in science and responsible for organising our group notes.","Our success depends on everyone doing their part."]},
        {title:"Complex sentences and punctuation",words:"semicolon (فاصلة منقوطة) · despite (بالرغم من) · whereas · consequently",grammar:"اربط الأفكار دون تكوين جمل طويلة غير واضحة؛ استخدم الفواصل وعلامات الترقيم.",reading:"The first plan was expensive; consequently, the team chose a simpler design. Despite the limited budget, the final model worked well.",listening:"The speaker contrasts two plans and explains the result using 'consequently'.",listeningQuestions:[{"prompt":"What does the speaker compare?","options":["Two plans","Two schools","Two experiments"],"answer":"Two plans"},{"prompt":"Which word is used to explain the result?","options":["Consequently","Although","Whereas"],"answer":"Consequently"}],speak:"صف مشكلة وحلين ونتيجة باستخدام روابط متنوعة.",task:"أعد كتابة 5 جمل قصيرة في فقرة مترابطة مع ترقيم صحيح.",check:"Choose the best connector: The road was closed; ___, we took another route. (however / therefore).",speakingLines:["The first plan was expensive; consequently, the team chose a simpler design.","Despite the limited budget, the final model worked well."]},
        {title:"Reading: reference and cohesion",words:"reference (إحالة) · pronoun (ضمير) · cohesive (مترابط) · refer to (يشير إلى)",grammar:"تتبع الضمائر وأدوات الإشارة لمعرفة الكلمة أو الفكرة التي تعود إليها.",reading:"Many students use flashcards to learn vocabulary. These cards can include a word, its meaning, and an example. This method is effective when learners review them regularly.",listening:"The phrase 'these cards' refers to flashcards, while 'this method' refers to reviewing vocabulary with them.",listeningQuestions:[{"prompt":"What does 'these cards' refer to?","options":["Flashcards","Playing cards","Postcards"],"answer":"Flashcards"},{"prompt":"What does 'this method' refer to?","options":["Reviewing vocabulary with flashcards","Writing a long essay","Listening to music"],"answer":"Reviewing vocabulary with flashcards"}],speak:"حدد مرجع الضمائر في نص قصير من اختيارك.",task:"استخرج 5 إحالات من النص واكتب مرجع كل واحدة.",check:"In the passage, what does 'this method' refer to?",speakingLines:["Many students use flashcards to learn vocabulary.","These cards can include a word, its meaning, and an example.","This method is effective when learners review them regularly."]},
        {title:"Mixed grammar challenge",words:"راجع كلمات الأسابيع الأربعة",grammar:"اختبر الأزمنة والشرط والمبني للمجهول والموصولات والروابط.",reading:"Although the competition was challenging, the team completed its project on time. The results were presented clearly, and the judges praised the students who had worked consistently.",listening:"The team had prepared for several weeks. If they had more time, they would improve the design, but they were satisfied with the final result.",listeningQuestions:[{"prompt":"How long had the team prepared?","options":["Several weeks","Two days","One year"],"answer":"Several weeks"},{"prompt":"How did the team feel about the final result?","options":["Satisfied","Disappointed","Surprised"],"answer":"Satisfied"}],speak:"اشرح تحديًا واجهته وكيف تعاملت معه باستخدام تراكيب متنوعة.",task:"حل 15 سؤالًا مختلطًا، وسجل سبب كل إجابة خاطئة.",check:"If she studies regularly, she ___ improve. (will / would).",speakingLines:["The team had prepared for several weeks.","If they had more time, they would improve the design, but they were satisfied with the final result."]},
        {title:"STEP mini mock",words:"مراجعة مفردات أكاديمية شائعة",grammar:"تطبيق متكامل دون مساعدة.",reading:"Urban green spaces provide several benefits. They offer places for exercise, reduce the effects of heat, and create habitats for wildlife. However, maintaining parks requires planning and resources. Cities should consider local needs when designing public spaces.",listening:"Some residents use parks for exercise, while others visit them to relax. The speaker says that well-planned green spaces can improve city life, but maintenance is important.",listeningQuestions:[{"prompt":"Why do some residents use parks?","options":["For exercise","For shopping","For work"],"answer":"For exercise"},{"prompt":"What can well-planned green spaces improve?","options":["City life","Internet speed","School grades"],"answer":"City life"}],speak:"لخص النص في 60 ثانية ثم اذكر رأيك.",task:"اختبار مصغر: 8 قراءة، 8 قواعد، 7 مفردات، 7 استماع. راجع الأخطاء بعد الحل.",check:"اذكر الفكرة الرئيسة للنص وتفصيلين يدعمانها.",speakingLines:["Some residents use parks for exercise, while others visit them to relax.","The speaker says that well-planned green spaces can improve city life, but maintenance is important."]},
        {title:"Monthly reflection and next steps",words:"mastery (إتقان) · progress (تقدم) · strategy (استراتيجية) · consistency (استمرارية)",grammar:"حدد أكثر 3 تراكيب أتقنتها وتركيبًا يحتاج إلى مراجعة.",reading:"Progress is not always measured by a single test. Learners should consider accuracy, confidence, consistency, and their ability to use English in new situations.",listening:"I have become more confident this month. I still need to improve my grammar accuracy, so I will review my mistakes and practise speaking every week.",listeningQuestions:[{"prompt":"How does the speaker feel this month?","options":["More confident","Less confident","Uninterested"],"answer":"More confident"},{"prompt":"What will the speaker practise every week?","options":["Speaking","Drawing","Driving"],"answer":"Speaking"}],speak:"قدم تقريرًا شفهيًا عن تقدمك وأهداف الشهر القادم.",task:"أعد اختبار الأسبوع الأول وقارن الأداء، ثم اكتب خطة تحسين شخصية من 3 أهداف.",check:"ما الدليل الذي يثبت تقدمك؟ اذكر نتيجة أو مهارة أو مثالًا.",speakingLines:["I have become more confident this month.","I still need to improve my grammar accuracy, so I will review my mistakes and practise speaking every week."]}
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
        {title:"My home: there is / there are",words:"kitchen (مطبخ) · bedroom (غرفة نوم) · garden (حديقة) · living room (غرفة جلوس)",grammar:"There is للمفرد وThere are للجمع.",reading:"My house is nice. There is a kitchen and a living room. There are three bedrooms. There is a small garden behind the house.",listening:"There is a table in the kitchen. There are two chairs next to it.",listeningQuestions:[{"prompt":"Where is the table?","options":["In the kitchen","In the bedroom","In the garden"],"answer":"In the kitchen"},{"prompt":"How many chairs are there?","options":["Two","Three","Four"],"answer":"Two"}],speak:"صف غرفتك باستخدام there is وthere are.",task:"اكتب 6 جمل تصف منزلك أو غرفتك.",check:"There ___ two windows. (is / are).",speakingLines:["There is a table in the kitchen.","There are two chairs next to it."]},
        {title:"Adjectives and colours",words:"big (كبير) · small (صغير) · clean (نظيف) · beautiful (جميل)",grammar:"الصفة تأتي قبل الاسم غالبًا: a big house, a blue bag.",reading:"I have a small blue bag. My school is big and clean. It has a beautiful library and a large playground.",listening:"The classroom is clean. The walls are white, and the desks are brown.",listeningQuestions:[{"prompt":"What colour are the classroom walls?","options":["White","Blue","Brown"],"answer":"White"},{"prompt":"What colour are the desks?","options":["Brown","White","Green"],"answer":"Brown"}],speak:"صف حقيبتك ومدرستك بثلاث صفات لكل واحدة.",task:"اكتب 5 أوصاف لأشياء حولك.",check:"Choose: a (red small / small red) car.",speakingLines:["The classroom is clean.","The walls are white, and the desks are brown."]},
        {title:"Places and prepositions",words:"next to (بجانب) · behind (خلف) · between (بين) · opposite (مقابل)",grammar:"استخدم in, on, under, next to, behind لوصف المكان.",reading:"The library is next to the school office. The playground is behind the classrooms. The bus stop is opposite the main gate.",listening:"The book is on the desk. The pencil is under the chair.",listeningQuestions:[{"prompt":"Where is the book?","options":["On the desk","Under the chair","In the bag"],"answer":"On the desk"},{"prompt":"Where is the pencil?","options":["Under the chair","On the desk","Behind the door"],"answer":"Under the chair"}],speak:"صف مكان ثلاثة أشياء في غرفتك.",task:"ارسم خريطة بسيطة واكتب 5 جمل عن المواقع.",check:"The bag is ___ the table. (under / between).",speakingLines:["The book is on the desk.","The pencil is under the chair."]},
        {title:"Can and can't",words:"swim (يسبح) · draw (يرسم) · speak (يتحدث) · ride (يركب)",grammar:"can + الفعل الأساسي للقدرة: I can swim. النفي can't.",reading:"Maha can draw very well. Her brother can ride a bike, but he can't swim. They can speak Arabic and are learning English.",listening:"I can play chess, but I can't play the guitar. My sister can sing.",listeningQuestions:[{"prompt":"What can the speaker play?","options":["Chess","The guitar","The piano"],"answer":"Chess"},{"prompt":"What can the speaker's sister do?","options":["Sing","Swim","Draw"],"answer":"Sing"}],speak:"اذكر 3 أشياء تستطيع فعلها وشيئًا لا تستطيع فعله.",task:"اكتب 6 جمل باستخدام can وcan't.",check:"He can ___ football. (plays / play).",speakingLines:["I can play chess, but I can't play the guitar.","My sister can sing."]},
        {title:"Food and some/any",words:"rice (أرز) · apple (تفاحة) · water (ماء) · vegetables (خضراوات)",grammar:"some في الجمل المثبتة غالبًا، وany في السؤال والنفي.",reading:"For lunch, I eat rice and chicken. I drink water. I like apples and vegetables. I don't drink any cola during the week.",listening:"Are there any apples? Yes, there are some apples on the table.",listeningQuestions:[{"prompt":"What is on the table?","options":["Some apples","Some bananas","Some oranges"],"answer":"Some apples"},{"prompt":"Does the speaker ask about apples?","options":["Yes","No","The speaker asks about oranges"],"answer":"Yes"}],speak:"صف وجبة تحبها واسأل زميلك عن الطعام.",task:"اكتب قائمة طعام واستخدم some وany في 4 جمل.",check:"There aren't ___ bananas. (some / any).",speakingLines:["Are there any apples?","Yes, there are some apples on the table."]},
        {title:"Present continuous",words:"reading (يقرأ الآن) · playing (يلعب الآن) · writing (يكتب) · listening (يستمع)",grammar:"am/is/are + verb-ing لشيء يحدث الآن.",reading:"Look at the park! A boy is riding a bike. Two girls are playing. A man is reading a book, and a dog is running.",listening:"I am doing my homework now. My brother is watching TV.",listeningQuestions:[{"prompt":"What is the speaker doing now?","options":["Doing homework","Watching TV","Playing football"],"answer":"Doing homework"},{"prompt":"What is the speaker's brother watching?","options":["TV","A film at the cinema","A football match"],"answer":"TV"}],speak:"صف ما يفعله أفراد أسرتك الآن.",task:"اكتب 5 جمل تبدأ بـI am أو He is أو They are.",check:"They ___ playing now. (is / are).",speakingLines:["I am doing my homework now.","My brother is watching TV."]},
        {title:"Weekly review 2",words:"راجع كلمات الأماكن والطعام والقدرات",grammar:"راجع there is/are والصفات وحروف المكان وcan والمضارع المستمر.",reading:"There is a park near my home. Children can play there. Some people are walking, and others are sitting under the trees.",listening:"The park is behind the library. There are many trees, and children are playing.",listeningQuestions:[{"prompt":"Where is the park?","options":["Behind the library","Next to the school","Opposite the shop"],"answer":"Behind the library"},{"prompt":"What are the children doing?","options":["Playing","Reading","Sleeping"],"answer":"Playing"}],speak:"صف مكانًا تحبه في 45 ثانية.",task:"حل 10 أسئلة قصيرة واكتب فقرة من 5 جمل عن مكانك المفضل.",check:"اكتب مثالًا على there are ومثالًا على can ومثالًا على present continuous.",speakingLines:["The park is behind the library.","There are many trees, and children are playing."]}
      ]},
      {title:"الأسبوع 3: الحديث عن الماضي والخطط",focus:"الماضي البسيط، المستقبل، الأسئلة",days:[
        {title:"Past simple: was and were",words:"yesterday (أمس) · last week (الأسبوع الماضي) · happy (سعيد) · tired (متعب)",grammar:"was مع I/he/she، وwere مع you/we/they.",reading:"Yesterday was Friday. I was at home with my family. We were happy because my cousins were visiting us.",listening:"I was tired yesterday, but my friends were excited about the game.",listeningQuestions:[{"prompt":"How did the speaker feel yesterday?","options":["Tired","Bored","Angry"],"answer":"Tired"},{"prompt":"How did the speaker's friends feel?","options":["Excited","Tired","Sad"],"answer":"Excited"}],speak:"صف كيف كنت أمس وأين كنت.",task:"اكتب 5 جمل باستخدام was وwere.",check:"They ___ at school yesterday. (was / were).",speakingLines:["Yesterday was Friday.","I was at home with my family.","We were happy because my cousins were visiting us."]},
        {title:"Past simple: regular verbs",words:"visited (زار) · watched (شاهد) · played (لعب) · cleaned (نظف)",grammar:"أضف -ed للأفعال المنتظمة في الماضي، وانتبه للنطق.",reading:"Last weekend, I visited my uncle. We watched a film, played a game, and cleaned the garden.",listening:"We played football yesterday. Then we watched a short film.",listeningQuestions:[{"prompt":"What did the speakers do?","options":["Played football","Went swimming","Visited a museum"],"answer":"Played football"},{"prompt":"What did they watch afterwards?","options":["A short film","A match","A music show"],"answer":"A short film"}],speak:"تحدث عن عطلة نهاية الأسبوع الماضية بثلاثة أفعال.",task:"اكتب 6 جمل عن أمس باستخدام أفعال منتظمة.",check:"Yesterday, I ___ my room. (clean / cleaned).",speakingLines:["We played football yesterday.","Then we watched a short film."]},
        {title:"Past simple: common irregular verbs",words:"went (ذهب) · ate (أكل) · saw (رأى) · bought (اشترى)",grammar:"احفظ الأفعال الشائعة غير المنتظمة: go/went, eat/ate, see/saw, buy/bought.",reading:"Last Saturday, we went to the beach. We ate sandwiches, saw a beautiful sunset, and bought ice cream.",listening:"I went to the shop and bought a notebook. Then I ate lunch at home.",listeningQuestions:[{"prompt":"Where did the speaker go?","options":["To the shop","To school","To the park"],"answer":"To the shop"},{"prompt":"What did the speaker buy?","options":["A notebook","A pencil case","A storybook"],"answer":"A notebook"}],speak:"احكِ عن رحلة قصيرة باستخدام went وate وsaw.",task:"اكتب 5 جمل بالماضي باستخدام أفعال غير منتظمة.",check:"She ___ a new book yesterday. (buy / bought).",speakingLines:["I went to the shop and bought a notebook.","Then I ate lunch at home."]},
        {title:"Questions with do/does/did",words:"what (ماذا) · where (أين) · when (متى) · why (لماذا)",grammar:"Do مع I/you/we/they، وdoes مع he/she، وdid للماضي؛ بعدها الفعل الأساسي.",reading:"Where do you live? I live in Dammam. What does your brother like? He likes football. What did you do yesterday? I studied English.",listening:"Did you visit your friend? Yes, I did. Does he play tennis? No, he doesn't.",listeningQuestions:[{"prompt":"Did the speaker visit a friend?","options":["Yes","No","The speaker does not say"],"answer":"Yes"},{"prompt":"Does the other person play tennis?","options":["No","Yes","Only on Fridays"],"answer":"No"}],speak:"اسأل وأجب عن 5 أسئلة عن الروتين والماضي.",task:"اكتب 6 أسئلة تبدأ بـDo/Does/Did/What/Where.",check:"___ she like English? (Do / Does).",speakingLines:["Did you visit your friend?","Does he play tennis?","No, he doesn't."]},
        {title:"Future with going to",words:"tomorrow (غدًا) · plan (خطة) · visit (يزور) · study (يدرس)",grammar:"am/is/are going to + الفعل للتعبير عن خطة مستقبلية.",reading:"Tomorrow, I am going to study English. My family is going to visit my grandparents. We are going to have lunch together.",listening:"I'm going to play football after school. Then I'm going to do my homework.",listeningQuestions:[{"prompt":"What is the speaker going to do after school?","options":["Play football","Visit a friend","Go shopping"],"answer":"Play football"},{"prompt":"What will the speaker do after that?","options":["Do homework","Watch TV","Read a story"],"answer":"Do homework"}],speak:"اذكر ثلاث خطط للغد.",task:"اكتب 5 جمل عن خططك مستخدمًا going to.",check:"We are going to ___ our grandparents. (visit / visits).",speakingLines:["I'm going to play football after school.","Then I'm going to do my homework."]},
        {title:"Object pronouns",words:"me (إياي) · him (إياه) · her (إياها) · them (إياهم)",grammar:"me, you, him, her, it, us, them تأتي بعد الفعل أو حرف الجر.",reading:"I have a friend called Faisal. I see him at school. He helps me with maths, and I help him with English.",listening:"My teacher knows us. We listen to her, and she helps them too.",listeningQuestions:[{"prompt":"Who does the teacher know?","options":["Us","Them only","Her family"],"answer":"Us"},{"prompt":"Who helps them?","options":["The teacher","The students","Their parents"],"answer":"The teacher"}],speak:"تحدث عن صديقك مستخدمًا him أو her أو them.",task:"استبدل الأسماء بضمائر المفعول في 6 جمل.",check:"I like Sara. I sit next to ___. (she / her).",speakingLines:["My teacher knows us.","We listen to her, and she helps them too."]},
        {title:"Weekly review 3",words:"راجع أفعال الماضي والأسئلة",grammar:"راجع was/were والماضي المنتظم وغير المنتظم وdo/does/did وgoing to.",reading:"Last week, I visited my cousin. Tomorrow, I am going to visit him again. We are going to play a game and study together.",listening:"Did you see your cousin? Yes, I did. Are you going to visit him tomorrow? Yes, I am.",listeningQuestions:[{"prompt":"Did the speaker see their cousin?","options":["Yes","No","Not mentioned"],"answer":"Yes"},{"prompt":"Are they going to visit the cousin tomorrow?","options":["Yes","No","Next week"],"answer":"Yes"}],speak:"قارن بين ما فعلته أمس وما ستفعله غدًا.",task:"اختبار قصير من 12 سؤالًا وفقرة من 6 جمل.",check:"اكتب سؤالًا في المضارع وسؤالًا في الماضي.",speakingLines:["Did you see your cousin?","Are you going to visit him tomorrow?"]}
      ]},
      {title:"الأسبوع 4: التواصل والفهم وبناء عادة التعلم",focus:"المراجعة والقراءة والاستماع والتعبير",days:[
        {title:"Daily English questions",words:"usually (عادة) · sometimes (أحيانًا) · never (أبدًا) · always (دائمًا)",grammar:"ظروف التكرار تأتي غالبًا قبل الفعل الأساسي وبعد be.",reading:"I usually walk to the bus stop. I sometimes listen to English stories. I always do my homework, and I never go to bed very late.",listening:"How often do you read? I usually read every day. Do you sometimes watch English videos? Yes, I do.",listeningQuestions:[{"prompt":"How often does the speaker usually read?","options":["Every day","Once a week","Never"],"answer":"Every day"},{"prompt":"Do they sometimes watch English videos?","options":["Yes","No","Only at school"],"answer":"Yes"}],speak:"صف عدد مرات قيامك بأربعة أنشطة.",task:"اكتب 6 جمل باستخدام always, usually, sometimes, never.",check:"I ___ play football on Fridays. (usually / am usually).",speakingLines:["How often do you read?","I usually read every day.","Do you sometimes watch English videos?"]},
        {title:"Reading a short description",words:"quiet (هادئ) · friendly (ودود) · busy (مزدحم) · near (قريب)",grammar:"ابحث عن الكلمات المفتاحية والأسماء والصفات لفهم النص.",reading:"My town is busy but beautiful. There are many shops and parks. The people are friendly. My favourite place is a quiet park near my home.",listening:"The speaker likes the park because it is quiet and close to home.",listeningQuestions:[{"prompt":"What place does the speaker like?","options":["The park","The library","The sports centre"],"answer":"The park"},{"prompt":"Why does the speaker like it?","options":["It is quiet and close to home","It is very busy","It has a large shop"],"answer":"It is quiet and close to home"}],speak:"صف مدينتك أو حيّك في 5 جمل.",task:"اقرأ النص مرتين، ثم اكتب 3 معلومات صحيحة عنه.",check:"Where is the favourite place?",speakingLines:["My town is busy but beautiful.","There are many shops and parks.","The people are friendly."]},
        {title:"Listening for names, numbers and places",words:"address (عنوان) · number (رقم) · station (محطة) · entrance (مدخل)",grammar:"ركز على الأرقام وأسماء الأماكن عند الاستماع، واطلب إعادة المعلومة إن لزم.",reading:"The sports centre is on King Road. It opens at 4 p.m. The entrance is beside the large supermarket.",listening:"My class starts at five fifteen. The sports centre is on King Road, next to the supermarket.",listeningQuestions:[{"prompt":"When does the class start?","options":["At five fifteen","At four thirty","At six o'clock"],"answer":"At five fifteen"},{"prompt":"Where is the sports centre?","options":["On King Road","On Green Street","Next to the school"],"answer":"On King Road"}],speak:"اقرأ معلومات المكان والوقت بوضوح ثم أعدها من الذاكرة.",task:"استخرج المكان والوقت والشارع من النص دون النظر إليه بعد الاستماع.",check:"What time does the class start?",speakingLines:["My class starts at five fifteen.","The sports centre is on King Road, next to the supermarket."]},
        {title:"Describing people",words:"tall (طويل) · short (قصير) · kind (لطيف) · clever (ذكي)",grammar:"استخدم be + adjective: He is kind. واستخدم has got لوصف المظهر: She has got brown eyes.",reading:"My best friend is tall and friendly. He has short black hair. He is clever and funny. We play football together after school.",listening:"My sister is short. She has long hair and brown eyes. She is very kind.",listeningQuestions:[{"prompt":"How tall is the speaker's sister?","options":["She is short","She is tall","She is medium height"],"answer":"She is short"},{"prompt":"What colour are her eyes?","options":["Brown","Blue","Green"],"answer":"Brown"}],speak:"صف شخصًا تعرفه دون ذكر اسمه.",task:"اكتب 5 جمل عن شخص باستخدام is وhas got.",check:"She ___ long hair. (have got / has got).",speakingLines:["My sister is short.","She has long hair and brown eyes.","She is very kind."]},
        {title:"Simple instructions and sequence",words:"first (أولًا) · next (بعد ذلك) · then (ثم) · finally (أخيرًا)",grammar:"رتب التعليمات باستخدام first, next, then, finally.",reading:"How to make a sandwich: First, take two slices of bread. Next, add cheese. Then, add tomato. Finally, put the bread together.",listening:"First, wash your hands. Then, prepare the food. Finally, clean the table.",listeningQuestions:[{"prompt":"What should you do first?","options":["Wash your hands","Prepare the food","Clean the table"],"answer":"Wash your hands"},{"prompt":"What should you do finally?","options":["Clean the table","Wash your hands","Prepare the food"],"answer":"Clean the table"}],speak:"اشرح طريقة إعداد وجبة أو لعبة في أربع خطوات.",task:"اكتب 4 تعليمات مرتبة مستخدمًا كلمات التسلسل.",check:"Which word shows the last step? (First / Finally).",speakingLines:["First, wash your hands.","Then, prepare the food.","Finally, clean the table."]},
        {title:"My first English paragraph",words:"because (لأن) · and (و) · but (لكن) · also (أيضًا)",grammar:"اربط جملًا قصيرة باستخدام and, but, because.",reading:"My name is Amer. I am a student in the first intermediate grade. I live in Saudi Arabia. I like sports because they are fun, and I also enjoy learning English.",listening:"Amer is a student. He likes sports and enjoys learning English.",listeningQuestions:[{"prompt":"Who is Amer?","options":["A student","A teacher","A doctor"],"answer":"A student"},{"prompt":"What does Amer enjoy learning?","options":["English","Science","Maths"],"answer":"English"}],speak:"تحدث عن نفسك لمدة دقيقة باستخدام جمل مترابطة.",task:"اكتب فقرة من 6–8 جمل عن نفسك واهتماماتك.",check:"Join: I like English. It is useful. Use because.",speakingLines:["Amer is a student.","He likes sports and enjoys learning English."]},
        {title:"Monthly review and next level check",words:"راجع أهم 40 كلمة تعلمتها",grammar:"راجع be، المضارع، الماضي، المستقبل، الأسئلة، المكان والضمائر.",reading:"Learning English takes time. A little practice every day can help. Read short texts, listen carefully, learn new words, and speak without fear of making mistakes.",listening:"I practise English for thirty minutes every day. I review old words and learn a few new words. I feel more confident now.",listeningQuestions:[{"prompt":"How long does the speaker practise English every day?","options":["Thirty minutes","Fifteen minutes","One hour"],"answer":"Thirty minutes"},{"prompt":"What does the speaker review?","options":["Old words","Only new grammar","Maths exercises"],"answer":"Old words"}],speak:"قدم نفسك وتحدث عن يومك وأمس وخطط الغد.",task:"اختبار ختامي: مفردات 10، قواعد 10، قراءة 5، استماع 5، وتسجيل حديث دقيقة.",check:"اكتب جملة عن اليوم، وجملة عن أمس، وجملة عن الغد.",speakingLines:["I practise English for thirty minutes every day.","I review old words and learn a few new words.","I feel more confident now."]}
      ]}
    ]
  },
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
              "prompt": "I ___ this course for six weeks.",
              "options": [
                "have been taking",
                "have taken yesterday",
                "have taking"
              ],
              "answer": "have been taking",
              "explanation": "for six weeks تدل على مدة نشاط مستمر."
            },
            {
              "prompt": "The team ___ two reports so far.",
              "options": [
                "has written",
                "has been writing yesterday",
                "wrote since now"
              ],
              "answer": "has written",
              "explanation": "عدد التقارير المكتملة يركز على النتيجة."
            },
            {
              "prompt": "Which verb is normally a stative verb here?",
              "options": [
                "know",
                "run",
                "write"
              ],
              "answer": "know",
              "explanation": "know من أفعال الحالة ويستخدم غالبًا في simple."
            },
            {
              "prompt": "I ___ her since primary school.",
              "options": [
                "have known",
                "have been knowing",
                "knew since"
              ],
              "answer": "have known",
              "explanation": "know لا يستخدم عادة في continuous بهذا المعنى."
            }
          ],
          "reading": "Maha has been researching urban gardens for three months. She has interviewed residents, compared planting methods and collected photographs. She has already published a short report, but she has not finished evaluating the results. Her work shows how a small community project can create lasting change.",
          "listening": "Maha has been volunteering at the community garden since September. She has planted herbs every weekend and has recently started recording how much water each bed needs. The coordinator says the records have already helped the team reduce waste, although they have not finished comparing the seasonal results.",
          "speakingLines": [
            "I have been examining this issue for several weeks.",
            "The evidence suggests that the situation is still developing.",
            "I have already identified two areas that need further attention."
          ],
          "speak": "Give a two-minute update on a project you have worked on. Explain how long you have been involved, what you have achieved so far and what still needs attention. Use the present perfect simple and continuous accurately.",
          "task": "Write 140–170 words about a project you have been working on. Explain what you have achieved, what you have been doing recently and what remains unfinished. Use both present perfect forms meaningfully.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: present perfect simple vs continuous.",
          "readingQuestions": [
            {
              "prompt": "How long has Maha been researching?",
              "options": [
                "Three months",
                "A short report",
                "Evaluating the results"
              ],
              "answer": "Three months"
            },
            {
              "prompt": "What has she already published?",
              "options": [
                "A short report",
                "Three months",
                "Evaluating the results"
              ],
              "answer": "A short report"
            },
            {
              "prompt": "What has she not finished?",
              "options": [
                "Evaluating the results",
                "Three months",
                "A short report"
              ],
              "answer": "Evaluating the results"
            },
            {
              "prompt": "What can the project create?",
              "options": [
                "Lasting change",
                "Three months",
                "A short report"
              ],
              "answer": "Lasting change"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "How long has Maha been volunteering?",
              "options": [
                "Since September",
                "Since last week",
                "For one day"
              ],
              "answer": "Since September"
            },
            {
              "prompt": "What has she recently started doing?",
              "options": [
                "Recording water use",
                "Selling the herbs",
                "Training new volunteers"
              ],
              "answer": "Recording water use"
            },
            {
              "prompt": "What have the records helped the team do?",
              "options": [
                "Reduce waste",
                "Increase the garden size",
                "Change the location"
              ],
              "answer": "Reduce waste"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: How long has Maha been researching?",
              "options": [
                "Three months",
                "A short report",
                "Evaluating the results"
              ],
              "answer": "Three months"
            },
            {
              "prompt": "مراجعة قراءة 2: What has she already published?",
              "options": [
                "A short report",
                "Three months",
                "Evaluating the results"
              ],
              "answer": "A short report"
            },
            {
              "prompt": "مراجعة استماع 1: How long has Maha been volunteering?",
              "options": [
                "Since September",
                "Since last week",
                "For one day"
              ],
              "answer": "Since September"
            },
            {
              "prompt": "مراجعة استماع 2: What has she recently started doing?",
              "options": [
                "Recording water use",
                "Selling the herbs",
                "Training new volunteers"
              ],
              "answer": "Recording water use"
            },
            {
              "prompt": "مراجعة القاعدة: I ___ this course for six weeks.",
              "options": [
                "have been taking",
                "have taken yesterday",
                "have taking"
              ],
              "answer": "have been taking",
              "explanation": "for six weeks تدل على مدة نشاط مستمر."
            },
            {
              "prompt": "مراجعة القاعدة: The team ___ two reports so far.",
              "options": [
                "has written",
                "has been writing yesterday",
                "wrote since now"
              ],
              "answer": "has written",
              "explanation": "عدد التقارير المكتملة يركز على النتيجة."
            },
            {
              "prompt": "مراجعة القاعدة: Which verb is normally a stative verb here?",
              "options": [
                "know",
                "run",
                "write"
              ],
              "answer": "know",
              "explanation": "know من أفعال الحالة ويستخدم غالبًا في simple."
            },
            {
              "prompt": "مراجعة القاعدة: I ___ her since primary school.",
              "options": [
                "have known",
                "have been knowing",
                "knew since"
              ],
              "answer": "have known",
              "explanation": "know لا يستخدم عادة في continuous بهذا المعنى."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">نستخدم present perfect simple للإنجاز أو النتيجة، وcontinuous للتركيز على نشاط استمر مدة أو تكرر مؤخرًا. مع أفعال الحالة مثل know نستخدم simple غالبًا.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">She has completed three reports. (النتيجة) / She has been preparing the report all morning. (النشاط ومدته).</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">I ___ this course for six weeks.</h3><p dir=\"ltr\"><b>have been taking</b></p><p dir=\"rtl\">for six weeks تدل على مدة نشاط مستمر.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "She has extensive experience in project management.",
              "لديها خبرة واسعة في إدارة المشاريع."
            ],
            [
              "Completing the course was a major achievement.",
              "كان إكمال الدورة إنجازًا مهمًا."
            ],
            [
              "The ongoing study will continue until June.",
              "ستستمر الدراسة الجارية حتى يونيو."
            ],
            [
              "The report provides evidence of improvement.",
              "يقدم التقرير دليلًا على التحسن."
            ]
          ]
        },
        {
          "title": "Narrative tenses",
          "words": "incident (حادثة) · witness (شاهد) · sequence (تسلسل) · unexpected (غير متوقع)",
          "grammar": "past simple, past continuous and past perfect",
          "grammarQuestions": [
            {
              "prompt": "While we ___, the lights went out.",
              "options": [
                "were working",
                "had worked",
                "work"
              ],
              "answer": "were working",
              "explanation": "العمل كان مستمرًا عند وقوع الحدث."
            },
            {
              "prompt": "By the time I arrived, the film ___.",
              "options": [
                "had started",
                "was starting tomorrow",
                "has start"
              ],
              "answer": "had started",
              "explanation": "بدأ الفيلم قبل وصولي."
            },
            {
              "prompt": "She ___ the email and then called me.",
              "options": [
                "read",
                "was reading when yesterday",
                "had reading"
              ],
              "answer": "read",
              "explanation": "حدثان متتابعان في الماضي البسيط."
            },
            {
              "prompt": "The guests had left before the host ___.",
              "options": [
                "returned",
                "had return",
                "was return"
              ],
              "answer": "returned",
              "explanation": "الحدث الأسبق past perfect، واللاحق past simple."
            }
          ],
          "reading": "When the museum guide arrived, the visitors had already gathered in the entrance hall. A technician was checking the sound system when the lights suddenly went out. Nobody panicked because the staff had prepared an emergency plan.",
          "listening": "When the alarm sounded, the visitors were watching a short film. The guide had already explained the emergency procedure, so everyone left calmly. A technician later discovered that a sensor had triggered the alarm while a cleaner was moving equipment nearby.",
          "speakingLines": [
            "While the visitors were waiting, the guide had prepared an alternative route.",
            "The interruption changed the sequence of events.",
            "By the time the system restarted, the team had completed its checks."
          ],
          "speak": "Tell a three-minute story about an unexpected event. Set the scene, describe an action in progress, and explain what had happened before the main event. Use at least three narrative tenses.",
          "task": "Write a 150–180-word narrative about an unexpected interruption during an important event. Establish the background, show what was happening and make clear which actions had already occurred.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: past simple, past continuous and past perfect.",
          "readingQuestions": [
            {
              "prompt": "Where had the visitors gathered?",
              "options": [
                "In the entrance hall",
                "In the museum café",
                "Outside the main gate"
              ],
              "answer": "In the entrance hall"
            },
            {
              "prompt": "What was the technician checking?",
              "options": [
                "The sound system",
                "The emergency lights",
                "The visitor register"
              ],
              "answer": "The sound system"
            },
            {
              "prompt": "What happened to the lights?",
              "options": [
                "They went out",
                "In the entrance hall",
                "The sound system"
              ],
              "answer": "They went out"
            },
            {
              "prompt": "Why did nobody panic?",
              "options": [
                "The staff had prepared an emergency plan",
                "The visitors had left the museum",
                "The technician had repaired the lights"
              ],
              "answer": "The staff had prepared an emergency plan"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What were the visitors doing when the alarm sounded?",
              "options": [
                "Watching a film",
                "Leaving the building",
                "Speaking to the technician"
              ],
              "answer": "Watching a film"
            },
            {
              "prompt": "What had the guide explained earlier?",
              "options": [
                "The emergency procedure",
                "The film schedule",
                "The equipment list"
              ],
              "answer": "The emergency procedure"
            },
            {
              "prompt": "What triggered the alarm?",
              "options": [
                "A sensor",
                "A power cut",
                "A visitor's phone"
              ],
              "answer": "A sensor"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: Where had the visitors gathered?",
              "options": [
                "In the entrance hall",
                "In the museum café",
                "Outside the main gate"
              ],
              "answer": "In the entrance hall"
            },
            {
              "prompt": "مراجعة قراءة 2: What was the technician checking?",
              "options": [
                "The sound system",
                "The emergency lights",
                "The visitor register"
              ],
              "answer": "The sound system"
            },
            {
              "prompt": "مراجعة استماع 1: What were the visitors doing when the alarm sounded?",
              "options": [
                "Watching a film",
                "Leaving the building",
                "Speaking to the technician"
              ],
              "answer": "Watching a film"
            },
            {
              "prompt": "مراجعة استماع 2: What had the guide explained earlier?",
              "options": [
                "The emergency procedure",
                "The film schedule",
                "The equipment list"
              ],
              "answer": "The emergency procedure"
            },
            {
              "prompt": "مراجعة القاعدة: While we ___, the lights went out.",
              "options": [
                "were working",
                "had worked",
                "work"
              ],
              "answer": "were working",
              "explanation": "العمل كان مستمرًا عند وقوع الحدث."
            },
            {
              "prompt": "مراجعة القاعدة: By the time I arrived, the film ___.",
              "options": [
                "had started",
                "was starting tomorrow",
                "has start"
              ],
              "answer": "had started",
              "explanation": "بدأ الفيلم قبل وصولي."
            },
            {
              "prompt": "مراجعة القاعدة: She ___ the email and then called me.",
              "options": [
                "read",
                "was reading when yesterday",
                "had reading"
              ],
              "answer": "read",
              "explanation": "حدثان متتابعان في الماضي البسيط."
            },
            {
              "prompt": "مراجعة القاعدة: The guests had left before the host ___.",
              "options": [
                "returned",
                "had return",
                "was return"
              ],
              "answer": "returned",
              "explanation": "الحدث الأسبق past perfect، واللاحق past simple."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">past simple للأحداث المتتابعة، past continuous للخلفية أو الحدث الجاري، وpast perfect لما وقع قبل حدث ماضٍ آخر.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">I was driving when I saw the sign. The road had closed before I arrived.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">While we ___, the lights went out.</h3><p dir=\"ltr\"><b>were working</b></p><p dir=\"rtl\">العمل كان مستمرًا عند وقوع الحدث.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The incident was reported to the site manager.",
              "أُبلغ مدير الموقع بالحادثة."
            ],
            [
              "A witness described what happened.",
              "وصف شاهد ما حدث."
            ],
            [
              "The sequence of events was carefully recorded.",
              "سُجل تسلسل الأحداث بعناية."
            ],
            [
              "The unexpected result changed our plans.",
              "غيّرت النتيجة غير المتوقعة خططنا."
            ]
          ]
        },
        {
          "title": "Future probability and plans",
          "words": "forecast (توقع) · deadline (موعد نهائي) · arrangement (ترتيب) · possibility (احتمال)",
          "grammar": "will, going to, present continuous and future continuous",
          "grammarQuestions": [
            {
              "prompt": "We ___ the director at 10; the appointment is fixed.",
              "options": [
                "are meeting",
                "meet yesterday",
                "will have meet"
              ],
              "answer": "are meeting",
              "explanation": "موعد متفق عليه، present continuous."
            },
            {
              "prompt": "Look at those dark clouds. It ___.",
              "options": [
                "is going to rain",
                "rains yesterday",
                "will raining"
              ],
              "answer": "is going to rain",
              "explanation": "توقع مبني على دليل حاضر."
            },
            {
              "prompt": "This time tomorrow, I ___ to Jeddah.",
              "options": [
                "will be travelling",
                "travelled",
                "am travel"
              ],
              "answer": "will be travelling",
              "explanation": "حدث سيكون جاريًا في وقت مستقبلي محدد."
            },
            {
              "prompt": "The phone is ringing. I ___ it.",
              "options": [
                "will answer",
                "am going to answered",
                "will answering"
              ],
              "answer": "will answer",
              "explanation": "قرار لحظي."
            }
          ],
          "reading": "The research team is meeting the director on Tuesday. They are going to present their findings, and they expect the new system will reduce waiting times. By the end of the month, they will have completed the first stage.",
          "listening": "Our team is meeting the client on Thursday afternoon. We are going to show a working model, and I think they will approve the design. At this time next week, we will be testing the first version, provided the parts arrive on schedule.",
          "speakingLines": [
            "By the end of the project, we will have evaluated the main outcomes.",
            "We are meeting the coordinator next week to discuss the schedule.",
            "The results may influence our future plans."
          ],
          "speak": "Explain your plans for an upcoming project. Distinguish a fixed arrangement, an intention, a prediction and an action that will be in progress at a future time.",
          "task": "Write 140–170 words outlining a realistic plan for a project. Include a fixed arrangement, an intention, a prediction and one future continuous sentence.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: will, going to, present continuous and future continuous.",
          "readingQuestions": [
            {
              "prompt": "When is the team meeting the director?",
              "options": [
                "On Tuesday",
                "Their findings",
                "Waiting times"
              ],
              "answer": "On Tuesday"
            },
            {
              "prompt": "What are they going to present?",
              "options": [
                "Their findings",
                "On Tuesday",
                "Waiting times"
              ],
              "answer": "Their findings"
            },
            {
              "prompt": "What may the new system reduce?",
              "options": [
                "Waiting times",
                "On Tuesday",
                "Their findings"
              ],
              "answer": "Waiting times"
            },
            {
              "prompt": "What will they have completed by month end?",
              "options": [
                "The first stage",
                "On Tuesday",
                "Their findings"
              ],
              "answer": "The first stage"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "When is the team meeting the client?",
              "options": [
                "Thursday afternoon",
                "Friday morning",
                "Next month"
              ],
              "answer": "Thursday afternoon"
            },
            {
              "prompt": "What is the team going to show?",
              "options": [
                "A working model",
                "A finished report",
                "A new office"
              ],
              "answer": "A working model"
            },
            {
              "prompt": "What will they be doing this time next week?",
              "options": [
                "Testing the first version",
                "Meeting the supplier",
                "Printing the final design"
              ],
              "answer": "Testing the first version"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: When is the team meeting the director?",
              "options": [
                "On Tuesday",
                "Their findings",
                "Waiting times"
              ],
              "answer": "On Tuesday"
            },
            {
              "prompt": "مراجعة قراءة 2: What are they going to present?",
              "options": [
                "Their findings",
                "On Tuesday",
                "Waiting times"
              ],
              "answer": "Their findings"
            },
            {
              "prompt": "مراجعة استماع 1: When is the team meeting the client?",
              "options": [
                "Thursday afternoon",
                "Friday morning",
                "Next month"
              ],
              "answer": "Thursday afternoon"
            },
            {
              "prompt": "مراجعة استماع 2: What is the team going to show?",
              "options": [
                "A working model",
                "A finished report",
                "A new office"
              ],
              "answer": "A working model"
            },
            {
              "prompt": "مراجعة القاعدة: We ___ the director at 10; the appointment is fixed.",
              "options": [
                "are meeting",
                "meet yesterday",
                "will have meet"
              ],
              "answer": "are meeting",
              "explanation": "موعد متفق عليه، present continuous."
            },
            {
              "prompt": "مراجعة القاعدة: Look at those dark clouds. It ___.",
              "options": [
                "is going to rain",
                "rains yesterday",
                "will raining"
              ],
              "answer": "is going to rain",
              "explanation": "توقع مبني على دليل حاضر."
            },
            {
              "prompt": "مراجعة القاعدة: This time tomorrow, I ___ to Jeddah.",
              "options": [
                "will be travelling",
                "travelled",
                "am travel"
              ],
              "answer": "will be travelling",
              "explanation": "حدث سيكون جاريًا في وقت مستقبلي محدد."
            },
            {
              "prompt": "مراجعة القاعدة: The phone is ringing. I ___ it.",
              "options": [
                "will answer",
                "am going to answered",
                "will answering"
              ],
              "answer": "will answer",
              "explanation": "قرار لحظي."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">will للتوقع أو القرار اللحظي، going to للنية أو الدليل، present continuous للترتيب المؤكد، وfuture continuous لحدث جارٍ في وقت مستقبلي.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">I am meeting the client on Thursday. Look at those clouds: it is going to rain. This time tomorrow, I will be travelling.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">We ___ the director at 10; the appointment is fixed.</h3><p dir=\"ltr\"><b>are meeting</b></p><p dir=\"rtl\">موعد متفق عليه، present continuous.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The forecast predicts heavy rain tomorrow.",
              "تشير التوقعات إلى أمطار غزيرة غدًا."
            ],
            [
              "We must meet the deadline on Friday.",
              "يجب أن نلتزم بالموعد النهائي يوم الجمعة."
            ],
            [
              "The arrangement has been confirmed by email.",
              "تم تأكيد الترتيب عبر البريد."
            ],
            [
              "There is a possibility of further delays.",
              "هناك احتمال لحدوث تأخيرات إضافية."
            ]
          ]
        },
        {
          "title": "Conditionals review",
          "words": "consequence (نتيجة) · alternative (بديل) · regret (ندم) · outcome (حصيلة)",
          "grammar": "zero, first, second and third conditionals",
          "grammarQuestions": [
            {
              "prompt": "If water reaches 100°C, it ___.",
              "options": [
                "boils",
                "will boiled",
                "would have boil"
              ],
              "answer": "boils",
              "explanation": "حقيقة عامة: zero conditional."
            },
            {
              "prompt": "If it rains tomorrow, we ___ indoors.",
              "options": [
                "will stay",
                "would stayed",
                "stay yesterday"
              ],
              "answer": "will stay",
              "explanation": "احتمال مستقبلي واقعي: first conditional."
            },
            {
              "prompt": "If I had more time, I ___ another language.",
              "options": [
                "would learn",
                "will learned",
                "would have learn"
              ],
              "answer": "would learn",
              "explanation": "افتراض غير واقعي حاليًا: second conditional."
            },
            {
              "prompt": "If they had checked, they ___ the error.",
              "options": [
                "would have avoided",
                "will avoid",
                "would avoided"
              ],
              "answer": "would have avoided",
              "explanation": "ماضٍ مخالف للواقع: third conditional."
            }
          ],
          "reading": "A school introduced a recycling programme after students suggested ways to reduce waste. If everyone separates materials correctly, the school will send less rubbish to landfill. If the building had more space, it would include a larger sorting area.",
          "listening": "The council is considering a new cycle lane. If residents support the proposal, construction will begin in June. If the road were wider, planners would add a separate bus lane too. They now regret not collecting traffic data before the first design was drawn.",
          "speakingLines": [
            "If the proposal is approved, the team will begin the next stage.",
            "If we had considered the risks earlier, we might have chosen a different approach.",
            "A small change can lead to a significant consequence."
          ],
          "speak": "Discuss a change your school or community could make. Explain a likely result, an imaginary alternative and a past opportunity that was missed. Use at least three different conditional patterns.",
          "task": "Write 150–180 words about a proposed community improvement. Include a zero/first conditional for a general or real result, a second conditional for an imagined situation and a third conditional for a past regret.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: zero, first, second and third conditionals.",
          "readingQuestions": [
            {
              "prompt": "Why did the school introduce the programme?",
              "options": [
                "Students suggested ways to reduce waste",
                "Less rubbish goes to landfill",
                "A larger sorting area"
              ],
              "answer": "Students suggested ways to reduce waste"
            },
            {
              "prompt": "What happens if everyone separates materials?",
              "options": [
                "Less rubbish goes to landfill",
                "Students suggested ways to reduce waste",
                "A larger sorting area"
              ],
              "answer": "Less rubbish goes to landfill"
            },
            {
              "prompt": "What would the building include with more space?",
              "options": [
                "A larger sorting area",
                "Students suggested ways to reduce waste",
                "Less rubbish goes to landfill"
              ],
              "answer": "A larger sorting area"
            },
            {
              "prompt": "What did students do before the school introduced the programme?",
              "options": [
                "They suggested ways to reduce waste",
                "They built a larger sorting area",
                "They sent rubbish to landfill"
              ],
              "answer": "They suggested ways to reduce waste"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What will happen if residents support the proposal?",
              "options": [
                "Construction will begin in June",
                "The plan will be cancelled",
                "Bus fares will increase"
              ],
              "answer": "Construction will begin in June"
            },
            {
              "prompt": "What would planners add if the road were wider?",
              "options": [
                "A separate bus lane",
                "More parking spaces",
                "A pedestrian bridge"
              ],
              "answer": "A separate bus lane"
            },
            {
              "prompt": "What do they regret?",
              "options": [
                "Not collecting traffic data earlier",
                "Choosing June for construction",
                "Consulting local residents"
              ],
              "answer": "Not collecting traffic data earlier"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: Why did the school introduce the programme?",
              "options": [
                "Students suggested ways to reduce waste",
                "Less rubbish goes to landfill",
                "A larger sorting area"
              ],
              "answer": "Students suggested ways to reduce waste"
            },
            {
              "prompt": "مراجعة قراءة 2: What happens if everyone separates materials?",
              "options": [
                "Less rubbish goes to landfill",
                "Students suggested ways to reduce waste",
                "A larger sorting area"
              ],
              "answer": "Less rubbish goes to landfill"
            },
            {
              "prompt": "مراجعة استماع 1: What will happen if residents support the proposal?",
              "options": [
                "Construction will begin in June",
                "The plan will be cancelled",
                "Bus fares will increase"
              ],
              "answer": "Construction will begin in June"
            },
            {
              "prompt": "مراجعة استماع 2: What would planners add if the road were wider?",
              "options": [
                "A separate bus lane",
                "More parking spaces",
                "A pedestrian bridge"
              ],
              "answer": "A separate bus lane"
            },
            {
              "prompt": "مراجعة القاعدة: If water reaches 100°C, it ___.",
              "options": [
                "boils",
                "will boiled",
                "would have boil"
              ],
              "answer": "boils",
              "explanation": "حقيقة عامة: zero conditional."
            },
            {
              "prompt": "مراجعة القاعدة: If it rains tomorrow, we ___ indoors.",
              "options": [
                "will stay",
                "would stayed",
                "stay yesterday"
              ],
              "answer": "will stay",
              "explanation": "احتمال مستقبلي واقعي: first conditional."
            },
            {
              "prompt": "مراجعة القاعدة: If I had more time, I ___ another language.",
              "options": [
                "would learn",
                "will learned",
                "would have learn"
              ],
              "answer": "would learn",
              "explanation": "افتراض غير واقعي حاليًا: second conditional."
            },
            {
              "prompt": "مراجعة القاعدة: If they had checked, they ___ the error.",
              "options": [
                "would have avoided",
                "will avoid",
                "would avoided"
              ],
              "answer": "would have avoided",
              "explanation": "ماضٍ مخالف للواقع: third conditional."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">zero conditional للحقائق، first لاحتمال واقعي، second لافتراض غير واقعي/بعيد، third لنتيجة ماضية لم تحدث. لا نستخدم will عادة بعد if في الشرط الأول.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">If water reaches 100°C, it boils. If it rains, we will stay in. If I had time, I would help. If we had left earlier, we would have arrived on time.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">If water reaches 100°C, it ___.</h3><p dir=\"ltr\"><b>boils</b></p><p dir=\"rtl\">حقيقة عامة: zero conditional.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Every decision has a possible consequence.",
              "لكل قرار نتيجة محتملة."
            ],
            [
              "We need an alternative to the current plan.",
              "نحتاج إلى بديل للخطة الحالية."
            ],
            [
              "She expressed regret about missing the meeting.",
              "أعربت عن ندمها لغيابها عن الاجتماع."
            ],
            [
              "The final outcome depends on the evidence.",
              "تعتمد الحصيلة النهائية على الأدلة."
            ]
          ]
        },
        {
          "title": "Modals of deduction",
          "words": "deduction (استنتاج) · clue (قرينة) · likely (مرجح) · unlikely (مستبعد)",
          "grammar": "must, might, could and can't for deduction",
          "grammarQuestions": [
            {
              "prompt": "The lights are on and I can hear voices. They ___ be at home.",
              "options": [
                "must",
                "can't have",
                "mustn't"
              ],
              "answer": "must",
              "explanation": "الأدلة تدعم استنتاجًا قويًا عن الحاضر."
            },
            {
              "prompt": "He was abroad all week. He ___ attended the local meeting.",
              "options": [
                "can't have",
                "must have",
                "might attends"
              ],
              "answer": "can't have",
              "explanation": "وجوده خارج البلاد يجعل الحضور مستحيلًا منطقيًا."
            },
            {
              "prompt": "I am not sure; she ___ have missed the bus.",
              "options": [
                "might",
                "mustn't",
                "can't"
              ],
              "answer": "might",
              "explanation": "might تعبر عن احتمال غير مؤكد."
            },
            {
              "prompt": "You ___ use your phone during the exam.",
              "options": [
                "mustn't",
                "might have",
                "can't have"
              ],
              "answer": "mustn't",
              "explanation": "هنا منع، لا استنتاج."
            }
          ],
          "reading": "The office is empty, but the lights are on and a laptop is still running. The manager must have left in a hurry. She might have gone to the meeting room, although she can't be far away because her phone is on the desk.",
          "listening": "The meeting room must be empty because nobody has answered the phone and the lights are off. The director may have gone home, but her coat is still here. She can't have left the building through the main entrance without taking it.",
          "speakingLines": [
            "The available evidence must point towards a clear explanation.",
            "The office might have closed earlier than usual.",
            "That explanation cannot be correct because it conflicts with the facts."
          ],
          "speak": "Look at an imagined situation in which a colleague is absent and their desk is still prepared. Make three deductions with must, might/could and can't, and explain the clues behind each conclusion.",
          "task": "Write a short incident analysis (140–170 words). Present three clues and explain what most likely happened, what may have happened and what is impossible or unlikely.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: must, might, could and can't for deduction.",
          "readingQuestions": [
            {
              "prompt": "Why does the manager probably leave quickly?",
              "options": [
                "The laptop is still running and the office is empty",
                "The meeting room",
                "Her phone is on the desk"
              ],
              "answer": "The laptop is still running and the office is empty"
            },
            {
              "prompt": "Where might she have gone?",
              "options": [
                "The meeting room",
                "The laptop is still running and the office is empty",
                "Her phone is on the desk"
              ],
              "answer": "The meeting room"
            },
            {
              "prompt": "Why can't she be far away?",
              "options": [
                "Her phone is on the desk",
                "The laptop is still running and the office is empty",
                "The meeting room"
              ],
              "answer": "Her phone is on the desk"
            },
            {
              "prompt": "What suggests that the manager may have left in a hurry?",
              "options": [
                "The laptop is still running",
                "The office has been cleaned",
                "The meeting has been cancelled"
              ],
              "answer": "The laptop is still running"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "Why does the speaker think the room is empty?",
              "options": [
                "Nobody has answered and the lights are off",
                "The meeting has been cancelled",
                "The director sent an email"
              ],
              "answer": "Nobody has answered and the lights are off"
            },
            {
              "prompt": "Where might the director have gone?",
              "options": [
                "Home",
                "The airport",
                "The conference centre"
              ],
              "answer": "Home"
            },
            {
              "prompt": "What makes the speaker doubt she used the main entrance?",
              "options": [
                "Her coat is still there",
                "Her phone is switched off",
                "The door is locked"
              ],
              "answer": "Her coat is still there"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: Why does the manager probably leave quickly?",
              "options": [
                "The laptop is still running and the office is empty",
                "The meeting room",
                "Her phone is on the desk"
              ],
              "answer": "The laptop is still running and the office is empty"
            },
            {
              "prompt": "مراجعة قراءة 2: Where might she have gone?",
              "options": [
                "The meeting room",
                "The laptop is still running and the office is empty",
                "Her phone is on the desk"
              ],
              "answer": "The meeting room"
            },
            {
              "prompt": "مراجعة استماع 1: Why does the speaker think the room is empty?",
              "options": [
                "Nobody has answered and the lights are off",
                "The meeting has been cancelled",
                "The director sent an email"
              ],
              "answer": "Nobody has answered and the lights are off"
            },
            {
              "prompt": "مراجعة استماع 2: Where might the director have gone?",
              "options": [
                "Home",
                "The airport",
                "The conference centre"
              ],
              "answer": "Home"
            },
            {
              "prompt": "مراجعة القاعدة: The lights are on and I can hear voices. They ___ be at home.",
              "options": [
                "must",
                "can't have",
                "mustn't"
              ],
              "answer": "must",
              "explanation": "الأدلة تدعم استنتاجًا قويًا عن الحاضر."
            },
            {
              "prompt": "مراجعة القاعدة: He was abroad all week. He ___ attended the local meeting.",
              "options": [
                "can't have",
                "must have",
                "might attends"
              ],
              "answer": "can't have",
              "explanation": "وجوده خارج البلاد يجعل الحضور مستحيلًا منطقيًا."
            },
            {
              "prompt": "مراجعة القاعدة: I am not sure; she ___ have missed the bus.",
              "options": [
                "might",
                "mustn't",
                "can't"
              ],
              "answer": "might",
              "explanation": "might تعبر عن احتمال غير مؤكد."
            },
            {
              "prompt": "مراجعة القاعدة: You ___ use your phone during the exam.",
              "options": [
                "mustn't",
                "might have",
                "can't have"
              ],
              "answer": "mustn't",
              "explanation": "هنا منع، لا استنتاج."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">must/might/could/can't للاستنتاج من الأدلة. في الماضي: must have / might have / can't have + التصريف الثالث. mustn't للمنع وليس للاستنتاج.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">The lights are off; they must have left. She might be at work. He can't have taken it: he was with us.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">The lights are on and I can hear voices. They ___ be at home.</h3><p dir=\"ltr\"><b>must</b></p><p dir=\"rtl\">الأدلة تدعم استنتاجًا قويًا عن الحاضر.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The deduction was based on three clear clues.",
              "استند الاستنتاج إلى ثلاث قرائن واضحة."
            ],
            [
              "A small clue helped solve the mystery.",
              "ساعدت قرينة صغيرة في حل اللغز."
            ],
            [
              "The most likely explanation is a technical fault.",
              "التفسير الأرجح هو خلل تقني."
            ],
            [
              "It is unlikely that the results will change.",
              "من غير المرجح أن تتغير النتائج."
            ]
          ]
        },
        {
          "title": "Passive reporting structures",
          "words": "reputation (سمعة) · claim (ادعاء) · source (مصدر) · evidence (أدلة)",
          "grammar": "It is said that / is believed to / is expected to",
          "grammarQuestions": [
            {
              "prompt": "People believe the site is ancient. The site ___ ancient.",
              "options": [
                "is believed to be",
                "believed being",
                "is believed be"
              ],
              "answer": "is believed to be",
              "explanation": "is believed to + base verb."
            },
            {
              "prompt": "People say the bridge was built in 1920. It is said ___ in 1920.",
              "options": [
                "to have been built",
                "to be build",
                "being built"
              ],
              "answer": "to have been built",
              "explanation": "الحدث أسبق من الاعتقاد الحالي؛ perfect infinitive passive."
            },
            {
              "prompt": "Which is the correct reporting passive?",
              "options": [
                "It is thought that the plan will work.",
                "It thought the plan working.",
                "It is think the plan works."
              ],
              "answer": "It is thought that the plan will work.",
              "explanation": "It is thought that + clause."
            },
            {
              "prompt": "The actor is believed ___ abroad now.",
              "options": [
                "to be living",
                "to have live",
                "living to"
              ],
              "answer": "to be living",
              "explanation": "حدث مستمر حاليًا: to be + -ing."
            }
          ],
          "reading": "The coastal town is known for its traditional markets. It is believed that the first market opened more than a century ago. Today, local products are sold to visitors, and the old buildings are being restored by the municipality.",
          "listening": "The old bridge is believed to date from the early twentieth century. According to the local archive, it was designed by an engineer from the region. It is expected to reopen next spring after its stone supports have been strengthened and its surface has been replaced.",
          "speakingLines": [
            "The new policy is expected to improve the service.",
            "It is widely believed that the project began several decades ago.",
            "The final decision was announced after the review."
          ],
          "speak": "Present a short report about a local landmark. Separate confirmed facts from widely held beliefs, using at least two passive reporting structures and careful source language.",
          "task": "Write 140–170 words about a historic building or public service. Distinguish verified information from reported belief and include at least two passive reporting structures.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: It is said that / is believed to / is expected to.",
          "readingQuestions": [
            {
              "prompt": "What is the town known for?",
              "options": [
                "Its traditional markets",
                "More than a century ago",
                "The old buildings"
              ],
              "answer": "Its traditional markets"
            },
            {
              "prompt": "When is the first market believed to have opened?",
              "options": [
                "More than a century ago",
                "Its traditional markets",
                "The old buildings"
              ],
              "answer": "More than a century ago"
            },
            {
              "prompt": "What is being restored?",
              "options": [
                "The old buildings",
                "Its traditional markets",
                "More than a century ago"
              ],
              "answer": "The old buildings"
            },
            {
              "prompt": "Who is restoring the old buildings?",
              "options": [
                "The municipality",
                "Visitors to the market",
                "A regional engineer"
              ],
              "answer": "The municipality"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "When is the bridge believed to date from?",
              "options": [
                "The early twentieth century",
                "The late eighteenth century",
                "The middle of the twenty-first century"
              ],
              "answer": "The early twentieth century"
            },
            {
              "prompt": "Who reportedly designed it?",
              "options": [
                "A regional engineer",
                "A foreign architect",
                "A local council member"
              ],
              "answer": "A regional engineer"
            },
            {
              "prompt": "What work is being completed?",
              "options": [
                "Strengthening supports and replacing the surface",
                "Painting nearby buildings",
                "Building a second bridge"
              ],
              "answer": "Strengthening supports and replacing the surface"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What is the town known for?",
              "options": [
                "Its traditional markets",
                "More than a century ago",
                "The old buildings"
              ],
              "answer": "Its traditional markets"
            },
            {
              "prompt": "مراجعة قراءة 2: When is the first market believed to have opened?",
              "options": [
                "More than a century ago",
                "Its traditional markets",
                "The old buildings"
              ],
              "answer": "More than a century ago"
            },
            {
              "prompt": "مراجعة استماع 1: When is the bridge believed to date from?",
              "options": [
                "The early twentieth century",
                "The late eighteenth century",
                "The middle of the twenty-first century"
              ],
              "answer": "The early twentieth century"
            },
            {
              "prompt": "مراجعة استماع 2: Who reportedly designed it?",
              "options": [
                "A regional engineer",
                "A foreign architect",
                "A local council member"
              ],
              "answer": "A regional engineer"
            },
            {
              "prompt": "مراجعة القاعدة: People believe the site is ancient. The site ___ ancient.",
              "options": [
                "is believed to be",
                "believed being",
                "is believed be"
              ],
              "answer": "is believed to be",
              "explanation": "is believed to + base verb."
            },
            {
              "prompt": "مراجعة القاعدة: People say the bridge was built in 1920. It is said ___ in 1920.",
              "options": [
                "to have been built",
                "to be build",
                "being built"
              ],
              "answer": "to have been built",
              "explanation": "الحدث أسبق من الاعتقاد الحالي؛ perfect infinitive passive."
            },
            {
              "prompt": "مراجعة القاعدة: Which is the correct reporting passive?",
              "options": [
                "It is thought that the plan will work.",
                "It thought the plan working.",
                "It is think the plan works."
              ],
              "answer": "It is thought that the plan will work.",
              "explanation": "It is thought that + clause."
            },
            {
              "prompt": "مراجعة القاعدة: The actor is believed ___ abroad now.",
              "options": [
                "to be living",
                "to have live",
                "living to"
              ],
              "answer": "to be living",
              "explanation": "حدث مستمر حاليًا: to be + -ing."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">نستخدم It is said/believed/thought that... أو subject + is said to... لنقل الاعتقاد دون ذكر قائله. إذا كان الحدث أسبق: to have + past participle.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">People believe the bridge is old → The bridge is believed to be old. People say it was built in 1920 → It is said to have been built in 1920.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">People believe the site is ancient. The site ___ ancient.</h3><p dir=\"ltr\"><b>is believed to be</b></p><p dir=\"rtl\">is believed to + base verb.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The company has a strong reputation for quality.",
              "تتمتع الشركة بسمعة قوية في الجودة."
            ],
            [
              "The report challenges the original claim.",
              "يتحدى التقرير الادعاء الأصلي."
            ],
            [
              "Always check the source before sharing information.",
              "تحقق دائمًا من المصدر قبل مشاركة المعلومات."
            ],
            [
              "The evidence supports the committee's decision.",
              "تدعم الأدلة قرار اللجنة."
            ]
          ]
        },
        {
          "title": "Relative clauses",
          "words": "feature (ميزة) · resident (مقيم) · facility (مرفق) · accessible (سهل الوصول)",
          "grammar": "defining and non-defining relative clauses",
          "grammarQuestions": [
            {
              "prompt": "The woman ___ lives next door is a doctor.",
              "options": [
                "who",
                "whose",
                "where"
              ],
              "answer": "who",
              "explanation": "who يعود على شخص ويؤدي دور الفاعل."
            },
            {
              "prompt": "The museum, ___ opened last year, is popular.",
              "options": [
                "which",
                "where",
                "whose"
              ],
              "answer": "which",
              "explanation": "معلومة إضافية عن شيء؛ which."
            },
            {
              "prompt": "The student ___ project won is absent.",
              "options": [
                "whose",
                "who",
                "which"
              ],
              "answer": "whose",
              "explanation": "whose تدل على الملكية."
            },
            {
              "prompt": "This is the room ___ we held the meeting.",
              "options": [
                "where",
                "whose",
                "who"
              ],
              "answer": "where",
              "explanation": "where يعود على مكان."
            }
          ],
          "reading": "The community centre, which opened last year, offers free classes for residents who want to develop practical skills. The building has a room whose equipment can be used for digital training, and there is a quiet area where learners can read.",
          "listening": "The library, which was renovated last year, now has a quiet study floor. Students who need digital access can use the computers near the entrance. There is also a room whose booking system allows groups to reserve equipment before they arrive.",
          "speakingLines": [
            "The colleague who prepared the report explained the main findings.",
            "The centre, which opened recently, provides several useful services.",
            "We visited the building where the research team works."
          ],
          "speak": "Describe a useful public facility. Include one defining relative clause, one non-defining clause and one clause with whose or where. Explain why each detail matters.",
          "task": "Write 140–170 words describing a community centre, library or public facility. Use defining and non-defining relative clauses accurately, including whose or where.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: defining and non-defining relative clauses.",
          "readingQuestions": [
            {
              "prompt": "When did the centre open?",
              "options": [
                "Last year",
                "Residents who want practical skills",
                "The room's equipment"
              ],
              "answer": "Last year"
            },
            {
              "prompt": "Who can attend the classes?",
              "options": [
                "Residents who want practical skills",
                "Last year",
                "The room's equipment"
              ],
              "answer": "Residents who want practical skills"
            },
            {
              "prompt": "What can be used for digital training?",
              "options": [
                "The room's equipment",
                "Last year",
                "Residents who want practical skills"
              ],
              "answer": "The room's equipment"
            },
            {
              "prompt": "Where can learners read?",
              "options": [
                "In a quiet area",
                "In the equipment room",
                "At the traditional market"
              ],
              "answer": "In a quiet area"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "When was the library renovated?",
              "options": [
                "Last year",
                "Last month",
                "Five years ago"
              ],
              "answer": "Last year"
            },
            {
              "prompt": "Where are the computers?",
              "options": [
                "Near the entrance",
                "On the top floor",
                "Inside the café"
              ],
              "answer": "Near the entrance"
            },
            {
              "prompt": "What can groups reserve?",
              "options": [
                "Equipment",
                "Parking spaces",
                "Library memberships"
              ],
              "answer": "Equipment"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: When did the centre open?",
              "options": [
                "Last year",
                "Residents who want practical skills",
                "The room's equipment"
              ],
              "answer": "Last year"
            },
            {
              "prompt": "مراجعة قراءة 2: Who can attend the classes?",
              "options": [
                "Residents who want practical skills",
                "Last year",
                "The room's equipment"
              ],
              "answer": "Residents who want practical skills"
            },
            {
              "prompt": "مراجعة استماع 1: When was the library renovated?",
              "options": [
                "Last year",
                "Last month",
                "Five years ago"
              ],
              "answer": "Last year"
            },
            {
              "prompt": "مراجعة استماع 2: Where are the computers?",
              "options": [
                "Near the entrance",
                "On the top floor",
                "Inside the café"
              ],
              "answer": "Near the entrance"
            },
            {
              "prompt": "مراجعة القاعدة: The woman ___ lives next door is a doctor.",
              "options": [
                "who",
                "whose",
                "where"
              ],
              "answer": "who",
              "explanation": "who يعود على شخص ويؤدي دور الفاعل."
            },
            {
              "prompt": "مراجعة القاعدة: The museum, ___ opened last year, is popular.",
              "options": [
                "which",
                "where",
                "whose"
              ],
              "answer": "which",
              "explanation": "معلومة إضافية عن شيء؛ which."
            },
            {
              "prompt": "مراجعة القاعدة: The student ___ project won is absent.",
              "options": [
                "whose",
                "who",
                "which"
              ],
              "answer": "whose",
              "explanation": "whose تدل على الملكية."
            },
            {
              "prompt": "مراجعة القاعدة: This is the room ___ we held the meeting.",
              "options": [
                "where",
                "whose",
                "who"
              ],
              "answer": "where",
              "explanation": "where يعود على مكان."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">defining relative clause تحدد الاسم ولا تُحاط بفواصل. non-defining تضيف معلومة جانبية وتُحاط بفواصل. whose للملكية، where للمكان.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">The student who won the prize is here. My school, which opened in 1980, is nearby. The writer whose book I read is visiting.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">The woman ___ lives next door is a doctor.</h3><p dir=\"ltr\"><b>who</b></p><p dir=\"rtl\">who يعود على شخص ويؤدي دور الفاعل.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The building has a useful feature for visitors.",
              "يحتوي المبنى على ميزة مفيدة للزوار."
            ],
            [
              "Each resident received a notice.",
              "تلقى كل مقيم إشعارًا."
            ],
            [
              "The sports facility is open to the public.",
              "المنشأة الرياضية مفتوحة للجمهور."
            ],
            [
              "The entrance is accessible to wheelchair users.",
              "المدخل مهيأ لمستخدمي الكراسي المتحركة."
            ]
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
              "prompt": "They avoided ___ about the problem.",
              "options": [
                "talking",
                "to talk",
                "talk"
              ],
              "answer": "talking",
              "explanation": "avoid يتبعه gerund."
            },
            {
              "prompt": "We agreed ___ the results.",
              "options": [
                "to check",
                "checking",
                "check"
              ],
              "answer": "to check",
              "explanation": "agree يتبعه to-infinitive."
            },
            {
              "prompt": "He stopped ___ because it was unhealthy.",
              "options": [
                "smoking",
                "to smoke",
                "smoke"
              ],
              "answer": "smoking",
              "explanation": "stop doing = يتوقف عن النشاط."
            },
            {
              "prompt": "She stopped ___ a message.",
              "options": [
                "to send",
                "sending",
                "send"
              ],
              "answer": "to send",
              "explanation": "stop to do = يتوقف عن شيء لكي يفعل شيئًا آخر."
            }
          ],
          "reading": "The volunteers considered organising a weekend event, but they decided to postpone it until the weather improved. They recommended inviting local artists and agreed to prepare a simple schedule. Nobody wanted to risk disappointing visitors.",
          "listening": "We considered holding the event outdoors, but the forecast made that risky. The organisers decided to book the sports hall instead. They hope to avoid changing the date again, and they have agreed to contact every participant by Wednesday.",
          "speakingLines": [
            "I avoid making assumptions before checking the available evidence.",
            "The team agreed to revise the original schedule.",
            "I recommend considering both alternatives carefully."
          ],
          "speak": "Describe an event you helped organise. Explain what you considered doing, what you decided to do and what you managed to avoid. Use accurate verb patterns with -ing and to-infinitive.",
          "task": "Write 140–170 words about organising an event. Include at least four accurate verb patterns, such as consider doing, decide to do, avoid doing and agree to do.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: verb patterns with -ing and to-infinitive.",
          "readingQuestions": [
            {
              "prompt": "What did the volunteers consider organising?",
              "options": [
                "A weekend event",
                "Until the weather improved",
                "Local artists"
              ],
              "answer": "A weekend event"
            },
            {
              "prompt": "Why did they postpone it?",
              "options": [
                "Until the weather improved",
                "A weekend event",
                "Local artists"
              ],
              "answer": "Until the weather improved"
            },
            {
              "prompt": "What did they recommend inviting?",
              "options": [
                "Local artists",
                "A weekend event",
                "Until the weather improved"
              ],
              "answer": "Local artists"
            },
            {
              "prompt": "What did the volunteers decide to do with the event?",
              "options": [
                "Postpone it until the weather improved",
                "Cancel it permanently",
                "Move it to another town"
              ],
              "answer": "Postpone it until the weather improved"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "Why did the organisers avoid an outdoor event?",
              "options": [
                "The forecast made it risky",
                "The hall was unavailable",
                "The participants requested it"
              ],
              "answer": "The forecast made it risky"
            },
            {
              "prompt": "What did they decide to book?",
              "options": [
                "The sports hall",
                "A hotel meeting room",
                "A public garden"
              ],
              "answer": "The sports hall"
            },
            {
              "prompt": "When will they contact participants?",
              "options": [
                "By Wednesday",
                "On Friday",
                "After the event"
              ],
              "answer": "By Wednesday"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What did the volunteers consider organising?",
              "options": [
                "A weekend event",
                "Until the weather improved",
                "Local artists"
              ],
              "answer": "A weekend event"
            },
            {
              "prompt": "مراجعة قراءة 2: Why did they postpone it?",
              "options": [
                "Until the weather improved",
                "A weekend event",
                "Local artists"
              ],
              "answer": "Until the weather improved"
            },
            {
              "prompt": "مراجعة استماع 1: Why did the organisers avoid an outdoor event?",
              "options": [
                "The forecast made it risky",
                "The hall was unavailable",
                "The participants requested it"
              ],
              "answer": "The forecast made it risky"
            },
            {
              "prompt": "مراجعة استماع 2: What did they decide to book?",
              "options": [
                "The sports hall",
                "A hotel meeting room",
                "A public garden"
              ],
              "answer": "The sports hall"
            },
            {
              "prompt": "مراجعة القاعدة: They avoided ___ about the problem.",
              "options": [
                "talking",
                "to talk",
                "talk"
              ],
              "answer": "talking",
              "explanation": "avoid يتبعه gerund."
            },
            {
              "prompt": "مراجعة القاعدة: We agreed ___ the results.",
              "options": [
                "to check",
                "checking",
                "check"
              ],
              "answer": "to check",
              "explanation": "agree يتبعه to-infinitive."
            },
            {
              "prompt": "مراجعة القاعدة: He stopped ___ because it was unhealthy.",
              "options": [
                "smoking",
                "to smoke",
                "smoke"
              ],
              "answer": "smoking",
              "explanation": "stop doing = يتوقف عن النشاط."
            },
            {
              "prompt": "مراجعة القاعدة: She stopped ___ a message.",
              "options": [
                "to send",
                "sending",
                "send"
              ],
              "answer": "to send",
              "explanation": "stop to do = يتوقف عن شيء لكي يفعل شيئًا آخر."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">بعض الأفعال يتبعها gerund مثل enjoy/avoid/consider، وبعضها to-infinitive مثل decide/hope/agree. يتغير المعنى مع stop/remember/try.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">We considered changing the date. They decided to postpone it. He stopped smoking (أقلع) / stopped to smoke (توقف لكي يدخن).</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">They avoided ___ about the problem.</h3><p dir=\"ltr\"><b>talking</b></p><p dir=\"rtl\">avoid يتبعه gerund.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Learning a language requires commitment.",
              "يتطلب تعلم اللغة التزامًا."
            ],
            [
              "The first attempt was not successful.",
              "لم تكن المحاولة الأولى ناجحة."
            ],
            [
              "Please consider the long-term effects.",
              "يرجى مراعاة الآثار طويلة المدى."
            ],
            [
              "Experts recommend regular practice.",
              "يوصي الخبراء بالتدريب المنتظم."
            ]
          ]
        },
        {
          "title": "Articles and advanced quantifiers",
          "words": "quantity (كمية) · proportion (نسبة) · resource (مورد) · sufficient (كافٍ)",
          "grammar": "articles, few/a few, little/a little, amount/number",
          "grammarQuestions": [
            {
              "prompt": "There are ___ reliable studies available.",
              "options": [
                "a few",
                "a little",
                "much"
              ],
              "answer": "a few",
              "explanation": "studies معدود جمع."
            },
            {
              "prompt": "We have ___ evidence to support the claim.",
              "options": [
                "little",
                "few",
                "many"
              ],
              "answer": "little",
              "explanation": "evidence غير معدود."
            },
            {
              "prompt": "She gave me ___ useful advice.",
              "options": [
                "some",
                "an",
                "many"
              ],
              "answer": "some",
              "explanation": "advice غير معدود."
            },
            {
              "prompt": "He is ___ honest researcher.",
              "options": [
                "an",
                "a",
                "the"
              ],
              "answer": "an",
              "explanation": "honest تبدأ بصوت متحرك؛ an."
            }
          ],
          "reading": "The report found that a few neighbourhoods have excellent public transport, while very few have reliable evening services. There is little information about weekend demand, but a small amount of new data has helped planners make a more accurate estimate.",
          "listening": "A few shops have reduced their opening hours, but very few have closed completely. There is little evidence that online sales alone caused the change. The survey found that a large number of customers still prefer to collect certain items in person.",
          "speakingLines": [
            "Only a few participants requested additional information.",
            "There is little evidence to support that conclusion.",
            "A number of practical suggestions were included in the report."
          ],
          "speak": "Compare two neighbourhoods using accurate quantifiers. Explain where there are a few services, very few facilities, little information or a sufficient amount of evidence.",
          "task": "Write 140–170 words interpreting a small survey. Use few/a few, little/a little, amount/number and articles accurately to describe the data.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: articles, few/a few, little/a little, amount/number.",
          "readingQuestions": [
            {
              "prompt": "Which neighbourhoods have excellent transport?",
              "options": [
                "A few neighbourhoods",
                "Evening services",
                "Weekend demand"
              ],
              "answer": "A few neighbourhoods"
            },
            {
              "prompt": "What service is unreliable in many areas?",
              "options": [
                "Evening services",
                "A few neighbourhoods",
                "Weekend demand"
              ],
              "answer": "Evening services"
            },
            {
              "prompt": "What is there little information about?",
              "options": [
                "Weekend demand",
                "A few neighbourhoods",
                "Evening services"
              ],
              "answer": "Weekend demand"
            },
            {
              "prompt": "What has helped planners?",
              "options": [
                "A small amount of new data",
                "A few neighbourhoods",
                "Evening services"
              ],
              "answer": "A small amount of new data"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What have a few shops reduced?",
              "options": [
                "Their opening hours",
                "Their product range",
                "Their prices"
              ],
              "answer": "Their opening hours"
            },
            {
              "prompt": "What does the survey say many customers still prefer?",
              "options": [
                "Collecting some items in person",
                "Shopping only at night",
                "Avoiding local shops"
              ],
              "answer": "Collecting some items in person"
            },
            {
              "prompt": "What does the report say about online sales?",
              "options": [
                "There is little evidence they alone caused the change",
                "They caused every shop to close",
                "They have no effect on shopping"
              ],
              "answer": "There is little evidence they alone caused the change"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: Which neighbourhoods have excellent transport?",
              "options": [
                "A few neighbourhoods",
                "Evening services",
                "Weekend demand"
              ],
              "answer": "A few neighbourhoods"
            },
            {
              "prompt": "مراجعة قراءة 2: What service is unreliable in many areas?",
              "options": [
                "Evening services",
                "A few neighbourhoods",
                "Weekend demand"
              ],
              "answer": "Evening services"
            },
            {
              "prompt": "مراجعة استماع 1: What have a few shops reduced?",
              "options": [
                "Their opening hours",
                "Their product range",
                "Their prices"
              ],
              "answer": "Their opening hours"
            },
            {
              "prompt": "مراجعة استماع 2: What does the survey say many customers still prefer?",
              "options": [
                "Collecting some items in person",
                "Shopping only at night",
                "Avoiding local shops"
              ],
              "answer": "Collecting some items in person"
            },
            {
              "prompt": "مراجعة القاعدة: There are ___ reliable studies available.",
              "options": [
                "a few",
                "a little",
                "much"
              ],
              "answer": "a few",
              "explanation": "studies معدود جمع."
            },
            {
              "prompt": "مراجعة القاعدة: We have ___ evidence to support the claim.",
              "options": [
                "little",
                "few",
                "many"
              ],
              "answer": "little",
              "explanation": "evidence غير معدود."
            },
            {
              "prompt": "مراجعة القاعدة: She gave me ___ useful advice.",
              "options": [
                "some",
                "an",
                "many"
              ],
              "answer": "some",
              "explanation": "advice غير معدود."
            },
            {
              "prompt": "مراجعة القاعدة: He is ___ honest researcher.",
              "options": [
                "an",
                "a",
                "the"
              ],
              "answer": "an",
              "explanation": "honest تبدأ بصوت متحرك؛ an."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">a/an مع المفرد المعدود، the للمحدد، وصفر أداة للتعميم مع الجمع/غير المعدود. few/little تعني كمية قليلة جدًا؛ a few/a little تعني بعضًا. many للمعدود وmuch لغير المعدود.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">There is little evidence, but a few studies are available. We need an article, the report, and information (غير معدود).</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">There are ___ reliable studies available.</h3><p dir=\"ltr\"><b>a few</b></p><p dir=\"rtl\">studies معدود جمع.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The quantity of water was measured daily.",
              "قِيست كمية الماء يوميًا."
            ],
            [
              "A large proportion of the group agreed.",
              "وافق جزء كبير من المجموعة."
            ],
            [
              "The school needs more digital resources.",
              "تحتاج المدرسة إلى مزيد من الموارد الرقمية."
            ],
            [
              "We have sufficient time to review the report.",
              "لدينا وقت كافٍ لمراجعة التقرير."
            ]
          ]
        },
        {
          "title": "Cleft sentences and emphasis",
          "words": "emphasis (توكيد) · priority (أولوية) · contribution (مساهمة) · central (محوري)",
          "grammar": "What-clause and It-cleft for emphasis",
          "grammarQuestions": [
            {
              "prompt": "___ I need is more time.",
              "options": [
                "What",
                "Which",
                "Where"
              ],
              "answer": "What",
              "explanation": "What-clause تعني الشيء الذي أحتاجه."
            },
            {
              "prompt": "It was the clear plan ___ prevented confusion.",
              "options": [
                "that",
                "what",
                "where"
              ],
              "answer": "that",
              "explanation": "It-cleft يستخدم that بعد العنصر المؤكد."
            },
            {
              "prompt": "Choose the correct cleft sentence.",
              "options": [
                "What matters is the quality.",
                "What matters the quality is.",
                "What is matters quality."
              ],
              "answer": "What matters is the quality.",
              "explanation": "What-clause يتبعها be ثم المعلومة."
            },
            {
              "prompt": "___ was Sara who found the error.",
              "options": [
                "It",
                "What",
                "Which"
              ],
              "answer": "It",
              "explanation": "صيغة التركيز It was... who."
            }
          ],
          "reading": "The team reviewed the project after receiving mixed feedback. What mattered most was the quality of communication, not the number of meetings. It was the clear timetable that helped everyone understand their responsibilities.",
          "listening": "What surprised the project leader was how quickly the team adapted. It was the weekly feedback sessions that helped staff identify problems early. The number of meetings mattered less than the quality of the discussions.",
          "speakingLines": [
            "What matters most is the quality of the final result.",
            "It was the careful planning that prevented further delays.",
            "What I find particularly useful is the feedback from experienced colleagues."
          ],
          "speak": "Explain what mattered most in a successful team project. Use two cleft sentences to place emphasis on the key factor and explain why it was more important than other factors.",
          "task": "Write 140–170 words explaining the most important factor in a successful project. Use at least two cleft sentences to emphasise key information.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: What-clause and It-cleft for emphasis.",
          "readingQuestions": [
            {
              "prompt": "What mattered most to the team?",
              "options": [
                "The quality of communication",
                "The number of meetings",
                "The clear timetable"
              ],
              "answer": "The quality of communication"
            },
            {
              "prompt": "What did not matter most?",
              "options": [
                "The number of meetings",
                "The quality of communication",
                "The clear timetable"
              ],
              "answer": "The number of meetings"
            },
            {
              "prompt": "What helped everyone understand responsibilities?",
              "options": [
                "The clear timetable",
                "The quality of communication",
                "The number of meetings"
              ],
              "answer": "The clear timetable"
            },
            {
              "prompt": "What did the team review after receiving mixed feedback?",
              "options": [
                "The project",
                "The number of meetings",
                "The clear timetable"
              ],
              "answer": "The project"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What surprised the project leader?",
              "options": [
                "How quickly the team adapted",
                "How much the project cost",
                "How many people attended"
              ],
              "answer": "How quickly the team adapted"
            },
            {
              "prompt": "What helped staff identify problems early?",
              "options": [
                "Weekly feedback sessions",
                "A final examination",
                "Daily emails from clients"
              ],
              "answer": "Weekly feedback sessions"
            },
            {
              "prompt": "What mattered more than the number of meetings?",
              "options": [
                "The quality of discussions",
                "The length of the timetable",
                "The size of the team"
              ],
              "answer": "The quality of discussions"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What mattered most to the team?",
              "options": [
                "The quality of communication",
                "The number of meetings",
                "The clear timetable"
              ],
              "answer": "The quality of communication"
            },
            {
              "prompt": "مراجعة قراءة 2: What did not matter most?",
              "options": [
                "The number of meetings",
                "The quality of communication",
                "The clear timetable"
              ],
              "answer": "The number of meetings"
            },
            {
              "prompt": "مراجعة استماع 1: What surprised the project leader?",
              "options": [
                "How quickly the team adapted",
                "How much the project cost",
                "How many people attended"
              ],
              "answer": "How quickly the team adapted"
            },
            {
              "prompt": "مراجعة استماع 2: What helped staff identify problems early?",
              "options": [
                "Weekly feedback sessions",
                "A final examination",
                "Daily emails from clients"
              ],
              "answer": "Weekly feedback sessions"
            },
            {
              "prompt": "مراجعة القاعدة: ___ I need is more time.",
              "options": [
                "What",
                "Which",
                "Where"
              ],
              "answer": "What",
              "explanation": "What-clause تعني الشيء الذي أحتاجه."
            },
            {
              "prompt": "مراجعة القاعدة: It was the clear plan ___ prevented confusion.",
              "options": [
                "that",
                "what",
                "where"
              ],
              "answer": "that",
              "explanation": "It-cleft يستخدم that بعد العنصر المؤكد."
            },
            {
              "prompt": "مراجعة القاعدة: Choose the correct cleft sentence.",
              "options": [
                "What matters is the quality.",
                "What matters the quality is.",
                "What is matters quality."
              ],
              "answer": "What matters is the quality.",
              "explanation": "What-clause يتبعها be ثم المعلومة."
            },
            {
              "prompt": "مراجعة القاعدة: ___ was Sara who found the error.",
              "options": [
                "It",
                "What",
                "Which"
              ],
              "answer": "It",
              "explanation": "صيغة التركيز It was... who."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">cleft sentences تبرز معلومة: It is/was + العنصر المؤكد + that/who، أو What-clause + be + المعلومة.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">The feedback helped most → What helped most was the feedback. It was the feedback that helped most.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">___ I need is more time.</h3><p dir=\"ltr\"><b>What</b></p><p dir=\"rtl\">What-clause تعني الشيء الذي أحتاجه.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The speaker used emphasis to highlight the risk.",
              "استخدم المتحدث التوكيد لإبراز الخطر."
            ],
            [
              "Safety is our highest priority.",
              "السلامة هي أولويتنا القصوى."
            ],
            [
              "Her contribution improved the final report.",
              "حسّنت مساهمتها التقرير النهائي."
            ],
            [
              "Trust is central to effective teamwork.",
              "الثقة عنصر محوري في العمل الجماعي."
            ]
          ]
        },
        {
          "title": "Reported speech and reporting verbs",
          "words": "account (رواية) · confirm (يؤكد) · deny (ينفي) · recommend (يوصي)",
          "grammar": "reported statements, questions and reporting verbs",
          "grammarQuestions": [
            {
              "prompt": "“I will call tomorrow,” he said. He said he ___ the next day.",
              "options": [
                "would call",
                "will called",
                "would called"
              ],
              "answer": "would call",
              "explanation": "will تصبح would، وtomorrow تصبح the next day."
            },
            {
              "prompt": "The doctor advised me ___ more water.",
              "options": [
                "to drink",
                "drinking",
                "drink"
              ],
              "answer": "to drink",
              "explanation": "advise + object + to-infinitive."
            },
            {
              "prompt": "She denied ___ the document.",
              "options": [
                "taking",
                "to take",
                "take"
              ],
              "answer": "taking",
              "explanation": "deny يتبعه gerund."
            },
            {
              "prompt": "“I am tired,” she said. She said she ___ tired.",
              "options": [
                "was",
                "is being",
                "has been yesterday"
              ],
              "answer": "was",
              "explanation": "backshift من am إلى was في النقل غير المباشر."
            }
          ],
          "reading": "The spokesperson confirmed that the service would resume on Monday. She explained that engineers had identified the fault and denied that customer data had been affected. The company advised users to update the application.",
          "listening": "The spokesperson said the service would return on Monday. She explained that engineers had replaced the damaged component and confirmed that customer records were safe. She also advised users to restart the application before contacting support.",
          "speakingLines": [
            "The manager confirmed that the schedule had changed.",
            "She advised the team to review the instructions.",
            "The spokesperson denied that the service had been interrupted."
          ],
          "speak": "Report a short announcement you heard recently. Include one statement, one question or request, and two reporting verbs that express different intentions.",
          "task": "Write a short news update (140–170 words) based on an announcement. Report what was said, asked, confirmed or denied using appropriate reporting verbs and tense changes.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: reported statements, questions and reporting verbs.",
          "readingQuestions": [
            {
              "prompt": "When would the service resume?",
              "options": [
                "On Monday",
                "The fault",
                "That customer data had been affected"
              ],
              "answer": "On Monday"
            },
            {
              "prompt": "What had engineers identified?",
              "options": [
                "The fault",
                "On Monday",
                "That customer data had been affected"
              ],
              "answer": "The fault"
            },
            {
              "prompt": "What did the spokesperson deny?",
              "options": [
                "That customer data had been affected",
                "On Monday",
                "The fault"
              ],
              "answer": "That customer data had been affected"
            },
            {
              "prompt": "What did the company advise users to do?",
              "options": [
                "Update the application",
                "Wait until Friday",
                "Contact the spokesperson"
              ],
              "answer": "Update the application"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "When would the service return?",
              "options": [
                "On Monday",
                "On Wednesday",
                "At the weekend"
              ],
              "answer": "On Monday"
            },
            {
              "prompt": "What had engineers replaced?",
              "options": [
                "The damaged component",
                "The customer database",
                "The office network"
              ],
              "answer": "The damaged component"
            },
            {
              "prompt": "What were users advised to do?",
              "options": [
                "Restart the application",
                "Delete their accounts",
                "Visit the main office"
              ],
              "answer": "Restart the application"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: When would the service resume?",
              "options": [
                "On Monday",
                "The fault",
                "That customer data had been affected"
              ],
              "answer": "On Monday"
            },
            {
              "prompt": "مراجعة قراءة 2: What had engineers identified?",
              "options": [
                "The fault",
                "On Monday",
                "That customer data had been affected"
              ],
              "answer": "The fault"
            },
            {
              "prompt": "مراجعة استماع 1: When would the service return?",
              "options": [
                "On Monday",
                "On Wednesday",
                "At the weekend"
              ],
              "answer": "On Monday"
            },
            {
              "prompt": "مراجعة استماع 2: What had engineers replaced?",
              "options": [
                "The damaged component",
                "The customer database",
                "The office network"
              ],
              "answer": "The damaged component"
            },
            {
              "prompt": "مراجعة القاعدة: “I will call tomorrow,” he said. He said he ___ the next day.",
              "options": [
                "would call",
                "will called",
                "would called"
              ],
              "answer": "would call",
              "explanation": "will تصبح would، وtomorrow تصبح the next day."
            },
            {
              "prompt": "مراجعة القاعدة: The doctor advised me ___ more water.",
              "options": [
                "to drink",
                "drinking",
                "drink"
              ],
              "answer": "to drink",
              "explanation": "advise + object + to-infinitive."
            },
            {
              "prompt": "مراجعة القاعدة: She denied ___ the document.",
              "options": [
                "taking",
                "to take",
                "take"
              ],
              "answer": "taking",
              "explanation": "deny يتبعه gerund."
            },
            {
              "prompt": "مراجعة القاعدة: “I am tired,” she said. She said she ___ tired.",
              "options": [
                "was",
                "is being",
                "has been yesterday"
              ],
              "answer": "was",
              "explanation": "backshift من am إلى was في النقل غير المباشر."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">في reported speech نغيّر الضمائر والأزمنة وظروف الوقت عند الحاجة. reporting verbs لها أنماط: admit doing, deny doing, advise someone to do, recommend doing.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">“I have finished,” she said → She said she had finished. The doctor advised me to rest. He denied taking the file.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">“I will call tomorrow,” he said. He said he ___ the next day.</h3><p dir=\"ltr\"><b>would call</b></p><p dir=\"rtl\">will تصبح would، وtomorrow تصبح the next day.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The witness gave an accurate account of the event.",
              "قدم الشاهد رواية دقيقة للحدث."
            ],
            [
              "Please confirm your attendance by Thursday.",
              "يرجى تأكيد حضورك قبل الخميس."
            ],
            [
              "The company denied responsibility for the delay.",
              "أنكرت الشركة مسؤوليتها عن التأخير."
            ],
            [
              "The doctor recommended a follow-up appointment.",
              "أوصى الطبيب بموعد متابعة."
            ]
          ]
        },
        {
          "title": "Linking and concession",
          "words": "contrast (تباين) · concession (تسليم) · whereas (بينما) · nevertheless (مع ذلك)",
          "grammar": "although, despite, whereas, nevertheless",
          "grammarQuestions": [
            {
              "prompt": "___ the heavy rain, the match continued.",
              "options": [
                "Despite",
                "Although",
                "Because"
              ],
              "answer": "Despite",
              "explanation": "بعد despite عبارة اسمية."
            },
            {
              "prompt": "___ it was raining, they continued.",
              "options": [
                "Although",
                "Despite",
                "Nevertheless"
              ],
              "answer": "Although",
              "explanation": "بعد although جملة كاملة."
            },
            {
              "prompt": "Ali prefers tea, ___ Sara likes coffee.",
              "options": [
                "whereas",
                "therefore",
                "because"
              ],
              "answer": "whereas",
              "explanation": "whereas تقارن بين حقيقتين."
            },
            {
              "prompt": "The task was difficult; ___, she completed it.",
              "options": [
                "nevertheless",
                "because",
                "although"
              ],
              "answer": "nevertheless",
              "explanation": "nevertheless تقدم نتيجة مخالفة للتوقع."
            }
          ],
          "reading": "The first proposal was inexpensive, whereas the second offered greater flexibility. Although the cheaper option seemed attractive, it required frequent maintenance. Despite the higher initial cost, the second proposal may save money in the long term.",
          "listening": "The first design is cheaper, although it needs more maintenance. The second costs more initially; nevertheless, it is expected to last longer. Despite the higher price, the committee prefers the second option because its long-term costs are more predictable.",
          "speakingLines": [
            "Although the first option is cheaper, the second is more reliable.",
            "Despite the initial delay, the project was completed successfully.",
            "The two approaches differ considerably in terms of cost."
          ],
          "speak": "Compare two solutions to a practical problem. Acknowledge one advantage of each, then use concession and contrast to justify your final preference.",
          "task": "Write 150–180 words comparing two proposals. Use although, despite, whereas and nevertheless with correct sentence structures and punctuation.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: although, despite, whereas, nevertheless.",
          "readingQuestions": [
            {
              "prompt": "Which proposal was less expensive?",
              "options": [
                "The first proposal",
                "Greater flexibility",
                "It needs less frequent maintenance"
              ],
              "answer": "The first proposal"
            },
            {
              "prompt": "What did the second proposal offer?",
              "options": [
                "Greater flexibility",
                "The first proposal",
                "It needs less frequent maintenance"
              ],
              "answer": "Greater flexibility"
            },
            {
              "prompt": "Which proposal required frequent maintenance?",
              "options": [
                "The first proposal",
                "The second proposal",
                "Neither proposal"
              ],
              "answer": "The first proposal"
            },
            {
              "prompt": "What may the second proposal do in the long term?",
              "options": [
                "Save money",
                "Increase maintenance",
                "Reduce flexibility"
              ],
              "answer": "Save money"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "Which design is cheaper?",
              "options": [
                "The first design",
                "The second design",
                "Both cost the same"
              ],
              "answer": "The first design"
            },
            {
              "prompt": "What is a disadvantage of the first design?",
              "options": [
                "It needs more maintenance",
                "It takes longer to install",
                "It uses more space"
              ],
              "answer": "It needs more maintenance"
            },
            {
              "prompt": "Why does the committee prefer the second?",
              "options": [
                "Its long-term costs are more predictable",
                "It is cheaper to buy",
                "It requires no maintenance"
              ],
              "answer": "Its long-term costs are more predictable"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: Which proposal was less expensive?",
              "options": [
                "The first proposal",
                "Greater flexibility",
                "It needs less frequent maintenance"
              ],
              "answer": "The first proposal"
            },
            {
              "prompt": "مراجعة قراءة 2: What did the second proposal offer?",
              "options": [
                "Greater flexibility",
                "The first proposal",
                "It needs less frequent maintenance"
              ],
              "answer": "Greater flexibility"
            },
            {
              "prompt": "مراجعة استماع 1: Which design is cheaper?",
              "options": [
                "The first design",
                "The second design",
                "Both cost the same"
              ],
              "answer": "The first design"
            },
            {
              "prompt": "مراجعة استماع 2: What is a disadvantage of the first design?",
              "options": [
                "It needs more maintenance",
                "It takes longer to install",
                "It uses more space"
              ],
              "answer": "It needs more maintenance"
            },
            {
              "prompt": "مراجعة القاعدة: ___ the heavy rain, the match continued.",
              "options": [
                "Despite",
                "Although",
                "Because"
              ],
              "answer": "Despite",
              "explanation": "بعد despite عبارة اسمية."
            },
            {
              "prompt": "مراجعة القاعدة: ___ it was raining, they continued.",
              "options": [
                "Although",
                "Despite",
                "Nevertheless"
              ],
              "answer": "Although",
              "explanation": "بعد although جملة كاملة."
            },
            {
              "prompt": "مراجعة القاعدة: Ali prefers tea, ___ Sara likes coffee.",
              "options": [
                "whereas",
                "therefore",
                "because"
              ],
              "answer": "whereas",
              "explanation": "whereas تقارن بين حقيقتين."
            },
            {
              "prompt": "مراجعة القاعدة: The task was difficult; ___, she completed it.",
              "options": [
                "nevertheless",
                "because",
                "although"
              ],
              "answer": "nevertheless",
              "explanation": "nevertheless تقدم نتيجة مخالفة للتوقع."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">although + جملة كاملة، despite + اسم أو gerund، whereas للمقارنة، nevertheless لنتيجة مخالفة. لا تجمع although وbut في الجملة نفسها.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">Although it was expensive, we bought it. Despite the high price, we bought it. It was expensive; nevertheless, we bought it.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">___ the heavy rain, the match continued.</h3><p dir=\"ltr\"><b>Despite</b></p><p dir=\"rtl\">بعد despite عبارة اسمية.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The contrast between the plans is clear.",
              "التباين بين الخطتين واضح."
            ],
            [
              "The writer used concession to recognise an opposing point.",
              "استخدم الكاتب أسلوب التسليم للاعتراف برأي مخالف."
            ],
            [
              "Whereas the first option is cheap, the second is durable.",
              "بينما الخيار الأول رخيص، الثاني متين."
            ],
            [
              "The service was expensive; nevertheless, we chose it.",
              "كانت الخدمة مكلفة؛ ومع ذلك اخترناها."
            ]
          ]
        },
        {
          "title": "Phrasal verbs in context",
          "words": "investigate (يحقق) · postpone (يؤجل) · discover (يكتشف) · implement (ينفذ)",
          "grammar": "separable and inseparable phrasal verbs",
          "grammarQuestions": [
            {
              "prompt": "Please ___ the meeting until Friday.",
              "options": [
                "put off",
                "look after",
                "find out"
              ],
              "answer": "put off",
              "explanation": "put off تعني يؤجل."
            },
            {
              "prompt": "Please ___ before you submit it.",
              "options": [
                "look it over",
                "look over it",
                "look it"
              ],
              "answer": "look it over",
              "explanation": "look over قابل للفصل، والضمير بين الفعل والجسيم."
            },
            {
              "prompt": "The team will ___ the cause of the delay.",
              "options": [
                "look into",
                "put off",
                "turn down"
              ],
              "answer": "look into",
              "explanation": "look into تعني يحقق/يفحص."
            },
            {
              "prompt": "Who will ___ the children tonight?",
              "options": [
                "look after",
                "look into",
                "put off"
              ],
              "answer": "look after",
              "explanation": "look after تعني يعتني بـ، وهي غير قابلة للفصل."
            }
          ],
          "reading": "The researchers carried out a survey to find out why residents were using the park less often. They came across several safety concerns and decided not to put off the improvements. The council will look into the suggestions next week.",
          "listening": "The researchers carried out interviews to find out why fewer people were using the park. They came across concerns about lighting and damaged paths. The council has agreed to look into the complaints and will not put off the safety improvements until next year.",
          "speakingLines": [
            "The researchers carried out a detailed investigation.",
            "We came across an unexpected problem during the review.",
            "The committee decided to put off the final decision."
          ],
          "speak": "Explain how a team investigated a problem and acted on its findings. Use at least four phrasal verbs naturally, including one separable and one inseparable example.",
          "task": "Write 140–170 words explaining how an organisation investigated and solved a problem. Use at least five relevant phrasal verbs and check separable object placement.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: separable and inseparable phrasal verbs.",
          "readingQuestions": [
            {
              "prompt": "Why did researchers carry out a survey?",
              "options": [
                "To find out why park use had fallen",
                "Safety concerns",
                "The improvements"
              ],
              "answer": "To find out why park use had fallen"
            },
            {
              "prompt": "What concerns did they discover?",
              "options": [
                "Safety concerns",
                "To find out why park use had fallen",
                "The improvements"
              ],
              "answer": "Safety concerns"
            },
            {
              "prompt": "What did they decide not to postpone?",
              "options": [
                "The improvements",
                "To find out why park use had fallen",
                "Safety concerns"
              ],
              "answer": "The improvements"
            },
            {
              "prompt": "When will the council examine suggestions?",
              "options": [
                "Next week",
                "To find out why park use had fallen",
                "Safety concerns"
              ],
              "answer": "Next week"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "Why did researchers carry out interviews?",
              "options": [
                "To understand why park use had fallen",
                "To choose a new park name",
                "To recruit maintenance staff"
              ],
              "answer": "To understand why park use had fallen"
            },
            {
              "prompt": "What concerns did they discover?",
              "options": [
                "Lighting and damaged paths",
                "Noise from a nearby school",
                "A lack of sports equipment"
              ],
              "answer": "Lighting and damaged paths"
            },
            {
              "prompt": "What has the council agreed to do?",
              "options": [
                "Investigate the complaints",
                "Close the park permanently",
                "Delay all work until next year"
              ],
              "answer": "Investigate the complaints"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: Why did researchers carry out a survey?",
              "options": [
                "To find out why park use had fallen",
                "Safety concerns",
                "The improvements"
              ],
              "answer": "To find out why park use had fallen"
            },
            {
              "prompt": "مراجعة قراءة 2: What concerns did they discover?",
              "options": [
                "Safety concerns",
                "To find out why park use had fallen",
                "The improvements"
              ],
              "answer": "Safety concerns"
            },
            {
              "prompt": "مراجعة استماع 1: Why did researchers carry out interviews?",
              "options": [
                "To understand why park use had fallen",
                "To choose a new park name",
                "To recruit maintenance staff"
              ],
              "answer": "To understand why park use had fallen"
            },
            {
              "prompt": "مراجعة استماع 2: What concerns did they discover?",
              "options": [
                "Lighting and damaged paths",
                "Noise from a nearby school",
                "A lack of sports equipment"
              ],
              "answer": "Lighting and damaged paths"
            },
            {
              "prompt": "مراجعة القاعدة: Please ___ the meeting until Friday.",
              "options": [
                "put off",
                "look after",
                "find out"
              ],
              "answer": "put off",
              "explanation": "put off تعني يؤجل."
            },
            {
              "prompt": "مراجعة القاعدة: Please ___ before you submit it.",
              "options": [
                "look it over",
                "look over it",
                "look it"
              ],
              "answer": "look it over",
              "explanation": "look over قابل للفصل، والضمير بين الفعل والجسيم."
            },
            {
              "prompt": "مراجعة القاعدة: The team will ___ the cause of the delay.",
              "options": [
                "look into",
                "put off",
                "turn down"
              ],
              "answer": "look into",
              "explanation": "look into تعني يحقق/يفحص."
            },
            {
              "prompt": "مراجعة القاعدة: Who will ___ the children tonight?",
              "options": [
                "look after",
                "look into",
                "put off"
              ],
              "answer": "look after",
              "explanation": "look after تعني يعتني بـ، وهي غير قابلة للفصل."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">الأفعال المركبة تتكون من فعل وجسيم. بعضها قابل للفصل مثل turn down/look over، وإذا كان المفعول ضميرًا يأتي غالبًا بينهما: turn it down. وبعضها غير قابل للفصل مثل look after.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">We looked into the complaint. Please turn the volume down / turn it down. She looks after her younger brother.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">Please ___ the meeting until Friday.</h3><p dir=\"ltr\"><b>put off</b></p><p dir=\"rtl\">put off تعني يؤجل.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The team will investigate the cause of the fault.",
              "سيحقق الفريق في سبب العطل."
            ],
            [
              "They had to postpone the launch.",
              "اضطروا إلى تأجيل الإطلاق."
            ],
            [
              "Researchers discovered a new pattern.",
              "اكتشف الباحثون نمطًا جديدًا."
            ],
            [
              "The school plans to implement the new policy.",
              "تخطط المدرسة لتطبيق السياسة الجديدة."
            ]
          ]
        },
        {
          "title": "Collocations and word formation",
          "words": "accurate (دقيق) · accuracy (دقة) · significant (ملحوظ) · evaluate (يقيّم)",
          "grammar": "common academic collocations and prefixes/suffixes",
          "grammarQuestions": [
            {
              "prompt": "The researchers ___ a survey.",
              "options": [
                "conducted",
                "did",
                "made"
              ],
              "answer": "conducted",
              "explanation": "conduct a survey مصاحبة لغوية طبيعية."
            },
            {
              "prompt": "We need an ___ explanation.",
              "options": [
                "accurate",
                "accuracy",
                "accurately"
              ],
              "answer": "accurate",
              "explanation": "قبل الاسم نحتاج صفة."
            },
            {
              "prompt": "The ___ of the data took two days.",
              "options": [
                "analysis",
                "analyse",
                "analytical"
              ],
              "answer": "analysis",
              "explanation": "بعد the نحتاج اسمًا."
            },
            {
              "prompt": "She described the results ___.",
              "options": [
                "accurately",
                "accurate",
                "accuracy"
              ],
              "answer": "accurately",
              "explanation": "نحتاج حالًا يصف الفعل described."
            }
          ],
          "reading": "The committee evaluated the proposal using clear criteria. It found a significant improvement in accuracy after the team introduced a new checking process. The final decision was based on reliable evidence rather than personal preference.",
          "listening": "The committee reached a significant agreement after reviewing the evidence. One member stressed the need to make a clear distinction between accuracy and speed. The final report will evaluate both measures rather than assuming that faster work is always better.",
          "speakingLines": [
            "The report provides a significant improvement in accuracy.",
            "The team made a decision based on reliable evidence.",
            "Clear communication is an essential requirement for success."
          ],
          "speak": "Describe a decision based on evidence. Include three strong academic collocations and explain how changing a word's prefix or suffix changes its grammatical form.",
          "task": "Write 150–180 words evaluating a proposal. Use at least four academic collocations and include word-family forms such as analyse/analysis or accurate/accuracy.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: common academic collocations and prefixes/suffixes.",
          "readingQuestions": [
            {
              "prompt": "What did the committee evaluate?",
              "options": [
                "The proposal",
                "Accuracy",
                "Reliable evidence"
              ],
              "answer": "The proposal"
            },
            {
              "prompt": "What improved significantly?",
              "options": [
                "Accuracy",
                "The proposal",
                "Reliable evidence"
              ],
              "answer": "Accuracy"
            },
            {
              "prompt": "What was the decision based on?",
              "options": [
                "Reliable evidence",
                "The proposal",
                "Accuracy"
              ],
              "answer": "Reliable evidence"
            },
            {
              "prompt": "What did the committee use to evaluate the proposal?",
              "options": [
                "Clear criteria",
                "Personal preference",
                "Customer complaints"
              ],
              "answer": "Clear criteria"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What did the committee reach?",
              "options": [
                "A significant agreement",
                "A final budget",
                "A new timetable"
              ],
              "answer": "A significant agreement"
            },
            {
              "prompt": "What distinction did one member emphasise?",
              "options": [
                "Accuracy and speed",
                "Cost and location",
                "Experience and age"
              ],
              "answer": "Accuracy and speed"
            },
            {
              "prompt": "What will the final report evaluate?",
              "options": [
                "Both accuracy and speed",
                "Only the fastest results",
                "Only the project cost"
              ],
              "answer": "Both accuracy and speed"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What did the committee evaluate?",
              "options": [
                "The proposal",
                "Accuracy",
                "Reliable evidence"
              ],
              "answer": "The proposal"
            },
            {
              "prompt": "مراجعة قراءة 2: What improved significantly?",
              "options": [
                "Accuracy",
                "The proposal",
                "Reliable evidence"
              ],
              "answer": "Accuracy"
            },
            {
              "prompt": "مراجعة استماع 1: What did the committee reach?",
              "options": [
                "A significant agreement",
                "A final budget",
                "A new timetable"
              ],
              "answer": "A significant agreement"
            },
            {
              "prompt": "مراجعة استماع 2: What distinction did one member emphasise?",
              "options": [
                "Accuracy and speed",
                "Cost and location",
                "Experience and age"
              ],
              "answer": "Accuracy and speed"
            },
            {
              "prompt": "مراجعة القاعدة: The researchers ___ a survey.",
              "options": [
                "conducted",
                "did",
                "made"
              ],
              "answer": "conducted",
              "explanation": "conduct a survey مصاحبة لغوية طبيعية."
            },
            {
              "prompt": "مراجعة القاعدة: We need an ___ explanation.",
              "options": [
                "accurate",
                "accuracy",
                "accurately"
              ],
              "answer": "accurate",
              "explanation": "قبل الاسم نحتاج صفة."
            },
            {
              "prompt": "مراجعة القاعدة: The ___ of the data took two days.",
              "options": [
                "analysis",
                "analyse",
                "analytical"
              ],
              "answer": "analysis",
              "explanation": "بعد the نحتاج اسمًا."
            },
            {
              "prompt": "مراجعة القاعدة: She described the results ___.",
              "options": [
                "accurately",
                "accurate",
                "accuracy"
              ],
              "answer": "accurately",
              "explanation": "نحتاج حالًا يصف الفعل described."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">collocations كلمات تترافق طبيعيًا مثل conduct research وmake a decision. الاشتقاق يغير نوع الكلمة: analyse (فعل), analysis (اسم), analytical (صفة), accurately (حال).</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">The researchers conducted a survey. We need an accurate analysis. Accuracy is important. The findings were analysed carefully.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">The researchers ___ a survey.</h3><p dir=\"ltr\"><b>conducted</b></p><p dir=\"rtl\">conduct a survey مصاحبة لغوية طبيعية.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Accurate figures are essential for a fair comparison.",
              "الأرقام الدقيقة ضرورية للمقارنة العادلة."
            ],
            [
              "Accuracy matters more than speed in this task.",
              "الدقة أهم من السرعة في هذه المهمة."
            ],
            [
              "The change had a significant effect on costs.",
              "كان للتغيير أثر كبير في التكاليف."
            ],
            [
              "We need to evaluate the available evidence.",
              "نحتاج إلى تقييم الأدلة المتاحة."
            ]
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
              "prompt": "A survey result used to support an argument is ___.",
              "options": [
                "evidence",
                "a topic sentence",
                "a conclusion only"
              ],
              "answer": "evidence",
              "explanation": "evidence يدعم claim."
            },
            {
              "prompt": "Which is the most cautious academic claim?",
              "options": [
                "The findings suggest a possible link.",
                "This proves the result for everyone.",
                "There is no uncertainty."
              ],
              "answer": "The findings suggest a possible link.",
              "explanation": "suggests وpossible صياغة حذرة."
            },
            {
              "prompt": "A study of 20 people from one school has a limitation in its ___.",
              "options": [
                "sample size and representativeness",
                "font choice",
                "title length"
              ],
              "answer": "sample size and representativeness",
              "explanation": "العينة الصغيرة والمحدودة لا تمثل الجميع."
            },
            {
              "prompt": "A counterargument is ___.",
              "options": [
                "an opposing point of view",
                "the writer's name",
                "a list of references"
              ],
              "answer": "an opposing point of view",
              "explanation": "counterargument يعرض رأيًا مخالفًا."
            }
          ],
          "reading": "Some people argue that remote work increases productivity because employees avoid commuting. However, this claim depends on the type of job and the quality of communication. A recent survey supports the view that flexibility helps many workers, but it also reports difficulties for new employees who need guidance.",
          "listening": "The article claims that flexible working can improve productivity, but its evidence comes from a small survey. The writer acknowledges that the results may not represent every industry. A stronger argument would compare several sectors and explain how the data was collected.",
          "speakingLines": [
            "The writer supports the main claim with relevant evidence.",
            "A counterargument should be considered before reaching a conclusion.",
            "The reliability of the source affects the strength of the argument."
          ],
          "speak": "Present an argument about remote or flexible work. State a claim, support it with evidence, acknowledge a limitation and respond to a counterargument.",
          "task": "Write a 160–190-word argument about flexible work. Include a clear claim, two reasons, relevant evidence, a limitation and a response to a counterargument.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: distinguishing claims, reasons and evidence.",
          "readingQuestions": [
            {
              "prompt": "What is the main claim about remote work?",
              "options": [
                "It can increase productivity",
                "Employees avoid commuting",
                "Difficulties for new employees"
              ],
              "answer": "It can increase productivity"
            },
            {
              "prompt": "What reason is given?",
              "options": [
                "Employees avoid commuting",
                "It can increase productivity",
                "Difficulties for new employees"
              ],
              "answer": "Employees avoid commuting"
            },
            {
              "prompt": "What does the survey also report?",
              "options": [
                "Difficulties for new employees",
                "It can increase productivity",
                "Employees avoid commuting"
              ],
              "answer": "Difficulties for new employees"
            },
            {
              "prompt": "What view does the survey support?",
              "options": [
                "Flexibility helps many workers",
                "Remote work suits every job",
                "New employees need less guidance"
              ],
              "answer": "Flexibility helps many workers"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What is the article's main claim?",
              "options": [
                "Flexible work can improve productivity",
                "All offices should close",
                "Surveys are always unreliable"
              ],
              "answer": "Flexible work can improve productivity"
            },
            {
              "prompt": "What limitation does the writer acknowledge?",
              "options": [
                "The survey is small",
                "The data is too recent",
                "The topic is irrelevant"
              ],
              "answer": "The survey is small"
            },
            {
              "prompt": "What would strengthen the argument?",
              "options": [
                "Comparing several sectors and explaining the method",
                "Removing all opposing views",
                "Using a more dramatic title"
              ],
              "answer": "Comparing several sectors and explaining the method"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What is the main claim about remote work?",
              "options": [
                "It can increase productivity",
                "Employees avoid commuting",
                "Difficulties for new employees"
              ],
              "answer": "It can increase productivity"
            },
            {
              "prompt": "مراجعة قراءة 2: What reason is given?",
              "options": [
                "Employees avoid commuting",
                "It can increase productivity",
                "Difficulties for new employees"
              ],
              "answer": "Employees avoid commuting"
            },
            {
              "prompt": "مراجعة استماع 1: What is the article's main claim?",
              "options": [
                "Flexible work can improve productivity",
                "All offices should close",
                "Surveys are always unreliable"
              ],
              "answer": "Flexible work can improve productivity"
            },
            {
              "prompt": "مراجعة استماع 2: What limitation does the writer acknowledge?",
              "options": [
                "The survey is small",
                "The data is too recent",
                "The topic is irrelevant"
              ],
              "answer": "The survey is small"
            },
            {
              "prompt": "مراجعة القاعدة: A survey result used to support an argument is ___.",
              "options": [
                "evidence",
                "a topic sentence",
                "a conclusion only"
              ],
              "answer": "evidence",
              "explanation": "evidence يدعم claim."
            },
            {
              "prompt": "مراجعة القاعدة: Which is the most cautious academic claim?",
              "options": [
                "The findings suggest a possible link.",
                "This proves the result for everyone.",
                "There is no uncertainty."
              ],
              "answer": "The findings suggest a possible link.",
              "explanation": "suggests وpossible صياغة حذرة."
            },
            {
              "prompt": "مراجعة القاعدة: A study of 20 people from one school has a limitation in its ___.",
              "options": [
                "sample size and representativeness",
                "font choice",
                "title length"
              ],
              "answer": "sample size and representativeness",
              "explanation": "العينة الصغيرة والمحدودة لا تمثل الجميع."
            },
            {
              "prompt": "مراجعة القاعدة: A counterargument is ___.",
              "options": [
                "an opposing point of view",
                "the writer's name",
                "a list of references"
              ],
              "answer": "an opposing point of view",
              "explanation": "counterargument يعرض رأيًا مخالفًا."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">في القراءة الأكاديمية ميّز claim عن reason وevidence. قيّم حجم العينة ومصدرها وطريقة جمع البيانات وحدود التعميم. استخدم hedging مثل may/suggests عند عدم القطع.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">A survey of 20 pupils at one school may suggest a pattern, but it cannot prove that all schools behave similarly.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">A survey result used to support an argument is ___.</h3><p dir=\"ltr\"><b>evidence</b></p><p dir=\"rtl\">evidence يدعم claim.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The argument is supported by recent research.",
              "تدعم أبحاث حديثة الحجة."
            ],
            [
              "A counterargument should be considered fairly.",
              "ينبغي النظر إلى الحجة المضادة بإنصاف."
            ],
            [
              "Use a reliable source for academic work.",
              "استخدم مصدرًا موثوقًا للعمل الأكاديمي."
            ],
            [
              "The source lists the method and sample size.",
              "يذكر المصدر المنهج وحجم العينة."
            ]
          ]
        },
        {
          "title": "Listening for attitude and implication",
          "words": "attitude (موقف) · implication (دلالة) · hesitant (متردد) · enthusiastic (متحمس)",
          "grammar": "inference, tone and speaker attitude",
          "grammarQuestions": [
            {
              "prompt": "“That is an ambitious deadline,” said hesitantly. The speaker is likely ___.",
              "options": [
                "concerned about its realism",
                "certain it is easy",
                "uninterested in the project"
              ],
              "answer": "concerned about its realism",
              "explanation": "hesitation مع ambitious deadline يوحيان بالتحفظ."
            },
            {
              "prompt": "Which phrase signals cautious attitude?",
              "options": [
                "It may be worth reconsidering.",
                "There is absolutely no doubt.",
                "I guarantee it will work."
              ],
              "answer": "It may be worth reconsidering.",
              "explanation": "may وworth reconsidering تخفف الجزم."
            },
            {
              "prompt": "An implied meaning is ___.",
              "options": [
                "a meaning suggested but not stated directly",
                "a fact repeated word for word",
                "a grammatical error"
              ],
              "answer": "a meaning suggested but not stated directly",
              "explanation": "implied يعني مفهوم من السياق."
            },
            {
              "prompt": "If a speaker praises an idea but questions its cost, the attitude is ___.",
              "options": [
                "mixed or qualified",
                "completely negative",
                "fully certain"
              ],
              "answer": "mixed or qualified",
              "explanation": "هناك قبول مع تحفظ."
            }
          ],
          "reading": "During the meeting, Lina praised the design but sounded hesitant about the delivery date. She implied that the team needed more time, although she did not directly request an extension. Her colleague understood the concern and suggested reviewing the schedule.",
          "listening": "Lina said the new design was promising, but she paused before discussing the delivery date. Her colleague interpreted the pause as a sign of concern. Lina then explained that she was not rejecting the plan; she simply wanted more time to test the materials.",
          "speakingLines": [
            "Her tone suggested that she was not entirely convinced.",
            "The speaker implied that more time might be needed.",
            "I listened for emphasis rather than relying on individual words."
          ],
          "speak": "Role-play a project meeting. Respond to a colleague's positive comment while politely expressing concern about a deadline. Make your attitude clear without stating it too directly.",
          "task": "Write a short professional message (120–150 words) expressing cautious support for a design while requesting more time to test it. Make the attitude clear through precise wording.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: inference, tone and speaker attitude.",
          "readingQuestions": [
            {
              "prompt": "What did Lina praise?",
              "options": [
                "The design",
                "The delivery date",
                "The team needed more time"
              ],
              "answer": "The design"
            },
            {
              "prompt": "What made her hesitant?",
              "options": [
                "The delivery date",
                "The design",
                "The team needed more time"
              ],
              "answer": "The delivery date"
            },
            {
              "prompt": "What did she imply?",
              "options": [
                "The team needed more time",
                "The design",
                "The delivery date"
              ],
              "answer": "The team needed more time"
            },
            {
              "prompt": "What did her colleague suggest?",
              "options": [
                "Reviewing the schedule",
                "The design",
                "The delivery date"
              ],
              "answer": "Reviewing the schedule"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "How did Lina describe the design?",
              "options": [
                "Promising",
                "Unusable",
                "Too expensive"
              ],
              "answer": "Promising"
            },
            {
              "prompt": "What did her pause suggest to her colleague?",
              "options": [
                "Concern about the delivery date",
                "Disagreement with the team",
                "Excitement about the launch"
              ],
              "answer": "Concern about the delivery date"
            },
            {
              "prompt": "What did Lina actually want?",
              "options": [
                "More time to test the materials",
                "To reject the plan",
                "To change the design completely"
              ],
              "answer": "More time to test the materials"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What did Lina praise?",
              "options": [
                "The design",
                "The delivery date",
                "The team needed more time"
              ],
              "answer": "The design"
            },
            {
              "prompt": "مراجعة قراءة 2: What made her hesitant?",
              "options": [
                "The delivery date",
                "The design",
                "The team needed more time"
              ],
              "answer": "The delivery date"
            },
            {
              "prompt": "مراجعة استماع 1: How did Lina describe the design?",
              "options": [
                "Promising",
                "Unusable",
                "Too expensive"
              ],
              "answer": "Promising"
            },
            {
              "prompt": "مراجعة استماع 2: What did her pause suggest to her colleague?",
              "options": [
                "Concern about the delivery date",
                "Disagreement with the team",
                "Excitement about the launch"
              ],
              "answer": "Concern about the delivery date"
            },
            {
              "prompt": "مراجعة القاعدة: “That is an ambitious deadline,” said hesitantly. The speaker is likely ___.",
              "options": [
                "concerned about its realism",
                "certain it is easy",
                "uninterested in the project"
              ],
              "answer": "concerned about its realism",
              "explanation": "hesitation مع ambitious deadline يوحيان بالتحفظ."
            },
            {
              "prompt": "مراجعة القاعدة: Which phrase signals cautious attitude?",
              "options": [
                "It may be worth reconsidering.",
                "There is absolutely no doubt.",
                "I guarantee it will work."
              ],
              "answer": "It may be worth reconsidering.",
              "explanation": "may وworth reconsidering تخفف الجزم."
            },
            {
              "prompt": "مراجعة القاعدة: An implied meaning is ___.",
              "options": [
                "a meaning suggested but not stated directly",
                "a fact repeated word for word",
                "a grammatical error"
              ],
              "answer": "a meaning suggested but not stated directly",
              "explanation": "implied يعني مفهوم من السياق."
            },
            {
              "prompt": "مراجعة القاعدة: If a speaker praises an idea but questions its cost, the attitude is ___.",
              "options": [
                "mixed or qualified",
                "completely negative",
                "fully certain"
              ],
              "answer": "mixed or qualified",
              "explanation": "هناك قبول مع تحفظ."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">استنتج موقف المتحدث من الكلمات والنبرة والتردد والتأكيد وما يلمّح إليه. فرّق بين explicit (مصرّح) وimplied (مفهوم ضمنًا)، ولا تجعل التوقف دليلًا قاطعًا.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">“The design is promising, but I am not sure about the timing.” الموقف: قبول مبدئي مع تحفظ بشأن الموعد.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">“That is an ambitious deadline,” said hesitantly. The speaker is likely ___.</h3><p dir=\"ltr\"><b>concerned about its realism</b></p><p dir=\"rtl\">hesitation مع ambitious deadline يوحيان بالتحفظ.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Her attitude remained positive during the discussion.",
              "ظل موقفها إيجابيًا أثناء النقاش."
            ],
            [
              "The implication was clear even though it was not stated.",
              "كان المعنى الضمني واضحًا رغم عدم التصريح به."
            ],
            [
              "He sounded hesitant when asked about the cost.",
              "بدا مترددًا عندما سُئل عن التكلفة."
            ],
            [
              "The audience was enthusiastic about the proposal.",
              "كان الجمهور متحمسًا للمقترح."
            ]
          ]
        },
        {
          "title": "The passive and causative",
          "words": "maintenance (صيانة) · service (خدمة) · technician (فني) · inspection (فحص)",
          "grammar": "have/get something done",
          "grammarQuestions": [
            {
              "prompt": "We ___ the air conditioner serviced yesterday.",
              "options": [
                "had",
                "did",
                "were"
              ],
              "answer": "had",
              "explanation": "have + object + past participle."
            },
            {
              "prompt": "The new computers ___ next week.",
              "options": [
                "will be installed",
                "will install",
                "will installing"
              ],
              "answer": "will be installed",
              "explanation": "المبني للمجهول: will be + past participle."
            },
            {
              "prompt": "She got her hair ___ before the event.",
              "options": [
                "cut",
                "to cut",
                "cutting"
              ],
              "answer": "cut",
              "explanation": "get + object + past participle."
            },
            {
              "prompt": "Which sentence means someone arranged the repair?",
              "options": [
                "I had my phone repaired.",
                "I repaired my phone myself.",
                "My phone repairs me."
              ],
              "answer": "I had my phone repaired.",
              "explanation": "have something done تعني ترتيب الخدمة."
            }
          ],
          "reading": "The school had its computers upgraded during the holiday. Several devices were repaired by a specialist, and the network is being tested before students return. The administration will have the security system inspected next month.",
          "listening": "The school had its computer network upgraded during the holiday. A specialist replaced several damaged cables, and the staff had the security system checked. The principal plans to have the classroom screens tested before lessons begin next week.",
          "speakingLines": [
            "We had the equipment inspected before the event.",
            "The network is being tested by a specialist.",
            "I am having my laptop repaired this afternoon."
          ],
          "speak": "Describe a service you arranged for someone else, such as a device repair or a room inspection. Contrast what the service provider did with what you had done for you.",
          "task": "Write 140–170 words describing maintenance or repair work arranged by an organisation. Use the causative have/get structure and passive forms accurately.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: have/get something done.",
          "readingQuestions": [
            {
              "prompt": "What did the school have upgraded?",
              "options": [
                "Its computers",
                "A specialist",
                "The network"
              ],
              "answer": "Its computers"
            },
            {
              "prompt": "Who repaired several devices?",
              "options": [
                "A specialist",
                "Its computers",
                "The network"
              ],
              "answer": "A specialist"
            },
            {
              "prompt": "What is being tested?",
              "options": [
                "The network",
                "Its computers",
                "A specialist"
              ],
              "answer": "The network"
            },
            {
              "prompt": "When will the security system be inspected?",
              "options": [
                "Next month",
                "Its computers",
                "A specialist"
              ],
              "answer": "Next month"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "When was the network upgraded?",
              "options": [
                "During the holiday",
                "During the examination",
                "At the end of term"
              ],
              "answer": "During the holiday"
            },
            {
              "prompt": "Who replaced the damaged cables?",
              "options": [
                "A specialist",
                "The principal",
                "The students"
              ],
              "answer": "A specialist"
            },
            {
              "prompt": "What will be tested before lessons begin?",
              "options": [
                "The classroom screens",
                "The school buses",
                "The library books"
              ],
              "answer": "The classroom screens"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What did the school have upgraded?",
              "options": [
                "Its computers",
                "A specialist",
                "The network"
              ],
              "answer": "Its computers"
            },
            {
              "prompt": "مراجعة قراءة 2: Who repaired several devices?",
              "options": [
                "A specialist",
                "Its computers",
                "The network"
              ],
              "answer": "A specialist"
            },
            {
              "prompt": "مراجعة استماع 1: When was the network upgraded?",
              "options": [
                "During the holiday",
                "During the examination",
                "At the end of term"
              ],
              "answer": "During the holiday"
            },
            {
              "prompt": "مراجعة استماع 2: Who replaced the damaged cables?",
              "options": [
                "A specialist",
                "The principal",
                "The students"
              ],
              "answer": "A specialist"
            },
            {
              "prompt": "مراجعة القاعدة: We ___ the air conditioner serviced yesterday.",
              "options": [
                "had",
                "did",
                "were"
              ],
              "answer": "had",
              "explanation": "have + object + past participle."
            },
            {
              "prompt": "مراجعة القاعدة: The new computers ___ next week.",
              "options": [
                "will be installed",
                "will install",
                "will installing"
              ],
              "answer": "will be installed",
              "explanation": "المبني للمجهول: will be + past participle."
            },
            {
              "prompt": "مراجعة القاعدة: She got her hair ___ before the event.",
              "options": [
                "cut",
                "to cut",
                "cutting"
              ],
              "answer": "cut",
              "explanation": "get + object + past participle."
            },
            {
              "prompt": "مراجعة القاعدة: Which sentence means someone arranged the repair?",
              "options": [
                "I had my phone repaired.",
                "I repaired my phone myself.",
                "My phone repairs me."
              ],
              "answer": "I had my phone repaired.",
              "explanation": "have something done تعني ترتيب الخدمة."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">passive يركز على الحدث أو المتأثر به. causative have/get something done يعني نرتب أن يقوم شخص آخر بالخدمة لنا.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">The technician repaired my laptop. → My laptop was repaired. → I had my laptop repaired (رتبت إصلاحه).</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">We ___ the air conditioner serviced yesterday.</h3><p dir=\"ltr\"><b>had</b></p><p dir=\"rtl\">have + object + past participle.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Regular maintenance can prevent costly repairs.",
              "يمكن للصيانة الدورية منع الإصلاحات المكلفة."
            ],
            [
              "The service includes a full safety check.",
              "تشمل الخدمة فحصًا كاملًا للسلامة."
            ],
            [
              "The technician replaced the damaged cable.",
              "استبدل الفني الكابل التالف."
            ],
            [
              "The inspection revealed a small problem.",
              "كشف الفحص عن مشكلة بسيطة."
            ]
          ]
        },
        {
          "title": "Advanced modal perfects",
          "words": "responsibility (مسؤولية) · criticism (انتقاد) · unnecessary (غير ضروري) · possibility (إمكانية)",
          "grammar": "should have, could have, needn't have",
          "grammarQuestions": [
            {
              "prompt": "The address was wrong. We ___ it first.",
              "options": [
                "should have checked",
                "needn't have checked",
                "must check yesterday"
              ],
              "answer": "should have checked",
              "explanation": "كان ينبغي التحقق ولم يحدث."
            },
            {
              "prompt": "We had enough copies already, so I ___ more.",
              "options": [
                "needn't have printed",
                "should have printed",
                "could print yesterday"
              ],
              "answer": "needn't have printed",
              "explanation": "الطباعة حدثت لكنها لم تكن ضرورية."
            },
            {
              "prompt": "She ___ applied; she had all the required experience, but she missed the chance.",
              "options": [
                "could have",
                "mustn't have",
                "needn't have"
              ],
              "answer": "could have",
              "explanation": "فرصة ممكنة لم تستغل."
            },
            {
              "prompt": "You ___ told me earlier; I could have helped.",
              "options": [
                "should have",
                "needn't have",
                "can't have"
              ],
              "answer": "should have",
              "explanation": "نصيحة/نقد بشأن شيء لم يحدث."
            }
          ],
          "reading": "The team submitted the report late because nobody checked the final date. They should have confirmed the deadline earlier. They needn't have printed every page, because the client had requested a digital copy.",
          "listening": "The team should have checked the deadline before starting the report. They could have asked the client for clarification, but nobody did. They needn't have printed the draft, because the client had requested a digital copy only.",
          "speakingLines": [
            "You should have checked the figures before submitting the report.",
            "We needn't have printed every page.",
            "They could have avoided the delay by communicating earlier."
          ],
          "speak": "Discuss a mistake made during a project. Explain what should have happened, what could have been done differently and what action was unnecessary.",
          "task": "Write 140–170 words reviewing a project mistake. Use should have, could have and needn't have to distinguish criticism, missed possibility and unnecessary action.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: should have, could have, needn't have.",
          "readingQuestions": [
            {
              "prompt": "Why was the report late?",
              "options": [
                "Nobody checked the final date",
                "Confirmed the deadline earlier",
                "A digital copy"
              ],
              "answer": "Nobody checked the final date"
            },
            {
              "prompt": "What should the team have done?",
              "options": [
                "Confirmed the deadline earlier",
                "Nobody checked the final date",
                "A digital copy"
              ],
              "answer": "Confirmed the deadline earlier"
            },
            {
              "prompt": "What did the client request?",
              "options": [
                "A digital copy",
                "Nobody checked the final date",
                "Confirmed the deadline earlier"
              ],
              "answer": "A digital copy"
            },
            {
              "prompt": "Why was printing every page unnecessary?",
              "options": [
                "The client had requested a digital copy",
                "The report was submitted early",
                "The team had checked every date"
              ],
              "answer": "The client had requested a digital copy"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What should the team have checked?",
              "options": [
                "The deadline",
                "The page numbers",
                "The meeting room"
              ],
              "answer": "The deadline"
            },
            {
              "prompt": "What could they have done?",
              "options": [
                "Asked the client for clarification",
                "Sent the final report earlier",
                "Changed the project topic"
              ],
              "answer": "Asked the client for clarification"
            },
            {
              "prompt": "Why was printing unnecessary?",
              "options": [
                "The client wanted a digital copy only",
                "The printer was broken",
                "The report was too short"
              ],
              "answer": "The client wanted a digital copy only"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: Why was the report late?",
              "options": [
                "Nobody checked the final date",
                "Confirmed the deadline earlier",
                "A digital copy"
              ],
              "answer": "Nobody checked the final date"
            },
            {
              "prompt": "مراجعة قراءة 2: What should the team have done?",
              "options": [
                "Confirmed the deadline earlier",
                "Nobody checked the final date",
                "A digital copy"
              ],
              "answer": "Confirmed the deadline earlier"
            },
            {
              "prompt": "مراجعة استماع 1: What should the team have checked?",
              "options": [
                "The deadline",
                "The page numbers",
                "The meeting room"
              ],
              "answer": "The deadline"
            },
            {
              "prompt": "مراجعة استماع 2: What could they have done?",
              "options": [
                "Asked the client for clarification",
                "Sent the final report earlier",
                "Changed the project topic"
              ],
              "answer": "Asked the client for clarification"
            },
            {
              "prompt": "مراجعة القاعدة: The address was wrong. We ___ it first.",
              "options": [
                "should have checked",
                "needn't have checked",
                "must check yesterday"
              ],
              "answer": "should have checked",
              "explanation": "كان ينبغي التحقق ولم يحدث."
            },
            {
              "prompt": "مراجعة القاعدة: We had enough copies already, so I ___ more.",
              "options": [
                "needn't have printed",
                "should have printed",
                "could print yesterday"
              ],
              "answer": "needn't have printed",
              "explanation": "الطباعة حدثت لكنها لم تكن ضرورية."
            },
            {
              "prompt": "مراجعة القاعدة: She ___ applied; she had all the required experience, but she missed the chance.",
              "options": [
                "could have",
                "mustn't have",
                "needn't have"
              ],
              "answer": "could have",
              "explanation": "فرصة ممكنة لم تستغل."
            },
            {
              "prompt": "مراجعة القاعدة: You ___ told me earlier; I could have helped.",
              "options": [
                "should have",
                "needn't have",
                "can't have"
              ],
              "answer": "should have",
              "explanation": "نصيحة/نقد بشأن شيء لم يحدث."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">should have للنقد/النصيحة عن الماضي، could have لإمكان لم يتحقق، needn't have لفعل حدث لكنه لم يكن ضروريًا. قارنها بـ didn't need to.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">We should have checked the address. We could have asked for help. We needn't have printed the draft (طبعناه دون حاجة).</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">The address was wrong. We ___ it first.</h3><p dir=\"ltr\"><b>should have checked</b></p><p dir=\"rtl\">كان ينبغي التحقق ولم يحدث.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Everyone has a responsibility to protect shared spaces.",
              "تقع على الجميع مسؤولية حماية الأماكن المشتركة."
            ],
            [
              "The manager offered criticism in a constructive way.",
              "قدم المدير نقدًا بأسلوب بنّاء."
            ],
            [
              "Printing every draft is unnecessary.",
              "طباعة كل مسودة أمر غير ضروري."
            ],
            [
              "There is a possibility of a further review.",
              "هناك احتمال لإجراء مراجعة إضافية."
            ]
          ]
        },
        {
          "title": "Vocabulary: nuance and register",
          "words": "register (مستوى الأسلوب) · nuance (فرق دقيق) · appropriate (ملائم) · formal (رسمي)",
          "grammar": "formal, neutral and informal choices",
          "grammarQuestions": [
            {
              "prompt": "Which phrase suits a formal report?",
              "options": [
                "The results indicate a significant change.",
                "The results are kind of a big deal.",
                "Stuff changed a lot."
              ],
              "answer": "The results indicate a significant change.",
              "explanation": "صياغة محايدة ودقيقة."
            },
            {
              "prompt": "Concise means ___.",
              "options": [
                "brief but clear",
                "long and complicated",
                "informal"
              ],
              "answer": "brief but clear",
              "explanation": "concise موجز وواضح."
            },
            {
              "prompt": "Which is more formal?",
              "options": [
                "obtain information",
                "get some stuff",
                "grab things"
              ],
              "answer": "obtain information",
              "explanation": "obtain أكثر رسمية من get في هذا السياق."
            },
            {
              "prompt": "Register depends mainly on ___.",
              "options": [
                "audience and purpose",
                "sentence length only",
                "the writer's age"
              ],
              "answer": "audience and purpose",
              "explanation": "الملاءمة ترتبط بالجمهور والغرض."
            }
          ],
          "reading": "The editor changed several informal expressions to make the report more appropriate for a professional audience. The meaning remained the same, but the revised wording sounded more precise and respectful. Choosing the right register depends on the reader and purpose.",
          "listening": "The editor replaced several casual expressions with more formal alternatives. She kept the writer's meaning but adjusted the tone for a professional audience. She explained that a phrase can be perfectly clear yet still be unsuitable for a particular reader or situation.",
          "speakingLines": [
            "The formal expression is more appropriate in a professional email.",
            "A small difference in wording can change the tone.",
            "The most suitable phrase depends on the audience."
          ],
          "speak": "Give the same message in formal and informal language. Explain which expressions are suitable for a professional email and which are better for a conversation with a friend.",
          "task": "Write two versions of a 100-word message: one formal email and one informal message. Keep the core meaning but adapt vocabulary, tone and register to each audience.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: formal, neutral and informal choices.",
          "readingQuestions": [
            {
              "prompt": "Why did the editor change expressions?",
              "options": [
                "To suit a professional audience",
                "The meaning",
                "More precise and respectful"
              ],
              "answer": "To suit a professional audience"
            },
            {
              "prompt": "What remained the same?",
              "options": [
                "The meaning",
                "To suit a professional audience",
                "More precise and respectful"
              ],
              "answer": "The meaning"
            },
            {
              "prompt": "How did the revised wording sound?",
              "options": [
                "More precise and respectful",
                "To suit a professional audience",
                "The meaning"
              ],
              "answer": "More precise and respectful"
            },
            {
              "prompt": "What does register depend on?",
              "options": [
                "Reader and purpose",
                "To suit a professional audience",
                "The meaning"
              ],
              "answer": "Reader and purpose"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "Why did the editor change the expressions?",
              "options": [
                "To suit a professional audience",
                "To make the text longer",
                "To change the writer's opinion"
              ],
              "answer": "To suit a professional audience"
            },
            {
              "prompt": "What did she keep unchanged?",
              "options": [
                "The writer's meaning",
                "Every original phrase",
                "The paragraph order"
              ],
              "answer": "The writer's meaning"
            },
            {
              "prompt": "What determines whether a phrase is suitable?",
              "options": [
                "The reader and situation",
                "The number of syllables",
                "The writer's age"
              ],
              "answer": "The reader and situation"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: Why did the editor change expressions?",
              "options": [
                "To suit a professional audience",
                "The meaning",
                "More precise and respectful"
              ],
              "answer": "To suit a professional audience"
            },
            {
              "prompt": "مراجعة قراءة 2: What remained the same?",
              "options": [
                "The meaning",
                "To suit a professional audience",
                "More precise and respectful"
              ],
              "answer": "The meaning"
            },
            {
              "prompt": "مراجعة استماع 1: Why did the editor change the expressions?",
              "options": [
                "To suit a professional audience",
                "To make the text longer",
                "To change the writer's opinion"
              ],
              "answer": "To suit a professional audience"
            },
            {
              "prompt": "مراجعة استماع 2: What did she keep unchanged?",
              "options": [
                "The writer's meaning",
                "Every original phrase",
                "The paragraph order"
              ],
              "answer": "The writer's meaning"
            },
            {
              "prompt": "مراجعة القاعدة: Which phrase suits a formal report?",
              "options": [
                "The results indicate a significant change.",
                "The results are kind of a big deal.",
                "Stuff changed a lot."
              ],
              "answer": "The results indicate a significant change.",
              "explanation": "صياغة محايدة ودقيقة."
            },
            {
              "prompt": "مراجعة القاعدة: Concise means ___.",
              "options": [
                "brief but clear",
                "long and complicated",
                "informal"
              ],
              "answer": "brief but clear",
              "explanation": "concise موجز وواضح."
            },
            {
              "prompt": "مراجعة القاعدة: Which is more formal?",
              "options": [
                "obtain information",
                "get some stuff",
                "grab things"
              ],
              "answer": "obtain information",
              "explanation": "obtain أكثر رسمية من get في هذا السياق."
            },
            {
              "prompt": "مراجعة القاعدة: Register depends mainly on ___.",
              "options": [
                "audience and purpose",
                "sentence length only",
                "the writer's age"
              ],
              "answer": "audience and purpose",
              "explanation": "الملاءمة ترتبط بالجمهور والغرض."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">register هو ملاءمة اللغة للجمهور والغرض. اختر تعبيرات رسمية ومحايدة في التقرير، وتجنب العامية أو التعقيد غير الضروري.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">Informal: We got lots of info. Formal: We obtained a considerable amount of information.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">Which phrase suits a formal report?</h3><p dir=\"ltr\"><b>The results indicate a significant change.</b></p><p dir=\"rtl\">صياغة محايدة ودقيقة.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The register should suit the intended audience.",
              "ينبغي أن يناسب مستوى اللغة الجمهور المستهدف."
            ],
            [
              "A slight nuance can change the meaning.",
              "قد يغير فرق دقيق المعنى."
            ],
            [
              "Choose an appropriate expression for the situation.",
              "اختر تعبيرًا مناسبًا للموقف."
            ],
            [
              "Formal language is common in official reports.",
              "اللغة الرسمية شائعة في التقارير الرسمية."
            ]
          ]
        },
        {
          "title": "Writing: opinion essay",
          "words": "thesis (أطروحة) · viewpoint (وجهة نظر) · supporting point (نقطة داعمة) · conclusion (خاتمة)",
          "grammar": "thesis, topic sentences and supporting evidence",
          "grammarQuestions": [
            {
              "prompt": "A thesis statement should ___.",
              "options": [
                "state the writer's position clearly",
                "list unrelated facts",
                "repeat the title only"
              ],
              "answer": "state the writer's position clearly",
              "explanation": "الأطروحة توضح موقف الكاتب."
            },
            {
              "prompt": "A body paragraph usually develops ___.",
              "options": [
                "one main reason with support",
                "several unrelated topics",
                "only the conclusion"
              ],
              "answer": "one main reason with support",
              "explanation": "كل فقرة تطور فكرة مركزية."
            },
            {
              "prompt": "A counterargument is included to ___.",
              "options": [
                "acknowledge an opposing view",
                "avoid giving evidence",
                "replace the thesis"
              ],
              "answer": "acknowledge an opposing view",
              "explanation": "يعرض رأيًا مخالفًا للرد عليه."
            },
            {
              "prompt": "The conclusion should ___.",
              "options": [
                "restate the position and summarise key reasons",
                "introduce a completely new argument",
                "copy the introduction word for word"
              ],
              "answer": "restate the position and summarise key reasons",
              "explanation": "الخاتمة تلخص ولا تضيف حجة جديدة."
            }
          ],
          "reading": "A strong opinion essay presents a clear position and supports it with relevant reasons. Each paragraph should develop one main point, include an example and connect logically to the thesis. A balanced conclusion recognises limitations without weakening the central argument.",
          "listening": "The tutor recommends beginning an opinion essay with a clear position. Each body paragraph should develop one reason and support it with evidence. A brief counterargument can make the discussion more balanced, provided the writer responds to it rather than simply mentioning it.",
          "speakingLines": [
            "A convincing opinion essay begins with a clear thesis.",
            "Each paragraph should develop one central point.",
            "The conclusion should reflect the evidence presented."
          ],
          "speak": "Deliver a two-minute opinion statement on whether schools should limit homework. State a clear position, develop two reasons, use evidence and respond fairly to one opposing view.",
          "task": "Write a 180–220-word opinion essay on whether schools should limit homework. Include a thesis, developed topic sentences, evidence, a counterargument and a balanced conclusion.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: thesis, topic sentences and supporting evidence.",
          "readingQuestions": [
            {
              "prompt": "What should an opinion essay present?",
              "options": [
                "A clear position",
                "One main point",
                "An example"
              ],
              "answer": "A clear position"
            },
            {
              "prompt": "What should each paragraph develop?",
              "options": [
                "One main point",
                "A clear position",
                "An example"
              ],
              "answer": "One main point"
            },
            {
              "prompt": "What should support each claim?",
              "options": [
                "An example",
                "A clear position",
                "One main point"
              ],
              "answer": "An example"
            },
            {
              "prompt": "What can a balanced conclusion recognise?",
              "options": [
                "Limitations",
                "A clear position",
                "One main point"
              ],
              "answer": "Limitations"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What should the introduction contain?",
              "options": [
                "A clear position",
                "A list of unrelated facts",
                "The final reference list"
              ],
              "answer": "A clear position"
            },
            {
              "prompt": "What should each body paragraph develop?",
              "options": [
                "One reason supported by evidence",
                "Several unrelated topics",
                "Only a personal story"
              ],
              "answer": "One reason supported by evidence"
            },
            {
              "prompt": "How should a writer use a counterargument?",
              "options": [
                "Respond to it",
                "Ignore it",
                "Repeat it without comment"
              ],
              "answer": "Respond to it"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What should an opinion essay present?",
              "options": [
                "A clear position",
                "One main point",
                "An example"
              ],
              "answer": "A clear position"
            },
            {
              "prompt": "مراجعة قراءة 2: What should each paragraph develop?",
              "options": [
                "One main point",
                "A clear position",
                "An example"
              ],
              "answer": "One main point"
            },
            {
              "prompt": "مراجعة استماع 1: What should the introduction contain?",
              "options": [
                "A clear position",
                "A list of unrelated facts",
                "The final reference list"
              ],
              "answer": "A clear position"
            },
            {
              "prompt": "مراجعة استماع 2: What should each body paragraph develop?",
              "options": [
                "One reason supported by evidence",
                "Several unrelated topics",
                "Only a personal story"
              ],
              "answer": "One reason supported by evidence"
            },
            {
              "prompt": "مراجعة القاعدة: A thesis statement should ___.",
              "options": [
                "state the writer's position clearly",
                "list unrelated facts",
                "repeat the title only"
              ],
              "answer": "state the writer's position clearly",
              "explanation": "الأطروحة توضح موقف الكاتب."
            },
            {
              "prompt": "مراجعة القاعدة: A body paragraph usually develops ___.",
              "options": [
                "one main reason with support",
                "several unrelated topics",
                "only the conclusion"
              ],
              "answer": "one main reason with support",
              "explanation": "كل فقرة تطور فكرة مركزية."
            },
            {
              "prompt": "مراجعة القاعدة: A counterargument is included to ___.",
              "options": [
                "acknowledge an opposing view",
                "avoid giving evidence",
                "replace the thesis"
              ],
              "answer": "acknowledge an opposing view",
              "explanation": "يعرض رأيًا مخالفًا للرد عليه."
            },
            {
              "prompt": "مراجعة القاعدة: The conclusion should ___.",
              "options": [
                "restate the position and summarise key reasons",
                "introduce a completely new argument",
                "copy the introduction word for word"
              ],
              "answer": "restate the position and summarise key reasons",
              "explanation": "الخاتمة تلخص ولا تضيف حجة جديدة."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">مقال الرأي: مقدمة وموقف واضح (thesis)، فقرات بأفكار رئيسة وأدلة، عرض رأي مخالف والرد عليه، ثم خاتمة تلخص الحجة.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">Although some argue that homework builds discipline, excessive tasks can reduce time for rest. الجملة تعرض رأيًا مخالفًا ثم تهيئ للرد.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">A thesis statement should ___.</h3><p dir=\"ltr\"><b>state the writer's position clearly</b></p><p dir=\"rtl\">الأطروحة توضح موقف الكاتب.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "A clear thesis guides the whole essay.",
              "توجه الأطروحة الواضحة المقال كله."
            ],
            [
              "The writer explained her viewpoint with evidence.",
              "شرحت الكاتبة وجهة نظرها بالأدلة."
            ],
            [
              "Each supporting point needs an example.",
              "تحتاج كل نقطة داعمة إلى مثال."
            ],
            [
              "The conclusion summarises the main argument.",
              "تلخص الخاتمة الحجة الرئيسة."
            ]
          ]
        },
        {
          "title": "Writing: problem and solution",
          "words": "challenge (تحدٍ) · measure (إجراء) · address (يعالج) · prevent (يمنع)",
          "grammar": "problem-solution structure and cause/effect",
          "grammarQuestions": [
            {
              "prompt": "Which phrase introduces a cause?",
              "options": [
                "because of",
                "as a result",
                "therefore"
              ],
              "answer": "because of",
              "explanation": "because of يتبعها اسم/عبارة اسمية."
            },
            {
              "prompt": "Which phrase introduces a result?",
              "options": [
                "as a result",
                "due to",
                "because"
              ],
              "answer": "as a result",
              "explanation": "تقدم النتيجة."
            },
            {
              "prompt": "A strong solution paragraph should explain ___.",
              "options": [
                "how the proposal addresses the cause",
                "only who dislikes the problem",
                "an unrelated history"
              ],
              "answer": "how the proposal addresses the cause",
              "explanation": "الحل الجيد يرتبط بسبب المشكلة."
            },
            {
              "prompt": "A limitation is ___.",
              "options": [
                "a possible weakness or constraint",
                "the title of the essay",
                "the writer's signature"
              ],
              "answer": "a possible weakness or constraint",
              "explanation": "القيود توضح حدود فاعلية الحل."
            }
          ],
          "reading": "Traffic congestion has increased around the school because many families arrive at the same time. One possible measure is to introduce staggered arrival times. As a result, vehicles would be spread across a longer period, reducing pressure at the entrance.",
          "listening": "Traffic near the school becomes especially heavy at eight o'clock. The principal has proposed staggered arrival times, while some parents prefer a larger drop-off area. The working group will compare both options and estimate their effects before making a recommendation.",
          "speakingLines": [
            "The first step is to identify the cause of the problem.",
            "A practical measure could reduce the impact significantly.",
            "Consequently, the proposed solution may be more sustainable."
          ],
          "speak": "Explain a problem in your community and recommend a realistic solution. Describe the cause, predict the likely effect and identify one possible limitation.",
          "task": "Write a 180–220-word problem–solution essay about traffic near a school. Explain causes, compare two measures, predict consequences and justify the best option.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: problem-solution structure and cause/effect.",
          "readingQuestions": [
            {
              "prompt": "What has increased around the school?",
              "options": [
                "Traffic congestion",
                "Many families arrive at the same time",
                "Staggered arrival times"
              ],
              "answer": "Traffic congestion"
            },
            {
              "prompt": "Why has it increased?",
              "options": [
                "Many families arrive at the same time",
                "Traffic congestion",
                "Staggered arrival times"
              ],
              "answer": "Many families arrive at the same time"
            },
            {
              "prompt": "What measure is suggested?",
              "options": [
                "Staggered arrival times",
                "Traffic congestion",
                "Many families arrive at the same time"
              ],
              "answer": "Staggered arrival times"
            },
            {
              "prompt": "What would staggered arrival times do?",
              "options": [
                "Spread vehicles across a longer period",
                "Increase the number of cars",
                "Move the school entrance"
              ],
              "answer": "Spread vehicles across a longer period"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "When is traffic especially heavy?",
              "options": [
                "At eight o'clock",
                "At midday",
                "After the school closes"
              ],
              "answer": "At eight o'clock"
            },
            {
              "prompt": "What solution has the principal proposed?",
              "options": [
                "Staggered arrival times",
                "A larger car park",
                "A new school entrance"
              ],
              "answer": "Staggered arrival times"
            },
            {
              "prompt": "What will the working group do first?",
              "options": [
                "Compare both options and estimate their effects",
                "Choose the cheapest idea immediately",
                "Ask students to redesign the road"
              ],
              "answer": "Compare both options and estimate their effects"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What has increased around the school?",
              "options": [
                "Traffic congestion",
                "Many families arrive at the same time",
                "Staggered arrival times"
              ],
              "answer": "Traffic congestion"
            },
            {
              "prompt": "مراجعة قراءة 2: Why has it increased?",
              "options": [
                "Many families arrive at the same time",
                "Traffic congestion",
                "Staggered arrival times"
              ],
              "answer": "Many families arrive at the same time"
            },
            {
              "prompt": "مراجعة استماع 1: When is traffic especially heavy?",
              "options": [
                "At eight o'clock",
                "At midday",
                "After the school closes"
              ],
              "answer": "At eight o'clock"
            },
            {
              "prompt": "مراجعة استماع 2: What solution has the principal proposed?",
              "options": [
                "Staggered arrival times",
                "A larger car park",
                "A new school entrance"
              ],
              "answer": "Staggered arrival times"
            },
            {
              "prompt": "مراجعة القاعدة: Which phrase introduces a cause?",
              "options": [
                "because of",
                "as a result",
                "therefore"
              ],
              "answer": "because of",
              "explanation": "because of يتبعها اسم/عبارة اسمية."
            },
            {
              "prompt": "مراجعة القاعدة: Which phrase introduces a result?",
              "options": [
                "as a result",
                "due to",
                "because"
              ],
              "answer": "as a result",
              "explanation": "تقدم النتيجة."
            },
            {
              "prompt": "مراجعة القاعدة: A strong solution paragraph should explain ___.",
              "options": [
                "how the proposal addresses the cause",
                "only who dislikes the problem",
                "an unrelated history"
              ],
              "answer": "how the proposal addresses the cause",
              "explanation": "الحل الجيد يرتبط بسبب المشكلة."
            },
            {
              "prompt": "مراجعة القاعدة: A limitation is ___.",
              "options": [
                "a possible weakness or constraint",
                "the title of the essay",
                "the writer's signature"
              ],
              "answer": "a possible weakness or constraint",
              "explanation": "القيود توضح حدود فاعلية الحل."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">مقال problem–solution يوضح المشكلة وأسبابها، ثم يقدم حلًا واقعيًا وآلية عمله والنتائج والقيود. because/due to للسبب وtherefore/as a result للنتيجة.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">Because arrivals are concentrated at 8:00, traffic builds up. Staggered times could reduce the peak.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">Which phrase introduces a cause?</h3><p dir=\"ltr\"><b>because of</b></p><p dir=\"rtl\">because of يتبعها اسم/عبارة اسمية.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Traffic is a major challenge near the school.",
              "تمثل حركة المرور تحديًا كبيرًا قرب المدرسة."
            ],
            [
              "The council introduced a new safety measure.",
              "أدخل المجلس إجراءً جديدًا للسلامة."
            ],
            [
              "We must address the cause, not only the symptoms.",
              "يجب أن نعالج السبب لا الأعراض فقط."
            ],
            [
              "A clear timetable may prevent delays.",
              "قد يمنع الجدول الواضح التأخيرات."
            ]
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
              "prompt": "Which is a polite disagreement?",
              "options": [
                "I see your point, but the evidence suggests another option.",
                "You are completely wrong.",
                "That idea is stupid."
              ],
              "answer": "I see your point, but the evidence suggests another option.",
              "explanation": "تختلف مع الفكرة دون مهاجمة الشخص."
            },
            {
              "prompt": "Which phrase qualifies an opinion?",
              "options": [
                "To some extent",
                "There is no possible alternative",
                "Everyone is wrong"
              ],
              "answer": "To some extent",
              "explanation": "تحدد نطاق الاتفاق."
            },
            {
              "prompt": "A useful clarifying question is ___.",
              "options": [
                "Could you explain what you mean by the final stage?",
                "You make no sense.",
                "Why are you always wrong?"
              ],
              "answer": "Could you explain what you mean by the final stage?",
              "explanation": "طلب التوضيح يحافظ على نقاش محترم."
            },
            {
              "prompt": "To respond to a counterpoint, first ___.",
              "options": [
                "show that you have understood it",
                "interrupt immediately",
                "change the topic"
              ],
              "answer": "show that you have understood it",
              "explanation": "الاستماع وإظهار الفهم قبل الرد."
            }
          ],
          "reading": "Effective discussion involves listening carefully, acknowledging useful points and explaining disagreement respectfully. Speakers can qualify their opinions by saying that a suggestion works in some situations but not in others.",
          "listening": "One participant supported the proposal but questioned its cost. Another agreed that the expense mattered, although she argued that long-term savings should also be considered. The chair asked everyone to clarify which evidence would help them reach a fair decision.",
          "speakingLines": [
            "I see your point, although I would interpret the evidence differently.",
            "To some extent, both perspectives are reasonable.",
            "I agree with the principle, but I have reservations about its application."
          ],
          "speak": "Take part in a discussion about a proposed school improvement. Agree with one point, qualify another and disagree politely while asking a clarifying question.",
          "task": "Write a 150–180-word response to a discussion about a school improvement. Acknowledge an opposing point, qualify your position and disagree politely with reasons.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: polite disagreement and qualifying opinions.",
          "readingQuestions": [
            {
              "prompt": "What does effective discussion involve?",
              "options": [
                "Listening carefully",
                "Respectfully",
                "Qualify them"
              ],
              "answer": "Listening carefully"
            },
            {
              "prompt": "How should disagreement be explained?",
              "options": [
                "Respectfully",
                "Listening carefully",
                "Qualify them"
              ],
              "answer": "Respectfully"
            },
            {
              "prompt": "What can speakers do to their opinions?",
              "options": [
                "Qualify them",
                "Listening carefully",
                "Respectfully"
              ],
              "answer": "Qualify them"
            },
            {
              "prompt": "How can speakers express a qualified opinion?",
              "options": [
                "By saying a suggestion works in some situations but not others",
                "By repeating the same opinion",
                "By avoiding all disagreement"
              ],
              "answer": "By saying a suggestion works in some situations but not others"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What concern did one participant raise?",
              "options": [
                "The cost",
                "The project deadline",
                "The location"
              ],
              "answer": "The cost"
            },
            {
              "prompt": "What did the second participant want considered?",
              "options": [
                "Long-term savings",
                "The colour of the design",
                "The number of meetings"
              ],
              "answer": "Long-term savings"
            },
            {
              "prompt": "What did the chair ask for?",
              "options": [
                "Evidence for a fair decision",
                "A final vote immediately",
                "A shorter discussion"
              ],
              "answer": "Evidence for a fair decision"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What does effective discussion involve?",
              "options": [
                "Listening carefully",
                "Respectfully",
                "Qualify them"
              ],
              "answer": "Listening carefully"
            },
            {
              "prompt": "مراجعة قراءة 2: How should disagreement be explained?",
              "options": [
                "Respectfully",
                "Listening carefully",
                "Qualify them"
              ],
              "answer": "Respectfully"
            },
            {
              "prompt": "مراجعة استماع 1: What concern did one participant raise?",
              "options": [
                "The cost",
                "The project deadline",
                "The location"
              ],
              "answer": "The cost"
            },
            {
              "prompt": "مراجعة استماع 2: What did the second participant want considered?",
              "options": [
                "Long-term savings",
                "The colour of the design",
                "The number of meetings"
              ],
              "answer": "Long-term savings"
            },
            {
              "prompt": "مراجعة القاعدة: Which is a polite disagreement?",
              "options": [
                "I see your point, but the evidence suggests another option.",
                "You are completely wrong.",
                "That idea is stupid."
              ],
              "answer": "I see your point, but the evidence suggests another option.",
              "explanation": "تختلف مع الفكرة دون مهاجمة الشخص."
            },
            {
              "prompt": "مراجعة القاعدة: Which phrase qualifies an opinion?",
              "options": [
                "To some extent",
                "There is no possible alternative",
                "Everyone is wrong"
              ],
              "answer": "To some extent",
              "explanation": "تحدد نطاق الاتفاق."
            },
            {
              "prompt": "مراجعة القاعدة: A useful clarifying question is ___.",
              "options": [
                "Could you explain what you mean by the final stage?",
                "You make no sense.",
                "Why are you always wrong?"
              ],
              "answer": "Could you explain what you mean by the final stage?",
              "explanation": "طلب التوضيح يحافظ على نقاش محترم."
            },
            {
              "prompt": "مراجعة القاعدة: To respond to a counterpoint, first ___.",
              "options": [
                "show that you have understood it",
                "interrupt immediately",
                "change the topic"
              ],
              "answer": "show that you have understood it",
              "explanation": "الاستماع وإظهار الفهم قبل الرد."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">في النقاش استخدم I see your point, however... وI agree to some extent... وI take your point, but... للاختلاف المهذب. اعترف بنقطة الطرف الآخر ثم قدم سببًا.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">I see why that option is attractive; however, it may be too expensive in the long term.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">Which is a polite disagreement?</h3><p dir=\"ltr\"><b>I see your point, but the evidence suggests another option.</b></p><p dir=\"rtl\">تختلف مع الفكرة دون مهاجمة الشخص.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Consider the issue from another perspective.",
              "انظر إلى القضية من منظور آخر."
            ],
            [
              "You can qualify your claim by adding a limitation.",
              "يمكنك تقييد ادعائك بإضافة حد أو تحفظ."
            ],
            [
              "Could you clarify the final point?",
              "هل يمكنك توضيح النقطة الأخيرة؟"
            ],
            [
              "She acknowledged the value of the opposing idea.",
              "أقرت بقيمة الفكرة المخالفة."
            ]
          ]
        },
        {
          "title": "Listening: following complex explanations",
          "words": "signpost (إشارة تنظيمية) · sequence (تسلسل) · summary (ملخص) · contrast (مقارنة)",
          "grammar": "signposting and summarising",
          "grammarQuestions": [
            {
              "prompt": "Which phrase signals contrast?",
              "options": [
                "by contrast",
                "as a result",
                "to sum up"
              ],
              "answer": "by contrast",
              "explanation": "تقدم اختلافًا."
            },
            {
              "prompt": "Which phrase signals conclusion?",
              "options": [
                "to sum up",
                "for instance",
                "firstly"
              ],
              "answer": "to sum up",
              "explanation": "تقدم خلاصة."
            },
            {
              "prompt": "When taking notes, focus on ___.",
              "options": [
                "main ideas and relationships",
                "every single word",
                "only unfamiliar names"
              ],
              "answer": "main ideas and relationships",
              "explanation": "الهدف تتبع الفكرة لا نسخ الكلام."
            },
            {
              "prompt": "'Subsequently' means ___.",
              "options": [
                "after that",
                "before that",
                "for no reason"
              ],
              "answer": "after that",
              "explanation": "تدل على التتابع الزمني."
            }
          ],
          "reading": "The presenter first explains the problem, then compares two possible approaches. In contrast to the first method, the second requires more preparation but produces more consistent results. In conclusion, the choice depends on available time and resources.",
          "listening": "The presenter first outlines the problem, then compares two possible solutions. The first is easier to introduce; by contrast, the second requires more training but may produce more reliable results. The speaker concludes that the choice depends on the team's time and resources.",
          "speakingLines": [
            "The presenter first outlined the issue and then compared two solutions.",
            "In contrast, the alternative requires more preparation.",
            "The final recommendation depends on the available resources."
          ],
          "speak": "Summarise a complex explanation you have heard or read. Organise it with signposting language, compare two approaches and finish with a concise conclusion.",
          "task": "Write a 150–180-word structured summary of a complex explanation. Use signposting phrases to show sequence, contrast and conclusion without copying the original wording.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: signposting and summarising.",
          "readingQuestions": [
            {
              "prompt": "What does the presenter explain first?",
              "options": [
                "The problem",
                "More preparation",
                "More consistent results"
              ],
              "answer": "The problem"
            },
            {
              "prompt": "What does the second method require?",
              "options": [
                "More preparation",
                "The problem",
                "More consistent results"
              ],
              "answer": "More preparation"
            },
            {
              "prompt": "What does it produce?",
              "options": [
                "More consistent results",
                "The problem",
                "More preparation"
              ],
              "answer": "More consistent results"
            },
            {
              "prompt": "What does the choice depend on?",
              "options": [
                "Time and resources",
                "The problem",
                "More preparation"
              ],
              "answer": "Time and resources"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What does the presenter do first?",
              "options": [
                "Outlines the problem",
                "Announces the final result",
                "Introduces the team"
              ],
              "answer": "Outlines the problem"
            },
            {
              "prompt": "What is an advantage of the second solution?",
              "options": [
                "It may produce more reliable results",
                "It requires no training",
                "It is easier to introduce"
              ],
              "answer": "It may produce more reliable results"
            },
            {
              "prompt": "What does the choice depend on?",
              "options": [
                "Time and resources",
                "The presenter's preference",
                "The size of the room"
              ],
              "answer": "Time and resources"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What does the presenter explain first?",
              "options": [
                "The problem",
                "More preparation",
                "More consistent results"
              ],
              "answer": "The problem"
            },
            {
              "prompt": "مراجعة قراءة 2: What does the second method require?",
              "options": [
                "More preparation",
                "The problem",
                "More consistent results"
              ],
              "answer": "More preparation"
            },
            {
              "prompt": "مراجعة استماع 1: What does the presenter do first?",
              "options": [
                "Outlines the problem",
                "Announces the final result",
                "Introduces the team"
              ],
              "answer": "Outlines the problem"
            },
            {
              "prompt": "مراجعة استماع 2: What is an advantage of the second solution?",
              "options": [
                "It may produce more reliable results",
                "It requires no training",
                "It is easier to introduce"
              ],
              "answer": "It may produce more reliable results"
            },
            {
              "prompt": "مراجعة القاعدة: Which phrase signals contrast?",
              "options": [
                "by contrast",
                "as a result",
                "to sum up"
              ],
              "answer": "by contrast",
              "explanation": "تقدم اختلافًا."
            },
            {
              "prompt": "مراجعة القاعدة: Which phrase signals conclusion?",
              "options": [
                "to sum up",
                "for instance",
                "firstly"
              ],
              "answer": "to sum up",
              "explanation": "تقدم خلاصة."
            },
            {
              "prompt": "مراجعة القاعدة: When taking notes, focus on ___.",
              "options": [
                "main ideas and relationships",
                "every single word",
                "only unfamiliar names"
              ],
              "answer": "main ideas and relationships",
              "explanation": "الهدف تتبع الفكرة لا نسخ الكلام."
            },
            {
              "prompt": "مراجعة القاعدة: 'Subsequently' means ___.",
              "options": [
                "after that",
                "before that",
                "for no reason"
              ],
              "answer": "after that",
              "explanation": "تدل على التتابع الزمني."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">في الاستماع للشرح المعقد تتبع signposting: first, subsequently, in contrast, as a result, to sum up. دوّن الأفكار والعلاقات لا كل كلمة.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">The first method is cheaper. By contrast, the second is more reliable. To sum up, the choice depends on priorities.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">Which phrase signals contrast?</h3><p dir=\"ltr\"><b>by contrast</b></p><p dir=\"rtl\">تقدم اختلافًا.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The speaker used a signpost to introduce the next point.",
              "استخدم المتحدث عبارة انتقالية لتقديم النقطة التالية."
            ],
            [
              "The sequence of steps was easy to follow.",
              "كان تسلسل الخطوات سهل المتابعة."
            ],
            [
              "Please provide a brief summary at the end.",
              "يرجى تقديم ملخص موجز في النهاية."
            ],
            [
              "The contrast between the methods was important.",
              "كان التباين بين الطريقتين مهمًا."
            ]
          ]
        },
        {
          "title": "Integrated skills: research and summary",
          "words": "paraphrase (يعيد الصياغة) · source (مصدر) · finding (نتيجة) · cite (يوثق)",
          "grammar": "paraphrasing and avoiding plagiarism",
          "grammarQuestions": [
            {
              "prompt": "A proper paraphrase should ___.",
              "options": [
                "change wording and structure while keeping meaning",
                "replace one word only",
                "copy the sentence exactly"
              ],
              "answer": "change wording and structure while keeping meaning",
              "explanation": "إعادة الصياغة ليست استبدال كلمة فقط."
            },
            {
              "prompt": "When using another writer's idea, you must ___.",
              "options": [
                "acknowledge the source",
                "hide the source",
                "change the author's name"
              ],
              "answer": "acknowledge the source",
              "explanation": "إعادة الصياغة لا تلغي التوثيق."
            },
            {
              "prompt": "A summary should usually include ___.",
              "options": [
                "the central ideas and omit minor details",
                "every example and repeated phrase",
                "the writer's unrelated opinion"
              ],
              "answer": "the central ideas and omit minor details",
              "explanation": "التلخيص يركز على الأفكار الرئيسة."
            },
            {
              "prompt": "Which is closest to 'limited by a small sample'?",
              "options": [
                "restricted because few participants were included",
                "proved by a large population",
                "unrelated to the number of participants"
              ],
              "answer": "restricted because few participants were included",
              "explanation": "تحافظ على المعنى ببنية مختلفة."
            }
          ],
          "reading": "A research summary should present the main findings in new wording while preserving the original meaning. Writers need to identify the central idea, remove minor details and acknowledge the source. Copying sentences without citation is not acceptable academic practice.",
          "listening": "The research group reviewed three reports about screen use among teenagers. The most consistent finding was that routines matter more than a single daily limit. In her summary, Noor paraphrased the key result and cited the report rather than copying its wording.",
          "speakingLines": [
            "A useful summary preserves the central meaning of the source.",
            "The findings suggest a relationship rather than proving a cause.",
            "Any borrowed idea should be acknowledged appropriately."
          ],
          "speak": "Summarise a short research finding in your own words. Identify the central result, leave out minor details and explain how you would acknowledge the original source.",
          "task": "Write a 150–180-word research summary from a short source of your choice. Paraphrase the main finding, omit minor detail and include a clear source acknowledgement.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: paraphrasing and avoiding plagiarism.",
          "readingQuestions": [
            {
              "prompt": "What should a research summary present?",
              "options": [
                "The main findings",
                "The original meaning",
                "Minor details"
              ],
              "answer": "The main findings"
            },
            {
              "prompt": "What should writers preserve?",
              "options": [
                "The original meaning",
                "The main findings",
                "Minor details"
              ],
              "answer": "The original meaning"
            },
            {
              "prompt": "What should writers remove?",
              "options": [
                "Minor details",
                "The main findings",
                "The original meaning"
              ],
              "answer": "Minor details"
            },
            {
              "prompt": "Why is citation necessary?",
              "options": [
                "To acknowledge the source",
                "The main findings",
                "The original meaning"
              ],
              "answer": "To acknowledge the source"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "How many reports did the group review?",
              "options": [
                "Three",
                "Two",
                "Five"
              ],
              "answer": "Three"
            },
            {
              "prompt": "What was the most consistent finding?",
              "options": [
                "Routines matter more than one daily limit",
                "All screen use is harmful",
                "Only weekends affect sleep"
              ],
              "answer": "Routines matter more than one daily limit"
            },
            {
              "prompt": "How did Noor use the source?",
              "options": [
                "She paraphrased and cited it",
                "She copied it without credit",
                "She ignored the findings"
              ],
              "answer": "She paraphrased and cited it"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What should a research summary present?",
              "options": [
                "The main findings",
                "The original meaning",
                "Minor details"
              ],
              "answer": "The main findings"
            },
            {
              "prompt": "مراجعة قراءة 2: What should writers preserve?",
              "options": [
                "The original meaning",
                "The main findings",
                "Minor details"
              ],
              "answer": "The original meaning"
            },
            {
              "prompt": "مراجعة استماع 1: How many reports did the group review?",
              "options": [
                "Three",
                "Two",
                "Five"
              ],
              "answer": "Three"
            },
            {
              "prompt": "مراجعة استماع 2: What was the most consistent finding?",
              "options": [
                "Routines matter more than one daily limit",
                "All screen use is harmful",
                "Only weekends affect sleep"
              ],
              "answer": "Routines matter more than one daily limit"
            },
            {
              "prompt": "مراجعة القاعدة: A proper paraphrase should ___.",
              "options": [
                "change wording and structure while keeping meaning",
                "replace one word only",
                "copy the sentence exactly"
              ],
              "answer": "change wording and structure while keeping meaning",
              "explanation": "إعادة الصياغة ليست استبدال كلمة فقط."
            },
            {
              "prompt": "مراجعة القاعدة: When using another writer's idea, you must ___.",
              "options": [
                "acknowledge the source",
                "hide the source",
                "change the author's name"
              ],
              "answer": "acknowledge the source",
              "explanation": "إعادة الصياغة لا تلغي التوثيق."
            },
            {
              "prompt": "مراجعة القاعدة: A summary should usually include ___.",
              "options": [
                "the central ideas and omit minor details",
                "every example and repeated phrase",
                "the writer's unrelated opinion"
              ],
              "answer": "the central ideas and omit minor details",
              "explanation": "التلخيص يركز على الأفكار الرئيسة."
            },
            {
              "prompt": "مراجعة القاعدة: Which is closest to 'limited by a small sample'?",
              "options": [
                "restricted because few participants were included",
                "proved by a large population",
                "unrelated to the number of participants"
              ],
              "answer": "restricted because few participants were included",
              "explanation": "تحافظ على المعنى ببنية مختلفة."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">paraphrasing إعادة صياغة الفكرة ببنية وكلمات مختلفة مع الحفاظ على المعنى. يجب توثيق المصدر حتى عند إعادة الصياغة.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">Original: Regular feedback improves performance. Paraphrase: Performance can improve when learners receive feedback consistently.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">A proper paraphrase should ___.</h3><p dir=\"ltr\"><b>change wording and structure while keeping meaning</b></p><p dir=\"rtl\">إعادة الصياغة ليست استبدال كلمة فقط.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Paraphrase the source in your own words.",
              "أعد صياغة المصدر بكلماتك."
            ],
            [
              "Always acknowledge the original source.",
              "اذكر المصدر الأصلي دائمًا."
            ],
            [
              "The main finding was unexpected.",
              "كانت النتيجة الرئيسة غير متوقعة."
            ],
            [
              "You must cite the study in your report.",
              "يجب توثيق الدراسة في تقريرك."
            ]
          ]
        },
        {
          "title": "Advanced vocabulary: idioms and metaphor",
          "words": "turning point (نقطة تحول) · obstacle (عقبة) · insight (فهم عميق) · perspective (منظور)",
          "grammar": "idioms in context and figurative meaning",
          "grammarQuestions": [
            {
              "prompt": "'Keep an eye on quality' means ___.",
              "options": [
                "monitor quality carefully",
                "avoid checking quality",
                "change the colour"
              ],
              "answer": "monitor quality carefully",
              "explanation": "التعبير يعني المراقبة والمتابعة."
            },
            {
              "prompt": "A turning point is ___.",
              "options": [
                "a moment that changes a situation significantly",
                "a routine event with no effect",
                "a place to turn left"
              ],
              "answer": "a moment that changes a situation significantly",
              "explanation": "تعني لحظة تحول."
            },
            {
              "prompt": "'On the right track' means ___.",
              "options": [
                "making progress in the correct direction",
                "walking on a road",
                "completely lost"
              ],
              "answer": "making progress in the correct direction",
              "explanation": "تعبير مجازي عن التقدم الصحيح."
            },
            {
              "prompt": "Idioms should be used ___.",
              "options": [
                "when they suit the context and audience",
                "in every sentence",
                "instead of all precise vocabulary"
              ],
              "answer": "when they suit the context and audience",
              "explanation": "الملاءمة أهم من كثرة التعبيرات."
            }
          ],
          "reading": "For the project, receiving honest feedback was a turning point. It helped the team see the problem from a different perspective and avoid a costly mistake. Although the deadline was tight, they kept an eye on quality.",
          "listening": "The project reached a turning point when the team received honest feedback. Instead of defending the original plan, they took a step back and looked at the problem from another angle. This helped them avoid a costly mistake and keep the project on track.",
          "speakingLines": [
            "That experience was a turning point in the project.",
            "We should keep an eye on the details.",
            "The team overcame an obstacle by changing its approach."
          ],
          "speak": "Tell a short story about a turning point in a project or personal goal. Use two idiomatic expressions naturally and explain their intended meaning from context.",
          "task": "Write a 150–180-word account of a project turning point. Use two idioms appropriately, explain their meaning through context and avoid overusing figurative language.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: idioms in context and figurative meaning.",
          "readingQuestions": [
            {
              "prompt": "What was a turning point for the team?",
              "options": [
                "Receiving honest feedback",
                "A costly mistake",
                "The deadline"
              ],
              "answer": "Receiving honest feedback"
            },
            {
              "prompt": "What did feedback help them avoid?",
              "options": [
                "A costly mistake",
                "Receiving honest feedback",
                "The deadline"
              ],
              "answer": "A costly mistake"
            },
            {
              "prompt": "What was tight?",
              "options": [
                "The deadline",
                "Receiving honest feedback",
                "A costly mistake"
              ],
              "answer": "The deadline"
            },
            {
              "prompt": "What did the team keep an eye on?",
              "options": [
                "Quality",
                "The project deadline only",
                "The number of team members"
              ],
              "answer": "Quality"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What marked the turning point?",
              "options": [
                "Honest feedback",
                "A larger budget",
                "A new deadline"
              ],
              "answer": "Honest feedback"
            },
            {
              "prompt": "What did the team do instead of defending the plan?",
              "options": [
                "Looked at the problem from another angle",
                "Cancelled the project",
                "Ignored the feedback"
              ],
              "answer": "Looked at the problem from another angle"
            },
            {
              "prompt": "What did this help them avoid?",
              "options": [
                "A costly mistake",
                "A staff meeting",
                "A minor delay"
              ],
              "answer": "A costly mistake"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What was a turning point for the team?",
              "options": [
                "Receiving honest feedback",
                "A costly mistake",
                "The deadline"
              ],
              "answer": "Receiving honest feedback"
            },
            {
              "prompt": "مراجعة قراءة 2: What did feedback help them avoid?",
              "options": [
                "A costly mistake",
                "Receiving honest feedback",
                "The deadline"
              ],
              "answer": "A costly mistake"
            },
            {
              "prompt": "مراجعة استماع 1: What marked the turning point?",
              "options": [
                "Honest feedback",
                "A larger budget",
                "A new deadline"
              ],
              "answer": "Honest feedback"
            },
            {
              "prompt": "مراجعة استماع 2: What did the team do instead of defending the plan?",
              "options": [
                "Looked at the problem from another angle",
                "Cancelled the project",
                "Ignored the feedback"
              ],
              "answer": "Looked at the problem from another angle"
            },
            {
              "prompt": "مراجعة القاعدة: 'Keep an eye on quality' means ___.",
              "options": [
                "monitor quality carefully",
                "avoid checking quality",
                "change the colour"
              ],
              "answer": "monitor quality carefully",
              "explanation": "التعبير يعني المراقبة والمتابعة."
            },
            {
              "prompt": "مراجعة القاعدة: A turning point is ___.",
              "options": [
                "a moment that changes a situation significantly",
                "a routine event with no effect",
                "a place to turn left"
              ],
              "answer": "a moment that changes a situation significantly",
              "explanation": "تعني لحظة تحول."
            },
            {
              "prompt": "مراجعة القاعدة: 'On the right track' means ___.",
              "options": [
                "making progress in the correct direction",
                "walking on a road",
                "completely lost"
              ],
              "answer": "making progress in the correct direction",
              "explanation": "تعبير مجازي عن التقدم الصحيح."
            },
            {
              "prompt": "مراجعة القاعدة: Idioms should be used ___.",
              "options": [
                "when they suit the context and audience",
                "in every sentence",
                "instead of all precise vocabulary"
              ],
              "answer": "when they suit the context and audience",
              "explanation": "الملاءمة أهم من كثرة التعبيرات."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">idioms والمعاني المجازية تُفهم من السياق لا حرفيًا. turning point لحظة تحول، keep an eye on يراقب. تجنب الإفراط فيها في الكتابة الرسمية.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">Receiving feedback was a turning point for the team. = كانت الملاحظات لحظة تحول مهمة.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">'Keep an eye on quality' means ___.</h3><p dir=\"ltr\"><b>monitor quality carefully</b></p><p dir=\"rtl\">التعبير يعني المراقبة والمتابعة.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "The new evidence became a turning point.",
              "أصبحت الأدلة الجديدة نقطة تحول."
            ],
            [
              "Lack of time was the main obstacle.",
              "كان ضيق الوقت هو العقبة الرئيسة."
            ],
            [
              "The interview gave us a useful insight.",
              "منحتنا المقابلة فهمًا مفيدًا."
            ],
            [
              "Try to see the issue from her perspective.",
              "حاول رؤية القضية من وجهة نظرها."
            ]
          ]
        },
        {
          "title": "Mixed grammar and error correction",
          "words": "consistency (اتساق) · agreement (توافق) · revise (يراجع) · precise (دقيق)",
          "grammar": "tense consistency, agreement and sentence structure",
          "grammarQuestions": [
            {
              "prompt": "Each of the students ___ ready.",
              "options": [
                "is",
                "are",
                "be"
              ],
              "answer": "is",
              "explanation": "each مفرد."
            },
            {
              "prompt": "The results ___ a clear pattern.",
              "options": [
                "show",
                "shows",
                "showing"
              ],
              "answer": "show",
              "explanation": "results جمع."
            },
            {
              "prompt": "Yesterday, she ___ the report and today she is reviewing it.",
              "options": [
                "finished",
                "finishes",
                "has finish"
              ],
              "answer": "finished",
              "explanation": "yesterday وقت ماضٍ منتهٍ."
            },
            {
              "prompt": "Which sentence has consistent tense?",
              "options": [
                "She opened the file and checked the figures.",
                "She opens the file yesterday and checked it.",
                "She has open it last night."
              ],
              "answer": "She opened the file and checked the figures.",
              "explanation": "الحدثان في إطار الماضي نفسه."
            }
          ],
          "reading": "The editor revised the article because several sentences shifted between past and present without a clear reason. She also corrected subject-verb agreement and replaced vague expressions with precise language. The revised version was easier to follow.",
          "listening": "The editor noticed that the article moved from past to present without a clear reason. She also found that two singular subjects had been followed by plural verbs. After correcting the tense shifts and agreement errors, she revised vague phrases to make the argument more precise.",
          "speakingLines": [
            "The revised paragraph is more coherent and precise.",
            "The subject and verb must agree in every sentence.",
            "Careful proofreading helps identify recurring errors."
          ],
          "speak": "Correct a short spoken explanation that contains tense shifts and subject–verb agreement errors. Explain each correction and then deliver the improved version fluently.",
          "task": "Write a 150–180-word paragraph, then revise it for tense consistency, subject–verb agreement and sentence structure. List three corrections and explain why each is needed.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: tense consistency, agreement and sentence structure.",
          "readingQuestions": [
            {
              "prompt": "What problem led the editor to revise the article?",
              "options": [
                "Unclear shifts between past and present tenses",
                "Too many photographs",
                "A missing bibliography"
              ],
              "answer": "Unclear shifts between past and present tenses"
            },
            {
              "prompt": "What agreement did she correct?",
              "options": [
                "Subject-verb agreement",
                "Tense shifts and language errors",
                "Vague expressions"
              ],
              "answer": "Subject-verb agreement"
            },
            {
              "prompt": "What did she replace?",
              "options": [
                "Vague expressions",
                "Tense shifts and language errors",
                "Subject-verb agreement"
              ],
              "answer": "Vague expressions"
            },
            {
              "prompt": "What was the revised version like?",
              "options": [
                "Easier to follow",
                "Longer and more complicated",
                "Less accurate"
              ],
              "answer": "Easier to follow"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "What tense problem did the editor notice?",
              "options": [
                "Unclear shifts between past and present",
                "Every sentence used the future",
                "The article contained no past tense"
              ],
              "answer": "Unclear shifts between past and present"
            },
            {
              "prompt": "What agreement error appeared?",
              "options": [
                "Singular subjects with plural verbs",
                "Plural subjects with plural verbs",
                "Adjectives before nouns"
              ],
              "answer": "Singular subjects with plural verbs"
            },
            {
              "prompt": "Why did she revise vague phrases?",
              "options": [
                "To make the argument more precise",
                "To increase the word count",
                "To remove the main idea"
              ],
              "answer": "To make the argument more precise"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: Why did the editor revise the article?",
              "options": [
                "Tense shifts and language errors",
                "Subject-verb agreement",
                "Vague expressions"
              ],
              "answer": "Tense shifts and language errors"
            },
            {
              "prompt": "مراجعة قراءة 2: What agreement did she correct?",
              "options": [
                "Subject-verb agreement",
                "Tense shifts and language errors",
                "Vague expressions"
              ],
              "answer": "Subject-verb agreement"
            },
            {
              "prompt": "مراجعة استماع 1: What tense problem did the editor notice?",
              "options": [
                "Unclear shifts between past and present",
                "Every sentence used the future",
                "The article contained no past tense"
              ],
              "answer": "Unclear shifts between past and present"
            },
            {
              "prompt": "مراجعة استماع 2: What agreement error appeared?",
              "options": [
                "Singular subjects with plural verbs",
                "Plural subjects with plural verbs",
                "Adjectives before nouns"
              ],
              "answer": "Singular subjects with plural verbs"
            },
            {
              "prompt": "مراجعة القاعدة: Each of the students ___ ready.",
              "options": [
                "is",
                "are",
                "be"
              ],
              "answer": "is",
              "explanation": "each مفرد."
            },
            {
              "prompt": "مراجعة القاعدة: The results ___ a clear pattern.",
              "options": [
                "show",
                "shows",
                "showing"
              ],
              "answer": "show",
              "explanation": "results جمع."
            },
            {
              "prompt": "مراجعة القاعدة: Yesterday, she ___ the report and today she is reviewing it.",
              "options": [
                "finished",
                "finishes",
                "has finish"
              ],
              "answer": "finished",
              "explanation": "yesterday وقت ماضٍ منتهٍ."
            },
            {
              "prompt": "مراجعة القاعدة: Which sentence has consistent tense?",
              "options": [
                "She opened the file and checked the figures.",
                "She opens the file yesterday and checked it.",
                "She has open it last night."
              ],
              "answer": "She opened the file and checked the figures.",
              "explanation": "الحدثان في إطار الماضي نفسه."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">راجع اتساق الزمن وتوافق الفاعل والفعل وبنية الجملة. الفاعل المفرد يأخذ فعلًا مفردًا، والجمع يأخذ فعلًا جمعًا. لا تغير الزمن دون سبب معنوي.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">The results show a clear pattern (results جمع). Each student is ready (each مفرد).</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">Each of the students ___ ready.</h3><p dir=\"ltr\"><b>is</b></p><p dir=\"rtl\">each مفرد.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Consistency is important when writing an argument.",
              "الاتساق مهم عند كتابة حجة."
            ],
            [
              "Subject–verb agreement is essential for accuracy.",
              "توافق الفاعل والفعل ضروري للدقة."
            ],
            [
              "Please revise the final paragraph.",
              "يرجى مراجعة الفقرة الأخيرة."
            ],
            [
              "The report gives a precise explanation.",
              "يقدم التقرير تفسيرًا دقيقًا."
            ]
          ]
        },
        {
          "title": "B2 mock assessment and reflection",
          "words": "fluency (طلاقة) · accuracy (دقة) · strategy (استراتيجية) · reflection (تأمل)",
          "grammar": "integrated B2 grammar and communication",
          "grammarQuestions": [
            {
              "prompt": "A strong B2 response includes ___.",
              "options": [
                "a clear claim supported by reasons and examples",
                "unrelated short opinions",
                "memorised phrases only"
              ],
              "answer": "a clear claim supported by reasons and examples",
              "explanation": "B2 يتطلب تطوير الرأي ودعمه."
            },
            {
              "prompt": "Before submitting writing, you should ___.",
              "options": [
                "check task coverage, grammar and cohesion",
                "add unrelated details",
                "remove all linking words"
              ],
              "answer": "check task coverage, grammar and cohesion",
              "explanation": "المراجعة تشمل المهمة والدقة والترابط."
            },
            {
              "prompt": "Fluency means ___.",
              "options": [
                "communicating smoothly with appropriate flow",
                "speaking as fast as possible",
                "using only difficult words"
              ],
              "answer": "communicating smoothly with appropriate flow",
              "explanation": "الطلاقة ليست السرعة وحدها."
            },
            {
              "prompt": "Accuracy refers to ___.",
              "options": [
                "correct use of grammar and vocabulary",
                "speaking loudly",
                "writing a long paragraph"
              ],
              "answer": "correct use of grammar and vocabulary",
              "explanation": "الدقة تعني صحة اللغة."
            }
          ],
          "reading": "A successful language learner combines regular practice with reflection. After completing a task, the learner identifies what was effective, notices recurring errors and chooses a specific goal for the next session. Progress becomes clearer when evidence is collected over time.",
          "listening": "The practice test showed that Omar was fluent when discussing familiar topics, but he lost accuracy when explaining unfamiliar data. His tutor advised him to plan key points briefly, support claims with examples and review recurring errors after each task.",
          "speakingLines": [
            "Regular practice becomes more effective when it is followed by reflection.",
            "My next goal is to improve accuracy without losing fluency.",
            "I can justify my opinion by referring to relevant evidence."
          ],
          "speak": "Complete a three-minute B2 speaking simulation: describe a problem, compare two options, justify a recommendation and reflect on one language strength and one area to improve.",
          "task": "Complete a timed B2 writing simulation: write 180–220 words responding to a statement, develop a balanced argument and finish with a justified conclusion. Leave time to edit.",
          "check": "اشرح باختصار متى تستخدم القاعدة التالية: integrated B2 grammar and communication.",
          "readingQuestions": [
            {
              "prompt": "What does a successful learner combine?",
              "options": [
                "Practice and reflection",
                "What was effective",
                "By collecting evidence over time"
              ],
              "answer": "Practice and reflection"
            },
            {
              "prompt": "What should the learner identify after a task?",
              "options": [
                "What was effective",
                "Practice and reflection",
                "By collecting evidence over time"
              ],
              "answer": "What was effective"
            },
            {
              "prompt": "How does progress become clearer?",
              "options": [
                "By collecting evidence over time",
                "Practice and reflection",
                "What was effective"
              ],
              "answer": "By collecting evidence over time"
            },
            {
              "prompt": "When does progress become clearer?",
              "options": [
                "When evidence is collected over time",
                "When learners avoid reflection",
                "When every task is completed quickly"
              ],
              "answer": "When evidence is collected over time"
            }
          ],
          "listeningQuestions": [
            {
              "prompt": "Where was Omar most fluent?",
              "options": [
                "On familiar topics",
                "When reading numbers aloud",
                "During silent reading"
              ],
              "answer": "On familiar topics"
            },
            {
              "prompt": "When did his accuracy decrease?",
              "options": [
                "When explaining unfamiliar data",
                "When greeting the tutor",
                "When discussing hobbies"
              ],
              "answer": "When explaining unfamiliar data"
            },
            {
              "prompt": "What did the tutor advise him to do?",
              "options": [
                "Plan points, support claims and review errors",
                "Speak faster in every task",
                "Avoid unfamiliar topics"
              ],
              "answer": "Plan points, support claims and review errors"
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What does a successful learner combine?",
              "options": [
                "Practice and reflection",
                "What was effective",
                "By collecting evidence over time"
              ],
              "answer": "Practice and reflection"
            },
            {
              "prompt": "مراجعة قراءة 2: What should the learner identify after a task?",
              "options": [
                "What was effective",
                "Practice and reflection",
                "By collecting evidence over time"
              ],
              "answer": "What was effective"
            },
            {
              "prompt": "مراجعة استماع 1: Where was Omar most fluent?",
              "options": [
                "On familiar topics",
                "When reading numbers aloud",
                "During silent reading"
              ],
              "answer": "On familiar topics"
            },
            {
              "prompt": "مراجعة استماع 2: When did his accuracy decrease?",
              "options": [
                "When explaining unfamiliar data",
                "When greeting the tutor",
                "When discussing hobbies"
              ],
              "answer": "When explaining unfamiliar data"
            },
            {
              "prompt": "مراجعة القاعدة: A strong B2 response includes ___.",
              "options": [
                "a clear claim supported by reasons and examples",
                "unrelated short opinions",
                "memorised phrases only"
              ],
              "answer": "a clear claim supported by reasons and examples",
              "explanation": "B2 يتطلب تطوير الرأي ودعمه."
            },
            {
              "prompt": "مراجعة القاعدة: Before submitting writing, you should ___.",
              "options": [
                "check task coverage, grammar and cohesion",
                "add unrelated details",
                "remove all linking words"
              ],
              "answer": "check task coverage, grammar and cohesion",
              "explanation": "المراجعة تشمل المهمة والدقة والترابط."
            },
            {
              "prompt": "مراجعة القاعدة: Fluency means ___.",
              "options": [
                "communicating smoothly with appropriate flow",
                "speaking as fast as possible",
                "using only difficult words"
              ],
              "answer": "communicating smoothly with appropriate flow",
              "explanation": "الطلاقة ليست السرعة وحدها."
            },
            {
              "prompt": "مراجعة القاعدة: Accuracy refers to ___.",
              "options": [
                "correct use of grammar and vocabulary",
                "speaking loudly",
                "writing a long paragraph"
              ],
              "answer": "correct use of grammar and vocabulary",
              "explanation": "الدقة تعني صحة اللغة."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">في تقييم B2 راقب الطلاقة والدقة والمفردات والتنظيم. طور الفكرة وادعمها بأمثلة، وراجع الإجابة لتغطي جميع أجزاء المهمة.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">The evidence suggests that the proposal may be effective, although further testing is needed.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">A strong B2 response includes ___.</h3><p dir=\"ltr\"><b>a clear claim supported by reasons and examples</b></p><p dir=\"rtl\">B2 يتطلب تطوير الرأي ودعمه.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "Fluency improves with regular speaking practice.",
              "تتحسن الطلاقة مع ممارسة التحدث بانتظام."
            ],
            [
              "Accuracy should not be sacrificed for speed.",
              "لا ينبغي التضحية بالدقة من أجل السرعة."
            ],
            [
              "A clear strategy can reduce exam stress.",
              "يمكن لاستراتيجية واضحة تقليل توتر الاختبار."
            ],
            [
              "Reflection helps learners identify their next goal.",
              "يساعد التأمل المتعلمين على تحديد هدفهم التالي."
            ]
          ]
        },
        {
          "title": "B2 final integrated challenge",
          "words": "synthesise (يلخص ويربط) · evaluate (يقيّم) · justify (يبرر) · coherent (مترابط) · refine (يحسّن)",
          "grammar": "ادمج التراكيب التي تعلمتها خلال المسار: الأزمنة المتقدمة، الشرط، المبني للمجهول، الجمل الموصولة، أدوات الربط، الأفعال الناقصة، والتعبير عن الرأي. اختر التركيب وفق المعنى والسياق، وراجع الدقة والاتساق.",
          "reading": "A regional education centre introduced a mentoring programme to help adult learners improve their digital skills. During the first six months, participants attended practical workshops and received individual feedback. Although some learners initially lacked confidence, most became more independent after completing real-world tasks. The evaluation found that regular support was more effective than occasional lectures. The centre now plans to expand the programme, provided that sufficient funding is available. Its next priority is to measure long-term outcomes rather than relying only on attendance figures.",
          "listening": "The education centre evaluated its mentoring programme after six months. Attendance was high, but the strongest evidence of progress came from practical tasks completed independently. The centre will expand the programme only if funding is secured and long-term outcomes can be measured.",
          "speakingLines": [
            "The evaluation provides evidence of meaningful progress.",
            "Although the programme was successful, further research is needed.",
            "I would recommend expanding the project if sufficient funding were available."
          ],
          "speak": "Deliver a three-minute integrated presentation evaluating a community or education programme. Summarise evidence, assess limitations, use a counterargument and finish with a justified recommendation.",
          "task": "Write a 200–230-word evaluation of an education or community programme. Assess evidence, identify limitations, compare possible outcomes and make a carefully justified recommendation.",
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
              "prompt": "When was the programme evaluated?",
              "options": [
                "After six months",
                "After two years",
                "Before it began"
              ],
              "answer": "After six months"
            },
            {
              "prompt": "What provided the strongest evidence of progress?",
              "options": [
                "Independent practical tasks",
                "Attendance figures alone",
                "The number of posters"
              ],
              "answer": "Independent practical tasks"
            },
            {
              "prompt": "What conditions must be met before expansion?",
              "options": [
                "Funding and measurable long-term outcomes",
                "A new building and more staff",
                "A shorter programme"
              ],
              "answer": "Funding and measurable long-term outcomes"
            }
          ],
          "grammarQuestions": [
            {
              "prompt": "Choose the accurate first conditional.",
              "options": [
                "If funding is secured, the programme will expand.",
                "If funding will be secured, it expands yesterday.",
                "If funding secured, will expanded."
              ],
              "answer": "If funding is secured, the programme will expand.",
              "explanation": "بعد if نستخدم present simple ثم will في النتيجة."
            },
            {
              "prompt": "Which is a cautious conclusion?",
              "options": [
                "The findings suggest further support may be needed.",
                "The findings prove everyone needs the same support.",
                "There is no possible uncertainty."
              ],
              "answer": "The findings suggest further support may be needed.",
              "explanation": "صياغة حذرة لا تتجاوز الأدلة."
            },
            {
              "prompt": "Choose the correct passive form.",
              "options": [
                "The results were reviewed by the panel.",
                "The results reviewed the panel.",
                "The results was review."
              ],
              "answer": "The results were reviewed by the panel.",
              "explanation": "المبني للمجهول: be + past participle."
            },
            {
              "prompt": "Which sentence uses a relative clause correctly?",
              "options": [
                "The centre, which opened in May, offers classes.",
                "The centre, who opened in May, offers classes.",
                "The centre, whose opened in May, offers classes."
              ],
              "answer": "The centre, which opened in May, offers classes.",
              "explanation": "which يعود على المكان/الشيء."
            }
          ],
          "reviewQuestions": [
            {
              "prompt": "مراجعة قراءة 1: What was the programme designed to improve?",
              "options": [
                "Adult learners' digital skills",
                "Children's sports performance",
                "The centre's transport system"
              ],
              "answer": "Adult learners' digital skills"
            },
            {
              "prompt": "مراجعة قراءة 2: What helped learners become more independent?",
              "options": [
                "Regular practical support and feedback",
                "Occasional lectures only",
                "Attendance without activities"
              ],
              "answer": "Regular practical support and feedback"
            },
            {
              "prompt": "مراجعة استماع 1: When was the programme evaluated?",
              "options": [
                "After six months",
                "After two years",
                "Before it began"
              ],
              "answer": "After six months"
            },
            {
              "prompt": "مراجعة استماع 2: What provided the strongest evidence of progress?",
              "options": [
                "Independent practical tasks",
                "Attendance figures alone",
                "The number of posters"
              ],
              "answer": "Independent practical tasks"
            },
            {
              "prompt": "مراجعة القاعدة: Choose the accurate first conditional.",
              "options": [
                "If funding is secured, the programme will expand.",
                "If funding will be secured, it expands yesterday.",
                "If funding secured, will expanded."
              ],
              "answer": "If funding is secured, the programme will expand.",
              "explanation": "بعد if نستخدم present simple ثم will في النتيجة."
            },
            {
              "prompt": "مراجعة القاعدة: Which is a cautious conclusion?",
              "options": [
                "The findings suggest further support may be needed.",
                "The findings prove everyone needs the same support.",
                "There is no possible uncertainty."
              ],
              "answer": "The findings suggest further support may be needed.",
              "explanation": "صياغة حذرة لا تتجاوز الأدلة."
            },
            {
              "prompt": "مراجعة القاعدة: Choose the correct passive form.",
              "options": [
                "The results were reviewed by the panel.",
                "The results reviewed the panel.",
                "The results was review."
              ],
              "answer": "The results were reviewed by the panel.",
              "explanation": "المبني للمجهول: be + past participle."
            },
            {
              "prompt": "مراجعة القاعدة: Which sentence uses a relative clause correctly?",
              "options": [
                "The centre, which opened in May, offers classes.",
                "The centre, who opened in May, offers classes.",
                "The centre, whose opened in May, offers classes."
              ],
              "answer": "The centre, which opened in May, offers classes.",
              "explanation": "which يعود على المكان/الشيء."
            }
          ],
          "grammarSlides": [
            [
              "القاعدة أولًا",
              "<p dir=\"rtl\">ادمج التراكيب المتقدمة وفق المعنى: الأزمنة، الشرط، المبني للمجهول، الجمل الموصولة، أدوات الربط، الأفعال الناقصة، والحجة المتوازنة. الوضوح أهم من استعراض التراكيب.</p>"
            ],
            [
              "أمثلة في السياق",
              "<div class=\"grammar-example\"><p dir=\"ltr\">If funding is secured, the programme will be expanded, which is expected to improve access.</p></div>"
            ],
            [
              "مثال محلول",
              "<div class=\"grammar-example\"><h3 dir=\"ltr\">Choose the accurate first conditional.</h3><p dir=\"ltr\"><b>If funding is secured, the programme will expand.</b></p><p dir=\"rtl\">بعد if نستخدم present simple ثم will في النتيجة.</p></div><p dir=\"rtl\">لاحظ الدليل في الجملة، ثم طبّق الطريقة نفسها في بقية التدريبات.</p>"
            ]
          ],
          "vocabExamples": [
            [
              "We need to synthesise the findings from both reports.",
              "نحتاج إلى دمج النتائج من التقريرين."
            ],
            [
              "The committee will evaluate the programme.",
              "ستقيّم اللجنة البرنامج."
            ],
            [
              "Please justify your recommendation with evidence.",
              "يرجى تبرير توصيتك بالأدلة."
            ],
            [
              "A coherent argument is easy to follow.",
              "الحجة المترابطة سهلة المتابعة."
            ],
            [
              "The team will refine the plan after feedback.",
              "سيحسن الفريق الخطة بعد الملاحظات."
            ]
          ]
        }
      ]
    }
  ]
},
};