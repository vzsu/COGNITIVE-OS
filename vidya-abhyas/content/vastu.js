// Vastu Shastra (ghar ki samasyaon ke liye). o[0] is correct.
export default {
  id: "vastu",
  name: "Vastu Shastra|वास्तु शास्त्र|वास्तुशास्त्रम्",
  tag: "Disha, tattva aur bina todfod ke sudhaar|दिशा, तत्त्व और बिना तोड़फोड़ के सुधार|दिक्तत्त्वानि सुधारश्च",
  sections: [
    {
      id: "disha",
      name: "Disha aur Tattva|दिशा और तत्त्व|दिशः तत्त्वानि च",
      items: [
        {
          q: "Ishan kon (uttar-poorv, NE) kis kaam ke liye shreshth hai?|ईशान कोण (उत्तर-पूर्व, NE) किस काम के लिए श्रेष्ठ है?|ईशानकोणः कस्मै श्रेष्ठः?",
          o: ["Puja ghar, jal (bhoomigat tank), khula aur halka sthan|पूजा घर, जल (भूमिगत टैंक), खुला और हल्का स्थान|देवालयः जलं च", "Rasoi|रसोई|पाकशाला", "Shauchalaya|शौचालय|शौचालयः", "Bhari store|भारी स्टोर|भाण्डागारः"],
          w: "Ishan = jal tattva, devta Ishana (Shiva). Ise saaf, khula, neecha aur halka rakhein. Yahan shauchalaya ya bhaari samaan sabse bada dosh.|ईशान = जल तत्त्व, देवता ईशान (शिव)। इसे साफ़, खुला, नीचा और हल्का रखें। यहाँ शौचालय या भारी सामान सबसे बड़ा दोष।",
          src: "Mayamatam; Vishwakarma Prakash"
        },
        {
          q: "Agneya kon (dakshin-poorv, SE) kis tattva ka hai aur kya banana chahiye?|आग्नेय कोण (दक्षिण-पूर्व, SE) किस तत्त्व का है और क्या बनाना चाहिए?|आग्नेयकोणः कस्य तत्त्वस्य?",
          o: ["Agni: rasoi|अग्नि: रसोई|अग्निः, पाकशाला", "Jal: paani ka tank|जल: पानी का टैंक|जलम्", "Prithvi: master bedroom|पृथ्वी: मास्टर बेडरूम|पृथ्वी", "Vayu: guest room|वायु: गेस्ट रूम|वायुः"],
          w: "SE = Agni (devta Agni). Rasoi, bijli ka meter, inverter yahan uchit. Agni aur jal (NE) ko aamne-saamne ya ek saath nahi rakhte.|SE = अग्नि (देवता अग्नि)। रसोई, बिजली का मीटर, इन्वर्टर यहाँ उचित। अग्नि और जल (NE) को आमने-सामने या एक साथ नहीं रखते।",
          src: "Vishwakarma Prakash"
        },
        {
          q: "Nairritya kon (dakshin-paschim, SW) ke liye kya uchit hai?|नैऋत्य कोण (दक्षिण-पश्चिम, SW) के लिए क्या उचित है?|नैर्ऋत्यकोणे किम् उचितम्?",
          o: ["Prithvi tattva: ghar ke mukhiya ka bedroom, bhaari samaan, oonchi diwar|पृथ्वी तत्त्व: घर के मुखिया का बेडरूम, भारी सामान, ऊंची दीवार|पृथ्वी, गृहपतिशयनम्", "Mukhya darwaza aur khula aangan|मुख्य दरवाज़ा और खुला आंगन|मुख्यद्वारम्", "Bhoomigat paani ka tank|भूमिगत पानी का टैंक|भूमिगतजलम्", "Puja ghar|पूजा घर|देवालयः"],
          w: "SW = sthirta. Yahan bhaar aur oonchai = jeevan mein sthirta. SW mein gaddha, tank ya khulapan ghar ke mukhiya ko asthir karta maana gaya.|SW = स्थिरता। यहाँ भार और ऊंचाई = जीवन में स्थिरता। SW में गड्ढा, टैंक या खुलापन घर के मुखिया को अस्थिर करता माना गया।",
          src: "Mayamatam"
        },
        {
          q: "Vayavya kon (uttar-paschim, NW) kis tattva ka aur kiske liye?|वायव्य कोण (उत्तर-पश्चिम, NW) किस तत्त्व का और किसके लिए?|वायव्यकोणः कस्य कस्मै च?",
          o: ["Vayu: mehmaan kaksh, anaaj bhandar, gaadi|वायु: मेहमान कक्ष, अनाज भंडार, गाड़ी|वायुः, अतिथिगृहम्", "Agni: rasoi|अग्नि: रसोई|अग्निः", "Jal: puja|जल: पूजा|जलम्", "Akash: brahmasthan|आकाश: ब्रह्मस्थान|आकाशः"],
          w: "Vayu = gati. Jo cheez aati-jaati rahe (mehmaan, gaadi, bechne ka maal) NW mein. Vivah-yogya kanya ka kamra bhi parampara mein NW batate hain.|वायु = गति। जो चीज़ आती-जाती रहे (मेहमान, गाड़ी, बेचने का माल) NW में। विवाह-योग्य कन्या का कमरा भी परंपरा में NW बताते हैं।",
          src: "Vishwakarma Prakash"
        },
        {
          q: "Ghar ka Brahmasthan (beech ka hissa) kaisa rakhna chahiye?|घर का ब्रह्मस्थान (बीच का हिस्सा) कैसा रखना चाहिए?|ब्रह्मस्थानं कथं स्थापयेत्?",
          o: ["Khula, halka aur saaf: koi khamba, shauchalaya ya bhaar nahi|खुला, हल्का और साफ़: कोई खंभा, शौचालय या भार नहीं|विवृतं लघु शुद्धं च", "Sabse bhaari almari wahan|सबसे भारी अलमारी वहाँ|गुरुभाण्डम्", "Shauchalaya wahan|शौचालय वहाँ|शौचालयः", "Seedhi wahan|सीढ़ी वहाँ|सोपानम्"],
          w: "Vastu Purusha Mandala ka kendra Brahma ka sthan (akash tattva) hai. Purane ghar ka aangan isi ka roop hai: roshni aur hawa.|वास्तु पुरुष मंडल का केंद्र ब्रह्मा का स्थान (आकाश तत्त्व) है। पुराने घर का आंगन इसी का रूप है: रोशनी और हवा।",
          src: "Mayamatam (Vastu Purusha Mandala)"
        },
        {
          q: "Dhan ke devta Kubera ki disha kaunsi maani gayi?|धन के देवता कुबेर की दिशा कौन सी मानी गई?|कुबेरस्य दिक् का?",
          o: ["Uttar|उत्तर|उत्तरा", "Dakshin|दक्षिण|दक्षिणा", "Paschim|पश्चिम|पश्चिमा", "Agneya|आग्नेय|आग्नेयी"],
          w: "Uttar = Kubera. Uttar ko khula, saaf aur roshan rakhna dhan-pravah ke liye shubh maana gaya. Dakshin = Yama, Paschim = Varuna, Poorv = Indra.|उत्तर = कुबेर। उत्तर को खुला, साफ़ और रोशन रखना धन-प्रवाह के लिए शुभ माना गया। दक्षिण = यम, पश्चिम = वरुण, पूर्व = इंद्र।",
          src: "Dikpala parampara|दिक्पाल परंपरा"
        }
      ]
    },
    {
      id: "kamra",
      name: "Ghar ke Kamre|घर के कमरे|गृहकक्षाः",
      items: [
        {
          q: "Rasoi mein khana banate samay mukh kis disha mein hona chahiye?|रसोई में खाना बनाते समय मुख किस दिशा में होना चाहिए?|पाककाले मुखं कस्यां दिशि?",
          o: ["Poorv|पूर्व|पूर्वस्याम्", "Dakshin|दक्षिण|दक्षिणस्याम्", "Uttar|उत्तर|उत्तरस्याम्", "Paschim|पश्चिम|पश्चिमायाम्"],
          w: "SE rasoi + poorv mukh = subah ki roshni aur Agni ki sahi disha. Dakshin mukh khana banana anuchit maana gaya.|SE रसोई + पूर्व मुख = सुबह की रोशनी और अग्नि की सही दिशा। दक्षिण मुख खाना बनाना अनुचित माना गया।",
          src: "Vishwakarma Prakash"
        },
        {
          q: "Sote samay sir kis disha mein NAHI hona chahiye?|सोते समय सिर किस दिशा में नहीं होना चाहिए?|शयने शिरः कस्यां दिशि न स्यात्?",
          o: ["Uttar|उत्तर|उत्तरस्याम्", "Dakshin|दक्षिण|दक्षिणस्याम्", "Poorv|पूर्व|पूर्वस्याम्", "Inme se koi nahi|इनमें से कोई नहीं|न कस्याम्"],
          w: "Parampara: dakshin ya poorv sirhaana uttam, paschim chalega, uttar varjit. Neend ki shikayat mein sabse pehle yahi jaanchein.|परंपरा: दक्षिण या पूर्व सिरहाना उत्तम, पश्चिम चलेगा, उत्तर वर्जित। नींद की शिकायत में सबसे पहले यही जांचें।",
          src: "Vishnu Purana; Vastu parampara"
        },
        {
          q: "Shauchalaya ke liye sabse anuchit disha?|शौचालय के लिए सबसे अनुचित दिशा?|शौचालयाय अत्यनुचिता दिक् का?",
          o: ["Ishan (NE)|ईशान (NE)|ईशानः", "Vayavya (NW)|वायव्य (NW)|वायव्यः", "Paschim|पश्चिम|पश्चिमा", "Dakshin|दक्षिण|दक्षिणा"],
          w: "NE sabse pavitra aur jal-tattva ka sthan hai. Shauchalaya ke liye NW, paschim ya dakshin ke beech ke sthan theek maane gaye.|NE सबसे पवित्र और जल-तत्त्व का स्थान है। शौचालय के लिए NW, पश्चिम या दक्षिण के बीच के स्थान ठीक माने गए।",
          src: "Vastu parampara|वास्तु परंपरा"
        },
        {
          q: "Bachchon ko padhte samay kis disha mein mukh karke baithna chahiye?|बच्चों को पढ़ते समय किस दिशा में मुख करके बैठना चाहिए?|अध्ययनकाले मुखं कस्यां दिशि?",
          o: ["Poorv ya Uttar|पूर्व या उत्तर|पूर्वस्याम् उत्तरस्यां वा", "Dakshin|दक्षिण|दक्षिणस्याम्", "Paschim|पश्चिम|पश्चिमायाम्", "Darwaze ki taraf peeth karke|दरवाज़े की तरफ़ पीठ करके|द्वारं पृष्ठतः कृत्वा"],
          w: "Poorv = gyan aur Surya, Uttar = vikas. Saath mein darwaza saamne ya bagal mein dikhe, peeth ke peechhe nahi: ekagrata badhti hai.|पूर्व = ज्ञान और सूर्य, उत्तर = विकास। साथ में दरवाज़ा सामने या बगल में दिखे, पीठ के पीछे नहीं: एकाग्रता बढ़ती है।",
          src: "Vastu parampara|वास्तु परंपरा"
        },
        {
          q: "Tijori (dhan ki almari) kahan aur kaise rakhein?|तिजोरी (धन की अलमारी) कहाँ और कैसे रखें?|धनपेटिका कुत्र कथं च?",
          o: ["Dakshin/Nairritya ki diwar se lagakar, darwaza uttar ki taraf khule|दक्षिण/नैऋत्य की दीवार से लगाकर, दरवाज़ा उत्तर की तरफ़ खुले|दक्षिणभित्तौ उत्तरमुखी", "Ishan kon mein, dakshin mukh|ईशान कोण में, दक्षिण मुख|ईशाने दक्षिणमुखी", "Brahmasthan ke beech|ब्रह्मस्थान के बीच|ब्रह्मस्थाने", "Shauchalaya ke paas|शौचालय के पास|शौचालयसमीपे"],
          w: "Bhaari tijori SW mein (sthirta) aur darwaza Kubera (uttar) ki taraf khule. Yeh sabse prachalit aur aasan sudhaar hai.|भारी तिजोरी SW में (स्थिरता) और दरवाज़ा कुबेर (उत्तर) की तरफ़ खुले। यह सबसे प्रचलित और आसान सुधार है।",
          src: "Vastu parampara|वास्तु परंपरा"
        },
        {
          q: "Mukhya dwar ke liye sabse shubh disha kaunsi maani jaati hai (saamanya niyam)?|मुख्य द्वार के लिए सबसे शुभ दिशा कौन सी मानी जाती है (सामान्य नियम)?|मुख्यद्वाराय शुभा दिक् का?",
          o: ["Uttar, Poorv ya Ishan ki ore|उत्तर, पूर्व या ईशान की ओर|उत्तरा पूर्वा ईशानी वा", "Nairritya kon|नैऋत्य कोण|नैर्ऋती", "Dakshin ka bilkul kona|दक्षिण का बिल्कुल कोना|दक्षिणकोणः", "Koi bhi, fark nahi padta|कोई भी, फ़र्क नहीं पड़ता|यत्र कुत्रापि"],
          w: "Saamanya niyam. Shastra mein har disha ko 8-9 'pada' mein baant kar shubh pada chunte hain, isliye dakshin dwar bhi sahi pada mein theek ho sakta hai.|सामान्य नियम। शास्त्र में हर दिशा को 8-9 'पद' में बांट कर शुभ पद चुनते हैं, इसलिए दक्षिण द्वार भी सही पद में ठीक हो सकता है।",
          src: "Mayamatam (dwara pada)"
        }
      ]
    },
    {
      id: "upay",
      name: "Samasya se Upay|समस्या से उपाय|समस्योपायाः",
      items: [
        {
          q: "Ghar mein kisi ko neend nahi aati, bechaini: pehle Vastu mein kya jaanchein?|घर में किसी को नींद नहीं आती, बेचैनी: पहले वास्तु में क्या जांचें?|अनिद्रायां प्रथमं किं परीक्षेत?",
          o: ["Sone ki disha (sir uttar to nahi) aur bedroom kis kon mein hai|सोने की दिशा (सिर उत्तर तो नहीं) और बेडरूम किस कोण में है|शयनदिक् शयनकक्षश्च", "Gaadi ka rang|गाड़ी का रंग|यानवर्णः", "Rasoi ke bartan|रसोई के बर्तन|पाकपात्राणि", "Ghar ka naam|घर का नाम|गृहनाम"],
          w: "Sir uttar mein, ya bedroom Agneya (SE) mein, bechaini ke paramparik kaaran maane gaye. Saath mein Ayurveda: Vata, screen, chai bhi jaanchein.|सिर उत्तर में, या बेडरूम आग्नेय (SE) में, बेचैनी के पारंपरिक कारण माने गए। साथ में आयुर्वेद: वात, स्क्रीन, चाय भी जांचें।",
          src: "Vastu parampara|वास्तु परंपरा"
        },
        {
          q: "Dhan ruk raha hai, kharcha zyada: Vastu ki pehli jaanch?|धन रुक रहा है, खर्चा ज़्यादा: वास्तु की पहली जाँच?|धनावरोधे प्रथमा परीक्षा का?",
          o: ["Uttar aur Ishan saaf-khule hain ya kabaad se dabe; tijori ki disha|उत्तर और ईशान साफ़-खुले हैं या कबाड़ से दबे; तिजोरी की दिशा|उत्तरेशानयोः शुद्धिः धनपेटिका च", "Sirf mehenga yantra kharidna|सिर्फ़ महंगा यंत्र खरीदना|महार्घयन्त्रम्", "Ghar todkar dobara banana|घर तोड़कर दोबारा बनाना|पुनर्निर्माणम्", "Paudhe hata dena|पौधे हटा देना|वृक्षनिष्कासनम्"],
          w: "Saaf-safai aur kabaad hatana muft aur sabse asardar Vastu upaya hai. Saath mein Jyotish mein 2nd, 11th bhava aur dasha bhi dekh sakte hain.|साफ़-सफ़ाई और कबाड़ हटाना मुफ़्त और सबसे असरदार वास्तु उपाय है। साथ में ज्योतिष में 2रा, 11वां भाव और दशा भी देख सकते हैं।",
          src: "Vastu parampara|वास्तु परंपरा"
        },
        {
          q: "Bina todfod ke Vastu sudhaar ke tareeke kaunse hain?|बिना तोड़फोड़ के वास्तु सुधार के तरीके कौन से हैं?|विना भञ्जनं वास्तुसुधाराः के?",
          o: ["Furniture ki disha badalna, rang, roshni, saaf-safai, paudhe, kamron ka upyog badalna|फर्नीचर की दिशा बदलना, रंग, रोशनी, साफ़-सफ़ाई, पौधे, कमरों का उपयोग बदलना|विन्यासपरिवर्तनं वर्णः प्रकाशः शुद्धिः", "Turant ghar tod dena|तुरंत घर तोड़ देना|गृहभञ्जनम्", "Ghar bech dena|घर बेच देना|गृहविक्रयः", "Kuch nahi ho sakta|कुछ नहीं हो सकता|न किमपि"],
          w: "80% sudhaar kamron ke upyog aur saamaan ki jagah badalne se hota hai. Todfod ki salah aakhri vikalp ho, aur kabhi dar dikhakar nahi.|80% सुधार कमरों के उपयोग और सामान की जगह बदलने से होता है। तोड़फोड़ की सलाह आखिरी विकल्प हो, और कभी डर दिखाकर नहीं।",
          src: "Vyavahar|व्यवहार"
        },
        {
          q: "Bedroom mein darpan (sheesha) ke baare mein paramparik niyam?|बेडरूम में दर्पण (शीशा) के बारे में पारंपरिक नियम?|शयनकक्षे दर्पणविषये नियमः कः?",
          o: ["Bistar ke saamne darpan na ho; ho to raat ko dhak dein|बिस्तर के सामने दर्पण न हो; हो तो रात को ढक दें|शय्यासम्मुखं दर्पणं न", "Bistar ke saamne bada darpan shubh|बिस्तर के सामने बड़ा दर्पण शुभ|शुभम्", "Chhat par darpan lagayein|छत पर दर्पण लगाएं|छदि दर्पणम्", "Darpan ka koi niyam nahi|दर्पण का कोई नियम नहीं|न नियमः"],
          w: "Sote vyakti ka pratibimb neend aur dampatya mein bechaini badhane wala maana gaya. Saral, muft sudhaar.|सोते व्यक्ति का प्रतिबिंब नींद और दांपत्य में बेचैनी बढ़ाने वाला माना गया। सरल, मुफ़्त सुधार।",
          src: "Vastu parampara|वास्तु परंपरा"
        },
        {
          q: "Vastu Shastra ke shastriya granth kaunse hain?|वास्तु शास्त्र के शास्त्रीय ग्रंथ कौन से हैं?|वास्तुशास्त्रस्य ग्रन्थाः के?",
          o: ["Mayamatam, Manasara, Vishwakarma Prakash, Samarangana Sutradhara|मयमतम्, मानसार, विश्वकर्मा प्रकाश, समरांगण सूत्रधार|मयमतं मानसारं विश्वकर्मप्रकाशः समराङ्गणसूत्रधारः", "Charak, Sushruta, Vagbhata|चरक, सुश्रुत, वाग्भट|चरकसुश्रुतवाग्भटाः", "BPHS, Phaladeepika, Saravali|BPHS, फलदीपिका, सारावली|होराग्रन्थाः", "Ramayana, Mahabharata|रामायण, महाभारत|इतिहासौ"],
          w: "Samarangana Sutradhara Raja Bhoja ka granth hai. Brihat Samhita (Varahamihira) mein bhi Vastu ke adhyaya hain.|समरांगण सूत्रधार राजा भोज का ग्रंथ है। बृहत् संहिता (वराहमिहिर) में भी वास्तु के अध्याय हैं।",
          src: "Shastra suchi|शास्त्र सूची"
        }
      ]
    }
  ],
  cases: [
    {
      id: "vastu-flat",
      title: "Flat mein bimari aur kalah|फ्लैट में बीमारी और कलह",
      intro: "Gupta parivar 2 saal pehle naye flat mein aaya. Tab se bimari aur jhagde badhe. Naksha: shauchalaya Ishan (NE) mein, rasoi Vayavya (NW) mein, master bedroom Agneya (SE) mein, Nairritya (SW) mein khali balcony. Todfod ki gunjaish nahi.|गुप्ता परिवार 2 साल पहले नए फ्लैट में आया। तब से बीमारी और झगड़े बढ़े। नक्शा: शौचालय ईशान (NE) में, रसोई वायव्य (NW) में, मास्टर बेडरूम आग्नेय (SE) में, नैऋत्य (SW) में खाली बालकनी। तोड़फोड़ की गुंजाइश नहीं।",
      facts: [["NE|NE", "Shauchalaya|शौचालय"], ["NW|NW", "Rasoi|रसोई"], ["SE|SE", "Master bedroom|मास्टर बेडरूम"], ["SW|SW", "Khali balcony|खाली बालकनी"]],
      steps: [
        {
          q: "Sabse gambhir Vastu dosh kaunsa?|सबसे गंभीर वास्तु दोष कौन सा?",
          o: ["Ishan mein shauchalaya|ईशान में शौचालय", "Vayavya mein rasoi|वायव्य में रसोई", "Balcony hona|बालकनी होना", "Flat ka naya hona|फ्लैट का नया होना"],
          w: "NE sabse pavitra aur jal-sthan hai; yahan shauchalaya ko parampara sabse bada dosh maanti hai.|NE सबसे पवित्र और जल-स्थान है; यहाँ शौचालय को परंपरा सबसे बड़ा दोष मानती है।"
        },
        {
          q: "Bina todfod NE shauchalaya ka upaya?|बिना तोड़फोड़ NE शौचालय का उपाय?",
          o: ["Hamesha saaf, sookha aur band darwaza; samudri namak ka katora; uska upyog kam|हमेशा साफ़, सूखा और बंद दरवाज़ा; समुद्री नमक का कटोरा; उसका उपयोग कम", "Turant tod dena|तुरंत तोड़ देना", "Wahan puja ghar bana dena|वहाँ पूजा घर बना देना", "Kuch nahi ho sakta, flat bech dein|कुछ नहीं हो सकता, फ्लैट बेच दें"],
          w: "Prachalit saral upaya: saaf-sookha rakhna, darwaza band, namak. Puja ghar shauchalaya ke paas kabhi nahi.|प्रचलित सरल उपाय: साफ़-सूखा रखना, दरवाज़ा बंद, नमक। पूजा घर शौचालय के पास कभी नहीं।"
        },
        {
          q: "Ghar ke mukhiya ki sthirta ke liye kya badlav?|घर के मुखिया की स्थिरता के लिए क्या बदलाव?",
          o: ["Mukhiya SW ki taraf wale kamre mein soyein; SW balcony mein bhaari gamle, khula chhodne se bachein|मुखिया SW की तरफ़ वाले कमरे में सोएं; SW बालकनी में भारी गमले, खुला छोड़ने से बचें", "Mukhiya rasoi mein soyein|मुखिया रसोई में सोएं", "SW balcony aur khuli kar dein|SW बालकनी और खुली कर दें", "Sab NE mein soyein|सब NE में सोएं"],
          w: "SW = prithvi, bhaar, sthirta. SE (agni) mein sona krodh aur bechaini se joda gaya. Kamron ka upyog badalna muft hai.|SW = पृथ्वी, भार, स्थिरता। SE (अग्नि) में सोना क्रोध और बेचैनी से जोड़ा गया। कमरों का उपयोग बदलना मुफ़्त है।"
        },
        {
          q: "Bimari badhne par Vastu ke saath kya zaroori?|बीमारी बढ़ने पर वास्तु के साथ क्या ज़रूरी?",
          o: ["Har sadasya ki prakriti-aahar (Ayurveda) aur zaroori medical jaanch|हर सदस्य की प्रकृति-आहार (आयुर्वेद) और ज़रूरी मेडिकल जाँच", "Sirf Vastu, dawa band|सिर्फ़ वास्तु, दवा बंद", "Sirf yantra|सिर्फ़ यंत्र", "Kuch nahi|कुछ नहीं"],
          w: "Vastu vatavaran sudharta hai; rog ka ilaj Ayurveda aur doctor se. Naye flat mein seelan, hawa ki kami, ya paani ki gunvatta bhi asli kaaran ho sakte hain.|वास्तु वातावरण सुधारता है; रोग का इलाज आयुर्वेद और डॉक्टर से। नए फ्लैट में सीलन, हवा की कमी, या पानी की गुणवत्ता भी असली कारण हो सकते हैं।"
        }
      ],
      guru: "Vastu ka 80/20: (1) NE saaf-khula-halka, (2) SW bhaari-sthir, mukhiya wahan, (3) SE agni/rasoi, (4) sone ki disha, (5) Brahmasthan khula, (6) kabaad hatao. Inse zyadatar ghar bina todfod ke sudhar jaate hain. Saath mein seelan, roshni aur hawa jaise vyavaharik kaaran bhi dekho.|वास्तु का 80/20: (1) NE साफ़-खुला-हल्का, (2) SW भारी-स्थिर, मुखिया वहाँ, (3) SE अग्नि/रसोई, (4) सोने की दिशा, (5) ब्रह्मस्थान खुला, (6) कबाड़ हटाओ। इनसे ज़्यादातर घर बिना तोड़फोड़ के सुधर जाते हैं। साथ में सीलन, रोशनी और हवा जैसे व्यावहारिक कारण भी देखो।",
      bolein: "“Todne ki zaroorat nahi. NE ka shauchalaya hamesha saaf aur band rakhiye, aap dono SW wale kamre mein soiye, aur SW balcony mein bhaari gamle rakhiye. Ek mahine baad batayiye ghar ka mahaul kaisa hai.”|“तोड़ने की ज़रूरत नहीं। NE का शौचालय हमेशा साफ़ और बंद रखिए, आप दोनों SW वाले कमरे में सोइए, और SW बालकनी में भारी गमले रखिए। एक महीने बाद बताइए घर का माहौल कैसा है।”",
      savdhan: "Dar dikhakar mehenge yantra ya todfod bechna anuchit hai.|डर दिखाकर महंगे यंत्र या तोड़फोड़ बेचना अनुचित है।"
    }
  ]
};
