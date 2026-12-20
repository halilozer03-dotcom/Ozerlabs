// Workshop words people type for the same thing, per language. Each list is read as word beginnings;
// "$" at the end means the whole word. In compound and unspaced languages (INSIDE) the word may stand
// anywhere: "Balkongeländer" is both a balcony and a railing.
// Turkish, English and French keep their own patterns in search.js.
export const INSIDE = new Set(['de', 'nl', 'zh', 'ja', 'ko'])

export const families = {
  de: {
    post: 'pfosten steher stütze', stairs: 'treppe stiege', balcony: 'balkon', railing: 'geländer brüstung',
    angle: 'winkel schräg neigung geneigt', profile: 'profil querschnitt', material: 'material', missing: 'fehlt fehlen fehlend',
    iron: 'schmiede',
  },
  es: {
    post: 'poste montante pilar$ pilares', stairs: 'escalera', balcony: 'balcon', railing: 'barandilla baranda$ barandas',
    angle: 'angul inclin pendient esquina', profile: 'perfil seccion', material: 'material', missing: 'falta', iron: 'forja hierro herreria',
  },
  it: {
    post: 'montant piantan paletto paletti', stairs: 'scala$ scale$ scalinat', balcony: 'balcon terrazz', railing: 'parapett ringhier balaustr',
    angle: 'angol inclinat inclinazion pendenz', profile: 'profil sezion', material: 'material', missing: 'manca', iron: 'ferro$ battuto forgiat',
  },
  pt: {
    post: 'prumo poste montante', stairs: 'escada', balcony: 'varanda sacada', railing: 'guarda$ guardas$ gradeamento gradil',
    angle: 'angul inclin declive canto$ cantos$ esquina', profile: 'perfil perfis secção seção', material: 'material materiais', missing: 'falta', iron: 'ferro$ forjad',
  },
  pl: {
    post: 'słup', stairs: 'schod', balcony: 'balkon', railing: 'balustrad barierk',
    angle: 'kąt$ kąta$ kątem$ nachyl pochył skośn naroż', profile: 'profil przekr', material: 'materiał', missing: 'brak', iron: 'kute$ kuty kuta kutych kowal',
  },
  nl: {
    post: 'staander stijl paal$ palen$', stairs: 'trap', balcony: 'balkon', railing: 'balustrade reling hekwerk',
    angle: 'hoek$ hoeken$ helling schuin', profile: 'profiel doorsnede', material: 'materiaal materialen', missing: 'ontbre', iron: 'smeed siersmeed',
  },
  ro: {
    post: 'montant stâlp', stairs: 'scară$ scara$ scări', balcony: 'balcon', railing: 'balustrad parapet$',
    angle: 'unghi pantă pante înclin colț', profile: 'profil secțiun', material: 'material', missing: 'lipsă lipsesc lipsește', iron: 'fier$ fierul forjat',
  },
  ru: {
    post: 'стойк стоек столб', stairs: 'лестни', balcony: 'балкон', railing: 'огражден перил',
    angle: 'угол$ угла$ углом$ углы$ углов$ углами$ наклон', profile: 'профил сечени', material: 'материал', missing: 'хватает нехват недоста отсутств', iron: 'кован ковк',
  },
  ar: {
    post: 'قائم$ قوائم$ عمود$ أعمدة$', stairs: 'سلم$ سلالم$ درج$', balcony: 'شرفة شرفات بلكون', railing: 'درابزين',
    angle: 'زاوية$ زوايا$ ميل$ مائل منحدر', profile: 'مقطع$ مقاطع$ بروفيل', material: 'مواد$ مادة$', missing: 'ناقص نقص$ ينقص', iron: 'حديد$ مشغول$ فورجيه',
  },
  zh: {
    post: '立柱 栏杆柱 柱子', stairs: '楼梯', balcony: '阳台', railing: '栏杆 护栏', angle: '角度 斜 坡度 转角', profile: '型材 截面',
    material: '材料', missing: '缺少 缺失 少了', iron: '铁艺 锻铁',
  },
  ja: {
    post: '支柱 束柱 ポスト', stairs: '階段', balcony: 'バルコニー ベランダ', railing: '手すり 手摺', angle: '勾配 斜め 角度 コーナー', profile: '断面 材料',
    material: '部材 資材', missing: '不足 足りない', iron: 'ロートアイアン 鍛鉄',
  },
  ko: {
    post: '기둥 지주', stairs: '계단', balcony: '발코니 베란다', railing: '난간', angle: '경사 각도 모서리 기울', profile: '단면 프로파일',
    material: '자재 재료', missing: '누락 빠진 빠졌', iron: '단조',
  },
  hi: {
    post: 'पोस्ट खंभ', stairs: 'सीढ़', balcony: 'बालकनी', railing: 'रेलिंग', angle: 'ढलान कोण$ कोने तिरछ', profile: 'प्रोफ़ाइल सेक्शन',
    material: 'सामग्री', missing: 'छूटा छूटे गायब', iron: 'रॉट आयरन',
  },
}

// Words that carry no subject: where, how, my, the …
export const ignored = {
  de: 'wo wie ist sind das der die den dem des ein eine einen für im in am an auf mit und ich finde finden kann mein meine es gibt zu von macht mache man erstelle erstellen',
  es: 'donde dónde como cómo está están el la los las un una de del en para con y mi mis se puedo hago hacer encuentro que por al',
  it: 'dove come è sono il lo la le i gli un una di del della dei delle in per con e mio mia si posso faccio trovo al alla nel dal',
  pt: 'onde como está estão o a os as um uma de do da dos das em no na para com e meu minha se posso faço encontro corpo corpos ao',
  pl: 'gdzie jak jest są i w we z ze na do dla się mój moje mogę zrobić znaleźć czy to',
  nl: 'waar hoe is zijn de het een van voor in op met en ik mijn kan vind maak te er',
  ro: 'unde cum este sunt un o de din la în pentru cu și mea meu se pot fac găsesc al ale ce',
  ru: 'где как есть ли и в во на с со для из мой моя мои я не найти сделать это по к от',
  ar: 'أين كيف هل في من على إلى عن مع هو هي أجد أصنع لي هذا هذه و ما',
  zh: '在 哪 哪里 哪儿 怎么 怎样 如何 的 了 吗 呢 有 我 是 做 找 到 和 与 一个 什么 里',
  ja: 'は が の を に で と も へ や か どこ どう どの 作る 作り です ます ある する 方 ください',
  ko: '어디 어디에 어떻게 있나요 하나요 만드나요 을 를 이 가 은 는 의 에 에서 와 과 로 으로',
  hi: 'कहाँ कहां कैसे है हैं का की के में से को पर और मेरा मेरी मेरे क्या करें बनाएँ बनाएं करना',
}
