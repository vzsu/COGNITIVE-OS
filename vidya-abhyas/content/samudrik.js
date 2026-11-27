// Samudrik Shastra + Ayurvedic mukha pariksha (chehra padhna). o[0] is correct.
export default {
  id: "samudrik",
  name: "Chehra Padhna (Samudrik)|चेहरा पढ़ना (सामुद्रिक)|मुखलक्षणम् (सामुद्रिकम्)",
  tag: "Chehre se prakriti, rog-sanket aur swabhav|चेहरे से प्रकृति, रोग-संकेत और स्वभाव|मुखात् प्रकृतिः रोगलक्षणं स्वभावश्च",
  sections: [
    {
      id: "prakriti",
      name: "Chehre se Prakriti|चेहरे से प्रकृति|मुखात् प्रकृतिः",
      items: [
        {
          q: "Patla lamba chehra, rookhe phate hont, rookhe-patle baal, chanchal aankhen: kaunsi prakriti?|पतला लंबा चेहरा, रूखे फटे होंठ, रूखे-पतले बाल, चंचल आँखें: कौन सी प्रकृति?|कृशं दीर्घं मुखं स्फुटितौष्ठौ रूक्षकेशाः चलनेत्रे: का प्रकृतिः?",
          o: ["Vata|वात|वातप्रकृतिः", "Pitta|पित्त|पित्तप्रकृतिः", "Kapha|कफ|कफप्रकृतिः", "Sama|सम|समप्रकृतिः"],
          w: "Rooksha (rookhapan), laghu (patlapan), chala (chanchalta): Vata ke guna seedhe chehre par dikhte hain.|रूक्ष (रूखापन), लघु (पतलापन), चल (चंचलता): वात के गुण सीधे चेहरे पर दिखते हैं।",
          src: "Ch. Vi. 8/98"
        },
        {
          q: "Gulabi-laal garam chehra, muhase ya til-jhaaiyan, jaldi safed baal ya maathe se ganjapan, tez nazar: kaunsi prakriti?|गुलाबी-लाल गर्म चेहरा, मुंहासे या तिल-झाइयां, जल्दी सफ़ेद बाल या माथे से गंजापन, तेज़ नज़र: कौन सी प्रकृति?|रक्तोष्णं मुखं पिडकाः अकालपलितं खालित्यं तीक्ष्णदृष्टिः: का प्रकृतिः?",
          o: ["Pitta|पित्त|पित्तप्रकृतिः", "Vata|वात|वातप्रकृतिः", "Kapha|कफ|कफप्रकृतिः", "Vata-Kapha|वात-कफ|वातकफप्रकृतिः"],
          w: "Ushna-tikshna Pitta: laali, garmi, tvacha par daane, baal jaldi pakna. Pitta vyakti ki aankh mein teekhapan aur tark-shakti dikhti hai.|उष्ण-तीक्ष्ण पित्त: लाली, गर्मी, त्वचा पर दाने, बाल जल्दी पकना। पित्त व्यक्ति की आँख में तीखापन और तर्क-शक्ति दिखती है।",
          src: "Ch. Vi. 8/97"
        },
        {
          q: "Gol bhara chehra, chikni chamakdar tvacha, ghane kaale baal, badi shaant aankhen, safed majboot daant: kaunsi prakriti?|गोल भरा चेहरा, चिकनी चमकदार त्वचा, घने काले बाल, बड़ी शांत आँखें, सफ़ेद मज़बूत दांत: कौन सी प्रकृति?|वृत्तं पूर्णं मुखं स्निग्धा त्वक् घनकेशाः विशालशान्तनेत्रे: का प्रकृतिः?",
          o: ["Kapha|कफ|कफप्रकृतिः", "Pitta|पित्त|पित्तप्रकृतिः", "Vata|वात|वातप्रकृतिः", "Vata-Pitta|वात-पित्त|वातपित्तप्रकृतिः"],
          w: "Snigdha, guru, sthira Kapha: bharaav, chamak aur shaanti. Charak Kapha vyakti ko sundar aur saumya batate hain.|स्निग्ध, गुरु, स्थिर कफ: भराव, चमक और शांति। चरक कफ व्यक्ति को सुंदर और सौम्य बताते हैं।",
          src: "Ch. Vi. 8/96"
        },
        {
          q: "Vata prakriti vyakti se baat karne ka sahi tareeka?|वात प्रकृति व्यक्ति से बात करने का सही तरीका?|वातप्रकृतिना सह कथं संवदेत्?",
          o: ["Garamjoshi, dhairya aur bharosa; seedhi chhoti salah aur nishchit routine|गर्मजोशी, धैर्य और भरोसा; सीधी छोटी सलाह और निश्चित रूटीन|सौम्यतया धैर्येण च", "Lambi bahas aur bahut saare vikalp|लंबी बहस और बहुत सारे विकल्प|दीर्घविवादेन", "Dant-fatkar|डांट-फटकार|तर्जनेन", "Dar dikhana|डर दिखाना|भयदर्शनेन"],
          w: "Vata mann chanchal aur bhay-pravan hota hai; sthirta aur bharosa use shant karte hain. Bahut vikalp dene se woh ulajh jaata hai.|वात मन चंचल और भय-प्रवण होता है; स्थिरता और भरोसा उसे शांत करते हैं। बहुत विकल्प देने से वह उलझ जाता है।",
          src: "Sattvavajaya vyavahar|सत्त्वावजय व्यवहार"
        },
        {
          q: "Pitta prakriti vyakti ko salah kaise dein?|पित्त प्रकृति व्यक्ति को सलाह कैसे दें?|पित्तप्रकृतये कथम् उपदिशेत्?",
          o: ["Seedhe, tark aur praman ke saath, samman se; krodh na bhadkayein|सीधे, तर्क और प्रमाण के साथ, सम्मान से; क्रोध न भड़काएं|युक्त्या सम्मानेन च", "Gol-mol baat karke|गोल-मोल बात करके|अस्पष्टवचनेन", "Unki galti sabke saamne batakar|उनकी गलती सबके सामने बताकर|सर्वसमक्षं दोषकथनेन", "Bina kaaran bataye aadesh dekar|बिना कारण बताए आदेश देकर|आदेशमात्रेण"],
          w: "Pitta vyakti 'kyon' jaanna chahta hai aur apmaan se bhadakta hai. Kaaran samjhaiye, lakshya dijiye.|पित्त व्यक्ति 'क्यों' जानना चाहता है और अपमान से भड़कता है। कारण समझाइए, लक्ष्य दीजिए।",
          src: "Sattvavajaya vyavahar|सत्त्वावजय व्यवहार"
        },
        {
          q: "Kapha prakriti vyakti ko badlav ke liye kaise prerit karein?|कफ प्रकृति व्यक्ति को बदलाव के लिए कैसे प्रेरित करें?|कफप्रकृतिं परिवर्तनाय कथं प्रेरयेत्?",
          o: ["Pyaar se par pakki samay-seema aur saathi ke saath; chhote lekin roz ke kadam|प्यार से पर पक्की समय-सीमा और साथी के साथ; छोटे लेकिन रोज़ के कदम|स्नेहेन नियमेन च", "Unhe akela chhod dena|उन्हें अकेला छोड़ देना|उपेक्षया", "Bahut tez daant|बहुत तेज़ डांट|तीव्रतर्जनेन", "Koi lakshya na dena|कोई लक्ष्य न देना|लक्ष्यं विना"],
          w: "Kapha sthir aur dheema hai: woh shuru karne mein der karta hai par ek baar shuru kare to tikta hai. Saathi aur samay-seema usse chalaate hain.|कफ स्थिर और धीमा है: वह शुरू करने में देर करता है पर एक बार शुरू करे तो टिकता है। साथी और समय-सीमा उसे चलाते हैं।",
          src: "Sattvavajaya vyavahar|सत्त्वावजय व्यवहार"
        }
      ]
    },
    {
      id: "rogsanket",
      name: "Chehre par Rog-Sanket|चेहरे पर रोग-संकेत|मुखे रोगलक्षणानि",
      items: [
        {
          q: "Aankh ki nichli palak andar se safed-peeli, nakhun safed, chehra feeka: kya sanket?|आँख की निचली पलक अंदर से सफ़ेद-पीली, नाखून सफ़ेद, चेहरा फीका: क्या संकेत?|अधोवर्त्म पाण्डु नखाः पाण्डवः मुखं विवर्णम्: किं सूचयति?",
          o: ["Pandu (khoon ki kami): Hb jaanch|पांडु (खून की कमी): Hb जाँच|पाण्डुरोगः", "Kamala (jaundice)|कामला (जॉन्डिस)|कामला", "Pitta prakriti|पित्त प्रकृति|पित्तप्रकृतिः", "Achha swasthya|अच्छा स्वास्थ्य|स्वास्थ्यम्"],
          w: "Palak ke andar ki laali khoon ka saral sanket hai. Pandu mein Hb test se pushti karke hi aahar-aushadh.|पलक के अंदर की लाली खून का सरल संकेत है। पांडु में Hb टेस्ट से पुष्टि करके ही आहार-औषध।",
          src: "Ch. Chi. 16"
        },
        {
          q: "Aankh ka safed hissa peela, peshab gehra peela: kya sanket?|आँख का सफ़ेद हिस्सा पीला, पेशाब गहरा पीला: क्या संकेत?|नेत्रश्वेतं पीतं मूत्रं हारिद्रम्: किं सूचयति?",
          o: ["Kamala (jaundice): LFT jaanch aur doctor|कामला (जॉन्डिस): LFT जाँच और डॉक्टर|कामला", "Pandu|पांडु|पाण्डुः", "Kapha vriddhi|कफ वृद्धि|कफवृद्धिः", "Neend ki kami|नींद की कमी|अनिद्रा"],
          w: "Kamala mein yakrit (liver) ki jaanch zaroori; hepatitis jaise sankraman bhi ho sakte hain.|कामला में यकृत (लिवर) की जाँच ज़रूरी; हेपेटाइटिस जैसे संक्रमण भी हो सकते हैं।",
          src: "Ch. Chi. 16/34-36"
        },
        {
          q: "Chehre ka ek taraf achanak latakna, bolne mein ladkhadahat, ek haath kamzor: kya karein?|चेहरे का एक तरफ़ अचानक लटकना, बोलने में लड़खड़ाहट, एक हाथ कमज़ोर: क्या करें?|मुखस्य एकपार्श्वपातः वाक्स्खलनं एकबाहुदौर्बल्यम्: किं कुर्यात्?",
          o: ["Stroke ka sanket: turant aspatal (112), samay hi jeevan hai|स्ट्रोक का संकेत: तुरंत अस्पताल (112), समय ही जीवन है|सद्यः चिकित्सालयम्", "Vata prakriti, abhyanga karein|वात प्रकृति, अभ्यंग करें|अभ्यङ्गः", "Thakaan hai, so jaayein|थकान है, सो जाएं|निद्रा", "Nazar dosh, utaar dein|नज़र दोष, उतार दें|दृष्टिदोषः"],
          w: "FAST: Face (chehra), Arm (haath), Speech (bol), Time (samay). Pehle 3-4 ghante mein ilaj sabse prabhavi.|FAST: Face (चेहरा), Arm (हाथ), Speech (बोल), Time (समय)। पहले 3-4 घंटे में इलाज सबसे प्रभावी।",
          src: "Aadhunik aapatkaal|आधुनिक आपातकाल"
        },
        {
          q: "Subah aankhon ke neeche aur chehre par sujan jo din mein kam ho jaaye: kya sochein?|सुबह आँखों के नीचे और चेहरे पर सूजन जो दिन में कम हो जाए: क्या सोचें?|प्रातः नेत्राधः मुखे च शोथः: किं चिन्तयेत्?",
          o: ["Kapha/shotha; namak-neend dekhein, lagataar ho to kidney-thyroid jaanch|कफ/शोथ; नमक-नींद देखें, लगातार हो तो किडनी-थायरॉइड जाँच|कफशोथः", "Pitta prakriti|पित्त प्रकृति|पित्तप्रकृतिः", "Vata ka lakshan|वात का लक्षण|वातलक्षणम्", "Bilkul saamanya, kabhi jaanch nahi|बिल्कुल सामान्य, कभी जाँच नहीं|सामान्यम्"],
          w: "Sujan Kapha (guru, sthira) ka lakshan hai. Par lagataar sujan kidney ya thyroid ki ho sakti hai, isliye jaanch.|सूजन कफ (गुरु, स्थिर) का लक्षण है। पर लगातार सूजन किडनी या थायरॉइड की हो सकती है, इसलिए जाँच।",
          src: "Ch. Chi. 12 (Shvayathu)"
        },
        {
          q: "Aankhon ke neeche kaale ghere, rookhi tvacha, ghabrahat: sabse sambhavit kaaran?|आँखों के नीचे काले घेरे, रूखी त्वचा, घबराहट: सबसे संभावित कारण?|नेत्राधः श्यावता रूक्षत्वक् उद्वेगः: कारणं किम्?",
          o: ["Vata vriddhi aur neend ki kami|वात वृद्धि और नींद की कमी|वातवृद्धिः अनिद्रा च", "Kapha vriddhi|कफ वृद्धि|कफवृद्धिः", "Pitta prakriti|पित्त प्रकृति|पित्तप्रकृतिः", "Bahut zyada neend|बहुत ज़्यादा नींद|अतिनिद्रा"],
          w: "Rookhapan + ghabrahat + kaale ghere = Vata. Pehle neend aur paani-tel (snigdhata) ki salah.|रूखापन + घबराहट + काले घेरे = वात। पहले नींद और पानी-तेल (स्निग्धता) की सलाह।",
          src: "Ch. Su. 21"
        },
        {
          q: "Hothon aur jeebh ka neela padna, saans phoolna: kya karein?|होंठों और जीभ का नीला पड़ना, साँस फूलना: क्या करें?|ओष्ठजिह्वयोः नीलता श्वासकृच्छ्रं च: किं कुर्यात्?",
          o: ["Oxygen ki kami: turant aapatkaal (112)|ऑक्सीजन की कमी: तुरंत आपातकाल (112)|सद्यः चिकित्सा", "Thand lag gayi, chai pilayein|ठंड लग गई, चाय पिलाएं|उष्णपानम्", "Kapha prakriti|कफ प्रकृति|कफप्रकृतिः", "Kal tak dekhein|कल तक देखें|श्वः पश्येत्"],
          w: "Neelapan (cyanosis) gambhir lakshan hai. Ise pehchanna face-reading ka sabse keemti 'arishta' gyan hai.|नीलापन (सायनोसिस) गंभीर लक्षण है। इसे पहचानना फ़ेस-रीडिंग का सबसे कीमती 'अरिष्ट' ज्ञान है।",
          src: "Aadhunik aapatkaal|आधुनिक आपातकाल"
        },
        {
          q: "Charak ke kis sthana mein chehre ke rang, chhaaya aur indriyon ke badlav se arishta (gambhir prognosis) bataye gaye?|चरक के किस स्थान में चेहरे के रंग, छाया और इंद्रियों के बदलाव से अरिष्ट (गंभीर प्रोग्नोसिस) बताए गए?|चरकस्य कस्मिन् स्थाने अरिष्टलक्षणानि?",
          o: ["Indriya Sthana|इन्द्रिय स्थान|इन्द्रियस्थाने", "Vimana Sthana|विमान स्थान|विमानस्थाने", "Kalpa Sthana|कल्प स्थान|कल्पस्थाने", "Sharira Sthana|शारीर स्थान|शारीरस्थाने"],
          w: "Indriya Sthana (12 adhyaya) varna, svara, gandha, chhaaya aadi ke badlav se gambhir avastha pehchanna sikhata hai. Yahi Ayurveda ki 'chehra padhne' ki shastriya neev hai.|इन्द्रिय स्थान (12 अध्याय) वर्ण, स्वर, गंध, छाया आदि के बदलाव से गंभीर अवस्था पहचानना सिखाता है। यही आयुर्वेद की 'चेहरा पढ़ने' की शास्त्रीय नींव है।",
          src: "Ch. Indriya 1-12"
        }
      ]
    },
    {
      id: "parampara",
      name: "Samudrik Parampara|सामुद्रिक परंपरा|सामुद्रिकपरम्परा",
      items: [
        {
          q: "Varahamihira ke kis granth mein Purusha-lakshana aur Stri-lakshana (Samudrik) ke adhyaya hain?|वराहमिहिर के किस ग्रंथ में पुरुष-लक्षण और स्त्री-लक्षण (सामुद्रिक) के अध्याय हैं?|वराहमिहिरस्य कस्मिन् ग्रन्थे पुरुषलक्षणाध्यायः?",
          o: ["Brihat Samhita|बृहत् संहिता|बृहत्संहितायाम्", "Brihat Parashara Hora Shastra|बृहत् पाराशर होरा शास्त्र|बृहत्पाराशरहोरायाम्", "Charak Samhita|चरक संहिता|चरकसंहितायाम्", "Arthashastra|अर्थशास्त्र|अर्थशास्त्रे"],
          w: "Brihat Samhita (6vi sadi) mein sharir ke angon ke lakshan aur unke phal diye gaye. Samudrika Shastra ki parampara Samudra rishi se maani jaati hai.|बृहत् संहिता (6वीं सदी) में शरीर के अंगों के लक्षण और उनके फल दिए गए। सामुद्रिक शास्त्र की परंपरा समुद्र ऋषि से मानी जाती है।",
          src: "Brihat Samhita (Purusha-lakshana)"
        },
        {
          q: "'Ajanubahu' kise kehte hain?|'आजानुबाहु' किसे कहते हैं?|आजानुबाहुः कः?",
          o: ["Jiski bhujaen ghutno tak pahunchen: mahapurusha lakshan|जिसकी भुजाएं घुटनों तक पहुंचें: महापुरुष लक्षण|यस्य बाहू जानुपर्यन्तौ", "Jiske kaan lambe hon|जिसके कान लंबे हों|दीर्घकर्णः", "Jiska maatha chauda ho|जिसका माथा चौड़ा हो|विशालललाटः", "Jiske pair chhote hon|जिसके पैर छोटे हों|ह्रस्वपादः"],
          w: "Ramayana mein Shri Ram ko 'ajanubahu' kaha gaya. Samudrik mein ise netritva aur samarthya ka lakshan maana gaya.|रामायण में श्री राम को 'आजानुबाहु' कहा गया। सामुद्रिक में इसे नेतृत्व और सामर्थ्य का लक्षण माना गया।",
          src: "Valmiki Ramayana; Samudrik parampara"
        },
        {
          q: "Parampara mein chaude, unche aur saaf lalaat (maathe) ko kya maana gaya?|परंपरा में चौड़े, ऊंचे और साफ़ ललाट (माथे) को क्या माना गया?|विशालललाटं किं सूचयति?",
          o: ["Buddhi aur bhagya ka sanket|बुद्धि और भाग्य का संकेत|बुद्धिभाग्यलक्षणम्", "Krodh ka sanket|क्रोध का संकेत|क्रोधलक्षणम्", "Rog ka sanket|रोग का संकेत|रोगलक्षणम्", "Daridrya ka sanket|दारिद्र्य का संकेत|दारिद्र्यलक्षणम्"],
          w: "Yeh paramparik maanyata hai, vaigyanik niyam nahi. Ek lakshan se kabhi nishkarsh nahi; anek lakshan aur baatcheet milayein.|यह पारंपरिक मान्यता है, वैज्ञानिक नियम नहीं। एक लक्षण से कभी निष्कर्ष नहीं; अनेक लक्षण और बातचीत मिलाएं।",
          src: "Samudrik parampara|सामुद्रिक परंपरा"
        },
        {
          q: "Samudrik padhte samay sabse badi galti kya hai?|सामुद्रिक पढ़ते समय सबसे बड़ी गलती क्या है?|सामुद्रिकपठने महान् दोषः कः?",
          o: ["Ek hi lakshan dekhkar pakka nishkarsh nikalna|एक ही लक्षण देखकर पक्का निष्कर्ष निकालना|एकलक्षणेन निर्णयः", "Anek lakshan milana|अनेक लक्षण मिलाना|बहुलक्षणसमन्वयः", "Vyakti se baat karna|व्यक्ति से बात करना|संवादः", "Prakriti bhi dekhna|प्रकृति भी देखना|प्रकृतिदर्शनम्"],
          w: "Shastra bhi kehta hai lakshanon ka 'samuday' dekho. Jo lakshan baar-baar ek hi disha mein ishara karein, wahi bharose layak.|शास्त्र भी कहता है लक्षणों का 'समुदाय' देखो। जो लक्षण बार-बार एक ही दिशा में इशारा करें, वही भरोसे लायक।",
          src: "Brihat Samhita; parampara"
        },
        {
          q: "Chehre ke lakshanon ko Jyotish se jodne ka sahi tareeka?|चेहरे के लक्षणों को ज्योतिष से जोड़ने का सही तरीका?|मुखलक्षणानि ज्योतिषेण कथं योजयेत्?",
          o: ["Lagna aur lagnesh ka swabhav chehre se milana (jaise Mangal lagna mein teekhe naksh, laali)|लग्न और लग्नेश का स्वभाव चेहरे से मिलाना (जैसे मंगल लग्न में तीखे नक्श, लाली)|लग्नलग्नेशस्वभावेन", "Chehra dekhkar janm tithi batana|चेहरा देखकर जन्म तिथि बताना|मुखात् जन्मतिथिः", "Chehre se mrityu ka samay|चेहरे से मृत्यु का समय|मुखात् मृत्युकालः", "Chehra dekhkar ratna bechna|चेहरा देखकर रत्न बेचना|रत्नविक्रयः"],
          w: "Lagna = sharir aur roop. Isliye anubhavi jyotishi chehre se lagna ka andaza lagate hain, khaaskar jab janm samay sandigdh ho (janm samay shodhan mein sahayak).|लग्न = शरीर और रूप। इसलिए अनुभवी ज्योतिषी चेहरे से लग्न का अंदाज़ा लगाते हैं, खासकर जब जन्म समय संदिग्ध हो (जन्म समय शोधन में सहायक)।",
          src: "BPHS (lagna-swaroop); parampara"
        }
      ]
    },
    {
      id: "vidhi",
      name: "Padhne ki Vidhi|पढ़ने की विधि|पठनविधिः",
      items: [
        {
          q: "Vagbhata ki 'Trividha Pariksha' kya hai?|वाग्भट की 'त्रिविध परीक्षा' क्या है?|वाग्भटस्य त्रिविधपरीक्षा का?",
          o: ["Darshana (dekhna), Sparshana (chhoona), Prashna (poochhna)|दर्शन (देखना), स्पर्शन (छूना), प्रश्न (पूछना)|दर्शनस्पर्शनप्रश्नाः", "Nadi, Mutra, Mala|नाड़ी, मूत्र, मल|नाडीमूत्रमलानि", "Vata, Pitta, Kapha|वात, पित्त, कफ|वातपित्तकफाः", "Lagna, Chandra, Surya|लग्न, चंद्र, सूर्य|लग्नचन्द्रसूर्याः"],
          w: "Chehra padhna = darshana. Uske baad sparshana (nadi, tvacha ka taapmaan) aur prashna se pushti. Teeno milkar hi sahi nishkarsh.|चेहरा पढ़ना = दर्शन। उसके बाद स्पर्शन (नाड़ी, त्वचा का तापमान) और प्रश्न से पुष्टि। तीनों मिलकर ही सही निष्कर्ष।",
          sl: "दर्शनस्पर्शनप्रश्नैः परीक्षेत च रोगिणम्॥",
          src: "Ashtanga Hridaya Su. 1/22"
        },
        {
          q: "Chehra dekhne ke baad sabse upyogi chaar sawaal?|चेहरा देखने के बाद सबसे उपयोगी चार सवाल?|मुखदर्शनानन्तरं चत्वारः प्रश्नाः के?",
          o: ["Neend, bhookh, pet saaf hona, mann ki sthiti|नींद, भूख, पेट साफ़ होना, मन की स्थिति|निद्रा क्षुधा मलप्रवृत्तिः मनःस्थितिः", "Janm samay, gotra, jaati, aay|जन्म समय, गोत्र, जाति, आय|जन्मकालः गोत्रं जातिः आयः", "Pasandida rang aur film|पसंदीदा रंग और फ़िल्म|प्रियवर्णः", "Kuch nahi poochhna|कुछ नहीं पूछना|न किमपि"],
          w: "Yeh chaar sawaal agni, dosha aur mann teeno ki tasveer de dete hain. Yahi 80/20 hai.|ये चार सवाल अग्नि, दोष और मन तीनों की तस्वीर दे देते हैं। यही 80/20 है।",
          src: "Ch. Vi. 8 (Dashavidha); vyavahar"
        },
        {
          q: "Charak ke anusaar gyan ke chaar pramana kaunse hain?|चरक के अनुसार ज्ञान के चार प्रमाण कौन से हैं?|चरकमते चत्वारि प्रमाणानि कानि?",
          o: ["Aptopadesha, Pratyaksha, Anumana, Yukti|आप्तोपदेश, प्रत्यक्ष, अनुमान, युक्ति|आप्तोपदेशः प्रत्यक्षम् अनुमानं युक्तिः", "Shruti, Smriti, Purana, Itihasa|श्रुति, स्मृति, पुराण, इतिहास|श्रुतिस्मृतिपुराणेतिहासाः", "Nadi, Jihva, Mutra, Mala|नाड़ी, जिह्वा, मूत्र, मल|नाड्यादयः", "Lagna, Bhava, Dasha, Gochar|लग्न, भाव, दशा, गोचर|लग्नादयः"],
          w: "Shastra (aptopadesha) + jo dikhe (pratyaksha) + jo usse nikle (anumana) + tark se jodna (yukti). Chehra padhna pratyaksha aur anumana hai; isliye shastra aur yukti se jaanchein.|शास्त्र (आप्तोपदेश) + जो दिखे (प्रत्यक्ष) + जो उससे निकले (अनुमान) + तर्क से जोड़ना (युक्ति)। चेहरा पढ़ना प्रत्यक्ष और अनुमान है; इसलिए शास्त्र और युक्ति से जांचें।",
          sl: "द्विविधमेव खलु सर्वं सच्चासच्च, तस्य चतुर्विधा परीक्षा — आप्तोपदेशः, प्रत्यक्षम्, अनुमानं, युक्तिश्चेति॥",
          src: "Ch. Su. 11/17"
        },
        {
          q: "Kisi ke chehre par gehri udaasi dikhe to sahi pehla kadam?|किसी के चेहरे पर गहरी उदासी दिखे तो सही पहला कदम?|मुखे गाढविषादे दृष्टे प्रथमं किं कुर्यात्?",
          o: ["Shaanti se poochhein, dhyan se sunein; nishkarsh mat thopiye|शांति से पूछें, ध्यान से सुनें; निष्कर्ष मत थोपिए|शान्त्या पृच्छेत् शृणुयाच्च", "Turant grah-dosh bata dein|तुरंत ग्रह-दोष बता दें|सद्यः ग्रहदोषकथनम्", "Hansi-mazaak se taal dein|हंसी-मज़ाक से टाल दें|उपहासेन", "Sabke saamne charcha karein|सबके सामने चर्चा करें|सर्वसमक्षम्"],
          w: "Yahi Sattvavajaya ki shuruaat hai. Agar baat aatmahatya ya khud ko nuksaan tak jaaye to Tele-MANAS 14416 aur parivar ko turant shamil karein.|यही सत्त्वावजय की शुरुआत है। अगर बात आत्महत्या या खुद को नुकसान तक जाए तो टेली-मानस 14416 और परिवार को तुरंत शामिल करें।",
          src: "Ch. Su. 11/54 (Sattvavajaya)"
        }
      ]
    }
  ],
  cases: [
    {
      id: "chehra-vata",
      title: "Chehra padho: thaki hui teacher|चेहरा पढ़ो: थकी हुई टीचर",
      intro: "Meena (38), school teacher. Patla chehra, aankhon ke neeche kaale ghere, phate hont, bolte samay haath tezi se hilte hain, nazar idhar-udhar. Kehti hain: 'Bas thakaan rehti hai.'|मीना (38), स्कूल टीचर। पतला चेहरा, आँखों के नीचे काले घेरे, फटे होंठ, बोलते समय हाथ तेज़ी से हिलते हैं, नज़र इधर-उधर। कहती हैं: 'बस थकान रहती है।'",
      facts: [["Chehra|चेहरा", "Patla, rookha|पतला, रूखा"], ["Aankhen|आँखें", "Kaale ghere, chanchal|काले घेरे, चंचल"], ["Hont|होंठ", "Phate|फटे"], ["Haav-bhaav|हाव-भाव", "Tez, bechain|तेज़, बेचैन"]],
      steps: [
        {
          q: "Darshana (dekhne) se kaunsa dosha?|दर्शन (देखने) से कौन सा दोष?",
          o: ["Vata|वात", "Pitta|पित्त", "Kapha|कफ", "Kuch nahi kaha ja sakta|कुछ नहीं कहा जा सकता"],
          w: "Rookhapan, patlapan, chanchalta, kaale ghere: Vata. Par yeh abhi sirf anumana hai.|रूखापन, पतलापन, चंचलता, काले घेरे: वात। पर यह अभी सिर्फ़ अनुमान है।"
        },
        {
          q: "Pushti ke liye kya poochhenge?|पुष्टि के लिए क्या पूछेंगे?",
          o: ["Neend kitni, kabz hai kya, khana samay par, chinta kis baat ki|नींद कितनी, कब्ज़ है क्या, खाना समय पर, चिंता किस बात की", "Unki kundali|उनकी कुंडली", "Pati ki naukri|पति की नौकरी", "Kuch nahi, seedha nishkarsh|कुछ नहीं, सीधा निष्कर्ष"],
          w: "Trividha pariksha: darshana ke baad prashna. Agar neend 5 ghante, kabz aur chinta mile to Vata pakka.|त्रिविध परीक्षा: दर्शन के बाद प्रश्न। अगर नींद 5 घंटे, कब्ज़ और चिंता मिले तो वात पक्का।"
        },
        {
          q: "Lagataar thakaan ke saath kaunsi jaanch ki salah samajhdari hai?|लगातार थकान के साथ कौन सी जाँच की सलाह समझदारी है?",
          o: ["Hb, thyroid, vitamin D/B12|Hb, थायरॉइड, विटामिन D/B12", "Koi jaanch nahi|कोई जाँच नहीं", "Sirf kundali|सिर्फ़ कुंडली", "MRI turant|MRI तुरंत"],
          w: "Thakaan ke aam, ilaj-yogya kaaran (anemia, thyroid, vitamin ki kami) pakadna rogi ka bharosa badhata hai.|थकान के आम, इलाज-योग्य कारण (एनीमिया, थायरॉइड, विटामिन की कमी) पकड़ना रोगी का भरोसा बढ़ाता है।"
        }
      ],
      guru: "Chehra padhna = darshana se pehla anumana. Pushti prashna aur sparshana se. Phir salah: Vata ke liye niyamit samay, garam-snigdha aahar, abhyanga, 7 ghante neend, aur thakaan ki saral jaanchein.|चेहरा पढ़ना = दर्शन से पहला अनुमान। पुष्टि प्रश्न और स्पर्शन से। फिर सलाह: वात के लिए नियमित समय, गर्म-स्निग्ध आहार, अभ्यंग, 7 घंटे नींद, और थकान की सरल जाँचें।",
      bolein: "“Aapke chehre par rookhapan aur thakaan dikh rahi hai. Neend aur pet ke baare mein bataiye. Ek baar Hb aur thyroid ki jaanch bhi kara lijiye.”|“आपके चेहरे पर रूखापन और थकान दिख रही है। नींद और पेट के बारे में बताइए। एक बार Hb और थायरॉइड की जाँच भी करा लीजिए।”",
      savdhan: "Vajan girna, raat ko paseena, lagataar bukhar ke saath thakaan: doctor.|वज़न गिरना, रात को पसीना, लगातार बुखार के साथ थकान: डॉक्टर।"
    },
    {
      id: "chehra-kamala",
      title: "Peeli aankhen|पीली आँखें",
      intro: "Raju (30) aaye hain 'chehra dekhkar bhavishya' poochhne. Aap dekhte hain: aankhon ka safed hissa peela, tvacha halki peeli, woh kehte hain peshab gehra aa raha hai aur bhookh nahi.|राजू (30) आए हैं 'चेहरा देखकर भविष्य' पूछने। आप देखते हैं: आँखों का सफ़ेद हिस्सा पीला, त्वचा हल्की पीली, वह कहते हैं पेशाब गहरा आ रहा है और भूख नहीं।",
      facts: [["Aankhen|आँखें", "Peeli|पीली"], ["Mutra|मूत्र", "Gehra peela|गहरा पीला"], ["Bhookh|भूख", "Nahi|नहीं"]],
      steps: [
        {
          q: "Bhavishya batane se pehle kya karna sahi?|भविष्य बताने से पहले क्या करना सही?",
          o: ["Swasthya sanket batakar LFT jaanch aur doctor ki salah|स्वास्थ्य संकेत बताकर LFT जाँच और डॉक्टर की सलाह", "Seedha bhavishya bata dena|सीधा भविष्य बता देना", "Peela rang shubh hai, kehna|पीला रंग शुभ है, कहना", "Pukhraj pehnane ki salah|पुखराज पहनाने की सलाह"],
          w: "Yeh Kamala (jaundice) ke lakshan hain. Vidya ka pehla dharma rogi ki raksha.|ये कामला (जॉन्डिस) के लक्षण हैं। विद्या का पहला धर्म रोगी की रक्षा।"
        },
        {
          q: "Ayurveda mein Kamala kis dosha ka rog maana gaya?|आयुर्वेद में कामला किस दोष का रोग माना गया?",
          o: ["Pitta (rakta-pitta dushti)|पित्त (रक्त-पित्त दुष्टि)", "Vata|वात", "Kapha|कफ", "Koi dosha nahi|कोई दोष नहीं"],
          w: "Charak: Pandu rogi jab pitta-vardhak aahar kare to Kamala. Isliye jaanch ke saath teekha, tela, sharaab poori tarah band.|चरक: पांडु रोगी जब पित्त-वर्धक आहार करे तो कामला। इसलिए जाँच के साथ तीखा, तला, शराब पूरी तरह बंद।"
        }
      ],
      guru: "Chehra padhne wala sabse pehle rog-sanket pakadta hai, phir swabhav aur bhavishya. Peeli aankhen, neele hont, ek taraf latakta chehra: in teen ko kabhi nazarandaaz nahi.|चेहरा पढ़ने वाला सबसे पहले रोग-संकेत पकड़ता है, फिर स्वभाव और भविष्य। पीली आँखें, नीले होंठ, एक तरफ़ लटकता चेहरा: इन तीन को कभी नज़रअंदाज़ नहीं।",
      bolein: "“Bhavishya baad mein dekhenge. Aapki aankhon mein peelapan hai, aaj hi liver ki jaanch (LFT) karaiye aur doctor ko dikhaiye.”|“भविष्य बाद में देखेंगे। आपकी आँखों में पीलापन है, आज ही लिवर की जाँच (LFT) कराइए और डॉक्टर को दिखाइए।”",
      savdhan: "Peelapan ke saath behoshi, ulti mein khoon, ya pet mein paani: aapatkaal.|पीलापन के साथ बेहोशी, उल्टी में खून, या पेट में पानी: आपातकाल।"
    }
  ]
};
