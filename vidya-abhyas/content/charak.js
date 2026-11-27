// Charak Samhita. Format: "Hinglish|हिंदी|संस्कृतम्". o[0] is always the correct option (shuffled at runtime).
// w = explanation "Hinglish|हिंदी". sl = mool shloka. src = reference (Ch. = Charak, Su. = Sutra, Vi. = Vimana, Chi. = Chikitsa, Si. = Siddhi, Ni. = Nidana).
export default {
  id: "charak",
  name: "Charak Samhita|चरक संहिता|चरकसंहिता",
  tag: "Ayurveda ka mool granth: dosha, agni, aahar, chikitsa|आयुर्वेद का मूल ग्रंथ: दोष, अग्नि, आहार, चिकित्सा|आयुर्वेदस्य मूलग्रन्थः",
  sections: [
    {
      id: "siddhant",
      name: "Mool Siddhant|मूल सिद्धांत|मूलसिद्धान्ताः",
      items: [
        {
          q: "Charak Samhita mein kitne sthana aur kitne adhyaya hain?|चरक संहिता में कितने स्थान और कितने अध्याय हैं?|चरकसंहितायां कति स्थानानि कति च अध्यायाः?",
          o: ["8 sthana, 120 adhyaya|8 स्थान, 120 अध्याय|अष्टौ स्थानानि, विंशत्युत्तरशतम् अध्यायाः", "6 sthana, 120 adhyaya|6 स्थान, 120 अध्याय|षट् स्थानानि, विंशत्युत्तरशतम् अध्यायाः", "8 sthana, 150 adhyaya|8 स्थान, 150 अध्याय|अष्टौ स्थानानि, सार्धशतम् अध्यायाः", "6 sthana, 186 adhyaya|6 स्थान, 186 अध्याय|षट् स्थानानि, षडशीत्युत्तरशतम् अध्यायाः"],
          w: "Sutra 30, Nidana 8, Vimana 8, Sharira 8, Indriya 12, Chikitsa 30, Kalpa 12, Siddhi 12 = 120. 186 adhyaya Sushruta Samhita ke hain, Charak ke nahi.|सूत्र 30, निदान 8, विमान 8, शारीर 8, इन्द्रिय 12, चिकित्सा 30, कल्प 12, सिद्धि 12 = 120। 186 अध्याय सुश्रुत संहिता के हैं, चरक के नहीं।",
          src: "Ch. Su. 30"
        },
        {
          q: "Charak ke anusaar 'Ayu' kin chaar ka sanyog hai?|चरक के अनुसार 'आयु' किन चार का संयोग है?|चरकमते आयुः केषां चतुर्णां संयोगः?",
          o: ["Sharira, Indriya, Sattva (mann), Atma|शरीर, इन्द्रिय, सत्त्व (मन), आत्मा|शरीरेन्द्रियसत्त्वात्मानः", "Vata, Pitta, Kapha, Mala|वात, पित्त, कफ, मल|वातपित्तकफमलाः", "Rasa, Rakta, Mamsa, Meda|रस, रक्त, मांस, मेद|रसरक्तमांसमेदांसि", "Ahara, Nidra, Vyayama, Brahmacharya|आहार, निद्रा, व्यायाम, ब्रह्मचर्य|आहारनिद्राव्यायामब्रह्मचर्याणि"],
          w: "Sharir, indriya, mann aur atma jab tak jude hain, tab tak jeevan (ayu) hai. Isliye Ayurveda sirf sharir nahi, mann aur atma ko bhi dekhta hai.|शरीर, इन्द्रिय, मन और आत्मा जब तक जुड़े हैं, तब तक जीवन (आयु) है। इसलिए आयुर्वेद केवल शरीर नहीं, मन और आत्मा को भी देखता है।",
          sl: "शरीरेन्द्रियसत्त्वात्मसंयोगो धारि जीवितम्। नित्यगश्चानुबन्धश्च पर्यायैरायुरुच्यते॥",
          src: "Ch. Su. 1/42"
        },
        {
          q: "Ayurveda ka PEHLA prayojan kya hai?|आयुर्वेद का पहला प्रयोजन क्या है?|आयुर्वेदस्य प्रथमं प्रयोजनं किम्?",
          o: ["Swasth vyakti ke swasthya ki raksha|स्वस्थ व्यक्ति के स्वास्थ्य की रक्षा|स्वस्थस्य स्वास्थ्यरक्षणम्", "Rogi ke rog ko shant karna|रोगी के रोग को शांत करना|आतुरस्य विकारप्रशमनम्", "Vajikarana aur santan prapti|वाजीकरण और संतान प्राप्ति|वाजीकरणम्", "Sirf doshon ko barabar karna|केवल दोषों को बराबर करना|केवलं दोषसाम्यम्"],
          w: "Charak pehle swasth ki raksha kehte hain, phir rogi ka ilaj. Practice mein bhi 80% kaam dinacharya, aahar aur rog se bachav ki salah hota hai.|चरक पहले स्वस्थ की रक्षा कहते हैं, फिर रोगी का इलाज। व्यवहार में भी 80% काम दिनचर्या, आहार और रोग से बचाव की सलाह होता है।",
          sl: "प्रयोजनं चास्य स्वस्थस्य स्वास्थ्यरक्षणमातुरस्य विकारप्रशमनं च॥",
          src: "Ch. Su. 30/26"
        },
        {
          q: "Ayurveda ke 'Trisutra' kaunse hain?|आयुर्वेद के 'त्रिसूत्र' कौन से हैं?|आयुर्वेदस्य त्रिसूत्रं किम्?",
          o: ["Hetu, Linga, Aushadha|हेतु, लिंग, औषध|हेतुलिङ्गौषधानि", "Vata, Pitta, Kapha|वात, पित्त, कफ|वातपित्तकफाः", "Darshana, Sparshana, Prashna|दर्शन, स्पर्शन, प्रश्न|दर्शनस्पर्शनप्रश्नाः", "Ahara, Nidra, Brahmacharya|आहार, निद्रा, ब्रह्मचर्य|आहारनिद्राब्रह्मचर्याणि"],
          w: "Hetu = karan, Linga = lakshan, Aushadha = upchar. Har case mein yahi teen sawaal: kyon hua, kya dikh raha hai, kya dein.|हेतु = कारण, लिंग = लक्षण, औषध = उपचार। हर केस में यही तीन सवाल: क्यों हुआ, क्या दिख रहा है, क्या दें।",
          sl: "हेतुलिङ्गौषधज्ञानं स्वस्थातुरपरायणम्। त्रिसूत्रं शाश्वतं पुण्यं बुबुधे यं पितामहः॥",
          src: "Ch. Su. 1/24"
        },
        {
          q: "'Samanya-Vishesha' siddhant kya kehta hai?|'सामान्य-विशेष' सिद्धांत क्या कहता है?|सामान्यविशेषसिद्धान्तः किं वदति?",
          o: ["Samaan cheez badhati hai, viprit cheez ghatati hai|समान चीज़ बढ़ाती है, विपरीत चीज़ घटाती है|सामान्यं वृद्धिकारणं विशेषो ह्रासकारणम्", "Samaan cheez ghatati hai, viprit badhati hai|समान चीज़ घटाती है, विपरीत बढ़ाती है|सामान्यं ह्रासकारणं विशेषो वृद्धिकारणम्", "Yeh sirf dhatu par lagu hai, dosh par nahi|यह केवल धातु पर लागू है, दोष पर नहीं|केवलं धातुषु न दोषेषु", "Samanya = rog, Vishesha = aushadh|सामान्य = रोग, विशेष = औषध|सामान्यं रोगः विशेष औषधम्"],
          w: "Yeh poori chikitsa ki neev hai: rookha-thanda (Vata jaisa) Vata badhata hai, snigdha-garam usse ghatata hai. Har salah isi se nikalti hai.|यह पूरी चिकित्सा की नींव है: रूखा-ठंडा (वात जैसा) वात बढ़ाता है, स्निग्ध-गर्म उसे घटाता है। हर सलाह इसी से निकलती है।",
          sl: "सर्वदा सर्वभावानां सामान्यं वृद्धिकारणम्। ह्रासहेतुर्विशेषश्च प्रवृत्तिरुभयस्य तु॥",
          src: "Ch. Su. 1/44"
        },
        {
          q: "Sharir ke teen 'Upastambha' (sahayak stambh) kaunse hain?|शरीर के तीन 'उपस्तम्भ' कौन से हैं?|शरीरस्य त्रय उपस्तम्भाः के?",
          o: ["Ahara, Nidra, Brahmacharya|आहार, निद्रा, ब्रह्मचर्य|आहारः स्वप्नो ब्रह्मचर्यम्", "Vata, Pitta, Kapha|वात, पित्त, कफ|वातपित्तकफाः", "Vyayama, Abhyanga, Snana|व्यायाम, अभ्यंग, स्नान|व्यायामाभ्यङ्गस्नानानि", "Rasa, Rakta, Mamsa|रस, रक्त, मांस|रसरक्तमांसानि"],
          w: "Khana, neend aur sanyam sahi ho to sharir tikta hai. Kisi bhi rogi se pehle inhi teen ke baare mein poochhein.|भोजन, नींद और संयम सही हो तो शरीर टिकता है। किसी भी रोगी से पहले इन्हीं तीन के बारे में पूछें।",
          sl: "त्रय उपस्तम्भा इति — आहारः स्वप्नो ब्रह्मचर्यमिति।",
          src: "Ch. Su. 11/35"
        },
        {
          q: "Charak Samhita ka mool granth (jise Charak ne sanskarit kiya) kiska tha?|चरक संहिता का मूल ग्रंथ (जिसे चरक ने संस्कारित किया) किसका था?|चरकेण प्रतिसंस्कृतः मूलतन्त्रः कस्य?",
          o: ["Agnivesha (Agnivesha Tantra)|अग्निवेश (अग्निवेश तंत्र)|अग्निवेशस्य", "Sushruta|सुश्रुत|सुश्रुतस्य", "Vagbhata|वाग्भट|वाग्भटस्य", "Madhavakara|माधवकर|माधवकरस्य"],
          w: "Atreya Punarvasu ne Agnivesha ko padhaya, Agnivesha ne tantra likha, Charak ne use sanskarit kiya, aur Dridhabala ne adhoora bhaag poora kiya.|आत्रेय पुनर्वसु ने अग्निवेश को पढ़ाया, अग्निवेश ने तंत्र लिखा, चरक ने उसे संस्कारित किया, और दृढ़बल ने अधूरा भाग पूरा किया।",
          src: "Ch. Su. 1"
        },
        {
          q: "Charak Samhita ke adhoore bhaag (Chikitsa ke 17 adhyaya, Kalpa, Siddhi) kisne poore kiye?|चरक संहिता के अधूरे भाग (चिकित्सा के 17 अध्याय, कल्प, सिद्धि) किसने पूरे किए?|चरकसंहितायाः अपूर्णभागं कः पूरितवान्?",
          o: ["Dridhabala|दृढ़बल|दृढबलः", "Chakrapani|चक्रपाणि|चक्रपाणिः", "Bhela|भेल|भेलः", "Vagbhata|वाग्भट|वाग्भटः"],
          w: "Dridhabala ne poora kiya. Chakrapani Datta sabse prasiddh teekakar (Ayurveda Dipika) hain, lekhak nahi.|दृढ़बल ने पूरा किया। चक्रपाणि दत्त सबसे प्रसिद्ध टीकाकार (आयुर्वेद दीपिका) हैं, लेखक नहीं।",
          src: "Ch. Si. 12"
        }
      ]
    },
    {
      id: "dosha",
      name: "Tridosha aur Prakriti|त्रिदोष और प्रकृति|त्रिदोषाः प्रकृतिश्च",
      items: [
        {
          q: "Inme se kaunsa guna Vata ka NAHI hai?|इनमें से कौन सा गुण वात का नहीं है?|एषु कः गुणः वातस्य नास्ति?",
          o: ["Snigdha (chikna)|स्निग्ध (चिकना)|स्निग्धः", "Ruksha (rookha)|रूक्ष (रूखा)|रूक्षः", "Chala (chanchal)|चल (चंचल)|चलः", "Laghu (halka)|लघु (हल्का)|लघुः"],
          w: "Vata ke guna: rooksha, sheeta, laghu, sukshma, chala, vishada, khara. Snigdha (chiknai) Vata ka viprit hai, isliye tel-ghee Vata ko shant karte hain.|वात के गुण: रूक्ष, शीत, लघु, सूक्ष्म, चल, विशद, खर। स्निग्ध (चिकनाई) वात का विपरीत है, इसलिए तेल-घी वात को शांत करते हैं।",
          sl: "रूक्षः शीतो लघुः सूक्ष्मश्चलोऽथ विशदः खरः। विपरीतगुणैर्द्रव्यैर्मारुतः सम्प्रशाम्यति॥",
          src: "Ch. Su. 1/59"
        },
        {
          q: "Kapha ko shant karne ke liye kaisa aahar sahi hai?|कफ को शांत करने के लिए कैसा आहार सही है?|कफशमनाय कीदृशः आहारः?",
          o: ["Halka, garam, rookha (jau, sonth, purana shahad)|हल्का, गर्म, रूखा (जौ, सोंठ, पुराना शहद)|लघु उष्णं रूक्षम्", "Dahi aur meetha|दही और मीठा|दधि मधुरं च", "Thanda doodh aur kela|ठंडा दूध और केला|शीतक्षीरं कदली च", "Tala hua bhari bhojan|तला हुआ भारी भोजन|गुरु स्निग्धं भोजनम्"],
          w: "Kapha: guru, sheeta, mridu, snigdha, madhura, sthira, picchila. Iska ulta (laghu, ushna, ruksha, teekha) Kapha ghatata hai. Dahi, meetha, thanda Kapha badhate hain.|कफ: गुरु, शीत, मृदु, स्निग्ध, मधुर, स्थिर, पिच्छिल। इसका उल्टा (लघु, उष्ण, रूक्ष, तीखा) कफ घटाता है। दही, मीठा, ठंडा कफ बढ़ाते हैं।",
          sl: "गुरुशीतमृदुस्निग्धमधुरस्थिरपिच्छिलाः। श्लेष्मणः प्रशमं यान्ति विपरीतगुणैर्गुणाः॥",
          src: "Ch. Su. 1/61"
        },
        {
          q: "Pitta ke guna kaunse hain?|पित्त के गुण कौन से हैं?|पित्तस्य गुणाः के?",
          o: ["Sasneha, ushna, tikshna, drava, amla, sara, katu|सस्नेह, उष्ण, तीक्ष्ण, द्रव, अम्ल, सर, कटु|सस्नेहमुष्णं तीक्ष्णं द्रवमम्लं सरं कटु", "Guru, sheeta, mridu, snigdha, sthira|गुरु, शीत, मृदु, स्निग्ध, स्थिर|गुरुशीतमृदुस्निग्धस्थिराः", "Ruksha, sheeta, laghu, chala, khara|रूक्ष, शीत, लघु, चल, खर|रूक्षशीतलघुचलखराः", "Ushna, ruksha, guru, manda, sthira|उष्ण, रूक्ष, गुरु, मंद, स्थिर|उष्णरूक्षगुरुमन्दस्थिराः"],
          w: "Pitta garam, teekha, thoda chikna aur tarala hai. Isliye shital, madhura, thoda bhari aahar (ghee, doodh, nariyal) Pitta ko shant karta hai.|पित्त गर्म, तीखा, थोड़ा चिकना और तरल है। इसलिए शीतल, मधुर, थोड़ा भारी आहार (घी, दूध, नारियल) पित्त को शांत करता है।",
          sl: "सस्नेहमुष्णं तीक्ष्णं च द्रवमम्लं सरं कटु। विपरीतगुणैः पित्तं द्रव्यैराशु प्रशाम्यति॥",
          src: "Ch. Su. 1/60"
        },
        {
          q: "Charak ke anusaar Vata ka VISHESH sthan kaunsa hai?|चरक के अनुसार वात का विशेष स्थान कौन सा है?|चरकमते वातस्य विशेषस्थानं किम्?",
          o: ["Pakvashaya (badi aant)|पक्वाशय (बड़ी आंत)|पक्वाशयः", "Amashaya|आमाशय|आमाशयः", "Uras (chhati)|उरस् (छाती)|उरः", "Hridaya|हृदय|हृदयम्"],
          w: "Vata: pakvashaya; Pitta: amashaya (Charak), Kapha: uras. Isliye Vata ki sabse badi chikitsa Basti (pakvashaya mein di jaati hai).|वात: पक्वाशय; पित्त: आमाशय (चरक), कफ: उरस्। इसलिए वात की सबसे बड़ी चिकित्सा बस्ति (पक्वाशय में दी जाती है)।",
          sl: "...तत्रापि पक्वाशयो विशेषेण वातस्थानम्।",
          src: "Ch. Su. 20/8"
        },
        {
          q: "Kapha ka vishesh sthan (Charak) kaunsa hai?|कफ का विशेष स्थान (चरक) कौन सा है?|कफस्य विशेषस्थानं किम्?",
          o: ["Uras (chhati)|उरस् (छाती)|उरः", "Pakvashaya|पक्वाशय|पक्वाशयः", "Nabhi|नाभि|नाभिः", "Twak (tvacha)|त्वक् (त्वचा)|त्वक्"],
          w: "Kapha chhati mein jamta hai, isliye khansi-balgam Kapha ka pehla sanket hai aur Vamana (upar se nikalna) Kapha ki shodhan chikitsa hai.|कफ छाती में जमता है, इसलिए खांसी-बलगम कफ का पहला संकेत है और वमन (ऊपर से निकालना) कफ की शोधन चिकित्सा है।",
          sl: "...तत्रापि उरो विशेषेण श्लेष्मस्थानम्।",
          src: "Ch. Su. 20/8"
        },
        {
          q: "Jeevan ke kis bhaag mein Vata swabhavik roop se badhta hai?|जीवन के किस भाग में वात स्वाभाविक रूप से बढ़ता है?|वयसः कस्मिन् भागे वातः स्वभावतः वर्धते?",
          o: ["Budhapa (vriddhavastha)|बुढ़ापा (वृद्धावस्था)|वार्धक्ये", "Bachpan|बचपन|बाल्ये", "Yuvavastha (madhya umar)|युवावस्था (मध्य उम्र)|मध्यवयसि", "Garbhavastha|गर्भावस्था|गर्भे"],
          w: "Bachpan: Kapha, madhya umar: Pitta, budhapa: Vata. Isliye bujurgon mein jodon ka dard, kabz, neend kam (Vata) aam hai.|बचपन: कफ, मध्य उम्र: पित्त, बुढ़ापा: वात। इसलिए बुज़ुर्गों में जोड़ों का दर्द, कब्ज़, नींद कम (वात) आम है।",
          sl: "वयोऽहोरात्रिभुक्तानां तेऽन्तमध्यादिगाः क्रमात्॥",
          src: "Ashtanga Hridaya Su. 1/8"
        },
        {
          q: "Patla sharir, rookhi tvacha, jodon mein katak, jaldi-jaldi bolna, kam neend: kaunsi prakriti?|पतला शरीर, रूखी त्वचा, जोड़ों में कटक, जल्दी-जल्दी बोलना, कम नींद: कौन सी प्रकृति?|कृशं शरीरं रूक्षा त्वक् सन्धिशब्दः शीघ्रभाषणम् अल्पनिद्रा: का प्रकृतिः?",
          o: ["Vata prakriti|वात प्रकृति|वातप्रकृतिः", "Pitta prakriti|पित्त प्रकृति|पित्तप्रकृतिः", "Kapha prakriti|कफ प्रकृति|कफप्रकृतिः", "Sama prakriti|सम प्रकृति|समप्रकृतिः"],
          w: "Yeh sab Vata ke rooksha, laghu, chala guna ke lakshan hain. Charak ke anusaar Vata prakriti mein bal, dhan aur ayu kam hone ki sambhavna hoti hai.|ये सब वात के रूक्ष, लघु, चल गुण के लक्षण हैं। चरक के अनुसार वात प्रकृति में बल, धन और आयु कम होने की संभावना होती है।",
          src: "Ch. Vi. 8/98"
        },
        {
          q: "Jaldi safed baal ya ganjapan, garmi sahan na hona, tez bhookh, teekhi buddhi, til-masse: kaunsi prakriti?|जल्दी सफ़ेद बाल या गंजापन, गर्मी सहन न होना, तेज़ भूख, तीखी बुद्धि, तिल-मस्से: कौन सी प्रकृति?|अकालपलितं खालित्यम् उष्णासहिष्णुता तीक्ष्णक्षुत् तीक्ष्णबुद्धिः: का प्रकृतिः?",
          o: ["Pitta prakriti|पित्त प्रकृति|पित्तप्रकृतिः", "Vata prakriti|वात प्रकृति|वातप्रकृतिः", "Kapha prakriti|कफ प्रकृति|कफप्रकृतिः", "Vata-Kapha prakriti|वात-कफ प्रकृति|वातकफप्रकृतिः"],
          w: "Pitta ke ushna aur tikshna guna se garmi asahya, tez bhookh, tez buddhi aur baalon ka jaldi girna-pakna hota hai.|पित्त के उष्ण और तीक्ष्ण गुण से गर्मी असह्य, तेज़ भूख, तेज़ बुद्धि और बालों का जल्दी गिरना-पकना होता है।",
          src: "Ch. Vi. 8/97"
        },
        {
          q: "Bhari sthir sharir, chikni tvacha, dheemi baat, gehri neend, achhi smriti, lambi ayu: kaunsi prakriti?|भारी स्थिर शरीर, चिकनी त्वचा, धीमी बात, गहरी नींद, अच्छी स्मृति, लंबी आयु: कौन सी प्रकृति?|गुरु स्थिरं शरीरं स्निग्धा त्वक् मन्दभाषणं गाढनिद्रा दृढस्मृतिः दीर्घायुः: का प्रकृतिः?",
          o: ["Kapha prakriti|कफ प्रकृति|कफप्रकृतिः", "Pitta prakriti|पित्त प्रकृति|पित्तप्रकृतिः", "Vata prakriti|वात प्रकृति|वातप्रकृतिः", "Vata-Pitta prakriti|वात-पित्त प्रकृति|वातपित्तप्रकृतिः"],
          w: "Kapha ke guru, sthira, snigdha guna se yeh lakshan aate hain. Charak Kapha prakriti ko balwan, dhanwan aur dirghayu batate hain.|कफ के गुरु, स्थिर, स्निग्ध गुण से ये लक्षण आते हैं। चरक कफ प्रकृति को बलवान, धनवान और दीर्घायु बताते हैं।",
          src: "Ch. Vi. 8/96"
        },
        {
          q: "Charak ke anusaar sabse swasth prakriti kaunsi hai?|चरक के अनुसार सबसे स्वस्थ प्रकृति कौन सी है?|चरकमते श्रेष्ठा प्रकृतिः का?",
          o: ["Sama (samadhatu) prakriti|सम (समधातु) प्रकृति|समधातुप्रकृतिः", "Kapha prakriti|कफ प्रकृति|कफप्रकृतिः", "Pitta prakriti|पित्त प्रकृति|पित्तप्रकृतिः", "Vata-Kapha prakriti|वात-कफ प्रकृति|वातकफप्रकृतिः"],
          w: "Jin mein teeno dosh sam hain ve 'anatura' (rog-rahit) rehte hain; baaki (vatala, pittala, shleshmala) ko apni prakriti ke hisaab se bachav chahiye.|जिनमें तीनों दोष सम हैं वे 'अनातुर' (रोग-रहित) रहते हैं; बाकी (वातल, पित्तल, श्लेष्मल) को अपनी प्रकृति के हिसाब से बचाव चाहिए।",
          sl: "समपित्तानिलकफाः केचिद्गर्भादि मानवाः। दृश्यन्ते वातलाः केचित्पित्तलाः श्लेष्मलास्तथा॥ तेषामनातुराः पूर्वे वातलाद्याः सदातुराः।",
          src: "Ch. Su. 7/39-40"
        }
      ]
    },
    {
      id: "ahara",
      name: "Ahara, Agni aur Rasa|आहार, अग्नि और रस|आहाराग्निरसाः",
      items: [
        {
          q: "Kaunse teen rasa Vata ko shant karte hain?|कौन से तीन रस वात को शांत करते हैं?|के त्रयः रसाः वातं शमयन्ति?",
          o: ["Madhura, Amla, Lavana|मधुर, अम्ल, लवण|मधुराम्ललवणाः", "Katu, Tikta, Kashaya|कटु, तिक्त, कषाय|कटुतिक्तकषायाः", "Madhura, Tikta, Kashaya|मधुर, तिक्त, कषाय|मधुरतिक्तकषायाः", "Katu, Amla, Lavana|कटु, अम्ल, लवण|कट्वम्ललवणाः"],
          w: "Vata: madhura-amla-lavana se shant. Pitta: madhura-tikta-kashaya se. Kapha: katu-tikta-kashaya se. Yeh ek shloka yaad karo to aadhi aahar-salah ho gayi.|वात: मधुर-अम्ल-लवण से शांत। पित्त: मधुर-तिक्त-कषाय से। कफ: कटु-तिक्त-कषाय से। यह एक श्लोक याद करो तो आधी आहार-सलाह हो गई।",
          sl: "स्वाद्वम्ललवणा वायुं कषायस्वादुतिक्तकाः। जयन्ति पित्तं श्लेष्माणं कषायकटुतिक्तकाः॥",
          src: "Ch. Su. 1/66"
        },
        {
          q: "Pitta ko shant karne wale teen rasa?|पित्त को शांत करने वाले तीन रस?|पित्तशामकाः त्रयः रसाः के?",
          o: ["Madhura, Tikta, Kashaya|मधुर, तिक्त, कषाय|मधुरतिक्तकषायाः", "Madhura, Amla, Lavana|मधुर, अम्ल, लवण|मधुराम्ललवणाः", "Katu, Tikta, Kashaya|कटु, तिक्त, कषाय|कटुतिक्तकषायाः", "Amla, Lavana, Katu|अम्ल, लवण, कटु|अम्ललवणकटवः"],
          w: "Pitta ushna hai; madhura (ghee, doodh), tikta (karela, neem, giloy) aur kashaya (anaar, amla) usse thanda karte hain. Amla-lavana-katu Pitta badhate hain.|पित्त उष्ण है; मधुर (घी, दूध), तिक्त (करेला, नीम, गिलोय) और कषाय (अनार, आंवला) उसे ठंडा करते हैं। अम्ल-लवण-कटु पित्त बढ़ाते हैं।",
          sl: "स्वाद्वम्ललवणा वायुं कषायस्वादुतिक्तकाः। जयन्ति पित्तं श्लेष्माणं कषायकटुतिक्तकाः॥",
          src: "Ch. Su. 1/66"
        },
        {
          q: "Katu, Tikta, Kashaya rasa ka vipaka (pachne ke baad ka asar) kya hota hai?|कटु, तिक्त, कषाय रस का विपाक (पचने के बाद का असर) क्या होता है?|कटुतिक्तकषायाणां विपाकः कः?",
          o: ["Katu vipaka|कटु विपाक|कटुविपाकः", "Madhura vipaka|मधुर विपाक|मधुरविपाकः", "Amla vipaka|अम्ल विपाक|अम्लविपाकः", "Lavana vipaka|लवण विपाक|लवणविपाकः"],
          w: "Vipaka teen hain: Madhura (madhura+lavana se), Amla (amla se), Katu (katu+tikta+kashaya se). Lavana vipaka jaisa kuch nahi hota.|विपाक तीन हैं: मधुर (मधुर+लवण से), अम्ल (अम्ल से), कटु (कटु+तिक्त+कषाय से)। लवण विपाक जैसा कुछ नहीं होता।",
          sl: "कटुतिक्तकषायाणां विपाकः प्रायशः कटुः। अम्लोऽम्लं पच्यते स्वादुर्मधुरं लवणस्तथा॥",
          src: "Ch. Su. 26/58"
        },
        {
          q: "Kabhi bhookh tez, kabhi bilkul nahi; gas aur kabz rehti hai. Kaunsi agni?|कभी भूख तेज़, कभी बिल्कुल नहीं; गैस और कब्ज़ रहती है। कौन सी अग्नि?|क्वचित् तीक्ष्णा क्षुत् क्वचित् नास्ति, आध्मानं विबन्धश्च: कोऽग्निः?",
          o: ["Vishamagni (Vata)|विषमाग्नि (वात)|विषमाग्निः", "Tikshnagni (Pitta)|तीक्ष्णाग्नि (पित्त)|तीक्ष्णाग्निः", "Mandagni (Kapha)|मंदाग्नि (कफ)|मन्दाग्निः", "Samagni|समाग्नि|समाग्निः"],
          w: "Anishchit (kabhi-kabhi) = Vishama = Vata. Tez aur jalan = Tikshna = Pitta. Dheemi aur bhaaripan = Manda = Kapha. Samagni swasth hai.|अनिश्चित (कभी-कभी) = विषम = वात। तेज़ और जलन = तीक्ष्ण = पित्त। धीमी और भारीपन = मंद = कफ। समाग्नि स्वस्थ है।",
          src: "Ch. Vi. 6/12"
        },
        {
          q: "Khane ke baad bhaaripan, aalas, der se pachna, bhookh kam: kaunsi agni?|खाने के बाद भारीपन, आलस, देर से पचना, भूख कम: कौन सी अग्नि?|भोजनोत्तरं गौरवम् आलस्यं चिरपाकः अल्पक्षुत्: कोऽग्निः?",
          o: ["Mandagni (Kapha)|मंदाग्नि (कफ)|मन्दाग्निः", "Tikshnagni (Pitta)|तीक्ष्णाग्नि (पित्त)|तीक्ष्णाग्निः", "Vishamagni (Vata)|विषमाग्नि (वात)|विषमाग्निः", "Samagni|समाग्नि|समाग्निः"],
          w: "Mandagni mein pehle langhana (halka/kam khana), garam paani, sonth jaise deepan-pachan. Bhari aahar dena galti hai.|मंदाग्नि में पहले लंघन (हल्का/कम खाना), गर्म पानी, सोंठ जैसे दीपन-पाचन। भारी आहार देना गलती है।",
          src: "Ch. Vi. 6/12"
        },
        {
          q: "Ama (apakva aahar-rasa) ho to pehli chikitsa kya hai?|आम (अपक्व आहार-रस) हो तो पहली चिकित्सा क्या है?|आमे सति प्रथमा चिकित्सा का?",
          o: ["Langhana aur Pachana (halka bhojan + sonth jaise dravya)|लंघन और पाचन (हल्का भोजन + सोंठ जैसे द्रव्य)|लङ्घनं पाचनं च", "Brimhana (poshak bhari aahar)|बृंहण (पोषक भारी आहार)|बृंहणम्", "Turant snehapana (ghee peena)|तुरंत स्नेहपान (घी पीना)|सद्यः स्नेहपानम्", "Rasayana sevan|रसायन सेवन|रसायनसेवनम्"],
          w: "Ama ki avastha mein ghee, rasayana ya bhari aahar ama ko aur badhate hain. Pehle agni jagao, ama pachao, phir poshan do.|आम की अवस्था में घी, रसायन या भारी आहार आम को और बढ़ाते हैं। पहले अग्नि जगाओ, आम पचाओ, फिर पोषण दो।",
          src: "Ch. Su. 22; Ch. Chi. 15"
        },
        {
          q: "Charak ke anusaar aahar ki matra kis par nirbhar hai?|चरक के अनुसार आहार की मात्रा किस पर निर्भर है?|चरकमते आहारमात्रा कस्य अपेक्षिणी?",
          o: ["Agni bala (pachan shakti)|अग्निबल (पाचन शक्ति)|अग्निबलम्", "Umar|उम्र|वयः", "Mausam|मौसम|ऋतुः", "Sharir ka vajan|शरीर का वज़न|शरीरभारः"],
          w: "Jitna aapki agni pacha sake, utni matra sahi. Isliye ek hi diet sab par lagu nahi hoti.|जितना आपकी अग्नि पचा सके, उतनी मात्रा सही। इसलिए एक ही डाइट सब पर लागू नहीं होती।",
          sl: "मात्राशी स्यात्। आहारमात्रा पुनरग्निबलापेक्षिणी॥",
          src: "Ch. Su. 5/3"
        },
        {
          q: "Charak ke anusaar inme se kaunsa sanyog 'viruddha ahara' hai?|चरक के अनुसार इनमें से कौन सा संयोग 'विरुद्ध आहार' है?|एषु किं विरुद्धाहारम्?",
          o: ["Doodh ke saath machhli|दूध के साथ मछली|क्षीरेण मत्स्याः", "Chawal aur moong daal (khichdi)|चावल और मूंग दाल (खिचड़ी)|शालिमुद्गौ", "Takra aur sendha namak|तक्र और सेंधा नमक|तक्रं सैन्धवं च", "Doodh aur chawal (kheer)|दूध और चावल (खीर)|क्षीरं शालिश्च"],
          w: "Doodh-machhli Charak ka prasiddh viruddha ahara hai (tvacha rog, rakta dushti). Shahad aur ghee barabar matra mein bhi viruddha hai.|दूध-मछली चरक का प्रसिद्ध विरुद्ध आहार है (त्वचा रोग, रक्त दुष्टि)। शहद और घी बराबर मात्रा में भी विरुद्ध है।",
          src: "Ch. Su. 26/82-84"
        }
      ]
    },
    {
      id: "swastha",
      name: "Dinacharya, Ritucharya, Vega|दिनचर्या, ऋतुचर्या, वेग|दिनचर्या ऋतुचर्या वेगाश्च",
      items: [
        {
          q: "Charak ke anusaar kitne prakritik vegon ko rokna nahi chahiye?|चरक के अनुसार कितने प्राकृतिक वेगों को रोकना नहीं चाहिए?|कति अधारणीयाः वेगाः?",
          o: ["13|13|त्रयोदश", "10|10|दश", "18|18|अष्टादश", "8|8|अष्टौ"],
          w: "Mutra, purisha, shukra, apana vayu, chhardi, chheenk, dakar, jamhai, bhookh, pyaas, aansu, neend, shram ki saans = 13. Kabz aur sir-dard ke kai case inhe rokne se aate hain.|मूत्र, पुरीष, शुक्र, अपान वायु, छर्दि, छींक, डकार, जम्हाई, भूख, प्यास, आंसू, नींद, श्रम की सांस = 13। कब्ज़ और सिरदर्द के कई केस इन्हें रोकने से आते हैं।",
          sl: "न वेगान् धारयेद्धीमाञ्जातान् मूत्रपुरीषयोः। न रेतसो न वातस्य न च्छर्द्याः क्षवथोर्न च॥ नोद्गारस्य न जृम्भाया न वेगान् क्षुत्पिपासयोः। न बाष्पस्य न निद्राया निःश्वासस्य श्रमेण च॥",
          src: "Ch. Su. 7/3-4"
        },
        {
          q: "Kaunse vegon ko ROKNA chahiye (dharaniya vega)?|किन वेगों को रोकना चाहिए (धारणीय वेग)?|के वेगाः धारणीयाः?",
          o: ["Lobh, shok, bhay, krodh, ahankar jaise mansik veg|लोभ, शोक, भय, क्रोध, अहंकार जैसे मानसिक वेग|लोभशोकभयक्रोधमानवेगाः", "Chheenk aur jamhai|छींक और जम्हाई|क्षवथुजृम्भे", "Mal-mutra|मल-मूत्र|मलमूत्रे", "Bhookh aur pyaas|भूख और प्यास|क्षुत्पिपासे"],
          w: "Sharir ke veg mat roko, mann ke bure veg roko. Yahi Sattvavajaya (mann ki chikitsa) ki shuruaat hai.|शरीर के वेग मत रोको, मन के बुरे वेग रोको। यही सत्त्वावजय (मन की चिकित्सा) की शुरुआत है।",
          sl: "लोभशोकभयक्रोधमानवेगान् विधारयेत्। नैर्लज्ज्येर्ष्यातिरागाणामभिध्यायाश्च बुद्धिमान्॥",
          src: "Ch. Su. 7/27"
        },
        {
          q: "Vasant ritu mein kaunsa dosha prakupit hota hai aur kaunsa shodhan uchit hai?|वसंत ऋतु में कौन सा दोष प्रकुपित होता है और कौन सा शोधन उचित है?|वसन्ते कः दोषः प्रकुप्यति, किं शोधनं च?",
          o: ["Kapha: Vamana|कफ: वमन|कफः, वमनम्", "Pitta: Virechana|पित्त: विरेचन|पित्तम्, विरेचनम्", "Vata: Basti|वात: बस्ति|वातः, बस्तिः", "Kapha: Basti|कफ: बस्ति|कफः, बस्तिः"],
          w: "Sardi mein jama Kapha Vasant ki dhoop mein pighalta hai, isliye Vasant mein khansi-zukam-allergy. Kapha ka shodhan Vamana.|सर्दी में जमा कफ वसंत की धूप में पिघलता है, इसलिए वसंत में खांसी-जुकाम-एलर्जी। कफ का शोधन वमन।",
          src: "Ch. Su. 6/22-23"
        },
        {
          q: "Sharad ritu (Ashwin-Kartik) mein kaunsa dosha prakupit hota hai?|शरद ऋतु (आश्विन-कार्तिक) में कौन सा दोष प्रकुपित होता है?|शरदि कः दोषः प्रकुप्यति?",
          o: ["Pitta|पित्त|पित्तम्", "Vata|वात|वातः", "Kapha|कफ|कफः", "Teeno sam rehte hain|तीनों सम रहते हैं|त्रयः समाः"],
          w: "Varsha mein jama Pitta Sharad ki tez dhoop mein bhadakta hai. Upay: tikta ghrita, Virechana, thanda-meetha-kadva aahar.|वर्षा में जमा पित्त शरद की तेज़ धूप में भड़कता है। उपाय: तिक्त घृत, विरेचन, ठंडा-मीठा-कड़वा आहार।",
          src: "Ch. Su. 6/41-44"
        },
        {
          q: "Varsha ritu mein kaunsa dosha prakupit hota hai aur mukhya upay?|वर्षा ऋतु में कौन सा दोष प्रकुपित होता है और मुख्य उपाय?|वर्षासु कः दोषः प्रकुप्यति, मुख्योपायः कः?",
          o: ["Vata: Basti, garam-halka aahar|वात: बस्ति, गर्म-हल्का आहार|वातः, बस्तिः", "Kapha: Vamana|कफ: वमन|कफः, वमनम्", "Pitta: Virechana|पित्त: विरेचन|पित्तम्, विरेचनम्", "Koi dosha nahi: kuch nahi|कोई दोष नहीं: कुछ नहीं|न कोऽपि"],
          w: "Varsha mein Vata prakupit aur agni kamzor hoti hai. Isliye halka garam bhojan, purana anaaj, aur Basti shreshth.|वर्षा में वात प्रकुपित और अग्नि कमज़ोर होती है। इसलिए हल्का गर्म भोजन, पुराना अनाज, और बस्ति श्रेष्ठ।",
          src: "Ch. Su. 6/33-36"
        },
        {
          q: "Charak ke anusaar din mein sona kis ritu mein uchit hai?|चरक के अनुसार दिन में सोना किस ऋतु में उचित है?|दिवास्वप्नः कस्मिन् ऋतौ प्रशस्तः?",
          o: ["Grishma (garmi)|ग्रीष्म (गर्मी)|ग्रीष्मे", "Hemanta|हेमंत|हेमन्ते", "Vasanta|वसंत|वसन्ते", "Varsha|वर्षा|वर्षासु"],
          w: "Garmi mein raatein chhoti, sharir rookha aur Vata badhta hai, isliye din ki neend theek hai. Baaki ritu mein din ki neend Kapha badhati hai.|गर्मी में रातें छोटी, शरीर रूखा और वात बढ़ता है, इसलिए दिन की नींद ठीक है। बाकी ऋतु में दिन की नींद कफ बढ़ाती है।",
          sl: "ग्रीष्मे त्वादानरूक्षाणां वर्धमाने च मारुते। रात्रीणां चातिसंक्षेपाद्दिवास्वप्नः प्रशस्यते॥",
          src: "Ch. Su. 21/42"
        },
        {
          q: "Charak ke anusaar sukh-dukh, bal-nirbalata, gyan-agyan aur jeevan kis par adharit hain?|चरक के अनुसार सुख-दुःख, बल-निर्बलता, ज्ञान-अज्ञान और जीवन किस पर आधारित हैं?|सुखदुःखबलाबलज्ञानाज्ञानजीवितानि कस्य आयत्तानि?",
          o: ["Nidra (neend)|निद्रा (नींद)|निद्रायाः", "Ahara|आहार|आहारस्य", "Vyayama|व्यायाम|व्यायामस्य", "Prarabdha|प्रारब्ध|प्रारब्धस्य"],
          w: "Neend theek kiye bina koi chikitsa poori nahi. Har rogi se pehla sawaal: neend kaisi hai?|नींद ठीक किए बिना कोई चिकित्सा पूरी नहीं। हर रोगी से पहला सवाल: नींद कैसी है?",
          sl: "निद्रायत्तं सुखं दुःखं पुष्टिः कार्श्यं बलाबलम्। वृषता क्लीबता ज्ञानमज्ञानं जीवितं न च॥",
          src: "Ch. Su. 21/36"
        },
        {
          q: "Motapa (sthaulya) aur patlapan (karshya) mein Charak kise behtar kehte hain?|मोटापा (स्थौल्य) और पतलापन (कार्श्य) में चरक किसे बेहतर कहते हैं?|स्थौल्यकार्श्ययोः किं वरम्?",
          o: ["Patlapan behtar; motapa zyada kasht deta hai|पतलापन बेहतर; मोटापा ज़्यादा कष्ट देता है|कार्श्यं वरम्", "Motapa behtar|मोटापा बेहतर|स्थौल्यं वरम्", "Dono barabar|दोनों बराबर|उभे समे", "Dono asadhya|दोनों असाध्य|उभे असाध्ये"],
          w: "Dono rog hain, par bimari aaye to sthula vyakti ko zyada peeda hoti hai. Motape ki chikitsa: guru-apatarpana (bhari par kam poshak aahar), vyayama, jaagran.|दोनों रोग हैं, पर बीमारी आए तो स्थूल व्यक्ति को ज़्यादा पीड़ा होती है। मोटापे की चिकित्सा: गुरु-अपतर्पण (भारी पर कम पोषक आहार), व्यायाम, जागरण।",
          sl: "स्थौल्यकार्श्ये वरं कार्श्यं समोपकरणौ हि तौ। यद्युभौ व्याधिरागच्छेत्स्थूलमेवातिपीडयेत्॥",
          src: "Ch. Su. 21/18"
        },
        {
          q: "Vyayama kitni shakti tak karna chahiye (shastra ke anusaar)?|व्यायाम कितनी शक्ति तक करना चाहिए (शास्त्र के अनुसार)?|व्यायामः कियत्या शक्त्या कार्यः?",
          o: ["Ardha shakti (aadhi taakat, maathe-bagal mein paseena aane tak)|अर्धशक्ति (आधी ताकत, माथे-बगल में पसीना आने तक)|अर्धशक्त्या", "Poori thakaan tak|पूरी थकान तक|पूर्णश्रमपर्यन्तम्", "Sirf 5 minute|केवल 5 मिनट|पञ्चक्षणमात्रम्", "Jitna mann kare|जितना मन करे|यथेच्छम्"],
          w: "Ardha shakti vyayama balwan aur snigdha bhojan karne wale ke liye, khaaskar sardi-vasant mein. Garmi mein aur kamzor vyakti mein kam.|अर्धशक्ति व्यायाम बलवान और स्निग्ध भोजन करने वाले के लिए, खासकर सर्दी-वसंत में। गर्मी में और कमज़ोर व्यक्ति में कम।",
          sl: "अर्धशक्त्या निषेव्यस्तु बलिभिः स्निग्धभोजिभिः।",
          src: "Ashtanga Hridaya Su. 2/11; Ch. Su. 7/31-35"
        }
      ]
    },
    {
      id: "chikitsa",
      name: "Pariksha aur Chikitsa|परीक्षा और चिकित्सा|परीक्षा चिकित्सा च",
      items: [
        {
          q: "Chikitsa ke chaar paad (chatushpada) kaunse hain?|चिकित्सा के चार पाद (चतुष्पाद) कौन से हैं?|चिकित्सायाः चत्वारः पादाः के?",
          o: ["Vaidya, Dravya (dawa), Paricharak, Rogi|वैद्य, द्रव्य (दवा), परिचारक, रोगी|भिषक् द्रव्याणि उपस्थाता रोगी", "Vata, Pitta, Kapha, Mala|वात, पित्त, कफ, मल|वातपित्तकफमलाः", "Nidana, Purvarupa, Rupa, Samprapti|निदान, पूर्वरूप, रूप, सम्प्राप्ति|निदानपूर्वरूपरूपसम्प्राप्तयः", "Ahara, Vihara, Aushadha, Mantra|आहार, विहार, औषध, मंत्र|आहारविहारौषधमन्त्राः"],
          w: "Har paad ke 4 guna = 16 guna. Rogi ka sahyog aur paricharak (ghar wale) bhi utne hi zaroori hain jitni dawa.|हर पाद के 4 गुण = 16 गुण। रोगी का सहयोग और परिचारक (घर वाले) भी उतने ही ज़रूरी हैं जितनी दवा।",
          sl: "भिषग्द्रव्याण्युपस्थाता रोगी पादचतुष्टयम्। गुणवत् कारणं ज्ञेयं विकारव्युपशान्तये॥",
          src: "Ch. Su. 9/3"
        },
        {
          q: "Mantra, homa, vrat, mani-dharana, prayashchitta kis chikitsa mein aate hain?|मंत्र, होम, व्रत, मणि-धारण, प्रायश्चित्त किस चिकित्सा में आते हैं?|मन्त्रहोमनियममणिधारणप्रायश्चित्तानि कस्यां चिकित्सायाम्?",
          o: ["Daivavyapashraya|दैवव्यपाश्रय|दैवव्यपाश्रये", "Yuktivyapashraya|युक्तिव्यपाश्रय|युक्तिव्यपाश्रये", "Sattvavajaya|सत्त्वावजय|सत्त्वावजये", "Shastra karma|शस्त्र कर्म|शस्त्रकर्मणि"],
          w: "Trividha chikitsa: Daivavyapashraya (mantra, daan, puja), Yuktivyapashraya (aahar, aushadh, panchakarma), Sattvavajaya (mann ko rokna). Jyotish-Atharva ke upaya Daivavyapashraya mein aate hain.|त्रिविध चिकित्सा: दैवव्यपाश्रय (मंत्र, दान, पूजा), युक्तिव्यपाश्रय (आहार, औषध, पंचकर्म), सत्त्वावजय (मन को रोकना)। ज्योतिष-अथर्व के उपाय दैवव्यपाश्रय में आते हैं।",
          sl: "त्रिविधमौषधमिति — दैवव्यपाश्रयं युक्तिव्यपाश्रयं सत्त्वावजयश्च। तत्र दैवव्यपाश्रयं मन्त्रौषधिमणिमङ्गलबल्युपहारहोमनियमप्रायश्चित्तोपवासस्वस्त्ययनप्रणिपातगमनादि॥",
          src: "Ch. Su. 11/54"
        },
        {
          q: "Sattvavajaya chikitsa kya hai?|सत्त्वावजय चिकित्सा क्या है?|सत्त्वावजयः कः?",
          o: ["Mann ko ahitkar vishayon se rokna (gyan, dhairya, smriti, samadhi)|मन को अहितकर विषयों से रोकना (ज्ञान, धैर्य, स्मृति, समाधि)|अहितेभ्योऽर्थेभ्यो मनोनिग्रहः", "Panchakarma se shodhan|पंचकर्म से शोधन|पञ्चकर्मणा शोधनम्", "Mantra aur homa|मंत्र और होम|मन्त्रहोमौ", "Shastra karma (surgery)|शस्त्र कर्म (सर्जरी)|शस्त्रकर्म"],
          w: "Yeh Ayurveda ki counselling hai. Chinta, shok, krodh wale logon mein dawa se pehle yahi kaam karta hai.|यह आयुर्वेद की काउंसलिंग है। चिंता, शोक, क्रोध वाले लोगों में दवा से पहले यही काम करता है।",
          sl: "सत्त्वावजयः पुनरहितेभ्योऽर्थेभ्यो मनोनिग्रहः॥ मानसो ज्ञानविज्ञानधैर्यस्मृतिसमाधिभिः॥",
          src: "Ch. Su. 11/54; 1/58"
        },
        {
          q: "Charak ki 'Dashavidha Pariksha' mein inme se kya NAHI aata?|चरक की 'दशविध परीक्षा' में इनमें से क्या नहीं आता?|दशविधपरीक्षायां किं नास्ति?",
          o: ["Nadi pariksha|नाड़ी परीक्षा|नाडीपरीक्षा", "Prakriti|प्रकृति|प्रकृतिः", "Sara|सार|सारः", "Satmya|सात्म्य|सात्म्यम्"],
          w: "Dashavidha: prakriti, vikriti, sara, samhanana, pramana, satmya, sattva, ahara shakti, vyayama shakti, vaya. Nadi pariksha baad mein Sharangdhara Samhita se aayi.|दशविध: प्रकृति, विकृति, सार, संहनन, प्रमाण, सात्म्य, सत्त्व, आहार शक्ति, व्यायाम शक्ति, वय। नाड़ी परीक्षा बाद में शार्ङ्गधर संहिता से आई।",
          src: "Ch. Vi. 8/94"
        },
        {
          q: "Charak ke 6 upakramon ko kin do mool upakramon mein samet diya gaya?|चरक के 6 उपक्रमों को किन दो मूल उपक्रमों में समेट दिया गया?|षडुपक्रमाः कयोः द्वयोः अन्तर्भवन्ति?",
          o: ["Langhana aur Brimhana|लंघन और बृंहण|लङ्घनबृंहणयोः", "Snehana aur Swedana|स्नेहन और स्वेदन|स्नेहनस्वेदनयोः", "Vamana aur Virechana|वमन और विरेचन|वमनविरेचनयोः", "Rukshana aur Stambhana|रूक्षण और स्तंभन|रूक्षणस्तम्भनयोः"],
          w: "Har rogi ko ya to halka karna hai (langhana) ya poshan dena hai (brimhana). Pehle yahi tay karo.|हर रोगी को या तो हल्का करना है (लंघन) या पोषण देना है (बृंहण)। पहले यही तय करो।",
          src: "Ch. Su. 22/4"
        },
        {
          q: "Charak ke Panchakarma mein inme se kya NAHI aata?|चरक के पंचकर्म में इनमें से क्या नहीं आता?|चरकस्य पञ्चकर्मसु किं नास्ति?",
          o: ["Raktamokshana|रक्तमोक्षण|रक्तमोक्षणम्", "Vamana|वमन|वमनम्", "Anuvasana Basti|अनुवासन बस्ति|अनुवासनबस्तिः", "Nasya (shirovirechana)|नस्य (शिरोविरेचन)|नस्यम्"],
          w: "Charak: Vamana, Virechana, Niruha Basti, Anuvasana Basti, Nasya. Sushruta ne Raktamokshana joda aur Basti ko ek gina.|चरक: वमन, विरेचन, निरूह बस्ति, अनुवासन बस्ति, नस्य। सुश्रुत ने रक्तमोक्षण जोड़ा और बस्ति को एक गिना।",
          src: "Ch. Si. 1"
        },
        {
          q: "Kis karma ko 'ardha chikitsa' (aadhi chikitsa) kaha gaya hai?|किस कर्म को 'अर्ध चिकित्सा' (आधी चिकित्सा) कहा गया है?|किं कर्म चिकित्सार्धम् उच्यते?",
          o: ["Basti|बस्ति|बस्तिः", "Vamana|वमन|वमनम्", "Virechana|विरेचन|विरेचनम्", "Nasya|नस्य|नस्यम्"],
          w: "Vata sab doshon ko chalata hai aur Basti Vata ki shreshth chikitsa hai, isliye ise aadhi (kuch ke anusaar poori) chikitsa kaha.|वात सब दोषों को चलाता है और बस्ति वात की श्रेष्ठ चिकित्सा है, इसलिए इसे आधी (कुछ के अनुसार पूरी) चिकित्सा कहा।",
          sl: "तस्माच्चिकित्सार्धमिति ब्रुवन्ति सर्वां चिकित्सामपि बस्तिमेके॥",
          src: "Ch. Si. 1/39"
        },
        {
          q: "Charak ne 'vayasthapana' (umar ko sthir rakhne) mein sarvashreshth (agrya) kise kaha?|चरक ने 'वयःस्थापन' (उम्र को स्थिर रखने) में सर्वश्रेष्ठ (अग्र्य) किसे कहा?|वयःस्थापनानां श्रेष्ठं किम्?",
          o: ["Amalaki (amla)|आमलकी (आंवला)|आमलकम्", "Haritaki|हरीतकी|हरीतकी", "Ashwagandha|अश्वगंधा|अश्वगन्धा", "Guduchi|गुडूची|गुडूची"],
          w: "Amalaki vayasthapana mein shreshth, Haritaki 'pathya' (hitkar) mein shreshth. Isi liye Chyavanprash ka mool dravya amla hai.|आमलकी वयःस्थापन में श्रेष्ठ, हरीतकी 'पथ्य' (हितकर) में श्रेष्ठ। इसी लिए च्यवनप्राश का मूल द्रव्य आंवला है।",
          sl: "आमलकं वयःस्थापनानां, हरीतकी पथ्यानाम्।",
          src: "Ch. Su. 25/40"
        },
        {
          q: "Pitta ko nikalne ke liye shreshth (agrya) karma?|पित्त को निकालने के लिए श्रेष्ठ (अग्र्य) कर्म?|पित्तहराणां श्रेष्ठं कर्म किम्?",
          o: ["Virechana|विरेचन|विरेचनम्", "Vamana|वमन|वमनम्", "Basti|बस्ति|बस्तिः", "Nasya|नस्य|नस्यम्"],
          w: "Vamana = Kapha, Virechana = Pitta, Basti = Vata. Sneha mein: ghee Vata-Pitta ke liye, tel Vata-Kapha ke liye, shahad Kapha-Pitta ke liye shreshth.|वमन = कफ, विरेचन = पित्त, बस्ति = वात। स्नेह में: घी वात-पित्त के लिए, तेल वात-कफ के लिए, शहद कफ-पित्त के लिए श्रेष्ठ।",
          sl: "वमनं श्लेष्महराणां, विरेचनं पित्तहराणां, बस्तिर्वातहराणाम्।",
          src: "Ch. Su. 25/40"
        },
        {
          q: "'Yapya' rog ka kya arth hai?|'याप्य' रोग का क्या अर्थ है?|याप्यः रोगः कः?",
          o: ["Jo poora theek nahi hota, par niyamit chikitsa se kaabu mein rehta hai|जो पूरा ठीक नहीं होता, पर नियमित चिकित्सा से काबू में रहता है|यः पथ्यौषधैः यापनीयः", "Jo aasani se theek ho jaata hai|जो आसानी से ठीक हो जाता है|सुखसाध्यः", "Jo mushkil se theek hota hai|जो मुश्किल से ठीक होता है|कृच्छ्रसाध्यः", "Jiski chikitsa karni hi nahi|जिसकी चिकित्सा करनी ही नहीं|प्रत्याख्येयः"],
          w: "Sadhyata ke 4 bhed: sukhasadhya, kricchrasadhya, yapya, pratyakhyeya. Pehle sadhyata tay karo, phir hi rogi ko vada karo.|साध्यता के 4 भेद: सुखसाध्य, कृच्छ्रसाध्य, याप्य, प्रत्याख्येय। पहले साध्यता तय करो, फिर ही रोगी को वादा करो।",
          src: "Ch. Su. 10/9-20"
        },
        {
          q: "'Nidana Panchaka' mein kya aata hai?|'निदान पंचक' में क्या आता है?|निदानपञ्चके किम् अन्तर्भवति?",
          o: ["Nidana, Purvarupa, Rupa, Upashaya, Samprapti|निदान, पूर्वरूप, रूप, उपशय, सम्प्राप्ति|निदानपूर्वरूपरूपोपशयसम्प्राप्तयः", "Vamana, Virechana, Basti, Nasya, Raktamokshana|वमन, विरेचन, बस्ति, नस्य, रक्तमोक्षण|वमनादीनि", "Dosha, Dhatu, Mala, Agni, Srotas|दोष, धातु, मल, अग्नि, स्रोतस्|दोषधातुमलाग्निस्रोतांसि", "Darshana, Sparshana, Prashna, Nadi, Jihva|दर्शन, स्पर्शन, प्रश्न, नाड़ी, जिह्वा|दर्शनादीनि"],
          w: "Rog pehchanne ke paanch saadhan: karan, purva-lakshan, lakshan, kya aaram deta hai (upashaya), aur rog kaise bana (samprapti).|रोग पहचानने के पाँच साधन: कारण, पूर्व-लक्षण, लक्षण, क्या आराम देता है (उपशय), और रोग कैसे बना (सम्प्राप्ति)।",
          sl: "तस्योपलब्धिर्निदानपूर्वरूपलिङ्गोपशयसम्प्राप्तितः॥",
          src: "Ch. Ni. 1/6"
        }
      ]
    },
    {
      id: "rog",
      name: "Pramukh Rog aur Rasayana|प्रमुख रोग और रसायन|प्रमुखरोगाः रसायनं च",
      items: [
        {
          q: "Naye bukhar (taruna jvara) mein Charak ki pehli salah kya hai?|नए बुखार (तरुण ज्वर) में चरक की पहली सलाह क्या है?|तरुणज्वरे प्रथमः उपक्रमः कः?",
          o: ["Langhana, swedana, yavagu, tikta rasa|लंघन, स्वेदन, यवागू, तिक्त रस|लङ्घनं स्वेदनं यवागूः तिक्तो रसः", "Turant ghee aur doodh|तुरंत घी और दूध|सद्यः घृतं क्षीरं च", "Bhari poshak aahar|भारी पोषक आहार|गुरु बृंहणम्", "Thande paani se snan aur din mein sona|ठंडे पानी से स्नान और दिन में सोना|शीतस्नानं दिवास्वप्नश्च"],
          w: "Naye jvara mein ama hota hai, isliye pehle halka karna. Ghee-doodh naye jvara mein nahi, purane jvara mein. Teen din se zyada bukhar ho to jaanch (dengue/malaria) zaroori.|नए ज्वर में आम होता है, इसलिए पहले हल्का करना। घी-दूध नए ज्वर में नहीं, पुराने ज्वर में। तीन दिन से ज़्यादा बुखार हो तो जाँच (डेंगू/मलेरिया) ज़रूरी।",
          sl: "लङ्घनं स्वेदनं कालो यवाग्वस्तिक्तको रसः। पाचनान्यविपक्वानां दोषाणां तरुणे ज्वरे॥",
          src: "Ch. Chi. 3/142"
        },
        {
          q: "Jvara mein pyaas aur jalan ke liye 'Shadanga Paniya' ke dravya kaunse hain?|ज्वर में प्यास और जलन के लिए 'षडंग पानीय' के द्रव्य कौन से हैं?|षडङ्गपानीयस्य द्रव्याणि कानि?",
          o: ["Musta, Parpataka, Ushira, Chandana, Sugandhabala, Sonth|मुस्ता, पर्पटक, उशीर, चंदन, सुगंधबाला, सोंठ|मुस्तपर्पटकोशीरचन्दनोदीच्यनागराणि", "Haritaki, Bibhitaki, Amalaki|हरीतकी, बिभीतकी, आमलकी|त्रिफला", "Sonth, Maricha, Pippali|सोंठ, मरिच, पिप्पली|त्रिकटु", "Dashamoola ke das dravya|दशमूल के दस द्रव्य|दशमूलम्"],
          w: "In chhah ko paani mein ubaal kar thanda karke thoda-thoda pilate hain. Pyaas bhi bujhti hai aur ama bhi pachta hai.|इन छह को पानी में उबाल कर ठंडा करके थोड़ा-थोड़ा पिलाते हैं। प्यास भी बुझती है और आम भी पचता है।",
          sl: "मुस्तपर्पटकोशीरचन्दनोदीच्यनागरैः। शृतशीतं जलं दद्यात् पिपासाज्वरशान्तये॥",
          src: "Ch. Chi. 3/145"
        },
        {
          q: "Grahani rog (IBS jaisa) mein Charak kis aahar ko shreshth kehte hain?|ग्रहणी रोग (IBS जैसा) में चरक किस आहार को श्रेष्ठ कहते हैं?|ग्रहणीरोगे श्रेष्ठः आहारः कः?",
          o: ["Takra (chhachh)|तक्र (छाछ)|तक्रम्", "Doodh|दूध|क्षीरम्", "Dahi|दही|दधि", "Ghee-chawal|घी-चावल|घृतशाल्योदनम्"],
          w: "Takra halka, deepan aur sangrahi (mal baandhne wala) hai, isliye Grahani mein sarvottam. Dahi bhari aur abhishyandi hai, takra nahi.|तक्र हल्का, दीपन और संग्राही (मल बांधने वाला) है, इसलिए ग्रहणी में सर्वोत्तम। दही भारी और अभिष्यंदी है, तक्र नहीं।",
          src: "Ch. Chi. 15/117-120"
        },
        {
          q: "Pandu rog (anemia jaisa) ki pehchaan kya hai?|पांडु रोग (एनीमिया जैसा) की पहचान क्या है?|पाण्डुरोगस्य लक्षणं किम्?",
          o: ["Tvacha, aankh ki palak, nakhun safed-peele; thakaan, saans phoolna|त्वचा, आंख की पलक, नाखून सफ़ेद-पीले; थकान, सांस फूलना|त्वङ्नेत्रनखपाण्डुता श्रमः श्वासश्च", "Aankh ka safed hissa peela, peshab gehra peela|आंख का सफ़ेद हिस्सा पीला, पेशाब गहरा पीला|हारिद्रनेत्रमूत्रता", "Khansi aur safed balgam|खांसी और सफ़ेद बलगम|कासः श्वेतकफश्च", "Jodon mein sujan aur laali|जोड़ों में सूजन और लाली|सन्धिशोथः"],
          w: "Pandu = peelapan-safedi (khoon ki kami). Kamala = aankh aur peshab peele (jaundice). Pandu ka rogi pitta-vardhak aahar kare to Kamala ho sakta hai.|पांडु = पीलापन-सफ़ेदी (खून की कमी)। कामला = आंख और पेशाब पीले (जॉन्डिस)। पांडु का रोगी पित्त-वर्धक आहार करे तो कामला हो सकता है।",
          src: "Ch. Chi. 16"
        },
        {
          q: "Charak ke anusaar Prameha ke kitne prakar hain?|चरक के अनुसार प्रमेह के कितने प्रकार हैं?|प्रमेहाः कति?",
          o: ["20 (Kapha 10, Pitta 6, Vata 4)|20 (कफ 10, पित्त 6, वात 4)|विंशतिः", "18|18|अष्टादश", "8|8|अष्टौ", "13|13|त्रयोदश"],
          w: "Prameha 20 hain. Madhumeha (diabetes jaisa) Vataja prameha ka ek prakar hai.|प्रमेह 20 हैं। मधुमेह (डायबिटीज़ जैसा) वातज प्रमेह का एक प्रकार है।",
          src: "Ch. Ni. 4"
        },
        {
          q: "Charak ke anusaar Prameha ki sadhyata kaise hai?|चरक के अनुसार प्रमेह की साध्यता कैसी है?|प्रमेहाणां साध्यता कथम्?",
          o: ["Kaphaja sadhya, Pittaja yapya, Vataja asadhya|कफज साध्य, पित्तज याप्य, वातज असाध्य|कफजाः साध्याः पित्तजा याप्या वातजा असाध्याः", "Vataja sadhya, Pittaja yapya, Kaphaja asadhya|वातज साध्य, पित्तज याप्य, कफज असाध्य|वातजाः साध्याः", "Sab sadhya|सब साध्य|सर्वे साध्याः", "Pittaja sadhya, Kaphaja yapya, Vataja asadhya|पित्तज साध्य, कफज याप्य, वातज असाध्य|पित्तजाः साध्याः"],
          w: "Isliye shuruaat mein (Kapha avastha) pakda gaya prameha sabse achha sudharta hai. Madhumeha (Vataja) mein lambi, niyamit chikitsa aur doctor ki dawa zaroori.|इसलिए शुरुआत में (कफ अवस्था) पकड़ा गया प्रमेह सबसे अच्छा सुधरता है। मधुमेह (वातज) में लंबी, नियमित चिकित्सा और डॉक्टर की दवा ज़रूरी।",
          src: "Ch. Ni. 4/7"
        },
        {
          q: "Nanatmaja vikara (ek hi dosha se hone wale rog) ki sankhya?|नानात्मज विकार (एक ही दोष से होने वाले रोग) की संख्या?|नानात्मजविकाराणां सङ्ख्या?",
          o: ["Vata 80, Pitta 40, Kapha 20|वात 80, पित्त 40, कफ 20|वातस्य अशीतिः, पित्तस्य चत्वारिंशत्, कफस्य विंशतिः", "Vata 40, Pitta 20, Kapha 80|वात 40, पित्त 20, कफ 80|वातस्य चत्वारिंशत्", "Vata 20, Pitta 40, Kapha 80|वात 20, पित्त 40, कफ 80|वातस्य विंशतिः", "Teeno 40-40|तीनों 40-40|सर्वे चत्वारिंशत्"],
          w: "Sabse zyada rog Vata ke hain, isliye Vata ko samajhna sabse zaroori 20% gyan hai.|सबसे ज़्यादा रोग वात के हैं, इसलिए वात को समझना सबसे ज़रूरी 20% ज्ञान है।",
          sl: "अशीतिर्वातविकाराश्चत्वारिंशत्पित्तविकारा विंशतिः श्लेष्मविकाराः॥",
          src: "Ch. Su. 20/11"
        },
        {
          q: "Chyavanprash ka mool (pradhan) dravya kya hai?|च्यवनप्राश का मूल (प्रधान) द्रव्य क्या है?|च्यवनप्राशस्य प्रधानद्रव्यं किम्?",
          o: ["Amalaki (amla)|आमलकी (आंवला)|आमलकम्", "Ashwagandha|अश्वगंधा|अश्वगन्धा", "Haritaki|हरीतकी|हरीतकी", "Guduchi|गुडूची|गुडूची"],
          w: "Chyavanprash Charak Chikitsa ke pehle adhyaya (Rasayana) mein hai. Amla iska aadhaar hai, saath mein Dashamoola aadi.|च्यवनप्राश चरक चिकित्सा के पहले अध्याय (रसायन) में है। आंवला इसका आधार है, साथ में दशमूल आदि।",
          src: "Ch. Chi. 1/1/62-74"
        },
        {
          q: "Charak ke chaar Medhya Rasayana (buddhi badhane wale) kaunse hain?|चरक के चार मेध्य रसायन (बुद्धि बढ़ाने वाले) कौन से हैं?|चत्वारि मेध्यरसायनानि कानि?",
          o: ["Mandukaparni, Yashtimadhu, Guduchi, Shankhapushpi|मंडूकपर्णी, यष्टिमधु, गुडूची, शंखपुष्पी|मण्डूकपर्णी यष्टीमधु गुडूची शङ्खपुष्पी", "Ashwagandha, Shatavari, Bala, Atibala|अश्वगंधा, शतावरी, बला, अतिबला|अश्वगन्धाशतावरीबलातिबलाः", "Haritaki, Bibhitaki, Amalaki, Pippali|हरीतकी, बिभीतकी, आमलकी, पिप्पली|हरीतक्यादयः", "Sonth, Maricha, Pippali, Chitraka|सोंठ, मरिच, पिप्पली, चित्रक|शुण्ठ्यादयः"],
          w: "Mandukaparni swarasa, doodh ke saath Yashtimadhu churna, Guduchi swarasa, Shankhapushpi kalka. Vidyarthi aur smriti-kamzori ke case mein kaam aate hain.|मंडूकपर्णी स्वरस, दूध के साथ यष्टिमधु चूर्ण, गुडूची स्वरस, शंखपुष्पी कल्क। विद्यार्थी और स्मृति-कमज़ोरी के केस में काम आते हैं।",
          sl: "मण्डूकपर्ण्याः स्वरसः प्रयोज्यः क्षीरेण यष्टीमधुकस्य चूर्णम्। रसो गुडूच्यास्तु समूलपुष्प्याः कल्कः प्रयोज्यः खलु शङ्खपुष्प्याः॥",
          src: "Ch. Chi. 1/3/30"
        },
        {
          q: "Bina kisi dawa ke 'Achara Rasayana' kya hai?|बिना किसी दवा के 'आचार रसायन' क्या है?|आचाररसायनं किम्?",
          o: ["Satya bolna, krodh na karna, ahimsa, shant aur sadachari jeevan|सत्य बोलना, क्रोध न करना, अहिंसा, शांत और सदाचारी जीवन|सत्यवादित्वम् अक्रोधः अहिंसा प्रशमः", "Roz Chyavanprash lena|रोज़ च्यवनप्राश लेना|नित्यं च्यवनप्राशः", "Panchakarma karwana|पंचकर्म करवाना|पञ्चकर्म", "Sirf upvas karna|केवल उपवास करना|केवलम् उपवासः"],
          w: "Charak kehte hain sadachar khud rasayana ka phal deta hai. Mann-shanti ki salah dena bhi chikitsa hai.|चरक कहते हैं सदाचार खुद रसायन का फल देता है। मन-शांति की सलाह देना भी चिकित्सा है।",
          src: "Ch. Chi. 1/4/30-35"
        }
      ]
    }
  ],
  cases: [
    {
      id: "vata-kabz",
      title: "52 saal, gas-kabz-jodon ka dard|52 साल, गैस-कब्ज़-जोड़ों का दर्द",
      intro: "Ramesh ji (52), dukaan chalate hain. Shikayat: pet mein gas, 2-3 din mein ek baar mal (sakht), raat 2 baje neend toot jaati hai, ghutno mein dard jo sardi mein badhta hai. Khana samay par nahi, chai zyada, sookha nashta.|रमेश जी (52), दुकान चलाते हैं। शिकायत: पेट में गैस, 2-3 दिन में एक बार मल (सख़्त), रात 2 बजे नींद टूट जाती है, घुटनों में दर्द जो सर्दी में बढ़ता है। खाना समय पर नहीं, चाय ज़्यादा, सूखा नाश्ता।",
      facts: [["Umar|उम्र", "52"], ["Mal|मल", "Sakht, rookha, 2-3 din mein|सख़्त, रूखा, 2-3 दिन में"], ["Neend|नींद", "Raat 2 baje tootti|रात 2 बजे टूटती"], ["Jeebh|जीभ", "Sookhi, halki daraar|सूखी, हल्की दरार"], ["Mausam asar|मौसम असर", "Sardi mein badhta|सर्दी में बढ़ता"]],
      steps: [
        {
          q: "Pradhan dosha kaunsa lagta hai?|प्रधान दोष कौन सा लगता है?",
          o: ["Vata|वात", "Pitta|पित्त", "Kapha|कफ", "Rakta|रक्त"],
          w: "Rookha sakht mal, gas, daraar wali sookhi jeebh, raat ke antim prahar mein neend tootna, thand mein dard badhna, umar 50+: sab Vata ke rooksha-sheeta-chala guna.|रूखा सख़्त मल, गैस, दरार वाली सूखी जीभ, रात के अंतिम प्रहर में नींद टूटना, ठंड में दर्द बढ़ना, उम्र 50+: सब वात के रूक्ष-शीत-चल गुण।"
        },
        {
          q: "Agni kaisi hogi?|अग्नि कैसी होगी?",
          o: ["Vishamagni|विषमाग्नि", "Tikshnagni|तीक्ष्णाग्नि", "Mandagni|मंदाग्नि", "Samagni|समाग्नि"],
          w: "Anishchit samay par khana, gas aur kabz: Vata ki vishama agni. Pehla upay: roz ek hi samay par garam, thoda snigdha bhojan.|अनिश्चित समय पर खाना, गैस और कब्ज़: वात की विषम अग्नि। पहला उपाय: रोज़ एक ही समय पर गर्म, थोड़ा स्निग्ध भोजन।"
        },
        {
          q: "Sabse uchit pehli salah (ahara-vihara) kya hogi?|सबसे उचित पहली सलाह (आहार-विहार) क्या होगी?",
          o: ["Niyamit samay par garam, ghee yukt bhojan; til tel abhyanga; raat garam doodh ya triphala garam paani se|नियमित समय पर गर्म, घी युक्त भोजन; तिल तेल अभ्यंग; रात गर्म दूध या त्रिफला गर्म पानी से", "Upvas aur sookha salad|उपवास और सूखा सलाद", "Dahi aur thanda paani zyada|दही और ठंडा पानी ज़्यादा", "Subah-shaam tez daud aur kam neend|सुबह-शाम तेज़ दौड़ और कम नींद"],
          w: "Samanya-vishesha: Vata rooksha-sheeta hai to snigdha-ushna dena. Abhyanga Vata ki sabse saral dincharya chikitsa hai. Sookha salad aur upvas Vata ko aur badhayenge.|सामान्य-विशेष: वात रूक्ष-शीत है तो स्निग्ध-उष्ण देना। अभ्यंग वात की सबसे सरल दिनचर्या चिकित्सा है। सूखा सलाद और उपवास वात को और बढ़ाएंगे।"
        },
        {
          q: "Kis lakshan par aap turant doctor (jaanch) ke paas bhejenge?|किस लक्षण पर आप तुरंत डॉक्टर (जाँच) के पास भेजेंगे?",
          o: ["Mal mein khoon, kaala mal, ya bina karan vajan girna|मल में खून, काला मल, या बिना कारण वज़न गिरना", "Subah gas hona|सुबह गैस होना", "Sardi mein ghutno mein dard|सर्दी में घुटनों में दर्द", "Chai ki aadat|चाय की आदत"],
          w: "50 ki umar ke baad nayi kabz ke saath khoon ya vajan girna aant ke gambhir rog ka sanket ho sakta hai. Sadhya-asadhya tay karna bhi Charak ki vidhi hai.|50 की उम्र के बाद नई कब्ज़ के साथ खून या वज़न गिरना आंत के गंभीर रोग का संकेत हो सकता है। साध्य-असाध्य तय करना भी चरक की विधि है।"
        }
      ],
      guru: "Hetu (karan): anishchit bhojan, chai, sookha nashta, umar. Linga (lakshan): rooksha mal, gas, neend toot-na, thand mein dard. Aushadha: snigdha-ushna niyamit aahar, abhyanga, samay par sona. Ek hafte baad mal aur neend ka sudhaar dekhkar aage badhein. Dawa (jaise Basti) sirf yogya vaidya se.|हेतु (कारण): अनिश्चित भोजन, चाय, सूखा नाश्ता, उम्र। लिंग (लक्षण): रूक्ष मल, गैस, नींद टूटना, ठंड में दर्द। औषध: स्निग्ध-उष्ण नियमित आहार, अभ्यंग, समय पर सोना। एक हफ़्ते बाद मल और नींद का सुधार देखकर आगे बढ़ें। दवा (जैसे बस्ति) सिर्फ़ योग्य वैद्य से।",
      bolein: "“Aapka sharir rookha aur thanda ho raha hai. Roz ek samay par garam khana, thoda ghee, aur raat ko pairon-ghutno par til ke tel ki maalish shuru kariye. Ek hafte mein mal aur neend batayiye.”|“आपका शरीर रूखा और ठंडा हो रहा है। रोज़ एक समय पर गर्म खाना, थोड़ा घी, और रात को पैरों-घुटनों पर तिल के तेल की मालिश शुरू कीजिए। एक हफ़्ते में मल और नींद बताइए।”",
      savdhan: "Mal mein khoon, kaala mal, vajan girna, tez pet dard: turant doctor.|मल में खून, काला मल, वज़न गिरना, तेज़ पेट दर्द: तुरंत डॉक्टर।"
    },
    {
      id: "pitta-amla",
      title: "28 saal, acidity, chhale, gussa|28 साल, एसिडिटी, छाले, गुस्सा",
      intro: "Priya (28), software engineer. Seene mein jalan, muh mein chhale, jaldi gussa, aankhon mein jalan. Raat 1 baje tak screen, teekha-khatta khana pasand, coffee 3 baar. Takleef garmi aur Sharad mein badhti hai.|प्रिया (28), सॉफ़्टवेयर इंजीनियर। सीने में जलन, मुँह में छाले, जल्दी गुस्सा, आँखों में जलन। रात 1 बजे तक स्क्रीन, तीखा-खट्टा खाना पसंद, कॉफ़ी 3 बार। तकलीफ़ गर्मी और शरद में बढ़ती है।",
      facts: [["Umar|उम्र", "28"], ["Bhookh|भूख", "Bahut tez, bhookh mein chidchidapan|बहुत तेज़, भूख में चिड़चिड़ापन"], ["Mal|मल", "Dheela, peela|ढीला, पीला"], ["Aankhen|आँखें", "Laal, jalan|लाल, जलन"], ["Mausam|मौसम", "Garmi-Sharad mein badhta|गर्मी-शरद में बढ़ता"]],
      steps: [
        {
          q: "Pradhan dosha?|प्रधान दोष?",
          o: ["Pitta|पित्त", "Vata|वात", "Kapha|कफ", "Vata-Kapha|वात-कफ"],
          w: "Jalan, laali, tez bhookh, dheela peela mal, gussa, garmi mein badhna: Pitta ke ushna-tikshna-drava guna.|जलन, लाली, तेज़ भूख, ढीला पीला मल, गुस्सा, गर्मी में बढ़ना: पित्त के उष्ण-तीक्ष्ण-द्रव गुण।"
        },
        {
          q: "Kaunse rasa badhane chahiye?|कौन से रस बढ़ाने चाहिए?",
          o: ["Madhura, Tikta, Kashaya|मधुर, तिक्त, कषाय", "Katu, Amla, Lavana|कटु, अम्ल, लवण", "Amla, Lavana, Madhura|अम्ल, लवण, मधुर", "Katu, Tikta, Kashaya|कटु, तिक्त, कषाय"],
          w: "Pitta shamak rasa: madhura (ghee, doodh, nariyal), tikta (giloy, karela), kashaya (amla, anaar). Teekha-khatta-namkeen (katu, amla, lavana) band.|पित्त शामक रस: मधुर (घी, दूध, नारियल), तिक्त (गिलोय, करेला), कषाय (आंवला, अनार)। तीखा-खट्टा-नमकीन (कटु, अम्ल, लवण) बंद।"
        },
        {
          q: "Dincharya mein sabse zaroori badlav?|दिनचर्या में सबसे ज़रूरी बदलाव?",
          o: ["Bhookh lagne par samay se khana, raat 11 se pehle sona, coffee kam|भूख लगने पर समय से खाना, रात 11 से पहले सोना, कॉफ़ी कम", "Dopahar ka khana chhodna|दोपहर का खाना छोड़ना", "Dhoop mein tez vyayama|धूप में तेज़ व्यायाम", "Raat der tak jaagkar kaam|रात देर तक जागकर काम"],
          w: "Tikshnagni wale ka bhookh mein khana chhodna Pitta bhadkata hai. Raatri jagran rooksha aur ushna hai. Madhyahna (dopahar) Pitta ka samay hai, tab mukhya bhojan.|तीक्ष्णाग्नि वाले का भूख में खाना छोड़ना पित्त भड़काता है। रात्रि जागरण रूक्ष और उष्ण है। मध्याह्न (दोपहर) पित्त का समय है, तब मुख्य भोजन।"
        },
        {
          q: "Kis lakshan par turant doctor?|किस लक्षण पर तुरंत डॉक्टर?",
          o: ["Khoon ki ulti ya kaala, tar jaisa mal|खून की उल्टी या काला, तार जैसा मल", "Kabhi-kabhi muh mein chhala|कभी-कभी मुँह में छाला", "Gussa aana|गुस्सा आना", "Garmi mein paseena|गर्मी में पसीना"],
          w: "Kaala mal ya khoon ki ulti pet mein ulcer se rakta-srav ka sanket hai: aapatkaal.|काला मल या खून की उल्टी पेट में अल्सर से रक्त-स्राव का संकेत है: आपातकाल।"
        }
      ],
      guru: "Pitta prakopa: ahara (teekha-khatta, coffee) + vihara (raatri jagran, screen) + kaal (Sharad). Pehle nidana parivarjana (karan hatao), phir shital-madhura aahar. Sharad mein vaidya ki dekh-rekh mein Virechana sabse uttam shodhan hai.|पित्त प्रकोप: आहार (तीखा-खट्टा, कॉफ़ी) + विहार (रात्रि जागरण, स्क्रीन) + काल (शरद)। पहले निदान परिवर्जन (कारण हटाओ), फिर शीतल-मधुर आहार। शरद में वैद्य की देख-रेख में विरेचन सबसे उत्तम शोधन है।",
      bolein: "“Aapke andar garmi badh gayi hai. Teekha-khatta aur coffee kam kijiye, bhookh lagte hi khaiye, raat 11 se pehle soiye. Amla, nariyal paani aur ghee lijiye.”|“आपके अंदर गर्मी बढ़ गई है। तीखा-खट्टा और कॉफ़ी कम कीजिए, भूख लगते ही खाइए, रात 11 से पहले सोइए। आंवला, नारियल पानी और घी लीजिए।”",
      savdhan: "Khoon ki ulti, kaala mal, tez lagatar pet dard: aapatkaal.|खून की उल्टी, काला मल, तेज़ लगातार पेट दर्द: आपातकाल।"
    },
    {
      id: "kapha-sthaulya",
      title: "40 saal, motapa, aalas, balgam|40 साल, मोटापा, आलस, बलगम",
      intro: "Suresh (40), office job. Vajan 15 kg badha, subah uthne mein aalas, sharir bhari, gale mein balgam, meetha bahut pasand, dopahar mein sona. Kuch mahino se pyaas zyada aur raat mein 2-3 baar peshab.|सुरेश (40), ऑफ़िस जॉब। वज़न 15 किलो बढ़ा, सुबह उठने में आलस, शरीर भारी, गले में बलगम, मीठा बहुत पसंद, दोपहर में सोना। कुछ महीनों से प्यास ज़्यादा और रात में 2-3 बार पेशाब।",
      facts: [["Umar|उम्र", "40"], ["Agni|अग्नि", "Dheemi, khane ke baad bhaaripan|धीमी, खाने के बाद भारीपन"], ["Jeebh|जीभ", "Safed moti parat|सफ़ेद मोटी परत"], ["Neend|नींद", "Gehri, din mein bhi|गहरी, दिन में भी"], ["Naya lakshan|नया लक्षण", "Pyaas, raat mein peshab|प्यास, रात में पेशाब"]],
      steps: [
        {
          q: "Pradhan dosha aur agni?|प्रधान दोष और अग्नि?",
          o: ["Kapha, mandagni|कफ, मंदाग्नि", "Pitta, tikshnagni|पित्त, तीक्ष्णाग्नि", "Vata, vishamagni|वात, विषमाग्नि", "Kapha, tikshnagni|कफ, तीक्ष्णाग्नि"],
          w: "Bhaaripan, aalas, balgam, safed lepit jeebh, gehri neend, meetha pasand: Kapha ke guru-sheeta-snigdha-madhura guna aur manda agni.|भारीपन, आलस, बलगम, सफ़ेद लेपित जीभ, गहरी नींद, मीठा पसंद: कफ के गुरु-शीत-स्निग्ध-मधुर गुण और मंद अग्नि।"
        },
        {
          q: "Langhana-type chikitsa mein kya sahi hai?|लंघन-प्रकार चिकित्सा में क्या सही है?",
          o: ["Jau-bajra, garam paani, sonth-trikatu, ardha shakti vyayama, din mein na sona|जौ-बाजरा, गर्म पानी, सोंठ-त्रिकटु, अर्धशक्ति व्यायाम, दिन में न सोना", "Doodh-kela aur dopahar ki neend|दूध-केला और दोपहर की नींद", "Ghee ki matra badhana|घी की मात्रा बढ़ाना", "Dahi-chawal roz|दही-चावल रोज़"],
          w: "Kapha guru-snigdha hai, isliye laghu-ruksha-ushna aur vyayama. Din ki neend aur dahi Kapha badhate hain.|कफ गुरु-स्निग्ध है, इसलिए लघु-रूक्ष-उष्ण और व्यायाम। दिन की नींद और दही कफ बढ़ाते हैं।"
        },
        {
          q: "Naya lakshan (pyaas + raat mein peshab) kya sanket karta hai?|नया लक्षण (प्यास + रात में पेशाब) क्या संकेत करता है?",
          o: ["Prameha ka purvarupa: blood sugar jaanch karwayein|प्रमेह का पूर्वरूप: ब्लड शुगर जाँच करवाएं", "Sirf garmi ka asar|सिर्फ़ गर्मी का असर", "Vata prakriti|वात प्रकृति", "Kuch nahi, chhod dein|कुछ नहीं, छोड़ दें"],
          w: "Motapa + meetha + din ki neend Charak ke anusaar prameha ke nidana hain. Pyaas aur adhik mutra purvarupa. Sugar jaanch se pakki pehchaan karke hi aage salah.|मोटापा + मीठा + दिन की नींद चरक के अनुसार प्रमेह के निदान हैं। प्यास और अधिक मूत्र पूर्वरूप। शुगर जाँच से पक्की पहचान करके ही आगे सलाह।"
        }
      ],
      guru: "Kapha-medas vriddhi ke saath prameha ka purvarupa. Kaphaja avastha mein pakda gaya prameha 'sadhya' hai, isliye yeh sahi samay hai. Ahara: laghu, ruksha, jau; vihara: roz vyayama, din mein na sona, jaagran. Sugar report aane par doctor aur vaidya dono ke saath.|कफ-मेदस् वृद्धि के साथ प्रमेह का पूर्वरूप। कफज अवस्था में पकड़ा गया प्रमेह 'साध्य' है, इसलिए यह सही समय है। आहार: लघु, रूक्ष, जौ; विहार: रोज़ व्यायाम, दिन में न सोना, जागरण। शुगर रिपोर्ट आने पर डॉक्टर और वैद्य दोनों के साथ।",
      bolein: "“Sharir mein bhaaripan (Kapha) badha hai aur pyaas-peshab ke lakshan dekhte hue pehle sugar ki jaanch karwa lijiye. Tab tak meetha aur din ki neend band, roz 40 minute tez chaliye, jau-bajra ki roti lijiye.”|“शरीर में भारीपन (कफ) बढ़ा है और प्यास-पेशाब के लक्षण देखते हुए पहले शुगर की जाँच करवा लीजिए। तब तक मीठा और दिन की नींद बंद, रोज़ 40 मिनट तेज़ चलिए, जौ-बाजरा की रोटी लीजिए।”",
      savdhan: "Bahut pyaas, vajan achanak girna, ghav na bharna, dhundhla dikhna: turant sugar jaanch aur doctor.|बहुत प्यास, वज़न अचानक गिरना, घाव न भरना, धुंधला दिखना: तुरंत शुगर जाँच और डॉक्टर।"
    },
    {
      id: "taruna-jvara",
      title: "Naya bukhar, sharir dard|नया बुखार, शरीर दर्द",
      intro: "Mohan (35) ko kal se bukhar (100-101°F), bhookh bilkul nahi, sharir mein dard, jeebh par moti parat, muh ka swaad kharab. Ghar wale ghee-doodh aur halwa khilana chahte hain taaki 'taakat aaye'.|मोहन (35) को कल से बुखार (100-101°F), भूख बिल्कुल नहीं, शरीर में दर्द, जीभ पर मोटी परत, मुँह का स्वाद खराब। घर वाले घी-दूध और हलवा खिलाना चाहते हैं ताकि 'ताकत आए'।",
      facts: [["Din|दिन", "1"], ["Taapmaan|तापमान", "100-101°F"], ["Jeebh|जीभ", "Lepit (sama)|लेपित (साम)"], ["Bhookh|भूख", "Nahi|नहीं"]],
      steps: [
        {
          q: "Yeh jvara ki kaunsi avastha hai?|यह ज्वर की कौन सी अवस्था है?",
          o: ["Taruna (sama) jvara: ama ke saath|तरुण (साम) ज्वर: आम के साथ", "Jeerna jvara|जीर्ण ज्वर", "Nirama jvara|निराम ज्वर", "Vishama jvara|विषम ज्वर"],
          w: "Pehla din, bhookh nahi, lepit jeebh, muh ka swaad kharab: ama ke lakshan. Isliye taruna (sama) jvara.|पहला दिन, भूख नहीं, लेपित जीभ, मुँह का स्वाद खराब: आम के लक्षण। इसलिए तरुण (साम) ज्वर।"
        },
        {
          q: "Ghar walon ki ghee-doodh-halwa wali soch par aapki salah?|घर वालों की घी-दूध-हलवा वाली सोच पर आपकी सलाह?",
          o: ["Abhi nahi: pehle langhana, garam paani, patli yavagu/moong ka paani|अभी नहीं: पहले लंघन, गर्म पानी, पतली यवागू/मूंग का पानी", "Haan, jitna zyada utna achha|हाँ, जितना ज़्यादा उतना अच्छा", "Sirf thanda doodh|सिर्फ़ ठंडा दूध", "Kuch bhi na dein, paani bhi nahi|कुछ भी न दें, पानी भी नहीं"],
          w: "Charak: taruna jvara mein langhana, swedana, yavagu, tikta rasa. Ama ke samay ghee-doodh dosh ko aur badhate hain. Paani band karna bhi galat: Shadanga paniya thoda-thoda dein.|चरक: तरुण ज्वर में लंघन, स्वेदन, यवागू, तिक्त रस। आम के समय घी-दूध दोष को और बढ़ाते हैं। पानी बंद करना भी गलत: षडंग पानीय थोड़ा-थोड़ा दें।"
        },
        {
          q: "Kis sthiti mein turant jaanch/doctor?|किस स्थिति में तुरंत जाँच/डॉक्टर?",
          o: ["3 din se zyada bukhar, daane, khoon aana, saans phoolna, behoshi ya gardan akadna|3 दिन से ज़्यादा बुखार, दाने, खून आना, साँस फूलना, बेहोशी या गर्दन अकड़ना", "Halka sharir dard|हल्का शरीर दर्द", "Bhookh na lagna|भूख न लगना", "Muh ka swaad kharab|मुँह का स्वाद खराब"],
          w: "Dengue, malaria, typhoid, meningitis jaise rog bhi jvara se shuru hote hain. Yeh lakshan dikhe to jaanch aur aspatal.|डेंगू, मलेरिया, टाइफ़ाइड, मेनिनजाइटिस जैसे रोग भी ज्वर से शुरू होते हैं। ये लक्षण दिखें तो जाँच और अस्पताल।"
        }
      ],
      guru: "Taruna jvara = ama avastha. Kram: langhana → pachana (sonth, Shadanga paniya) → bhookh lautne par patli yavagu → phir dheere-dheere normal bhojan. Ghee-doodh jeerna (purane) jvara mein. Yahi Charak ka sabse zyada kaam aane wala jvara-sutra hai.|तरुण ज्वर = आम अवस्था। क्रम: लंघन → पाचन (सोंठ, षडंग पानीय) → भूख लौटने पर पतली यवागू → फिर धीरे-धीरे सामान्य भोजन। घी-दूध जीर्ण (पुराने) ज्वर में। यही चरक का सबसे ज़्यादा काम आने वाला ज्वर-सूत्र है।",
      bolein: "“Abhi sharir ko halka rakhna hai. Bhookh lautne tak garam paani aur moong ka patla paani. Teen din mein bukhar na utre ya daane-saans ki takleef ho to turant jaanch.”|“अभी शरीर को हल्का रखना है। भूख लौटने तक गर्म पानी और मूंग का पतला पानी। तीन दिन में बुखार न उतरे या दाने-साँस की तकलीफ़ हो तो तुरंत जाँच।”",
      savdhan: "Bachche, garbhavati, bujurg ya 103°F se upar: seedha doctor.|बच्चे, गर्भवती, बुज़ुर्ग या 103°F से ऊपर: सीधा डॉक्टर।"
    }
  ]
};
