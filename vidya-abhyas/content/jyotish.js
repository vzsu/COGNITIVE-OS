// Jyotish (Kundali). o[0] is correct. chart: {lagna: 1-12 (Mesha=1), p: {Su,Mo,Ma,Me,Ju,Ve,Sa,Ra,Ke: house 1-12}}
export default {
  id: "jyotish",
  name: "Jyotish (Kundali)|ज्योतिष (कुंडली)|ज्योतिषम्",
  tag: "Graha, bhava, dasha, yoga aur upaya|ग्रह, भाव, दशा, योग और उपाय|ग्रहभावदशायोगोपायाः",
  sections: [
    {
      id: "graha",
      name: "Graha aur Rashi|ग्रह और राशि|ग्रहाः राशयश्च",
      items: [
        {
          q: "Vrishchika rashi ka swami kaun hai?|वृश्चिक राशि का स्वामी कौन है?|वृश्चिकराशेः स्वामी कः?",
          o: ["Mangal|मंगल|मङ्गलः", "Shukra|शुक्र|शुक्रः", "Shani|शनि|शनिः", "Guru|गुरु|गुरुः"],
          w: "Mangal: Mesha aur Vrishchika. Shukra: Vrishabha, Tula. Budha: Mithuna, Kanya. Guru: Dhanu, Meena. Shani: Makara, Kumbha. Surya: Simha. Chandra: Karka.|मंगल: मेष और वृश्चिक। शुक्र: वृषभ, तुला। बुध: मिथुन, कन्या। गुरु: धनु, मीन। शनि: मकर, कुंभ। सूर्य: सिंह। चंद्र: कर्क।",
          src: "BPHS Ch. 4"
        },
        {
          q: "Surya kis rashi mein uchcha hota hai?|सूर्य किस राशि में उच्च होता है?|सूर्यः कस्मिन् राशौ उच्चः?",
          o: ["Mesha|मेष|मेषे", "Simha|सिंह|सिंहे", "Tula|तुला|तुलायाम्", "Dhanu|धनु|धनुषि"],
          w: "Surya Mesha mein uchcha (10°), Tula mein neecha. Simha uski apni (swa) rashi hai, uchcha nahi.|सूर्य मेष में उच्च (10°), तुला में नीच। सिंह उसकी अपनी (स्व) राशि है, उच्च नहीं।",
          src: "BPHS Ch. 3"
        },
        {
          q: "Guru kahan uchcha aur kahan neecha hota hai?|गुरु कहाँ उच्च और कहाँ नीच होता है?|गुरुः कुत्र उच्चः कुत्र नीचः?",
          o: ["Karka mein uchcha, Makara mein neecha|कर्क में उच्च, मकर में नीच|कर्के उच्चः मकरे नीचः", "Dhanu mein uchcha, Mithuna mein neecha|धनु में उच्च, मिथुन में नीच|धनुषि उच्चः", "Meena mein uchcha, Kanya mein neecha|मीन में उच्च, कन्या में नीच|मीने उच्चः", "Mesha mein uchcha, Tula mein neecha|मेष में उच्च, तुला में नीच|मेषे उच्चः"],
          w: "Uchcha: Su-Mesha, Ch-Vrishabha, Ma-Makara, Bu-Kanya, Gu-Karka, Sk-Meena, Sa-Tula. Neecha theek saatvi (7th) rashi mein.|उच्च: सू-मेष, चं-वृषभ, मं-मकर, बु-कन्या, गु-कर्क, शु-मीन, श-तुला। नीच ठीक सातवीं (7th) राशि में।",
          src: "BPHS Ch. 3"
        },
        {
          q: "Shani kis rashi mein neecha hota hai?|शनि किस राशि में नीच होता है?|शनिः कस्मिन् राशौ नीचः?",
          o: ["Mesha|मेष|मेषे", "Tula|तुला|तुलायाम्", "Karka|कर्क|कर्के", "Simha|सिंह|सिंहे"],
          w: "Shani Tula mein uchcha (20°), Mesha mein neecha. Yaad rakhne ka tareeka: Surya aur Shani ek doosre ke ulte.|शनि तुला में उच्च (20°), मेष में नीच। याद रखने का तरीका: सूर्य और शनि एक दूसरे के उल्टे।",
          src: "BPHS Ch. 3"
        },
        {
          q: "Shukra kahan uchcha hota hai?|शुक्र कहाँ उच्च होता है?|शुक्रः कुत्र उच्चः?",
          o: ["Meena|मीन|मीने", "Tula|तुला|तुलायाम्", "Vrishabha|वृषभ|वृषभे", "Kanya|कन्या|कन्यायाम्"],
          w: "Shukra Meena mein uchcha (27°), Kanya mein neecha. Vrishabha-Tula uski swa-rashi hain.|शुक्र मीन में उच्च (27°), कन्या में नीच। वृषभ-तुला उसकी स्व-राशि हैं।",
          src: "BPHS Ch. 3"
        },
        {
          q: "Naisargik (swabhavik) shubh graha kaun hain?|नैसर्गिक (स्वाभाविक) शुभ ग्रह कौन हैं?|नैसर्गिकशुभग्रहाः के?",
          o: ["Guru, Shukra, akela Budha, badhta Chandra|गुरु, शुक्र, अकेला बुध, बढ़ता चंद्र|गुरुशुक्रबुधपूर्णचन्द्राः", "Shani, Mangal, Rahu|शनि, मंगल, राहु|शनिमङ्गलराहवः", "Surya, Mangal, Ketu|सूर्य, मंगल, केतु|सूर्यमङ्गलकेतवः", "Shani, Rahu, Ketu|शनि, राहु, केतु|शनिराहुकेतवः"],
          w: "Paap graha: Shani, Mangal, Rahu, Ketu, Surya (krura) aur ghatta Chandra. Par lagna ke hisaab se 'kaaryak' shubh-ashubh badal jaate hain.|पाप ग्रह: शनि, मंगल, राहु, केतु, सूर्य (क्रूर) और घटता चंद्र। पर लग्न के हिसाब से 'कार्यक' शुभ-अशुभ बदल जाते हैं।",
          src: "BPHS Ch. 3"
        },
        {
          q: "Mann aur mata ka karaka graha kaun hai?|मन और माता का कारक ग्रह कौन है?|मनसः मातुश्च कारकः कः?",
          o: ["Chandra|चंद्र|चन्द्रः", "Surya|सूर्य|सूर्यः", "Budha|बुध|बुधः", "Shukra|शुक्र|शुक्रः"],
          w: "Surya: atma, pita, sarkar. Chandra: mann, mata. Budha: vani, buddhi, vyapar. Shukra: patni, sukh, kala. Mann ki samasya mein pehle Chandra dekhein.|सूर्य: आत्मा, पिता, सरकार। चंद्र: मन, माता। बुध: वाणी, बुद्धि, व्यापार। शुक्र: पत्नी, सुख, कला। मन की समस्या में पहले चंद्र देखें।",
          sl: "आत्मा रविः शीतकरस्तु चेतः॥",
          src: "BPHS Ch. 3"
        },
        {
          q: "Paramparik roop se stri ki kundali mein pati ka karaka kaun?|पारंपरिक रूप से स्त्री की कुंडली में पति का कारक कौन?|स्त्रीजातके पतिकारकः कः?",
          o: ["Guru|गुरु|गुरुः", "Shukra|शुक्र|शुक्रः", "Chandra|चंद्र|चन्द्रः", "Budha|बुध|बुधः"],
          w: "Purush ki kundali mein patni ka karaka Shukra, stri ki kundali mein pati ka karaka Guru maana gaya. Saath mein 7th bhava aur uska swami hamesha dekhein.|पुरुष की कुंडली में पत्नी का कारक शुक्र, स्त्री की कुंडली में पति का कारक गुरु माना गया। साथ में 7वां भाव और उसका स्वामी हमेशा देखें।",
          src: "Phaladeepika; parampara|फलदीपिका; परंपरा"
        }
      ]
    },
    {
      id: "bhava",
      name: "Bhava (12 Ghar)|भाव (12 घर)|द्वादश भावाः",
      items: [
        {
          q: "Kendra bhava kaunse hain?|केंद्र भाव कौन से हैं?|केन्द्रभावाः के?",
          o: ["1, 4, 7, 10|1, 4, 7, 10|प्रथमचतुर्थसप्तमदशमाः", "1, 5, 9|1, 5, 9|प्रथमपञ्चमनवमाः", "6, 8, 12|6, 8, 12|षष्ठाष्टमद्वादशाः", "3, 6, 10, 11|3, 6, 10, 11|तृतीयषष्ठदशमैकादशाः"],
          w: "Kendra = kundali ke stambh (1, 4, 7, 10). Trikona = bhagya (1, 5, 9). Dusthana = kasht (6, 8, 12). Upachaya = samay ke saath sudharte (3, 6, 10, 11).|केंद्र = कुंडली के स्तंभ (1, 4, 7, 10)। त्रिकोण = भाग्य (1, 5, 9)। दुःस्थान = कष्ट (6, 8, 12)। उपचय = समय के साथ सुधरते (3, 6, 10, 11)।",
          src: "BPHS Ch. 11"
        },
        {
          q: "Trikona bhava kaunse hain?|त्रिकोण भाव कौन से हैं?|त्रिकोणभावाः के?",
          o: ["1, 5, 9|1, 5, 9|प्रथमपञ्चमनवमाः", "1, 4, 7, 10|1, 4, 7, 10|केन्द्राणि", "2, 7|2, 7|द्वितीयसप्तमौ", "6, 8, 12|6, 8, 12|त्रिकाः"],
          w: "Trikona ke swami sabse shubh (lakshmi sthan). Kendra swami + trikona swami ka sambandh = Raj yoga.|त्रिकोण के स्वामी सबसे शुभ (लक्ष्मी स्थान)। केंद्र स्वामी + त्रिकोण स्वामी का संबंध = राज योग।",
          src: "BPHS Ch. 34"
        },
        {
          q: "Rog, shatru aur karz kaunse bhava se dekhte hain?|रोग, शत्रु और कर्ज़ कौन से भाव से देखते हैं?|रोगशत्रुऋणानि कस्मात् भावात्?",
          o: ["6th (ripu bhava)|6वां (रिपु भाव)|षष्ठात्", "8th|8वां|अष्टमात्", "12th|12वां|द्वादशात्", "3rd|3रा|तृतीयात्"],
          w: "6th = rog, shatru, rin, pratiyogita. 8th = ayu, achanak sankat, lambi bimari. 12th = vyaya, aspatal, videsh, moksha.|6वां = रोग, शत्रु, ऋण, प्रतियोगिता। 8वां = आयु, अचानक संकट, लंबी बीमारी। 12वां = व्यय, अस्पताल, विदेश, मोक्ष।",
          src: "BPHS Ch. 11"
        },
        {
          q: "Vivah aur jeevan-saathi kaunsa bhava?|विवाह और जीवन-साथी कौन सा भाव?|विवाहः कलत्रं च कः भावः?",
          o: ["7th|7वां|सप्तमः", "5th|5वां|पञ्चमः", "2nd|2रा|द्वितीयः", "11th|11वां|एकादशः"],
          w: "7th = kalatra (spouse), saajhedari. 5th = prem, santan, buddhi. 2nd = kutumb, dhan, vani. 11th = labh, ichchha-poorti.|7वां = कलत्र (जीवनसाथी), साझेदारी। 5वां = प्रेम, संतान, बुद्धि। 2रा = कुटुंब, धन, वाणी। 11वां = लाभ, इच्छा-पूर्ति।",
          src: "BPHS Ch. 11"
        },
        {
          q: "Career aur karma ka bhava?|करियर और कर्म का भाव?|कर्मभावः कः?",
          o: ["10th|10वां|दशमः", "6th|6वां|षष्ठः", "9th|9वां|नवमः", "4th|4था|चतुर्थः"],
          w: "10th = karma, pad, pratishtha. 6th = naukri/seva bhi, 2nd aur 11th = kamai. Career ke sawaal mein 10, 6, 2, 11 saath dekhein.|10वां = कर्म, पद, प्रतिष्ठा। 6वां = नौकरी/सेवा भी, 2रा और 11वां = कमाई। करियर के सवाल में 10, 6, 2, 11 साथ देखें।",
          src: "BPHS Ch. 11"
        },
        {
          q: "Santan aur buddhi ka bhava?|संतान और बुद्धि का भाव?|सन्ततेः बुद्धेश्च भावः?",
          o: ["5th|5वां|पञ्चमः", "4th|4था|चतुर्थः", "7th|7वां|सप्तमः", "9th|9वां|नवमः"],
          w: "5th = putra bhava: santan, vidya-buddhi, mantra, purva punya. Isliye padhai ke prashna mein bhi 5th dekhte hain.|5वां = पुत्र भाव: संतान, विद्या-बुद्धि, मंत्र, पूर्व पुण्य। इसलिए पढ़ाई के प्रश्न में भी 5वां देखते हैं।",
          src: "BPHS Ch. 11"
        },
        {
          q: "Mata, ghar, vahan aur mann ka sukh kaunsa bhava?|माता, घर, वाहन और मन का सुख कौन सा भाव?|मातृगृहवाहनसुखानां भावः कः?",
          o: ["4th|4था|चतुर्थः", "10th|10वां|दशमः", "2nd|2रा|द्वितीयः", "12th|12वां|द्वादशः"],
          w: "4th = sukha bhava: mata, ghar, zameen, vahan, mann ki shanti. Vastu ke prashna mein bhi 4th aur uska swami dekhte hain.|4था = सुख भाव: माता, घर, ज़मीन, वाहन, मन की शांति। वास्तु के प्रश्न में भी 4था और उसका स्वामी देखते हैं।",
          src: "BPHS Ch. 11"
        },
        {
          q: "Maraka (ayu ke liye kasht-karak) bhava kaunse hain?|मारक (आयु के लिए कष्ट-कारक) भाव कौन से हैं?|मारकभावौ कौ?",
          o: ["2nd aur 7th|2रा और 7वां|द्वितीयसप्तमौ", "1st aur 5th|1ला और 5वां|प्रथमपञ्चमौ", "4th aur 10th|4था और 10वां|चतुर्थदशमौ", "3rd aur 11th|3रा और 11वां|तृतीयैकादशौ"],
          w: "8th ayu hai; usse 12th (7th) aur 3rd se 12th (2nd) maraka. Yeh gyan sirf saavdhani ke liye hai, mrityu ki bhavishyavani ke liye nahi.|8वां आयु है; उससे 12वां (7वां) और 3रे से 12वां (2रा) मारक। यह ज्ञान सिर्फ़ सावधानी के लिए है, मृत्यु की भविष्यवाणी के लिए नहीं।",
          src: "BPHS Ch. 44"
        }
      ]
    },
    {
      id: "kundali",
      name: "Kundali Padhna|कुंडली पढ़ना|जातकपठनम्",
      items: [
        {
          q: "Lagna kya hai?|लग्न क्या है?|लग्नं किम्?",
          o: ["Janm ke samay poorvi kshitij par udit rashi|जन्म के समय पूर्वी क्षितिज पर उदित राशि|जन्मकाले प्राच्यां उदितः राशिः", "Janm ke samay Chandra ki rashi|जन्म के समय चंद्र की राशि|जन्मकाले चन्द्रराशिः", "Janm ke samay Surya ki rashi|जन्म के समय सूर्य की राशि|सूर्यराशिः", "Naam ke pehle akshar ki rashi|नाम के पहले अक्षर की राशि|नामराशिः"],
          w: "Lagna = 1st bhava = sharir aur vyaktitva. Chandra rashi = janm rashi (mann). Western 'sun sign' Surya ki rashi hai.|लग्न = 1ला भाव = शरीर और व्यक्तित्व। चंद्र राशि = जन्म राशि (मन)। पश्चिमी 'सन साइन' सूर्य की राशि है।",
          src: "BPHS Ch. 4"
        },
        {
          q: "Lagna lagbhag kitne samay mein badal jaata hai?|लग्न लगभग कितने समय में बदल जाता है?|लग्नं कियता कालेन परिवर्तते?",
          o: ["Lagbhag 2 ghante|लगभग 2 घंटे|प्रायः घटिकापञ्चकेन (द्विहोरम्)", "1 din|1 दिन|एकदिनेन", "2.25 din|2.25 दिन|सपाददिनद्वयेन", "1 mahina|1 महीना|मासेन"],
          w: "24 ghante mein 12 lagna = har lagna lagbhag 2 ghante. Chandra 2.25 din, Surya 1 mahina mein rashi badalta hai. Isliye sahi janm samay zaroori.|24 घंटे में 12 लग्न = हर लग्न लगभग 2 घंटे। चंद्र 2.25 दिन, सूर्य 1 महीने में राशि बदलता है। इसलिए सही जन्म समय ज़रूरी।",
          src: "Ganita parampara|गणित परंपरा"
        },
        {
          q: "Uttar Bharatiya (diamond) kundali mein kya sthir rehta hai?|उत्तर भारतीय (डायमंड) कुंडली में क्या स्थिर रहता है?|उत्तरभारतीयकुण्डल्यां किं स्थिरम्?",
          o: ["Bhava (ghar); rashi ke ank badalte hain|भाव (घर); राशि के अंक बदलते हैं|भावाः स्थिराः", "Rashiyaan; bhava ghoomte hain|राशियाँ; भाव घूमते हैं|राशयः स्थिराः", "Dono sthir|दोनों स्थिर|उभे स्थिरे", "Kuch bhi sthir nahi|कुछ भी स्थिर नहीं|न किमपि"],
          w: "North Indian: upar ka beech wala diamond hamesha 1st bhava, usmein likha ank lagna rashi. South Indian chart mein rashiyaan sthir hoti hain.|नॉर्थ इंडियन: ऊपर का बीच वाला डायमंड हमेशा 1ला भाव, उसमें लिखा अंक लग्न राशि। साउथ इंडियन चार्ट में राशियाँ स्थिर होती हैं।",
          src: "Parampara|परंपरा"
        },
        {
          q: "Guru apne sthan se kin bhavon par drishti daalta hai?|गुरु अपने स्थान से किन भावों पर दृष्टि डालता है?|गुरुः स्वस्थानात् कान् भावान् पश्यति?",
          o: ["5th, 7th, 9th|5वां, 7वां, 9वां|पञ्चमसप्तमनवमान्", "3rd, 7th, 10th|3रा, 7वां, 10वां|तृतीयसप्तमदशमान्", "4th, 7th, 8th|4था, 7वां, 8वां|चतुर्थसप्तमाष्टमान्", "Sirf 7th|सिर्फ़ 7वां|केवलं सप्तमम्"],
          w: "Sab graha 7th dekhte hain. Vishesh: Mangal 4-8, Guru 5-9, Shani 3-10. Guru ki drishti jahan padti hai, wahan sudhaar.|सब ग्रह 7वां देखते हैं। विशेष: मंगल 4-8, गुरु 5-9, शनि 3-10। गुरु की दृष्टि जहाँ पड़ती है, वहाँ सुधार।",
          src: "BPHS Ch. 26"
        },
        {
          q: "Shani ki vishesh drishti kaunsi hai?|शनि की विशेष दृष्टि कौन सी है?|शनेः विशेषदृष्टिः का?",
          o: ["3rd aur 10th (saath mein 7th)|3री और 10वीं (साथ में 7वीं)|तृतीयदशमौ", "5th aur 9th|5वीं और 9वीं|पञ्चमनवमौ", "4th aur 8th|4थी और 8वीं|चतुर्थाष्टमौ", "2nd aur 12th|2री और 12वीं|द्वितीयद्वादशौ"],
          w: "Shani: 3, 7, 10. Mangal: 4, 7, 8. Guru: 5, 7, 9. Yeh teen ratna yaad karne layak hain.|शनि: 3, 7, 10। मंगल: 4, 7, 8। गुरु: 5, 7, 9। ये तीन रत्न याद करने लायक हैं।",
          src: "BPHS Ch. 26"
        },
        {
          q: "Mesha lagna mein 7th bhava ka swami kaun hoga?|मेष लग्न में 7वें भाव का स्वामी कौन होगा?|मेषलग्ने सप्तमेशः कः?",
          o: ["Shukra|शुक्र|शुक्रः", "Mangal|मंगल|मङ्गलः", "Shani|शनि|शनिः", "Budha|बुध|बुधः"],
          w: "Mesha (1) se 7th rashi = Tula (7). Tula ka swami Shukra. Bhava-swami nikalna kundali ka pehla kaushal hai: lagna ank + (bhava − 1).|मेष (1) से 7वीं राशि = तुला (7)। तुला का स्वामी शुक्र। भाव-स्वामी निकालना कुंडली का पहला कौशल है: लग्न अंक + (भाव − 1)।",
          src: "Ganana|गणना"
        },
        {
          q: "Karka lagna ka yogakaraka graha kaun hai?|कर्क लग्न का योगकारक ग्रह कौन है?|कर्कलग्नस्य योगकारकः कः?",
          o: ["Mangal (5th aur 10th ka swami)|मंगल (5वें और 10वें का स्वामी)|मङ्गलः", "Guru|गुरु|गुरुः", "Shukra|शुक्र|शुक्रः", "Shani|शनि|शनिः"],
          w: "Jo graha ek saath kendra aur trikona ka swami ho = yogakaraka. Karka se 5th Vrishchika, 10th Mesha: dono Mangal ke.|जो ग्रह एक साथ केंद्र और त्रिकोण का स्वामी हो = योगकारक। कर्क से 5वां वृश्चिक, 10वां मेष: दोनों मंगल के।",
          src: "BPHS Ch. 34"
        },
        {
          q: "Vrishabha aur Tula lagna ka yogakaraka?|वृषभ और तुला लग्न का योगकारक?|वृषभतुलालग्नयोः योगकारकः?",
          o: ["Shani|शनि|शनिः", "Surya|सूर्य|सूर्यः", "Guru|गुरु|गुरुः", "Mangal|मंगल|मङ्गलः"],
          w: "Vrishabha: Shani 9th (Makara) + 10th (Kumbha). Tula: Shani 4th (Makara) + 5th (Kumbha). Makara-Kumbha lagna ke liye Shukra yogakaraka.|वृषभ: शनि 9वां (मकर) + 10वां (कुंभ)। तुला: शनि 4था (मकर) + 5वां (कुंभ)। मकर-कुंभ लग्न के लिए शुक्र योगकारक।",
          src: "BPHS Ch. 34"
        },
        {
          q: "Vivah aur graha ki asli shakti dekhne ke liye kaunsa varga chart?|विवाह और ग्रह की असली शक्ति देखने के लिए कौन सा वर्ग चार्ट?|विवाहाय ग्रहबलाय च किं वर्गचक्रम्?",
          o: ["Navamsha (D9)|नवांश (D9)|नवांशः", "Dashamsha (D10)|दशमांश (D10)|दशमांशः", "Saptamsha (D7)|सप्तमांश (D7)|सप्तमांशः", "Hora (D2)|होरा (D2)|होरा"],
          w: "D9 = vivah, dharma aur graha ka asli bal. D10 = career, D7 = santan, D2 = dhan. Shuruaat mein D1 + D9 kaafi hai.|D9 = विवाह, धर्म और ग्रह का असली बल। D10 = करियर, D7 = संतान, D2 = धन। शुरुआत में D1 + D9 काफ़ी है।",
          src: "BPHS Ch. 6-7"
        },
        {
          q: "Kundali padhne ka 80/20 kram kaunsa hai?|कुंडली पढ़ने का 80/20 क्रम कौन सा है?|जातकपठनस्य क्रमः कः?",
          o: ["Lagna-lagnesh → Chandra → sambandhit bhava aur swami → dasha → gochar|लग्न-लग्नेश → चंद्र → संबंधित भाव और स्वामी → दशा → गोचर|लग्नं चन्द्रः भावेशः दशा गोचरः", "Seedha gochar dekhkar bhavishyavani|सीधा गोचर देखकर भविष्यवाणी|केवलं गोचरः", "Sirf Surya rashi|सिर्फ़ सूर्य राशि|केवलं सूर्यराशिः", "Sirf ratna sujhaana|सिर्फ़ रत्न सुझाना|केवलं रत्नम्"],
          w: "Kundali vaada karti hai (bhava-swami), dasha samay batati hai, gochar trigger karta hai. Dasha ke bina gochar adhoora hai.|कुंडली वादा करती है (भाव-स्वामी), दशा समय बताती है, गोचर ट्रिगर करता है। दशा के बिना गोचर अधूरा है।",
          src: "Parampara|परंपरा"
        }
      ]
    },
    {
      id: "dasha",
      name: "Dasha aur Gochar|दशा और गोचर|दशा गोचरश्च",
      items: [
        {
          q: "Vimshottari dasha ka kul chakra kitne varsh ka hai?|विंशोत्तरी दशा का कुल चक्र कितने वर्ष का है?|विंशोत्तरीदशायाः कति वर्षाणि?",
          o: ["120|120|विंशत्युत्तरशतम्", "108|108|अष्टोत्तरशतम्", "100|100|शतम्", "144|144|चतुश्चत्वारिंशदुत्तरशतम्"],
          w: "Vimshottari = 120 varsh (manushya ki purna ayu). Ashtottari 108 varsh ki alag dasha hai.|विंशोत्तरी = 120 वर्ष (मनुष्य की पूर्ण आयु)। अष्टोत्तरी 108 वर्ष की अलग दशा है।",
          src: "BPHS Ch. 46"
        },
        {
          q: "Vimshottari mein sabse lambi mahadasha kiski hai?|विंशोत्तरी में सबसे लंबी महादशा किसकी है?|विंशोत्तर्यां दीर्घतमा महादशा कस्य?",
          o: ["Shukra (20 varsh)|शुक्र (20 वर्ष)|शुक्रस्य", "Shani (19 varsh)|शनि (19 वर्ष)|शनेः", "Rahu (18 varsh)|राहु (18 वर्ष)|राहोः", "Budha (17 varsh)|बुध (17 वर्ष)|बुधस्य"],
          w: "Ketu 7, Shukra 20, Surya 6, Chandra 10, Mangal 7, Rahu 18, Guru 16, Shani 19, Budha 17 = 120.|केतु 7, शुक्र 20, सूर्य 6, चंद्र 10, मंगल 7, राहु 18, गुरु 16, शनि 19, बुध 17 = 120।",
          src: "BPHS Ch. 46"
        },
        {
          q: "Vimshottari dasha ka sahi kram kaunsa hai?|विंशोत्तरी दशा का सही क्रम कौन सा है?|विंशोत्तरीक्रमः कः?",
          o: ["Ketu → Shukra → Surya → Chandra → Mangal → Rahu → Guru → Shani → Budha|केतु → शुक्र → सूर्य → चंद्र → मंगल → राहु → गुरु → शनि → बुध|केतुशुक्रसूर्यचन्द्रमङ्गलराहुगुरुशनिबुधाः", "Surya → Chandra → Mangal → Budha → Guru → Shukra → Shani → Rahu → Ketu|सूर्य → चंद्र → मंगल → बुध → गुरु → शुक्र → शनि → राहु → केतु|सूर्यादिक्रमः", "Ketu → Rahu → Shani → Guru → Mangal → Shukra → Budha → Chandra → Surya|केतु → राहु → शनि → गुरु → मंगल → शुक्र → बुध → चंद्र → सूर्य|विपरीतक्रमः", "Chandra → Surya → Shukra → Ketu → Mangal → Rahu → Guru → Budha → Shani|चंद्र → सूर्य → शुक्र → केतु → मंगल → राहु → गुरु → बुध → शनि|अन्यक्रमः"],
          w: "Yaad karne ka sutra: 'Ke-Shu-Su-Cha-Ma-Ra-Gu-Sha-Bu'. Yeh kram vaar (week) wala nahi hai.|याद करने का सूत्र: 'के-शु-सू-चं-मं-रा-गु-श-बु'। यह क्रम वार (सप्ताह) वाला नहीं है।",
          src: "BPHS Ch. 46"
        },
        {
          q: "Janm ke samay pehli mahadasha kaise tay hoti hai?|जन्म के समय पहली महादशा कैसे तय होती है?|जन्मदशा कथं निर्धार्यते?",
          o: ["Janm ke samay Chandra jis nakshatra mein ho, uske swami se|जन्म के समय चंद्र जिस नक्षत्र में हो, उसके स्वामी से|जन्मनक्षत्रेशात्", "Lagna ke swami se|लग्न के स्वामी से|लग्नेशात्", "Surya ki rashi se|सूर्य की राशि से|सूर्यराशितः", "Naam ke pehle akshar se|नाम के पहले अक्षर से|नामाक्षरात्"],
          w: "Chandra ka nakshatra aur usmein kitna hissa beet chuka, isse pehli dasha aur uska baaki samay nikalta hai.|चंद्र का नक्षत्र और उसमें कितना हिस्सा बीत चुका, इससे पहली दशा और उसका बाकी समय निकलता है।",
          src: "BPHS Ch. 46"
        },
        {
          q: "Rohini nakshatra mein janm ho to pehli mahadasha kiski?|रोहिणी नक्षत्र में जन्म हो तो पहली महादशा किसकी?|रोहिण्यां जन्मनि प्रथमा दशा कस्य?",
          o: ["Chandra|चंद्र|चन्द्रस्य", "Shukra|शुक्र|शुक्रस्य", "Mangal|मंगल|मङ्गलस्य", "Surya|सूर्य|सूर्यस्य"],
          w: "Ashwini-Ketu, Bharani-Shukra, Krittika-Surya, Rohini-Chandra, Mrigashira-Mangal, Ardra-Rahu, Punarvasu-Guru, Pushya-Shani, Ashlesha-Budha; phir yahi chakra Magha aur Mula se dohrata hai.|अश्विनी-केतु, भरणी-शुक्र, कृत्तिका-सूर्य, रोहिणी-चंद्र, मृगशिरा-मंगल, आर्द्रा-राहु, पुनर्वसु-गुरु, पुष्य-शनि, आश्लेषा-बुध; फिर यही चक्र मघा और मूल से दोहराता है।",
          src: "BPHS Ch. 46"
        },
        {
          q: "Ashwini, Magha aur Mula nakshatra ka swami kaun hai?|अश्विनी, मघा और मूल नक्षत्र का स्वामी कौन है?|अश्विनीमघामूलानां स्वामी कः?",
          o: ["Ketu|केतु|केतुः", "Rahu|राहु|राहुः", "Surya|सूर्य|सूर्यः", "Mangal|मंगल|मङ्गलः"],
          w: "Har 9 nakshatra baad swami dohrate hain (27 ÷ 9 = 3 chakra). Teeno 'gandmool' nakshatra bhi kahe jaate hain.|हर 9 नक्षत्र बाद स्वामी दोहराते हैं (27 ÷ 9 = 3 चक्र)। तीनों 'गंडमूल' नक्षत्र भी कहे जाते हैं।",
          src: "BPHS Ch. 46"
        },
        {
          q: "Sade Sati kab hoti hai?|साढ़ेसाती कब होती है?|सार्धसप्तवर्षीया शनिदशा कदा?",
          o: ["Shani jab janm-Chandra se 12th, 1st aur 2nd rashi mein gochar kare|शनि जब जन्म-चंद्र से 12वीं, 1ली और 2री राशि में गोचर करे|जन्मचन्द्रात् द्वादशे प्रथमे द्वितीये च शनौ", "Shani lagna par aaye|शनि लग्न पर आए|लग्ने शनौ", "Rahu Chandra par aaye|राहु चंद्र पर आए|चन्द्रे राहौ", "Shani janm-Chandra se 8th mein ho|शनि जन्म-चंद्र से 8वें में हो|अष्टमे शनौ"],
          w: "3 rashi × 2.5 varsh = 7.5 varsh. Chandra se 4th aur 8th mein Shani = Dhaiya (Kantaka/Ashtama). Sade sati sabke liye buri nahi; dasha aur Shani ki kundali mein sthiti dekhein.|3 राशि × 2.5 वर्ष = 7.5 वर्ष। चंद्र से 4थे और 8वें में शनि = ढैया (कंटक/अष्टम)। साढ़ेसाती सबके लिए बुरी नहीं; दशा और शनि की कुंडली में स्थिति देखें।",
          src: "Gochara parampara|गोचर परंपरा"
        },
        {
          q: "Ek nakshatra kitne ansh (degree) ka hota hai?|एक नक्षत्र कितने अंश (डिग्री) का होता है?|एकं नक्षत्रं कियदंशम्?",
          o: ["13°20'|13°20'|त्रयोदशांशाः विंशतिकलाः", "30°|30°|त्रिंशदंशाः", "3°20'|3°20'|त्र्यंशाः विंशतिकलाः", "12°|12°|द्वादशांशाः"],
          w: "360° ÷ 27 = 13°20'. Har nakshatra ke 4 charan × 3°20'. Ek rashi (30°) = 9 charan = 2.25 nakshatra.|360° ÷ 27 = 13°20'। हर नक्षत्र के 4 चरण × 3°20'। एक राशि (30°) = 9 चरण = 2.25 नक्षत्र।",
          src: "Ganita|गणित"
        },
        {
          q: "Guru (Brihaspati) ek rashi mein lagbhag kitne samay rehta hai?|गुरु (बृहस्पति) एक राशि में लगभग कितने समय रहता है?|गुरुः एकस्मिन् राशौ कियत्कालं तिष्ठति?",
          o: ["Lagbhag 1 varsh|लगभग 1 वर्ष|प्रायः एकवर्षम्", "2.5 varsh|2.5 वर्ष|सार्धद्विवर्षम्", "1.5 varsh|1.5 वर्ष|सार्धैकवर्षम्", "1 mahina|1 महीना|एकमासम्"],
          w: "Shani ~2.5 varsh, Rahu-Ketu ~1.5 varsh, Guru ~1 varsh, Surya 1 mahina, Chandra 2.25 din. Dheeme graha ka gochar bade badlav laata hai.|शनि ~2.5 वर्ष, राहु-केतु ~1.5 वर्ष, गुरु ~1 वर्ष, सूर्य 1 महीना, चंद्र 2.25 दिन। धीमे ग्रह का गोचर बड़े बदलाव लाता है।",
          src: "Ganita|गणित"
        }
      ]
    },
    {
      id: "yoga",
      name: "Yoga aur Dosha|योग और दोष|योगाः दोषाश्च",
      items: [
        {
          q: "Gajakesari yoga kab banta hai?|गजकेसरी योग कब बनता है?|गजकेसरीयोगः कदा?",
          o: ["Guru Chandra se kendra (1, 4, 7, 10) mein ho|गुरु चंद्र से केंद्र (1, 4, 7, 10) में हो|चन्द्रात् केन्द्रे गुरौ", "Surya aur Budha saath hon|सूर्य और बुध साथ हों|सूर्यबुधयुतौ", "Guru aur Shukra saath hon|गुरु और शुक्र साथ हों|गुरुशुक्रयुतौ", "Chandra se 2nd aur 12th khaali hon|चंद्र से 2रा और 12वां खाली हो|चन्द्रात् द्वितीयद्वादशौ शून्यौ"],
          w: "Gajakesari = Guru Chandra se kendra mein: buddhi, yash. Surya+Budha = Budhaditya. Chandra se 2-12 khaali = Kemadruma (ulta asar).|गजकेसरी = गुरु चंद्र से केंद्र में: बुद्धि, यश। सूर्य+बुध = बुधादित्य। चंद्र से 2-12 खाली = केमद्रुम (उल्टा असर)।",
          src: "BPHS Ch. 36"
        },
        {
          q: "Shani apni ya uchcha rashi mein lagna se kendra mein ho to kaunsa yoga?|शनि अपनी या उच्च राशि में लग्न से केंद्र में हो तो कौन सा योग?|शनिः स्वोच्चे केन्द्रे चेत् कः योगः?",
          o: ["Shasha|शश|शशः", "Hamsa|हंस|हंसः", "Ruchaka|रुचक|रुचकः", "Malavya|मालव्य|मालव्यः"],
          w: "Pancha Mahapurusha: Ruchaka (Mangal), Bhadra (Budha), Hamsa (Guru), Malavya (Shukra), Shasha (Shani). Shart: swa/uchcha rashi + kendra.|पंच महापुरुष: रुचक (मंगल), भद्र (बुध), हंस (गुरु), मालव्य (शुक्र), शश (शनि)। शर्त: स्व/उच्च राशि + केंद्र।",
          src: "BPHS Ch. 75"
        },
        {
          q: "Guru Karka mein lagna se kendra mein baitha ho: kaunsa yoga?|गुरु कर्क में लग्न से केंद्र में बैठा हो: कौन सा योग?|गुरुः कर्के केन्द्रे चेत् कः योगः?",
          o: ["Hamsa|हंस|हंसः", "Shasha|शश|शशः", "Bhadra|भद्र|भद्रः", "Ruchaka|रुचक|रुचकः"],
          w: "Guru Karka mein uchcha hai; kendra mein = Hamsa yoga: dharmik, gyani, samman.|गुरु कर्क में उच्च है; केंद्र में = हंस योग: धार्मिक, ज्ञानी, सम्मान।",
          src: "BPHS Ch. 75"
        },
        {
          q: "Raj yoga ki mool paribhasha kya hai?|राज योग की मूल परिभाषा क्या है?|राजयोगस्य मूललक्षणं किम्?",
          o: ["Kendra ke swami aur trikona ke swami ka sambandh|केंद्र के स्वामी और त्रिकोण के स्वामी का संबंध|केन्द्रेशत्रिकोणेशसम्बन्धः", "6th aur 8th ke swami saath hon|6ठे और 8वें के स्वामी साथ हों|षष्ठाष्टमेशयुतिः", "Sab graha ek hi rashi mein|सब ग्रह एक ही राशि में|सर्वे एकराशौ", "Rahu lagna mein|राहु लग्न में|लग्ने राहुः"],
          w: "Sambandh = yuti, paraspar drishti, ya rashi-parivartan. Kendra = karma ki shakti, trikona = bhagya; dono milein to unnati.|संबंध = युति, परस्पर दृष्टि, या राशि-परिवर्तन। केंद्र = कर्म की शक्ति, त्रिकोण = भाग्य; दोनों मिलें तो उन्नति।",
          src: "BPHS Ch. 39"
        },
        {
          q: "Vipreet Raj Yoga kab banta hai?|विपरीत राज योग कब बनता है?|विपरीतराजयोगः कदा?",
          o: ["6th, 8th, 12th ke swami 6th, 8th ya 12th mein hon|6ठे, 8वें, 12वें के स्वामी 6, 8 या 12 में हों|त्रिकेशाः त्रिकेषु", "Kendra swami trikona mein hon|केंद्र स्वामी त्रिकोण में हों|केन्द्रेशाः त्रिकोणे", "Lagnesh 10th mein ho|लग्नेश 10वें में हो|लग्नेशः दशमे", "Chandra Guru ke saath ho|चंद्र गुरु के साथ हो|चन्द्रगुरुयुतिः"],
          w: "Kasht ke swami kasht ke bhava mein = 'zehar zehar ko kaate'. Sangharsh ke baad achanak labh.|कष्ट के स्वामी कष्ट के भाव में = 'ज़हर ज़हर को काटे'। संघर्ष के बाद अचानक लाभ।",
          src: "Phaladeepika; BPHS|फलदीपिका; BPHS"
        },
        {
          q: "Manglik (Kuja) dosha Mangal ke kin bhavon mein hone se maana jaata hai?|मांगलिक (कुज) दोष मंगल के किन भावों में होने से माना जाता है?|कुजदोषः मङ्गलस्य केषु भावेषु?",
          o: ["1, 2, 4, 7, 8, 12|1, 2, 4, 7, 8, 12|लग्नद्वितीयचतुर्थसप्तमाष्टमद्वादशेषु", "3, 6, 10, 11|3, 6, 10, 11|उपचयेषु", "1, 5, 9|1, 5, 9|त्रिकोणेषु", "Sirf 6, 8, 12|सिर्फ़ 6, 8, 12|केवलं त्रिकेषु"],
          w: "Lagna, Chandra aur Shukra teeno se dekhte hain. Kai parihar hain (jaise dono partner manglik, Mangal swa/uchcha). Dar failana galat; milan dhyan se karein.|लग्न, चंद्र और शुक्र तीनों से देखते हैं। कई परिहार हैं (जैसे दोनों पार्टनर मांगलिक, मंगल स्व/उच्च)। डर फैलाना गलत; मिलान ध्यान से करें।",
          src: "Muhurta parampara|मुहूर्त परंपरा"
        },
        {
          q: "Kemadruma yoga kya hai?|केमद्रुम योग क्या है?|केमद्रुमयोगः कः?",
          o: ["Chandra se 2nd aur 12th mein koi graha na ho (Surya, Rahu-Ketu chhodkar)|चंद्र से 2रे और 12वें में कोई ग्रह न हो (सूर्य, राहु-केतु छोड़कर)|चन्द्रात् द्वितीयद्वादशयोः ग्रहाभावः", "Chandra aur Guru saath hon|चंद्र और गुरु साथ हों|चन्द्रगुरुयुतिः", "Chandra uchcha ho|चंद्र उच्च हो|उच्चचन्द्रः", "Chandra lagna mein ho|चंद्र लग्न में हो|लग्ने चन्द्रः"],
          w: "Akela Chandra = mann ko sahara nahi: akelapan, aarthik utaar-chadhav. Kendra mein graha hone se iska bhang bhi ho jaata hai.|अकेला चंद्र = मन को सहारा नहीं: अकेलापन, आर्थिक उतार-चढ़ाव। केंद्र में ग्रह होने से इसका भंग भी हो जाता है।",
          src: "BPHS Ch. 37"
        },
        {
          q: "Neecha graha ki rashi ka swami lagna ya Chandra se kendra mein ho to?|नीच ग्रह की राशि का स्वामी लग्न या चंद्र से केंद्र में हो तो?|नीचराशीशः केन्द्रे चेत्?",
          o: ["Neechabhanga: neechata toot jaati hai, raj yoga tak ban sakta|नीचभंग: नीचता टूट जाती है, राज योग तक बन सकता|नीचभङ्गः", "Graha aur zyada kharab ho jaata|ग्रह और ज़्यादा खराब हो जाता|अधिकं नीचत्वम्", "Kuch fark nahi padta|कुछ फ़र्क नहीं पड़ता|न भेदः", "Graha vakri ho jaata|ग्रह वक्री हो जाता|वक्रः"],
          w: "Isliye 'neecha graha' dekhte hi dar mat dikhao. Pehle neechabhanga ke niyam jaancho.|इसलिए 'नीच ग्रह' देखते ही डर मत दिखाओ। पहले नीचभंग के नियम जांचो।",
          src: "Phaladeepika Ch. 7"
        },
        {
          q: "'Kaal Sarp Dosha' ke baare mein sahi tathya kya hai?|'काल सर्प दोष' के बारे में सही तथ्य क्या है?|कालसर्पदोषविषये सत्यं किम्?",
          o: ["Saare graha Rahu-Ketu ke beech; BPHS jaise mool granthon mein iska varnan nahi, yeh aadhunik dharana hai|सारे ग्रह राहु-केतु के बीच; BPHS जैसे मूल ग्रंथों में इसका वर्णन नहीं, यह आधुनिक धारणा है|आधुनिकी कल्पना", "BPHS mein 12 prakar vistaar se diye hain|BPHS में 12 प्रकार विस्तार से दिए हैं|पराशरेण वर्णितः", "Sirf Shani se banta hai|सिर्फ़ शनि से बनता है|केवलं शनेः", "Yeh hamesha vivah rokta hai|यह हमेशा विवाह रोकता है|सदा विवाहबाधकः"],
          w: "Imaandaar jyotishi yahi batata hai. Logon ko dar dikhakar mehenge upaya bechna anuchit hai.|ईमानदार ज्योतिषी यही बताता है। लोगों को डर दिखाकर महंगे उपाय बेचना अनुचित है।",
          src: "Shodh|शोध"
        },
        {
          q: "Ashtakoot (guna) milan mein kul gun aur nyunatam sweekarya gun?|अष्टकूट (गुण) मिलान में कुल गुण और न्यूनतम स्वीकार्य गुण?|अष्टकूटमेलने कति गुणाः, न्यूनतमाः कति?",
          o: ["36 mein se kam se kam 18|36 में से कम से कम 18|षट्त्रिंशत्सु अष्टादश", "36 mein se 30|36 में से 30|षट्त्रिंशत्सु त्रिंशत्", "28 mein se 14|28 में से 14|अष्टाविंशतौ चतुर्दश", "100 mein se 50|100 में से 50|शते पञ्चाशत्"],
          w: "Varna 1, Vashya 2, Tara 3, Yoni 4, Graha Maitri 5, Gana 6, Bhakoot 7, Nadi 8 = 36. Sirf gun nahi, dono kundali ke 7th bhava aur Mangal bhi dekhein.|वर्ण 1, वश्य 2, तारा 3, योनि 4, ग्रह मैत्री 5, गण 6, भकूट 7, नाड़ी 8 = 36। सिर्फ़ गुण नहीं, दोनों कुंडली के 7वें भाव और मंगल भी देखें।",
          src: "Muhurta Chintamani"
        },
        {
          q: "Ashtakoot mein sabse adhik ank kis koot ke hain?|अष्टकूट में सबसे अधिक अंक किस कूट के हैं?|अष्टकूटेषु अधिकतमगुणाः कस्य?",
          o: ["Nadi (8)|नाड़ी (8)|नाड्याः", "Bhakoot (7)|भकूट (7)|भकूटस्य", "Gana (6)|गण (6)|गणस्य", "Graha Maitri (5)|ग्रह मैत्री (5)|ग्रहमैत्र्याः"],
          w: "Dono ki nadi (Adi, Madhya, Antya) same ho to 0 ank = Nadi dosha, jise santan aur swasthya ke liye mahatvapurna maana gaya.|दोनों की नाड़ी (आदि, मध्य, अंत्य) एक हो तो 0 अंक = नाड़ी दोष, जिसे संतान और स्वास्थ्य के लिए महत्वपूर्ण माना गया।",
          src: "Muhurta Chintamani"
        }
      ]
    },
    {
      id: "upaya",
      name: "Upaya aur Medical Jyotish|उपाय और चिकित्सा ज्योतिष|उपायाः आयुर्ज्योतिषं च",
      items: [
        {
          q: "Guru ka ratna kaunsa hai?|गुरु का रत्न कौन सा है?|गुरोः रत्नं किम्?",
          o: ["Pukhraj (peela pukhraj)|पुखराज (पीला पुखराज)|पुष्परागः", "Panna|पन्ना|मरकतम्", "Neelam|नीलम|नीलम्", "Moonga|मूंगा|प्रवालम्"],
          w: "Su-Manikya, Ch-Moti, Ma-Moonga, Bu-Panna, Gu-Pukhraj, Sk-Heera, Sa-Neelam, Ra-Gomed, Ke-Lehsunia.|सू-माणिक्य, चं-मोती, मं-मूंगा, बु-पन्ना, गु-पुखराज, शु-हीरा, श-नीलम, रा-गोमेद, के-लहसुनिया।",
          src: "Mani-mala parampara|मणिमाला परंपरा"
        },
        {
          q: "Ratna pehnane ka sahi siddhant kya hai?|रत्न पहनाने का सही सिद्धांत क्या है?|रत्नधारणस्य सिद्धान्तः कः?",
          o: ["Kundali ke shubh (lagnesh, trikonesh, yogakaraka) graha ko majboot karne ke liye|कुंडली के शुभ (लग्नेश, त्रिकोणेश, योगकारक) ग्रह को मज़बूत करने के लिए|शुभग्रहबलवर्धनाय", "Jo graha sabse kharab ho, uska ratna|जो ग्रह सबसे खराब हो, उसका रत्न|पापग्रहस्य", "Sabko apni rashi ka ratna|सबको अपनी राशि का रत्न|राशिरत्नं सर्वेभ्यः", "Sabse mehenga ratna sabse achha|सबसे महंगा रत्न सबसे अच्छा|महार्घं श्रेष्ठम्"],
          w: "Ratna graha ki shakti badhata hai, achha-bura dono. Maraka ya dusthana swami ka ratna nuksaan kar sakta hai. Kharab graha ke liye daan, mantra, seva.|रत्न ग्रह की शक्ति बढ़ाता है, अच्छा-बुरा दोनों। मारक या दुःस्थान स्वामी का रत्न नुकसान कर सकता है। खराब ग्रह के लिए दान, मंत्र, सेवा।",
          src: "Parampara|परंपरा"
        },
        {
          q: "Shani ko shant karne ka paramparik upaya?|शनि को शांत करने का पारंपरिक उपाय?|शनिशान्तेः उपायः कः?",
          o: ["Shanivar ko kala til, sarson tel, loha daan; mazdooron-bujurgon ki seva; anushasan|शनिवार को काला तिल, सरसों तेल, लोहा दान; मज़दूरों-बुज़ुर्गों की सेवा; अनुशासन|तिलतैललोहदानं सेवा च", "Bina jaanch Neelam pehnna|बिना जाँच नीलम पहनना|परीक्षां विना नीलधारणम्", "Ravivar ko laal vastra daan|रविवार को लाल वस्त्र दान|रविवासरे रक्तवस्त्रदानम्", "Kuch na karna, darr kar rehna|कुछ न करना, डर कर रहना|भयम्"],
          w: "Shani karma aur seva ka graha hai: mehnat, imaandari, garibon ki madad sabse bada upaya. Neelam tez asar wala ratna hai, bina jaanch kabhi nahi.|शनि कर्म और सेवा का ग्रह है: मेहनत, ईमानदारी, गरीबों की मदद सबसे बड़ा उपाय। नीलम तेज़ असर वाला रत्न है, बिना जाँच कभी नहीं।",
          src: "Parampara|परंपरा"
        },
        {
          q: "Surya ko majboot karne ka saral dainik upaya?|सूर्य को मज़बूत करने का सरल दैनिक उपाय?|सूर्यबलाय दैनिकोपायः कः?",
          o: ["Sooryoday ke samay taambe ke lote se arghya, Aditya Hridayam path|सूर्योदय के समय तांबे के लोटे से अर्घ्य, आदित्य हृदयम् पाठ|ताम्रपात्रेण अर्घ्यम् आदित्यहृदयं च", "Raat ko doodh daan|रात को दूध दान|रात्रौ क्षीरदानम्", "Shanivar ko tel daan|शनिवार को तेल दान|शनिवासरे तैलदानम्", "Hara vastra pehnna|हरा वस्त्र पहनना|हरितवस्त्रम्"],
          w: "Surya = atma, pita, aatmavishvas, sarkar. Subah ki dhoop aur arghya: jyotish aur Ayurveda dono ke hisaab se labhkari dinacharya.|सूर्य = आत्मा, पिता, आत्मविश्वास, सरकार। सुबह की धूप और अर्घ्य: ज्योतिष और आयुर्वेद दोनों के हिसाब से लाभकारी दिनचर्या।",
          src: "Valmiki Ramayana (Aditya Hridayam); parampara"
        },
        {
          q: "Kalapurusha mein Mesha rashi sharir ke kis ang ko darshati hai?|कालपुरुष में मेष राशि शरीर के किस अंग को दर्शाती है?|कालपुरुषे मेषः किम् अङ्गम्?",
          o: ["Sir|सिर|शिरः", "Pair|पैर|पादौ", "Pet|पेट|उदरम्", "Ghutne|घुटने|जानुनी"],
          w: "Mesha sir, Vrishabha mukh, Mithuna bhuja-kandhe, Karka hridaya, Simha pet, Kanya kamar, Tula basti (neeche pet), Vrishchika guhya ang, Dhanu jaangh, Makara ghutne, Kumbha pindli, Meena pair.|मेष सिर, वृषभ मुख, मिथुन भुजा-कंधे, कर्क हृदय, सिंह पेट, कन्या कमर, तुला बस्ति (नीचे पेट), वृश्चिक गुह्य अंग, धनु जांघ, मकर घुटने, कुंभ पिंडली, मीन पैर।",
          src: "BPHS Ch. 4"
        },
        {
          q: "BPHS ke anusaar Shani kis dosha-prakriti ka graha hai?|BPHS के अनुसार शनि किस दोष-प्रकृति का ग्रह है?|पराशरमते शनिः कस्य धातोः?",
          o: ["Vata|वात|वातः", "Pitta|पित्त|पित्तम्", "Kapha|कफ|कफः", "Tridosha|त्रिदोष|त्रिधातुः"],
          w: "Surya-Mangal: Pitta. Chandra-Shukra: Vata-Kapha. Guru: Kapha. Budha: tridosha (mishra). Shani: Vata. Yahi Jyotish aur Ayurveda ka pul hai.|सूर्य-मंगल: पित्त। चंद्र-शुक्र: वात-कफ। गुरु: कफ। बुध: त्रिदोष (मिश्र)। शनि: वात। यही ज्योतिष और आयुर्वेद का पुल है।",
          src: "BPHS Ch. 3"
        },
        {
          q: "BPHS ke anusaar Guru kis dosha ka graha hai?|BPHS के अनुसार गुरु किस दोष का ग्रह है?|पराशरमते गुरुः कस्य धातोः?",
          o: ["Kapha|कफ|कफः", "Vata|वात|वातः", "Pitta|पित्त|पित्तम्", "Vata-Pitta|वात-पित्त|वातपित्तम्"],
          w: "Guru vistaar aur poshan ka graha hai: kapha, med (charbi), yakrit (liver). Guru peedit ho to motapa-madhumeha ki pravritti dekhte hain.|गुरु विस्तार और पोषण का ग्रह है: कफ, मेद (चर्बी), यकृत (लिवर)। गुरु पीड़ित हो तो मोटापा-मधुमेह की प्रवृत्ति देखते हैं।",
          src: "BPHS Ch. 3"
        },
        {
          q: "Kisi ki kundali dekhkar mrityu ya talaq ki pakki bhavishyavani karna kaisa hai?|किसी की कुंडली देखकर मृत्यु या तलाक की पक्की भविष्यवाणी करना कैसा है?|जातकं दृष्ट्वा मृत्युविवाहविच्छेदयोः निश्चितकथनं कथम्?",
          o: ["Anuchit: sambhavna aur saavdhani batayein, dar nahi; zaroorat ho to doctor/vakil ke paas bhejein|अनुचित: संभावना और सावधानी बताएं, डर नहीं; ज़रूरत हो तो डॉक्टर/वकील के पास भेजें|अनुचितम्", "Bilkul sahi, saaf bata dena chahiye|बिल्कुल सही, साफ़ बता देना चाहिए|उचितम्", "Sirf paisa lekar batana chahiye|सिर्फ़ पैसा लेकर बताना चाहिए|धनं गृहीत्वा", "Upaya bechne ke liye zaroori hai|उपाय बेचने के लिए ज़रूरी है|उपायविक्रयाय"],
          w: "Jyotish ek sambhavna-shastra hai, aur bhavishyavani ke prayog mein ise vaigyanik pramaan nahi mila hai. Achha jyotishi himmat aur disha deta hai, dar nahi.|ज्योतिष एक संभावना-शास्त्र है, और भविष्यवाणी के प्रयोगों में इसे वैज्ञानिक प्रमाण नहीं मिला है। अच्छा ज्योतिषी हिम्मत और दिशा देता है, डर नहीं।",
          src: "Naitikta|नैतिकता"
        }
      ]
    }
  ],
  cases: [
    {
      id: "karka-career",
      title: "Karka lagna: career ka sawaal|कर्क लग्न: करियर का सवाल",
      intro: "Ankit (24) poochhta hai: 'Mujhe naukri karni chahiye ya apna kaam? Mere andar leadership hai kya?' Uski kundali neeche hai (Karka lagna).|अंकित (24) पूछता है: 'मुझे नौकरी करनी चाहिए या अपना काम? मेरे अंदर लीडरशिप है क्या?' उसकी कुंडली नीचे है (कर्क लग्न)।",
      chart: { lagna: 4, p: { Mo: 1, Sa: 4, Ra: 3, Ma: 5, Ju: 7, Ke: 9, Su: 10, Me: 10, Ve: 11 } },
      steps: [
        {
          q: "Lagnesh kaun hai aur kahan baitha hai?|लग्नेश कौन है और कहाँ बैठा है?",
          o: ["Chandra, lagna mein apni rashi (Karka) mein|चंद्र, लग्न में अपनी राशि (कर्क) में", "Surya, 10th mein|सूर्य, 10वें में", "Mangal, 5th mein|मंगल, 5वें में", "Guru, 7th mein|गुरु, 7वें में"],
          w: "Karka ka swami Chandra; woh lagna mein swagrihi hai: vyaktitva aur mann majboot.|कर्क का स्वामी चंद्र; वह लग्न में स्वगृही है: व्यक्तित्व और मन मज़बूत।"
        },
        {
          q: "Is lagna ka yogakaraka kaun aur uski sthiti?|इस लग्न का योगकारक कौन और उसकी स्थिति?",
          o: ["Mangal: 5th aur 10th ka swami, 5th mein Vrishchika (swagrihi)|मंगल: 5वें और 10वें का स्वामी, 5वें में वृश्चिक (स्वगृही)", "Shani: 7th-8th ka swami|शनि: 7वें-8वें का स्वामी", "Guru: 6th-9th ka swami, neecha|गुरु: 6ठे-9वें का स्वामी, नीच", "Shukra: 4th-11th ka swami|शुक्र: 4थे-11वें का स्वामी"],
          w: "Karka lagna ka yogakaraka Mangal apni rashi mein trikona mein: karma aur buddhi dono majboot.|कर्क लग्न का योगकारक मंगल अपनी राशि में त्रिकोण में: कर्म और बुद्धि दोनों मज़बूत।"
        },
        {
          q: "Shani 4th bhava (Tula) mein: kaunsa yoga?|शनि 4थे भाव (तुला) में: कौन सा योग?",
          o: ["Shasha Mahapurusha yoga (uchcha Shani kendra mein)|शश महापुरुष योग (उच्च शनि केंद्र में)", "Hamsa yoga|हंस योग", "Kemadruma yoga|केमद्रुम योग", "Koi yoga nahi|कोई योग नहीं"],
          w: "Shani Tula mein uchcha aur 4th kendra hai = Shasha yoga: logon ko sambhalne ki kshamata, anushasan.|शनि तुला में उच्च और 4था केंद्र है = शश योग: लोगों को संभालने की क्षमता, अनुशासन।"
        },
        {
          q: "Guru 7th mein Makara (neecha) mein hai. Sahi vishleshan?|गुरु 7वें में मकर (नीच) में है। सही विश्लेषण?",
          o: ["Neecha hai, par Makara ka swami Shani kendra mein hone se neechabhanga; Chandra se kendra mein hone se Gajakesari bhi|नीच है, पर मकर का स्वामी शनि केंद्र में होने से नीचभंग; चंद्र से केंद्र में होने से गजकेसरी भी", "Guru bilkul kharab hai, Pukhraj turant pehnayein|गुरु बिल्कुल खराब है, पुखराज तुरंत पहनाएं", "Guru ka koi asar nahi|गुरु का कोई असर नहीं", "Isse Kaal Sarp banta hai|इससे काल सर्प बनता है"],
          w: "Ek hi graha ko kai niyamon se jaanchna padta hai. Chandra (H1) se Guru 7th = kendra = Gajakesari. Shani (Makara swami) lagna se kendra = neechabhanga.|एक ही ग्रह को कई नियमों से जांचना पड़ता है। चंद्र (H1) से गुरु 7वां = केंद्र = गजकेसरी। शनि (मकर स्वामी) लग्न से केंद्र = नीचभंग।"
        },
        {
          q: "10th bhava (career) ka vishleshan?|10वें भाव (करियर) का विश्लेषण?",
          o: ["Uchcha Surya + Budha (Budhaditya): prashasan, sarkari kshetra, management, sanchar mein netritva|उच्च सूर्य + बुध (बुधादित्य): प्रशासन, सरकारी क्षेत्र, मैनेजमेंट, संचार में नेतृत्व", "10th khaali hai, career nahi banega|10वां खाली है, करियर नहीं बनेगा", "Sirf kheti|सिर्फ़ खेती", "Videsh mein mazdoori|विदेश में मज़दूरी"],
          w: "10th mein Mesha ka uchcha Surya aur Budha, 10th ka swami Mangal 5th mein swagrihi: netritva aur vyavasthapan ke kaam uchit.|10वें में मेष का उच्च सूर्य और बुध, 10वें का स्वामी मंगल 5वें में स्वगृही: नेतृत्व और व्यवस्थापन के काम उचित।"
        }
      ],
      guru: "Is kundali mein lagna (Chandra swagrihi), yogakaraka (Mangal swagrihi), Shasha yoga, Gajakesari (neechabhanga ke saath) aur 10th mein uchcha Surya: netritva ke achhe sanket. Agla kadam: chal rahi dasha dekho. Jo graha dasha de raha hai, usi ke bhava ke kaam us samay safal honge.|इस कुंडली में लग्न (चंद्र स्वगृही), योगकारक (मंगल स्वगृही), शश योग, गजकेसरी (नीचभंग के साथ) और 10वें में उच्च सूर्य: नेतृत्व के अच्छे संकेत। अगला कदम: चल रही दशा देखो। जो ग्रह दशा दे रहा है, उसी के भाव के काम उस समय सफल होंगे।",
      bolein: "“Aapki kundali mein netritva aur vyavastha sambhalne ke achhe yog hain. Pehle kisi sanstha mein anubhav lekar team sambhalna seekhiye; dasha ke anusaar apna kaam shuru karne ka samay hum saath mein dekhenge.”|“आपकी कुंडली में नेतृत्व और व्यवस्था संभालने के अच्छे योग हैं। पहले किसी संस्था में अनुभव लेकर टीम संभालना सीखिए; दशा के अनुसार अपना काम शुरू करने का समय हम साथ में देखेंगे।”",
      savdhan: "Kundali disha deti hai, guarantee nahi. Mehnat aur kaushal ki jagah upaya mat bechiye.|कुंडली दिशा देती है, गारंटी नहीं। मेहनत और कौशल की जगह उपाय मत बेचिए।"
    },
    {
      id: "mesha-vivah",
      title: "Mesha lagna: vivah mein deri|मेष लग्न: विवाह में देरी",
      intro: "Neha (29) ke parivar ki chinta: vivah mein deri ho rahi hai, ek pandit ne 'bhayankar manglik dosha' bataya. Kundali (Mesha lagna) neeche hai.|नेहा (29) के परिवार की चिंता: विवाह में देरी हो रही है, एक पंडित ने 'भयंकर मांगलिक दोष' बताया। कुंडली (मेष लग्न) नीचे है।",
      chart: { lagna: 1, p: { Ra: 3, Su: 5, Me: 5, Ve: 6, Ma: 7, Ju: 9, Ke: 9, Mo: 10, Sa: 11 } },
      steps: [
        {
          q: "7th bhava ka swami kaun aur kahan?|7वें भाव का स्वामी कौन और कहाँ?",
          o: ["Shukra, 6th bhava mein (Kanya)|शुक्र, 6ठे भाव में (कन्या)", "Mangal, 7th mein|मंगल, 7वें में", "Budha, 5th mein|बुध, 5वें में", "Guru, 9th mein|गुरु, 9वें में"],
          w: "Mesha se 7th = Tula, swami Shukra. Shukra 6th (dusthana) mein aur Kanya mein neecha: vivah sambandhi deri ka ek sanket.|मेष से 7वां = तुला, स्वामी शुक्र। शुक्र 6ठे (दुःस्थान) में और कन्या में नीच: विवाह संबंधी देरी का एक संकेत।"
        },
        {
          q: "Kya lagna se Manglik dosha hai?|क्या लग्न से मांगलिक दोष है?",
          o: ["Haan, Mangal 7th bhava mein hai|हाँ, मंगल 7वें भाव में है", "Nahi, Mangal 7th mein ho to dosha nahi|नहीं, मंगल 7वें में हो तो दोष नहीं", "Sirf 6th ka Mangal manglik hota hai|सिर्फ़ 6ठे का मंगल मांगलिक होता है", "Manglik sirf ladkon ka hota hai|मांगलिक सिर्फ़ लड़कों का होता है"],
          w: "Mangal 1, 2, 4, 7, 8, 12 mein = manglik. Yahan 7th mein. Par yeh 'bhayankar' nahi, ek saamanya sthiti hai; lagbhag har doosri kundali kisi na kisi tarah manglik hoti hai.|मंगल 1, 2, 4, 7, 8, 12 में = मांगलिक। यहाँ 7वें में। पर यह 'भयंकर' नहीं, एक सामान्य स्थिति है; लगभग हर दूसरी कुंडली किसी न किसी तरह मांगलिक होती है।"
        },
        {
          q: "Neecha Shukra ka neechabhanga hai kya?|नीच शुक्र का नीचभंग है क्या?",
          o: ["Nahi: Kanya ka swami Budha (5th) aur Meena ka swami Guru (9th) lagna/Chandra se kendra mein nahi|नहीं: कन्या का स्वामी बुध (5वें) और मीन का स्वामी गुरु (9वें) लग्न/चंद्र से केंद्र में नहीं", "Haan, kyunki Shukra 6th mein hai|हाँ, क्योंकि शुक्र 6ठे में है", "Haan, kyunki Surya 5th mein hai|हाँ, क्योंकि सूर्य 5वें में है", "Neechabhanga hota hi nahi|नीचभंग होता ही नहीं"],
          w: "Budha H5 aur Guru H9: lagna (H1) se kendra nahi; Chandra (H10) se bhi kramashah 8th aur 12th. Isliye yahan saral niyam se neechabhanga nahi banta.|बुध H5 और गुरु H9: लग्न (H1) से केंद्र नहीं; चंद्र (H10) से भी क्रमशः 8वां और 12वां। इसलिए यहाँ सरल नियम से नीचभंग नहीं बनता।"
        },
        {
          q: "Parivar ko sabse uchit salah?|परिवार को सबसे उचित सलाह?",
          o: ["Manglik ke saath manglik ya parihar wali kundali milayein; dar na failayein; Shukra ke liye Shukravar daan, Lakshmi/Durga puja; ratna jaanch-parakh ke baad hi|मांगलिक के साथ मांगलिक या परिहार वाली कुंडली मिलाएं; डर न फैलाएं; शुक्र के लिए शुक्रवार दान, लक्ष्मी/दुर्गा पूजा; रत्न जाँच-परख के बाद ही", "Vivah kabhi nahi ho sakta|विवाह कभी नहीं हो सकता", "Turant heera pehnayein|तुरंत हीरा पहनाएं", "Ped se vivah karwana anivarya hai|पेड़ से विवाह करवाना अनिवार्य है"],
          w: "Mesha lagna ke liye Shukra 2nd aur 7th ka swami (maraka) hai, isliye heera bina soche dena theek nahi. Daan-puja aur sahi milan surakshit upaya hain.|मेष लग्न के लिए शुक्र 2रे और 7वें का स्वामी (मारक) है, इसलिए हीरा बिना सोचे देना ठीक नहीं। दान-पूजा और सही मिलान सुरक्षित उपाय हैं।"
        }
      ],
      guru: "Vivah ke prashna ka 80/20: 7th bhava, 7th swami, Shukra (stri ke liye Guru bhi), Navamsha, aur chal rahi dasha. Manglik dosha ek saamanya sthiti hai; uska kaam sirf milan mein santulan hai.|विवाह के प्रश्न का 80/20: 7वां भाव, 7वां स्वामी, शुक्र (स्त्री के लिए गुरु भी), नवांश, और चल रही दशा। मांगलिक दोष एक सामान्य स्थिति है; उसका काम सिर्फ़ मिलान में संतुलन है।",
      bolein: "“Yeh dosha ghabrane wala nahi hai. Milti-julti kundali dekhiye, aur Shukravar ko daan-puja kijiye. Vivah ka samay dasha dekhkar batayenge.”|“यह दोष घबराने वाला नहीं है। मिलती-जुलती कुंडली देखिए, और शुक्रवार को दान-पूजा कीजिए। विवाह का समय दशा देखकर बताएंगे।”",
      savdhan: "Ped-vivah ya mehenge anushthan ki zabardasti mat kijiye. Ladki par dosh ka bojh daalna anuchit hai.|पेड़-विवाह या महंगे अनुष्ठान की ज़बरदस्ती मत कीजिए। लड़की पर दोष का बोझ डालना अनुचित है।"
    },
    {
      id: "simha-sadesati",
      title: "Sade Sati ka dar|साढ़ेसाती का डर",
      intro: "Vinod (45) ki janm rashi (Chandra) Mesha hai. Kisi ne kaha 'Sade Sati shuru ho gayi, sab barbaad hoga'. Maan lijiye Shani is samay Meena rashi mein gochar kar raha hai (2025-2027). Janm nakshatra Bharani hai.|विनोद (45) की जन्म राशि (चंद्र) मेष है। किसी ने कहा 'साढ़ेसाती शुरू हो गई, सब बर्बाद होगा'। मान लीजिए शनि इस समय मीन राशि में गोचर कर रहा है (2025-2027)। जन्म नक्षत्र भरणी है।",
      chart: { lagna: 5, p: { Ve: 3, Su: 4, Me: 4, Sa: 7, Ra: 6, Mo: 9, Ma: 11, Ju: 12, Ke: 12 } },
      steps: [
        {
          q: "Shani Meena mein aur Chandra Mesha mein: Sade Sati ka kaunsa charan?|शनि मीन में और चंद्र मेष में: साढ़ेसाती का कौन सा चरण?",
          o: ["Pehla charan (Chandra se 12th)|पहला चरण (चंद्र से 12वां)", "Doosra charan (Chandra par)|दूसरा चरण (चंद्र पर)", "Teesra charan (Chandra se 2nd)|तीसरा चरण (चंद्र से 2रा)", "Sade Sati nahi hai|साढ़ेसाती नहीं है"],
          w: "Mesha se 12th rashi Meena hai. Shani ke Mesha mein aane par doosra, Vrishabha mein teesra charan: kul ~7.5 varsh.|मेष से 12वीं राशि मीन है। शनि के मेष में आने पर दूसरा, वृषभ में तीसरा चरण: कुल ~7.5 वर्ष।"
        },
        {
          q: "Kundali mein Shani ki apni sthiti kaisi hai?|कुंडली में शनि की अपनी स्थिति कैसी है?",
          o: ["7th kendra mein Kumbha (swagrihi): Shasha yoga|7वें केंद्र में कुंभ (स्वगृही): शश योग", "Neecha, 8th mein|नीच, 8वें में", "Uchcha, 12th mein|उच्च, 12वें में", "Rahu ke saath|राहु के साथ"],
          w: "Simha lagna se 7th = Kumbha, Shani ki apni rashi, kendra mein = Shasha yoga. Majboot Shani ki Sade Sati aksar mehnat ke saath unnati deti hai.|सिंह लग्न से 7वां = कुंभ, शनि की अपनी राशि, केंद्र में = शश योग। मज़बूत शनि की साढ़ेसाती अक्सर मेहनत के साथ उन्नति देती है।"
        },
        {
          q: "Bharani nakshatra: janm ki pehli mahadasha kiski thi?|भरणी नक्षत्र: जन्म की पहली महादशा किसकी थी?",
          o: ["Shukra|शुक्र", "Ketu|केतु", "Surya|सूर्य", "Chandra|चंद्र"],
          w: "Ashwini-Ketu, Bharani-Shukra, Krittika-Surya. Gochar ka asar chal rahi dasha ke saath milakar dekhte hain.|अश्विनी-केतु, भरणी-शुक्र, कृत्तिका-सूर्य। गोचर का असर चल रही दशा के साथ मिलाकर देखते हैं।"
        },
        {
          q: "Vinod ko kya salah denge?|विनोद को क्या सलाह देंगे?",
          o: ["Ghabraiye nahi; Shani aapki kundali mein majboot hai. Anushasan, imaandari, Shanivar seva-daan, aur bade nirnay dhyan se|घबराइए नहीं; शनि आपकी कुंडली में मज़बूत है। अनुशासन, ईमानदारी, शनिवार सेवा-दान, और बड़े निर्णय ध्यान से", "Sab barbaad hoga, mehenga anushthan karwaiye|सब बर्बाद होगा, महंगा अनुष्ठान करवाइए", "Turant Neelam pehniye|तुरंत नीलम पहनिए", "Saade saat saal koi kaam mat kijiye|साढ़े सात साल कोई काम मत कीजिए"],
          w: "Simha lagna ke liye Shani 6th-7th ka swami hai; Neelam ka nirnay saavdhani se. Seva aur anushasan har haal mein surakshit upaya hain.|सिंह लग्न के लिए शनि 6ठे-7वें का स्वामी है; नीलम का निर्णय सावधानी से। सेवा और अनुशासन हर हाल में सुरक्षित उपाय हैं।"
        }
      ],
      guru: "Sade Sati ka phal teen cheezon par: (1) kundali mein Shani ki sthiti, (2) chal rahi dasha, (3) Chandra ki shakti. Yahan Shani swagrihi kendra mein hai, isliye yeh samay zimmedari aur mehnat se unnati ka ho sakta hai.|साढ़ेसाती का फल तीन चीज़ों पर: (1) कुंडली में शनि की स्थिति, (2) चल रही दशा, (3) चंद्र की शक्ति। यहाँ शनि स्वगृही केंद्र में है, इसलिए यह समय ज़िम्मेदारी और मेहनत से उन्नति का हो सकता है।",
      bolein: "“Sade Sati ka matlab barbaadi nahi hai. Aapki kundali mein Shani majboot hai. Mehnat aur imaandari rakhiye, Shanivar ko kisi zaroorat-mand ki madad kijiye.”|“साढ़ेसाती का मतलब बर्बादी नहीं है। आपकी कुंडली में शनि मज़बूत है। मेहनत और ईमानदारी रखिए, शनिवार को किसी ज़रूरतमंद की मदद कीजिए।”",
      savdhan: "Dar ke naam par paise lena ya mehenge upaya thopna anuchit hai.|डर के नाम पर पैसे लेना या महंगे उपाय थोपना अनुचित है।"
    },
    {
      id: "kanya-swasthya",
      title: "Kundali aur swasthya ki pravritti|कुंडली और स्वास्थ्य की प्रवृत्ति",
      intro: "Sunita (50) jodon ke dard aur kabz se pareshan hain. Unhone poochha: 'Meri kundali mein kya rog likha hai?' Kundali (Kanya lagna) neeche hai.|सुनीता (50) जोड़ों के दर्द और कब्ज़ से परेशान हैं। उन्होंने पूछा: 'मेरी कुंडली में क्या रोग लिखा है?' कुंडली (कन्या लग्न) नीचे है।",
      chart: { lagna: 6, p: { Mo: 2, Ke: 3, Ve: 4, Su: 5, Me: 5, Sa: 6, Ma: 8, Ra: 9, Ju: 10 } },
      steps: [
        {
          q: "Rog ka mukhya bhava aur usmein baitha graha?|रोग का मुख्य भाव और उसमें बैठा ग्रह?",
          o: ["6th bhava, Shani (Kumbha mein swagrihi)|6ठा भाव, शनि (कुंभ में स्वगृही)", "8th bhava, Mangal|8वां भाव, मंगल", "12th bhava, khaali|12वां भाव, खाली", "1st bhava, Chandra|1ला भाव, चंद्र"],
          w: "Kanya se 6th = Kumbha, Shani wahan apni rashi mein. 6th = rog; Shani = Vata aur purane (chronic) rog.|कन्या से 6ठा = कुंभ, शनि वहाँ अपनी राशि में। 6ठा = रोग; शनि = वात और पुराने (क्रोनिक) रोग।"
        },
        {
          q: "BPHS ke anusaar is Shani se kis dosha ki pravritti?|BPHS के अनुसार इस शनि से किस दोष की प्रवृत्ति?",
          o: ["Vata: jodon ka dard, kabz, rookhapan|वात: जोड़ों का दर्द, कब्ज़, रूखापन", "Pitta: jalan, acidity|पित्त: जलन, एसिडिटी", "Kapha: motapa, balgam|कफ: मोटापा, बलगम", "Koi nahi|कोई नहीं"],
          w: "Shani = Vata. Unke lakshan (jodon ka dard, kabz) bhi Vata ke hain. Kundali pravritti dikhati hai; nidan Ayurveda ki pariksha se hota hai.|शनि = वात। उनके लक्षण (जोड़ों का दर्द, कब्ज़) भी वात के हैं। कुंडली प्रवृत्ति दिखाती है; निदान आयुर्वेद की परीक्षा से होता है।"
        },
        {
          q: "Kalapurusha mein Kumbha (6th ki rashi) kis ang ko darshati hai?|कालपुरुष में कुंभ (6ठे की राशि) किस अंग को दर्शाती है?",
          o: ["Pindli aur takhne|पिंडली और टखने", "Sir|सिर", "Hridaya|हृदय", "Aankhen|आँखें"],
          w: "Kumbha = jangha/pindli. Pairon mein Vata ka dard (pindli mein ainthan) ka sanket mil sakta hai.|कुंभ = जंघा/पिंडली। पैरों में वात का दर्द (पिंडली में ऐंठन) का संकेत मिल सकता है।"
        },
        {
          q: "Sahi milijuli salah?|सही मिलीजुली सलाह?",
          o: ["Vata-shamak aahar-vihar, til tel abhyanga; Shanivar seva-daan; dard badhe ya sujan ho to doctor se jaanch|वात-शामक आहार-विहार, तिल तेल अभ्यंग; शनिवार सेवा-दान; दर्द बढ़े या सूजन हो तो डॉक्टर से जाँच", "Kundali mein likha hai, kuch nahi ho sakta|कुंडली में लिखा है, कुछ नहीं हो सकता", "Sirf Neelam pehniye, dawa band|सिर्फ़ नीलम पहनिए, दवा बंद", "Upvas aur thanda paani|उपवास और ठंडा पानी"],
          w: "Yeh hai jyotish + Ayurveda ka sahi milan: Daivavyapashraya (daan, seva) + Yuktivyapashraya (aahar, abhyanga). Dawa band karwana kabhi nahi.|यह है ज्योतिष + आयुर्वेद का सही मिलान: दैवव्यपाश्रय (दान, सेवा) + युक्तिव्यपाश्रय (आहार, अभ्यंग)। दवा बंद करवाना कभी नहीं।"
        }
      ],
      guru: "Medical jyotish ka 80/20: 6th (rog), 8th (purane/gupt rog), 12th (aspatal), lagna-lagnesh (jeevan-shakti), graha ka dosha (BPHS) aur Kalapurusha ang. Isse 'pravritti' bataiye aur Ayurveda se ilaj; jyotish se nidan kabhi nahi.|चिकित्सा ज्योतिष का 80/20: 6ठा (रोग), 8वां (पुराने/गुप्त रोग), 12वां (अस्पताल), लग्न-लग्नेश (जीवन-शक्ति), ग्रह का दोष (BPHS) और कालपुरुष अंग। इससे 'प्रवृत्ति' बताइए और आयुर्वेद से इलाज; ज्योतिष से निदान कभी नहीं।",
      bolein: "“Aapki kundali mein Vata ki pravritti dikhti hai, aur aapke lakshan bhi wahi keh rahe hain. Garam-snigdha aahar, tel maalish aur Shanivar ko seva shuru kijiye; dard badhe to jaanch zaroor karaiye.”|“आपकी कुंडली में वात की प्रवृत्ति दिखती है, और आपके लक्षण भी वही कह रहे हैं। गर्म-स्निग्ध आहार, तेल मालिश और शनिवार को सेवा शुरू कीजिए; दर्द बढ़े तो जाँच ज़रूर कराइए।”",
      savdhan: "Kundali dekhkar kabhi dawa band na karwayein, na kisi gambhir rog ka 'nidan' karein.|कुंडली देखकर कभी दवा बंद न करवाएं, न किसी गंभीर रोग का 'निदान' करें।"
    }
  ]
};
