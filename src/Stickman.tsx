import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const CHANNEL_NAME_TOP = 'KHANBROZ';
const CHANNEL_NAME_BOTTOM = 'TOON';

type CharId = 'maa' | 'sonu' | 'raju' | 'seth' | 'mukhiya';
type Emotion = 'normal' | 'happy' | 'sad' | 'angry' | 'sleepy' | 'shock' | 'sweat';
type EnvType =
  | 'village'
  | 'drought'
  | 'canal'
  | 'harvest'
  | 'market'
  | 'night_forest'
  | 'panchayat'
  | 'celebration';

interface SceneData {
  speaker: 'NARRATOR' | 'MAA' | 'SONU' | 'RAJU' | 'SETH';
  name: string;
  text: string;
  chapter: string;
  env: EnvType;
  left: CharId;
  right: CharId;
  leftEmo: Emotion;
  rightEmo: Emotion;
  zoomFrom: number;
  zoomTo: number;
  focus: 'center' | 'left' | 'right';
}

const SCENES: SceneData[] = [
  {speaker: 'NARRATOR', name: 'कहानी', text: 'चंदनपुर गाँव में एक गरीब माँ अपने दो बेटों, राजू और सोनू के साथ रहती थी।', chapter: 'भाग 1: दो भाइयों की कहानी', env: 'village', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'बड़ा बेटा राजू बेहद आलसी था, जबकि छोटा बेटा सोनू दिन-रात मेहनत करता था।', chapter: 'भाग 1: दो भाइयों की कहानी', env: 'village', left: 'raju', right: 'sonu', leftEmo: 'sleepy', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'MAA', name: 'माँ', text: 'बेटा राजू, सूरज सिर पर आ गया है! उठ जा और सोनू के साथ खेतों में चल।', chapter: 'भाग 1: दो भाइयों की कहानी', env: 'village', left: 'maa', right: 'raju', leftEmo: 'angry', rightEmo: 'sleepy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'RAJU', name: 'राजू', text: 'अरे माँ, मेरे पेट में बहुत दर्द हो रहा है! इतनी धूप में मैं काम नहीं कर सकता।', chapter: 'भाग 1: दो भाइयों की कहानी', env: 'village', left: 'maa', right: 'raju', leftEmo: 'sad', rightEmo: 'sleepy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'SONU', name: 'सोनू', text: 'कोई बात नहीं माँ, भैया को आराम करने दो। मैं अकेला ही खेत का सारा काम कर लूँगा।', chapter: 'भाग 1: दो भाइयों की कहानी', env: 'village', left: 'maa', right: 'sonu', leftEmo: 'sad', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'MAA', name: 'माँ', text: 'सोनू, तू ही मेरा असली सहारा है बेटा। भगवान तेरी मेहनत का फल ज़रूर देगा।', chapter: 'भाग 1: दो भाइयों की कहानी', env: 'village', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'सोनू सुबह से शाम तक खेत में पसीना बहाता, और राजू पेड़ की छांव में खर्राटे भरता।', chapter: 'भाग 1: दो भाइयों की कहानी', env: 'village', left: 'raju', right: 'sonu', leftEmo: 'sleepy', rightEmo: 'sweat', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'RAJU', name: 'राजू', text: 'ये सोनू भी कितना पागल है! दिन भर मिट्टी में हाथ गंदे करता है और मिलता कुछ नहीं।', chapter: 'भाग 1: दो भाइयों की कहानी', env: 'village', left: 'raju', right: 'sonu', leftEmo: 'happy', rightEmo: 'sweat', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SONU', name: 'सोनू', text: 'भैया, मेहनत करने से कभी किसी का नुकसान नहीं होता। देखना एक दिन हमारी किस्मत बदलेगी।', chapter: 'भाग 1: दो भाइयों की कहानी', env: 'village', left: 'raju', right: 'sonu', leftEmo: 'sleepy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'RAJU', name: 'राजू', text: 'हाँ हाँ, देख लेंगे तेरी किस्मत! जा, मुझे अब सोने दे, नींद खराब मत कर।', chapter: 'भाग 1: दो भाइयों की कहानी', env: 'village', left: 'raju', right: 'sonu', leftEmo: 'sleepy', rightEmo: 'sad', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},

  {speaker: 'NARRATOR', name: 'कहानी', text: 'एक दिन गाँव का सबसे लालची साहूकार सेठ धनीराम उनके दरवाज़े पर आ धमका।', chapter: 'भाग 2: सेठ धनीराम का कर्ज़', env: 'village', left: 'seth', right: 'maa', leftEmo: 'angry', rightEmo: 'shock', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'अरे ओ रामू की माँ! बाहर निकल! तेरे पति ने मुझसे पचास हज़ार रुपये उधार लिए थे!', chapter: 'भाग 2: सेठ धनीराम का कर्ज़', env: 'village', left: 'seth', right: 'maa', leftEmo: 'angry', rightEmo: 'shock', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'MAA', name: 'माँ', text: 'सेठ जी, फसल कटते ही हम थोड़ा-थोड़ा करके आपका सारा कर्ज़ चुका देंगे!', chapter: 'भाग 2: सेठ धनीराम का कर्ज़', env: 'village', left: 'seth', right: 'maa', leftEmo: 'angry', rightEmo: 'sad', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'बकवास बंद कर! छह महीने में पूरे पैसे नहीं दिए, तो तेरा घर और खेत दोनों नीलाम कर दूँगा!', chapter: 'भाग 2: सेठ धनीराम का कर्ज़', env: 'village', left: 'seth', right: 'maa', leftEmo: 'angry', rightEmo: 'sad', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'RAJU', name: 'राजू', text: 'बाप रे! सेठ तो घर छीन लेगा! मैं यहाँ से शहर भाग जाता हूँ, वरना मुझे भी मजदूरी करनी पड़ेगी!', chapter: 'भाग 2: सेठ धनीराम का कर्ज़', env: 'village', left: 'seth', right: 'raju', leftEmo: 'angry', rightEmo: 'sweat', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'SONU', name: 'सोनू', text: 'ठहरिए सेठ जी! छह महीने के अंदर मैं आपके पूरे पचास हज़ार रुपये ब्याज सहित लौटा दूँगा!', chapter: 'भाग 2: सेठ धनीराम का कर्ज़', env: 'village', left: 'seth', right: 'sonu', leftEmo: 'shock', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'हा हा हा! तू, एक मामूली लड़का पचास हज़ार कमाएगा? ठीक है, देखता हूँ तेरी औकात!', chapter: 'भाग 2: सेठ धनीराम का कर्ज़', env: 'village', left: 'seth', right: 'sonu', leftEmo: 'happy', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'MAA', name: 'माँ', text: 'बेटा सोनू, इतना बड़ा वादा क्यों किया? हमारे पास तो बीज खरीदने के भी पैसे नहीं हैं!', chapter: 'भाग 2: सेठ धनीराम का कर्ज़', env: 'village', left: 'maa', right: 'sonu', leftEmo: 'sad', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SONU', name: 'सोनू', text: 'माँ, हिम्मत रखो! हमारे पास दो हाथ और उपजाऊ ज़मीन है। हम हार नहीं मानेंगे!', chapter: 'भाग 2: सेठ धनीराम का कर्ज़', env: 'village', left: 'maa', right: 'sonu', leftEmo: 'sad', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},

  {speaker: 'NARRATOR', name: 'कहानी', text: 'लेकिन मुसीबत यहीं खत्म नहीं हुई। उस साल चंदनपुर गाँव में भयंकर सूखा पड़ गया।', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'drought', left: 'maa', right: 'sonu', leftEmo: 'shock', rightEmo: 'shock', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'बारिश की एक बूंद भी नहीं गिरी और सभी किसानों की फसलें धूप में जलने लगीं।', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'drought', left: 'raju', right: 'sonu', leftEmo: 'sad', rightEmo: 'sweat', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'MAA', name: 'माँ', text: 'हे भगवान, ये कैसा इम्तिहान है! बिना पानी के तो हमारी सारी फसल सूख जाएगी!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'drought', left: 'maa', right: 'sonu', leftEmo: 'sad', rightEmo: 'normal', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'RAJU', name: 'राजू', text: 'मैंने तो पहले ही कहा था! अब तो सेठ धनीराम हमारा घर पक्का ले जाएगा!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'drought', left: 'raju', right: 'sonu', leftEmo: 'sweat', rightEmo: 'normal', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SONU', name: 'सोनू', text: 'रुको माँ! गाँव के पीछे पहाड़ी पर एक झरना बहता है। मैं वहाँ से नहर खोदकर पानी लाऊँगा!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'drought', left: 'maa', right: 'sonu', leftEmo: 'shock', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'RAJU', name: 'राजू', text: 'हा हा हा! अकेला लड़का पहाड़ से नहर खोदेगा? भाई, तेरा दिमाग खराब हो गया है!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'drought', left: 'raju', right: 'sonu', leftEmo: 'happy', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SONU', name: 'सोनू', text: 'हँसना है तो हँस लो भैया, लेकिन मैं अपने खेत को सूखने नहीं दूँगा!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'drought', left: 'raju', right: 'sonu', leftEmo: 'happy', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'अगले दिन से सोनू फावड़ा लेकर पहाड़ी की पथरीली ज़मीन खोदने में जुट गया।', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'canal', left: 'maa', right: 'sonu', leftEmo: 'normal', rightEmo: 'sweat', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'उसके हाथों में छाले पड़ गए, पूरा शरीर पसीने से भीग गया, पर उसने हार नहीं मानी।', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'canal', left: 'maa', right: 'sonu', leftEmo: 'sad', rightEmo: 'sweat', zoomFrom: 1.0, zoomTo: 1.03, focus: 'right'},
  {speaker: 'MAA', name: 'माँ', text: 'बेटा, थोड़ा खाना खा ले! सुबह से तूने पानी की एक घूँट भी नहीं पी है!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'canal', left: 'maa', right: 'sonu', leftEmo: 'sad', rightEmo: 'sweat', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SONU', name: 'सोनू', text: 'बस थोड़ा सा रास्ता और बाकी है माँ! आज पानी हमारे खेत तक पहुँच ही जाएगा!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'canal', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'sweat', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'अरे मूर्ख लड़के, पत्थर खोदने से पानी नहीं निकलता! चुपचाप घर की चाबी मुझे सौंप दे!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'canal', left: 'seth', right: 'sonu', leftEmo: 'angry', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SONU', name: 'सोनू', text: 'अभी दो महीने बाकी हैं सेठ जी! और यह देखिए—मेरी मेहनत का चमत्कार!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'canal', left: 'seth', right: 'sonu', leftEmo: 'shock', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'जैसे ही सोनू ने आखिरी पत्थर हटाया, झरने का ठंडा पानी तेज़ी से नहर में बहने लगा!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'canal', left: 'maa', right: 'sonu', leftEmo: 'shock', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'MAA', name: 'माँ', text: 'वाह मेरे लाल! तूने तो असंभव को संभव कर दिखाया! पानी आ गया!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'canal', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'ये कैसे हो गया?! इस लड़के ने तो सचमुच पहाड़ का पानी खेत में मोड़ दिया!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'canal', left: 'seth', right: 'sonu', leftEmo: 'shock', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'RAJU', name: 'राजू', text: 'अरे वाह! सोनू ने तो कमाल कर दिया! अब तो बैठे-बिठाए हमारी फसल उगेगी!', chapter: 'भाग 3: भयंकर सूखा और नहर', env: 'canal', left: 'raju', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},

  {speaker: 'NARRATOR', name: 'कहानी', text: 'पानी मिलते ही सोनू के खेत में हरी-भरी सब्ज़ियाँ और सुनहरी गेहूँ की फसल लहलहा उठी।', chapter: 'भाग 4: सुनहरी फसल और कमाई', env: 'harvest', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'SONU', name: 'सोनू', text: 'माँ, इस बार हमारी फसल पूरे गाँव में सबसे अच्छी हुई है! मैं कल इसे शहर की मंडी ले जाऊँगा।', chapter: 'भाग 4: सुनहरी फसल और कमाई', env: 'harvest', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'MAA', name: 'माँ', text: 'ध्यान से जाना बेटा, रास्ते में घना जंगल पड़ता है और पैसे संभाल कर रखना।', chapter: 'भाग 4: सुनहरी फसल और कमाई', env: 'harvest', left: 'maa', right: 'sonu', leftEmo: 'normal', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'शहर की मंडी में सोनू की ताज़ी और जैविक फसल हाथों-हाथ महँगे दामों में बिक गई।', chapter: 'भाग 4: सुनहरी फसल और कमाई', env: 'market', left: 'mukhiya', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'SONU', name: 'सोनू', text: 'सत्तर हज़ार रुपये! अब सेठ धनीराम का कर्ज़ भी चुक जाएगा और हमारे अच्छे दिन भी आएंगे!', chapter: 'भाग 4: सुनहरी फसल और कमाई', env: 'market', left: 'mukhiya', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'घर लौटकर सोनू ने माँ के हाथों में पैसों की पोटली रख दी, और घर में खुशियों का माहौल छा गया।', chapter: 'भाग 4: सुनहरी फसल और कमाई', env: 'village', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'MAA', name: 'माँ', text: 'आज तेरे पिताजी होते तो तुझ पर बहुत गर्व करते बेटा! मैं ये पैसे संदूक में रख देती हूँ।', chapter: 'भाग 4: सुनहरी फसल और कमाई', env: 'village', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'RAJU', name: 'राजू', text: 'सत्तर हज़ार रुपये! अगर ये पैसे मुझे मिल जाएं, तो मैं शहर जाकर राजाओं की तरह ऐश करूँगा!', chapter: 'भाग 4: सुनहरी फसल और कमाई', env: 'village', left: 'raju', right: 'maa', leftEmo: 'angry', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},

  {speaker: 'NARRATOR', name: 'कहानी', text: 'राजू के मन में लालच आ गया। उधर सेठ धनीराम भी सोनू की सफलता से जल रहा था।', chapter: 'भाग 5: लालच और धोखा', env: 'village', left: 'seth', right: 'raju', leftEmo: 'angry', rightEmo: 'sweat', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'सुन राजू, तेरी माँ और भाई सारे पैसे खुद रख लेंगे और तुझे घर से बाहर निकाल देंगे!', chapter: 'भाग 5: लालच और धोखा', env: 'village', left: 'seth', right: 'raju', leftEmo: 'angry', rightEmo: 'shock', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'RAJU', name: 'राजू', text: 'क्या सच में सेठ जी? तो फिर मुझे क्या करना चाहिए?', chapter: 'भाग 5: लालच और धोखा', env: 'village', left: 'seth', right: 'raju', leftEmo: 'happy', rightEmo: 'shock', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'आज रात संदूक से पैसे निकालकर मेरे पास ले आ। मैं तुझे शहर में बड़ा व्यापारी बना दूँगा!', chapter: 'भाग 5: लालच और धोखा', env: 'village', left: 'seth', right: 'raju', leftEmo: 'happy', rightEmo: 'sweat', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'सेठ की बातों में आकर राजू ने आधी रात को अपने ही घर के संदूक से पैसों की पोटली चुरा ली।', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'seth', leftEmo: 'sweat', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'RAJU', name: 'राजू', text: 'माफ़ करना माँ, लेकिन मुझे अपनी ज़िंदगी जीने के लिए ये पैसे लेने ही पड़ेंगे!', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'seth', leftEmo: 'sweat', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'राजू अंधेरे जंगल के रास्ते सेठ धनीराम की हवेली की ओर भागा, जहाँ सेठ पहले से घात लगाए बैठा था।', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'seth', leftEmo: 'sweat', rightEmo: 'angry', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'RAJU', name: 'राजू', text: 'सेठ जी, मैं पूरे सत्तर हज़ार रुपये ले आया हूँ! अब मुझे शहर भेज दीजिए!', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'seth', leftEmo: 'happy', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'हा हा हा! बेवकूफ़ राजू! तूने अपने ही भाई को धोखा दिया, अब तुझे क्या लगता है मैं तुझे पैसे दूँगा?', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'seth', leftEmo: 'shock', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'RAJU', name: 'राजू', text: 'ये क्या कर रहे हैं सेठ जी? मेरे पैसे वापस दीजिए! बचाओ! कोई मुझे बचाओ!', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'seth', leftEmo: 'sad', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'सेठ धनीराम ने राजू से पोटली छीन ली और उसे घने जंगल में धक्का देकर भाग निकला।', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'sonu', leftEmo: 'sad', rightEmo: 'shock', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'MAA', name: 'माँ', text: 'अरे सोनू, जल्दी उठ! संदूक खुला पड़ा है और राजू भी घर में नहीं है!', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'maa', right: 'sonu', leftEmo: 'sad', rightEmo: 'shock', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SONU', name: 'सोनू', text: 'घबराओ मत माँ! भैया ज़रूर सेठ धनीराम के बहकावे में आ गए हैं। मैं अभी उन्हें ढूँढने जाता हूँ!', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'maa', right: 'sonu', leftEmo: 'sad', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'सोनू लालटेन लेकर जंगल की तरफ़ दौड़ा। रास्ते में उसे कराहते हुए राजू ज़मीन पर पड़ा मिला।', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'sonu', leftEmo: 'sad', rightEmo: 'shock', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'SONU', name: 'सोनू', text: 'भैया! आपको ये चोट कैसे लगी? उठिए भैया, मैं आ गया हूँ!', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'sonu', leftEmo: 'sad', rightEmo: 'sad', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'RAJU', name: 'राजू', text: 'सोनू, मुझे माफ़ कर दे! लालच में अंधा होकर मैंने तेरी मेहनत के पैसे चुराए और सेठ ने मुझे लूट लिया!', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'sonu', leftEmo: 'sad', rightEmo: 'sad', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SONU', name: 'सोनू', text: 'पैसों की चिंता मत करो भैया, आपकी जान मेरे लिए सबसे कीमती है। पहले घर चलिए!', chapter: 'भाग 5: लालच और धोखा', env: 'night_forest', left: 'raju', right: 'sonu', leftEmo: 'sad', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},

  {speaker: 'NARRATOR', name: 'कहानी', text: 'अगली सुबह गाँव की पंचायत बैठी, जहाँ सेठ धनीराम झूठा कागज़ दिखाकर घर कब्ज़ा करने आया था।', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'panchayat', left: 'seth', right: 'mukhiya', leftEmo: 'angry', rightEmo: 'normal', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'मुखिया जी, छह महीने पूरे हो गए! न इन लोगों ने कर्ज़ चुकाया और न ही इनके पास कोई सबूत है!', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'panchayat', left: 'seth', right: 'mukhiya', leftEmo: 'angry', rightEmo: 'normal', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'RAJU', name: 'राजू', text: 'झूठ मत बोल सेठ! तूने कल रात जंगल में मुझसे सत्तर हज़ार रुपये छीने हैं!', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'panchayat', left: 'seth', right: 'raju', leftEmo: 'shock', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'ये लड़का पागल है मुखिया जी! भला इन गरीबों के पास सत्तर हज़ार रुपये कहाँ से आएंगे?', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'panchayat', left: 'seth', right: 'raju', leftEmo: 'angry', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SONU', name: 'सोनू', text: 'सबूत मेरे पास है मुखिया जी! शहर के व्यापारी की रसीद और सेठ के जूते का निशान जंगल की मिट्टी में है!', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'panchayat', left: 'seth', right: 'sonu', leftEmo: 'sweat', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'मुखिया जी ने जब सेठ की हवेली की तलाशी ली, तो सोनू के नाम लिखी पैसों की पोटली वहीं मिल गई!', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'panchayat', left: 'seth', right: 'mukhiya', leftEmo: 'shock', rightEmo: 'angry', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'MAA', name: 'माँ', text: 'सच कभी छिपता नहीं है सेठ! भगवान ने आज मेरे बच्चों को न्याय दिला ही दिया!', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'panchayat', left: 'seth', right: 'maa', leftEmo: 'sad', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'SETH', name: 'सेठ धनीराम', text: 'मुझे माफ़ कर दो मुखिया जी! मैं अब कभी किसी गरीब को नहीं सताऊँगा!', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'panchayat', left: 'seth', right: 'mukhiya', leftEmo: 'sad', rightEmo: 'angry', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'पंचायत ने सेठ का कर्ज़ माफ़ करवाया और चोरी की सज़ा में उसे गाँव की नहर साफ़ करने का दंड दिया।', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'panchayat', left: 'seth', right: 'mukhiya', leftEmo: 'sad', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'RAJU', name: 'राजू', text: 'माँ और सोनू, आज मेरी आँखें खुल गईं। आलस और लालच इंसान को सिर्फ़ बर्बादी की ओर ले जाते हैं।', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'celebration', left: 'raju', right: 'sonu', leftEmo: 'sad', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'RAJU', name: 'राजू', text: 'आज से मैं भी तुम्हारे साथ कंधे से कंधा मिलाकर खेतों में मेहनत करूँगा!', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'celebration', left: 'raju', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'SONU', name: 'सोनू', text: 'गले लग जाओ भैया! जब दो भाई एक साथ खड़े हों, तो दुनिया की कोई ताकत उन्हें हरा नहीं सकती!', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'celebration', left: 'raju', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'MAA', name: 'माँ', text: 'आज मेरी तपस्या सफल हो गई! मेरे दोनों बेटे अब एक साथ मिलकर जीवन में आगे बढ़ेंगे।', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'celebration', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'इसके बाद राजू और सोनू ने मिलकर अपनी नहर का पानी पूरे गाँव के किसानों के खेतों तक पहुँचाया।', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'celebration', left: 'raju', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'SONU', name: 'सोनू', text: 'अब चंदनपुर गाँव का कोई भी किसान सूखे की वजह से भूखा नहीं रहेगा!', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'celebration', left: 'raju', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'right'},
  {speaker: 'RAJU', name: 'राजू', text: 'और हम दोनों भाई मिलकर पूरे गाँव की फसल शहर की मंडी में बेचेंगे!', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'celebration', left: 'raju', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.01, zoomTo: 1.04, focus: 'left'},
  {speaker: 'NARRATOR', name: 'कहानी', text: 'देखते ही देखते चंदनपुर गाँव खुशहाल हो गया और दोनों भाइयों की एकता की मिसाल दी जाने लगी।', chapter: 'भाग 6: पंचायत और सुखद अंत', env: 'celebration', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'center'},
  {speaker: 'MAA', name: 'नैतिक शिक्षा', text: 'प्यारे दोस्तों, इस कहानी से हमें सीख मिलती है कि मेहनत और ईमानदारी का फल हमेशा मीठा होता है।', chapter: 'नैतिक शिक्षा (Moral)', env: 'celebration', left: 'maa', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.0, zoomTo: 1.03, focus: 'left'},
  {speaker: 'NARRATOR', name: 'धन्यवाद', text: 'अगर आपको यह कहानी पसंद आई हो, तो वीडियो को लाइक करें और चैनल को सब्सक्राइब ज़रूर करें!', chapter: 'LIKE & SUBSCRIBE 🔔', env: 'celebration', left: 'raju', right: 'sonu', leftEmo: 'happy', rightEmo: 'happy', zoomFrom: 1.02, zoomTo: 1.0, focus: 'center'},
];

const IntroSequence: React.FC = () => {
  const frame = useCurrentFrame();

  const isDisclaimer = frame < 84;
  const discOpacity = interpolate(frame, [0, 12, 72, 84], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const logoScale = interpolate(frame, [84, 102, 156, 168], [0.5, 1.0, 1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const logoOpacity = interpolate(frame, [84, 96, 156, 168], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flareX = interpolate(frame, [84, 130], [-600, 600], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flareOpacity = interpolate(frame, [84, 96, 120, 135], [0, 0.95, 0.6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#09090b',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'sans-serif',
      }}
    >
      <Sequence from={84} durationInFrames={84}>
        <Audio src={staticFile('intro.mp3')} />
      </Sequence>

      {isDisclaimer ? (
        <div
          style={{
            opacity: discOpacity,
            maxWidth: '78%',
            textAlign: 'center',
            color: '#f8fafc',
          }}
        >
          <div style={{fontSize: 34, fontWeight: '900', marginBottom: 22, letterSpacing: 1}}>
            Disclaimer
          </div>
          <div style={{fontSize: 21, lineHeight: 1.65, color: '#e2e8f0'}}>
            The story, all names, characters, and incidents portrayed in this production are fictitious.
            No identification with actual persons (living or deceased), places, buildings, and products
            is intended or should be inferred. Please note that this video is created for a general
            audience (13+) and moral entertainment.
          </div>
        </div>
      ) : (
        <div
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            transform: `scale(${logoScale})`,
            opacity: logoOpacity,
          }}
        >
          <div
            style={{
              width: 245,
              height: 245,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 30%, #fbbf24, #ea580c)',
              border: '8px solid #ffffff',
              boxShadow: '0 0 60px rgba(251, 191, 36, 0.65)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: 32,
                fontWeight: '900',
                color: '#fef08a',
                textShadow: '3px 3px 0px #0f172a',
                lineHeight: 1.05,
              }}
            >
              {CHANNEL_NAME_TOP}
            </div>
            <div
              style={{
                fontSize: 42,
                fontWeight: '900',
                color: '#ffffff',
                textShadow: '3px 3px 0px #0f172a',
                lineHeight: 1.05,
              }}
            >
              {CHANNEL_NAME_BOTTOM}
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              width: 900,
              height: 45,
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), rgba(253,224,71,0.8), transparent)',
              filter: 'blur(10px)',
              transform: `translateX(${flareX}px)`,
              opacity: flareOpacity,
              pointerEvents: 'none',
            }}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};

const CartoonEnvironment: React.FC<{env: EnvType; frame: number}> = ({env, frame}) => {
  const cloudX = (frame * 0.4) % 1450;
  const birdX = (frame * 1.5) % 1450;
  const birdWing = Math.sin(frame * 0.22) * 5;
  const isNight = env === 'night_forest';

  const skyColors: Record<EnvType, [string, string]> = {
    village: ['#38bdf8', '#e0f2fe'],
    drought: ['#f97316', '#fed7aa'],
    canal: ['#0ea5e9', '#bae6fd'],
    harvest: ['#f59e0b', '#fef08a'],
    market: ['#60a5fa', '#dbeafe'],
    night_forest: ['#020617', '#1e1b4b'],
    panchayat: ['#38bdf8', '#fef9c3'],
    celebration: ['#fb923c', '#fef08a'],
  };

  const groundColors: Record<EnvType, string> = {
    village: '#65a30d',
    drought: '#b45309',
    canal: '#4d7c0f',
    harvest: '#65a30d',
    market: '#78716c',
    night_forest: '#064e3b',
    panchayat: '#854d0e',
    celebration: '#16a34a',
  };

  return (
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="cartoonSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyColors[env][0]} />
          <stop offset="100%" stopColor={skyColors[env][1]} />
        </linearGradient>
      </defs>

      <rect width="1280" height="480" fill="url(#cartoonSky)" />

      {isNight ? (
        <>
          <circle cx="1050" cy="110" r="44" fill="#fef08a" />
          <circle cx="1032" cy="100" r="38" fill="#020617" />
          {[
            [180, 80], [340, 140], [520, 65], [760, 120], [920, 60], [1180, 150],
          ].map(([sx, sy], idx) => (
            <circle key={idx} cx={sx} cy={sy} r="2.2" fill="#fef9c3" />
          ))}
        </>
      ) : (
        <>
          <circle
            cx="1060"
            cy="120"
            r={env === 'drought' ? 66 : 48}
            fill={env === 'drought' ? '#ef4444' : '#fde047'}
          />
          <g transform={`translate(${cloudX - 150}, 85)`} fill="#ffffff" opacity="0.9">
            <circle cx="0" cy="15" r="24" />
            <circle cx="28" cy="8" r="32" />
            <circle cx="62" cy="16" r="22" />
          </g>
          <g transform={`translate(${birdX - 100}, 135)`} stroke="#1e293b" strokeWidth="2.8" fill="none">
            <path d={`M 0 0 Q 10 ${-10 + birdWing} 20 0 Q 30 ${-10 + birdWing} 40 0`} />
            <path d={`M 55 18 Q 63 ${10 - birdWing} 71 18 Q 79 ${10 - birdWing} 87 18`} />
          </g>
        </>
      )}

      {/* Distant hills + waterfall */}
      <path
        d="M0 440 Q 240 280 520 420 T 1050 390 T 1280 425 L 1280 500 L 0 500 Z"
        fill={isNight ? '#0f172a' : '#86efac'}
      />
      {!isNight && env !== 'drought' && (
        <path d="M 225 325 L 245 325 L 258 430 L 212 430 Z" fill="#7dd3fc" opacity="0.85" />
      )}

      {/* Ground + soft path */}
      <rect y="460" width="1280" height="260" fill={groundColors[env]} />
      <path d="M 180 720 Q 520 560 980 720 Z" fill="#eab308" opacity="0.38" />

      {/* Village house + lush banyan/village tree */}
      {(env === 'village' || env === 'celebration') && (
        <>
          <g transform="translate(70, 290)">
            <rect x="25" y="90" width="185" height="120" rx="8" fill="#fef3c7" stroke="#451a03" strokeWidth="4" />
            <rect x="92" y="132" width="46" height="78" fill="#78350f" stroke="#451a03" strokeWidth="3" />
            <polygon points="5,95 118,22 230,95" fill="#d97706" stroke="#451a03" strokeWidth="4" />
          </g>
          <g transform="translate(990, 220)">
            <rect x="75" y="110" width="42" height="145" rx="10" fill="#78350f" stroke="#451a03" strokeWidth="4" />
            <circle cx="96" cy="85" r="78" fill="#15803d" stroke="#14532d" strokeWidth="4" />
            <circle cx="45" cy="105" r="54" fill="#16a34a" />
            <circle cx="145" cy="105" r="54" fill="#16a34a" />
          </g>
        </>
      )}

      {env === 'drought' && (
        <g stroke="#78350f" strokeWidth="3" fill="none" opacity="0.65">
          <path d="M 180 540 L 240 580 L 210 630 M 620 520 L 680 570 L 740 550 M 980 550 L 920 610" />
        </g>
      )}

      {env === 'canal' && (
        <g>
          <path d="M 140 460 Q 520 530 1160 660 L 1060 680 Q 460 555 90 460 Z" fill="#38bdf8" />
          <path
            d="M 160 465 Q 500 535 1100 665"
            stroke="#ffffff"
            strokeWidth="4"
            strokeDasharray="18 16"
            strokeDashoffset={-frame * 2.2}
            fill="none"
          />
        </g>
      )}

      {(env === 'harvest' || env === 'celebration') && (
        <g transform="translate(340, 470)">
          {Array.from({length: 12}).map((_, i) => (
            <g key={i} transform={`translate(${i * 50}, 0)`}>
              <line x1="10" y1="45" x2="10" y2="8" stroke="#3f6212" strokeWidth="4" />
              <ellipse cx="10" cy="10" rx="7" ry="13" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
            </g>
          ))}
        </g>
      )}

      {env === 'market' && (
        <g transform="translate(490, 275)">
          <rect x="0" y="55" width="300" height="145" fill="#fef3c7" stroke="#451a03" strokeWidth="4" />
          <polygon points="-20,55 150,5 320,55" fill="#dc2626" stroke="#451a03" strokeWidth="4" />
          <text x="85" y="105" fontSize="22" fontWeight="900" fill="#78350f">शहर की मंडी</text>
        </g>
      )}

      {env === 'night_forest' && (
        <g fill="#022c22">
          <polygon points="110,470 175,210 240,470" />
          <polygon points="1030,470 1105,190 1180,470" />
        </g>
      )}

      {env === 'panchayat' && (
        <g transform="translate(520, 290)">
          <rect x="0" y="110" width="240" height="75" rx="8" fill="#b45309" stroke="#451a03" strokeWidth="4" />
          <text x="62" y="155" fontSize="22" fontWeight="900" fill="#fef08a">ग्राम पंचायत</text>
        </g>
      )}
    </svg>
  );
};

const CartoonActor: React.FC<{
  id: CharId;
  x: number;
  facing: 'left' | 'right';
  isTalking: boolean;
  emotion: Emotion;
}> = ({id, x, facing, isTalking, emotion}) => {
  const frame = useCurrentFrame();
  const dir = facing === 'right' ? 1 : -1;

  // Grounded, calm cartoon movement without jumping
  const breathe = isTalking ? Math.sin(frame * 0.22) * -1.4 : Math.sin(frame * 0.08) * -0.8;
  const mouthRy = isTalking ? Math.abs(Math.sin(frame * 0.42)) * 6.5 + 2 : 1.5;
  const armWave = isTalking ? Math.sin(frame * 0.22) * 12 - 24 : emotion === 'angry' ? -18 : 8;
  const blink = frame % 84 < 3;
  const zzzFloat = (frame % 48) * 0.6;

  const styles: Record<
    CharId,
    {skin: string; outfit: string; accent: string; hair: string; big?: boolean}
  > = {
    maa: {skin: '#f3c68f', outfit: '#be185d', accent: '#facc15', hair: '#475569'},
    sonu: {skin: '#e5b277', outfit: '#0284c7', accent: '#dc2626', hair: '#0f172a'},
    raju: {skin: '#ebb87d', outfit: '#ea580c', accent: '#fef08a', hair: '#1e293b'},
    seth: {skin: '#dfa36b', outfit: '#fef3c7', accent: '#dc2626', hair: '#64748b', big: true},
    mukhiya: {skin: '#e5b277', outfit: '#f8fafc', accent: '#facc15', hair: '#e2e8f0'},
  };

  const c = styles[id];
  const bodyW = c.big ? 88 : 70;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        bottom: 45,
        width: 220,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `translateY(${breathe}px)`,
      }}
    >
      <svg width="220" height="340" viewBox="-110 -170 220 340">
        {/* Ground shadow for depth */}
        <ellipse cx="0" cy="148" rx="48" ry="10" fill="#0f172a" opacity="0.28" />

        {emotion === 'sleepy' && (
          <text
            x={32 * dir}
            y={-125 - zzzFloat}
            fontSize="22"
            fontWeight="900"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="1"
          >
            Zzz...
          </text>
        )}

        {/* Outfit lower body */}
        {id === 'maa' ? (
          <>
            <path d="M -38 38 L 38 38 L 48 145 L -48 145 Z" fill={c.outfit} stroke="#451a03" strokeWidth="3.5" />
            <line x1="-46" y1="133" x2="46" y2="133" stroke={c.accent} strokeWidth="5" />
          </>
        ) : (
          <>
            <rect x="-29" y="42" width="23" height="100" rx="8" fill={id === 'seth' ? '#f8fafc' : '#334155'} stroke="#0f172a" strokeWidth="2.5" />
            <rect x="6" y="42" width="23" height="100" rx="8" fill={id === 'seth' ? '#f8fafc' : '#334155'} stroke="#0f172a" strokeWidth="2.5" />
          </>
        )}

        <ellipse cx="-17" cy="144" rx="16" ry="7.5" fill="#78350f" stroke="#0f172a" strokeWidth="2" />
        <ellipse cx="17" cy="144" rx="16" ry="7.5" fill="#78350f" stroke="#0f172a" strokeWidth="2" />

        {/* Back arm */}
        <path
          d={`M ${-bodyW / 2} -30 Q ${-52 * dir} 10 ${-34 * dir} 45`}
          stroke={c.skin}
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />

        {/* Torso */}
        <rect
          x={-bodyW / 2}
          y="-45"
          width={bodyW}
          height="92"
          rx="22"
          fill={c.outfit}
          stroke="#0f172a"
          strokeWidth="3.5"
        />

        {/* Outfit details (saree pallu / gamchha / shawl) */}
        {id === 'maa' ? (
          <path d="M -34 -42 L 36 38 L 14 44 L -36 -18 Z" fill={c.accent} />
        ) : id === 'sonu' ? (
          <path d={`M ${-22 * dir} -42 Q 0 18 ${22 * dir} 42`} stroke={c.accent} strokeWidth="9" strokeLinecap="round" fill="none" />
        ) : id === 'seth' ? (
          <path d="M -34 -42 Q 0 15 34 -42" stroke={c.accent} strokeWidth="10" fill="none" />
        ) : (
          <path d="M -24 -45 L -10 22 M 24 -45 L 10 22" stroke={c.accent} strokeWidth="7" strokeLinecap="round" />
        )}

        {/* Neck & Head */}
        <rect x="-11" y="-64" width="22" height="22" rx="6" fill={c.skin} />
        <ellipse cx="0" cy="-100" rx="38" ry="42" fill={c.skin} stroke="#451a03" strokeWidth="3.5" />

        {/* Soft cheek blush */}
        <ellipse cx="-21" cy="-91" rx="6" ry="3.5" fill="#fb7185" opacity="0.35" />
        <ellipse cx="21" cy="-91" rx="6" ry="3.5" fill="#fb7185" opacity="0.35" />

        {/* Hair / Headgear */}
        {id === 'maa' ? (
          <>
            <path d="M -40 -95 Q 0 -155 40 -95 L 44 -52 L -44 -52 Z" fill={c.outfit} opacity="0.4" />
            <circle cx="0" cy="-142" r="12" fill={c.hair} />
            <circle cx="0" cy="-115" r="3.5" fill="#dc2626" />
          </>
        ) : id === 'mukhiya' ? (
          <path d="M -42 -106 Q 0 -158 42 -106 Z" fill="#facc15" stroke="#451a03" strokeWidth="3" />
        ) : id === 'seth' ? (
          <>
            <path d="M -38 -105 C -35 -135, 35 -135, 38 -105" stroke={c.hair} strokeWidth="8" fill="none" />
            <path d="M -16 -84 Q 0 -92 16 -84" stroke="#334155" strokeWidth="5.5" fill="none" />
            <circle cx="0" cy="-120" r="3.5" fill="#dc2626" />
          </>
        ) : (
          <path d="M -38 -104 C -40 -148, 40 -148, 38 -104 C 24 -120, -24 -120, -38 -104 Z" fill={c.hair} />
        )}

        {/* Eyes */}
        {emotion === 'sleepy' || blink ? (
          <>
            <line x1="-18" y1="-102" x2="-6" y2="-102" stroke="#0f172a" strokeWidth="3.5" />
            <line x1="6" y1="-102" x2="18" y2="-102" stroke="#0f172a" strokeWidth="3.5" />
          </>
        ) : (
          <>
            <ellipse cx="-12" cy="-102" rx={emotion === 'shock' ? 8 : 6.8} ry={emotion === 'shock' ? 9 : 7.8} fill="#ffffff" />
            <circle cx={-12 + 2.2 * dir} cy="-102" r="3.6" fill="#0f172a" />
            <circle cx={-13.5 + 2.2 * dir} cy="-104" r="1.4" fill="#ffffff" />
            <ellipse cx="12" cy="-102" rx={emotion === 'shock' ? 8 : 6.8} ry={emotion === 'shock' ? 9 : 7.8} fill="#ffffff" />
            <circle cx={12 + 2.2 * dir} cy="-102" r="3.6" fill="#0f172a" />
            <circle cx={10.5 + 2.2 * dir} cy="-104" r="1.4" fill="#ffffff" />
          </>
        )}

        {/* Eyebrows */}
        {emotion === 'angry' ? (
          <>
            <line x1="-20" y1="-116" x2="-6" y2="-110" stroke="#0f172a" strokeWidth="3.5" />
            <line x1="20" y1="-116" x2="6" y2="-110" stroke="#0f172a" strokeWidth="3.5" />
          </>
        ) : (
          <>
            <path d="M -19 -113 Q -12 -117 -5 -113" stroke="#0f172a" strokeWidth="3" fill="none" />
            <path d="M 5 -113 Q 12 -117 19 -113" stroke="#0f172a" strokeWidth="3" fill="none" />
          </>
        )}

        {/* Tears or sweat */}
        {emotion === 'sad' && (
          <>
            <circle cx="-14" cy={-90 + (frame % 24) * 0.7} r="3.5" fill="#38bdf8" />
            <circle cx="14" cy={-86 + (frame % 24) * 0.7} r="3.5" fill="#38bdf8" />
          </>
        )}
        {emotion === 'sweat' && (
          <path
            d={`M ${28 * dir} -122 Q ${34 * dir} -112 ${28 * dir} -108 Q ${22 * dir} -112 ${28 * dir} -122`}
            fill="#38bdf8"
          />
        )}

        {/* Mouth */}
        {isTalking ? (
          <ellipse cx="0" cy="-76" rx="10" ry={mouthRy} fill="#7f1d1d" stroke="#0f172a" strokeWidth="2" />
        ) : emotion === 'happy' ? (
          <path d="M -11 -78 Q 0 -68 11 -78" stroke="#7f1d1d" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M -10 -74 Q 0 -82 10 -74" stroke="#7f1d1d" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        )}

        {/* Front arm */}
        <g transform={`translate(${(bodyW / 2 - 4) * dir}, -30) rotate(${armWave * dir})`}>
          <path
            d={`M 0 0 Q ${18 * dir} 32 ${34 * dir} 45`}
            stroke={c.skin}
            strokeWidth="15"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={35 * dir} cy="46" r="9" fill={c.skin} stroke="#451a03" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
};

export const StickmanVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const introFrames = 168;
  if (frame < introFrames) {
    return <IntroSequence />;
  }

  const storyFrame = frame - introFrames;
  const sceneFrames = Math.round(7.5 * fps);
  const index = Math.min(Math.floor(storyFrame / sceneFrames), SCENES.length - 1);
  const current = SCENES[index];
  const localFrame = storyFrame % sceneFrames;

  const isSpeaking = localFrame < 6.4 * fps;
  const zoom = interpolate(localFrame, [0, sceneFrames], [current.zoomFrom, current.zoomTo]);
  const panOffset = current.focus === 'left' ? 35 : current.focus === 'right' ? -35 : 0;

  const leftTalk =
    isSpeaking &&
    ((current.speaker === 'MAA' && current.left === 'maa') ||
      (current.speaker === 'RAJU' && current.left === 'raju') ||
      (current.speaker === 'SETH' && current.left === 'seth'));

  const rightTalk =
    isSpeaking &&
    ((current.speaker === 'SONU' && current.right === 'sonu') ||
      (current.speaker === 'RAJU' && current.right === 'raju') ||
      (current.speaker === 'MAA' && current.right === 'maa'));

  return (
    <AbsoluteFill style={{backgroundColor: '#0f172a', overflow: 'hidden', fontFamily: 'sans-serif'}}>
      {SCENES.map((_, idx) => (
        <Sequence key={idx} from={introFrames + idx * sceneFrames} durationInFrames={sceneFrames}>
          <Audio src={staticFile(`line${idx + 1}.mp3`)} />
        </Sequence>
      ))}

      <AbsoluteFill
        style={{
          transform: `scale(${zoom}) translateX(${panOffset * (zoom - 1) * 2.2}px)`,
          transformOrigin: 'center bottom',
        }}
      >
        <CartoonEnvironment env={current.env} frame={storyFrame} />

        <CartoonActor
          id={current.left}
          x={350}
          facing="right"
          isTalking={leftTalk}
          emotion={current.leftEmo}
        />

        <CartoonActor
          id={current.right}
          x={710}
          facing="left"
          isTalking={rightTalk}
          emotion={current.rightEmo}
        />
      </AbsoluteFill>

      {/* Top-Left Chapter Badge */}
      <div style={{position: 'absolute', top: 20, left: 26}}>
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.82)',
            color: '#fde047',
            border: '2px solid #facc15',
            padding: '7px 18px',
            borderRadius: 999,
            fontSize: 20,
            fontWeight: '900',
          }}
        >
          🎬 {current.chapter}
        </div>
      </div>

      {/* Top-Right Channel Watermark Badge */}
      <div
        style={{
          position: 'absolute',
          top: 18,
          right: 24,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: 'rgba(15, 23, 42, 0.7)',
          border: '2px solid rgba(251, 191, 36, 0.85)',
          padding: '6px 14px',
          borderRadius: 999,
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 30%, #fbbf24, #ea580c)',
            border: '2px solid #ffffff',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: 12,
            fontWeight: '900',
            color: '#ffffff',
          }}
        >
          ▶
        </div>
        <div style={{fontSize: 16, fontWeight: '900', letterSpacing: 0.5}}>
          <span style={{color: '#fde047'}}>{CHANNEL_NAME_TOP} </span>
          <span style={{color: '#ffffff'}}>{CHANNEL_NAME_BOTTOM}</span>
        </div>
      </div>

      {/* Bottom Hindi Subtitle */}
      <div
        style={{
          position: 'absolute',
          bottom: 18,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            color: '#ffffff',
            padding: '12px 28px',
            borderRadius: 16,
            border: '2.5px solid #facc15',
            maxWidth: '88%',
            textAlign: 'center',
            boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
          }}
        >
          <span style={{color: '#fde047', fontSize: 21, fontWeight: '900', marginRight: 10}}>
            {current.name}:
          </span>
          <span style={{fontSize: 24, fontWeight: '700'}}>{current.text}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
