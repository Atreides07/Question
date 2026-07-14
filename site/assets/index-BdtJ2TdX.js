(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Object.freeze([{id:1,question:`Зи кIэр зылъэфу, зи фэр зи бий`,answer:`бажэ`,image:`Lisa`},{id:2,question:`Жьыми щIэми яфIэIэфIщ, 
 Къыхуагъуэтри нэхъ бзэ IэфIщ. 
 Дыщэ кIанэу драдзей, 
 ТIэкIу ешамэ ягъэжей.`,answer:`сабий`,image:`Rebenok`},{id:3,question:`Банэ топу зи пэр тIей.`,answer:`цыжьбанэ`,image:`Yez`},{id:4,question:`Зи пкъыр щIым щIэлъ, зи щхьэцыр дунейм телъ.`,answer:`пхъы`,image:`Morkov`},{id:5,question:`Зи губгъуэр хужь, зи жылэр фIыцIэ.`,answer:`тхылъ`,image:`Kniga`},{id:6,question:`Уеплъмэ гъуджэ, уеджэм дэгу.`,answer:`мыл`,image:`Led`},{id:7,question:`Зэшищ зы пыIэ ящхьэрыгъщ.`,answer:`Iэнэ`,image:`Stol`},{id:8,question:`Зи къуэпсыр дуней псом лъэIэс.`,answer:`дыгъэ`,image:`Solntse`},{id:9,question:`Дунейм тет псор зыгъашхэ.`,answer:`щIы`,image:null},{id:10,question:`БЛЫНЫМ ЗЫЩИГЪАЗЭУ ЗЭМАН ПЫБЖЫКI`,answer:`СЫХЬЭТ`,image:`Chasy`},{id:11,question:`ГЪАТХЭ НЭГЪЫЩЭ, ПСЭУЩХЬЭФI НЭЩЭНЭ`,answer:`ЩЫНЭ`,image:null},{id:12,question:`КIУЭ ПЭТМИ БЖЬИЗ ЗЫМЫКIУ`,answer:`ГУЩЭ`,image:`Liulka`},{id:13,question:`ЩАБЭРЫКIУЭ, МЭЗ КIУЭРЕЙ`,answer:`IЭЖЬЭ`,image:`Sanki`},{id:14,question:`ПЦIЫ КЪЫЗЖИIЭНУ СИ МЫЖАГЪУЭГЪУ СИГЪЭГУФIЭНУ
СИ МЫНЫБЖЬЭГЪУ, 
ПЭР ТЕУДАМИ 
СХУЭМЫГУМАЩIЭ
СЭ ХУЭДЭ КУЭДИ 
ЩЕЛЪАГЪУ МЫ ГЪАЩIЭМ`,answer:`ГЪУДЖЭ`,image:`Zerkalo`},{id:15,question:`ЯТIЭ IЭТЭР
ЯТIЭМ ХЭТУ 
МЭЖЬЭГЪУАШХЭР
ЩХЬЭМЫIЭТУ`,answer:`ХЫВ`,image:null},{id:16,question:`КЪУЭШИТI СИIЭЩИ СЭР НЭХЪРЭ НЭХЪ ЛЪАГЭЩ, СЭР НЭХЪРЭ НЭХЪ ГЪУРЩ, ГЪУРЫДЖЭ ФАГЪУЭЩ, ГЪЭМАХУЭМ МЭЖЕЙ, ЩIЫМАХУЭМ МЭЛЪЕЙ, ЛЪЕЙ ЩАМЫТIАГЪЭ, ЛЪАГЪУИ МЫЛЪЫХЪУЭУ СЫКЪРАХЬЭКI`,answer:`ЛЪЭРЫЖЭ`,image:`Lyzhi`},{id:17,question:`И ЩIЫБЫМ СИЛЪУ 
СЫКЪРЕХЬЭКI
ДИ УНЭ ЛЪЭГУР
КЪЫСФIРЕТIЫКI`,answer:`ГУЩЭ`,image:`Liulka`},{id:18,question:`СИ ШЫ ПЩIЭГЪУАЛЭР ПЩIЭГЪУАЛЭ ГЪУРЩ, И ЛЪАКЪУЭ ГЪУРХЭМ НАЛИ ЩIЭМЫЛЪ, ХЬЭЛЪЭ ТРАЛЪХЬЭМ АР ЕМЫТХАУЭ, ХУЭМЫХУ КЪЭШЭСМИ, ИРИМЫХЬЭЖЬЭ
`,answer:`ШЭНТ`,image:null},{id:19,question:`МАФIЭМ ИМЫС, ПСЫМ ИМЫТХЬЭЛЭ`,answer:`МЫЛ`,image:`Led`},{id:20,question:`МЭЛ КIАПЭ ЕЩЭУ МЭЗ КЪЭУЩЫХЬ`,answer:`ДЫГЪУЖЬ`,image:`Volk`},{id:21,question:`IЭИ ЛЪАКЪУИ ЗИМЫIЭУ  ЛЪЭМЫЖ ТЕЗЫЛЪХЬЭ`,answer:`МЫЛ`,image:`Led`},{id:22,question:`БАНЭРКЪЫМ, ДЗАКЪЭРКЪЫМ, УНЭМ УЩIИГЪЭХЬЭРКЪЫМ`,answer:`IУНКIЫБЗЭ`,image:`Kluch`},{id:23,question:`ДИ БЖЫХЬ ЛЪАБЖЬЭ ХЬЭ ДЗАКЪЭРЕЙ ЩIЭСЩ`,answer:`ШЫПСЫРАНЭ`,image:`Krapiva`},{id:24,question:`БГЪЭДЭМЫКI, ЛЪАКЪУЭ КIЫХЬ`,answer:`НЫБЖЬ`,image:`Ten`},{id:25,question:`БГЪЭНЫЩКIУ ПЭТМИ, ХЭМЫЗ, НЫБЭ ИЗИ ПХУЭМЫХЪУ`,answer:`САГЪЫЗ`,image:`Zhevatelnaia_rezinka`},{id:26,question:`БГЪЭТIЫЛЪМЭ, ДАЛЪЭ, БГЪЭЛЪЕЙМЭ, ДАIУЭ`,answer:`ЦIАМПIЫРЭ`,image:null},{id:27,question:`БДЗАПЦIЭМ НЭХЪРЭ НЭХЪ ХЬЭЛЪЭЩ, ФОМ НЭХЪРЭ НЭХЪ IЭФIЩ, УИ ЩIЫБ ИПЛЪХЬЭМИ, ПХУЭМЫХЬ, БЭЗЭРЫМ ПХЬАМИ ЯМЫЩЭХУ`,answer:`ЖЕЙ`,image:`Son`},{id:28,question:`БЛАПЦIЭ КЪАРЭ, КЪАРЭ УБЫД`,answer:`АРКЪЭН`,image:`Arkan`},{id:29,question:`БО НЭЩI ШКIАЩIЭ ЩОКIЭРАХЪУЭ`,answer:`БЗЭГУ`,image:`Iazyk`},{id:30,question:`БЫНЫР ЗЫГЪАШХЭУ ШХАЛЪЭМ ДЭПКIЭЖ`,answer:`БЖЭМЫШХ`,image:`Lozhka`},{id:31,question:`БЫНЫР ЗЫГЪЭГУФIЭУ МАФIЭР ЗЫГЪЭУНКIЫФI`,answer:`ТЕБЭ`,image:`Skovoroda`},{id:32,question:`ДЭНЭ УКIУЭМИ ПКIЭРЫМЫКI`,answer:`НЫБЖЬ`,image:`Ten`},{id:33,question:`ДИ ГУЭН ЦIЫКIУ САБАЛЪЭЩ, ИМЫЛЪЫЖМЭ, МЭЛЪАIУЭ`,answer:`ПЭТЫРБАКЪ`,image:`Portsigar`},{id:34,question:`ДУНЕЙМ ТЕТ ПСОМ Я НЭХЪ ЖЭР`,answer:`ГУ`,image:`Serdtse`},{id:35,question:`ДУНЕЙМ ТЕТЫМ Я НЭХЪ КIЫХЬ, ПАБЖЬЭ КIЫХЬЫМ КЪЫХЭМЫЩ`,answer:`ГЪУЭГУ`,image:`Doroga`},{id:36,question:`ЖЭЩИ МАХУЭ КIЭРАХЪУЭ, А ЗЫ ГЪУЭГУМИ ТЕМЫКI`,answer:`СЫХЬЭТ`,image:`Chasy`},{id:37,question:`ЗЭКЪУЭШИТI ГЪУЭГУ НАПЩIИТIЫМ ЩОПСЭУРИ ЗЭИ ЗЭРЫЛЪАГЪУКЪЫМ`,answer:`НЭ`,image:`Glaza`},{id:38,question:`ЗЭКIЭРЫБЛАБЛЭУ БЛЫНЫМ ЕУБГЪУА`,answer:`УАНЭ`,image:`Sedlo`},{id:39,question:`ЗИ КIЭР ДЫКЪУАКЪУЭУ, БГЫКЪУР ЗИ УНАПIЭ`,answer:`ПЦIАЩХЪУЭ`,image:`Lastochka`},{id:40,question:`ЗИ ЩХЬЭР ПХЪЭIЭЩЭКI, ЗИ КIЭР КУЭТЭНШЭРХЪ`,answer:`ГУЭГУШЫХЪУ`,image:`Indiuk`},{id:41,question:`ЗЫ МАХУЭ КЪАЛЪХУА ЗЭКЪУЭШИТХУ, ЗЭХУЭМЫДИЗУ, ЦIЭ ЗЫРЫЗ ЯIЭУ`,answer:`IЭПХЪУАМБИТХУ`,image:`Piat_paltcev`},{id:42,question:`ЗЫ ХЬЭ КЪАРЭ КЪОIЭБЫХ, ЗЫ ХЬЭ КЪАРЭ ДРЕХЬЕЙ`,answer:`ЛЪАХЪШ`,image:`Derzhatel_dlia_kazana`},{id:43,question:`И ТХЬЭКIУМЭР ДЗАСЭ, И ПЭР СЫРИНЭ, И НЭР ВАГЪУЭ, МАПКIЭ, МАЛЪЭ`,answer:`ТХЬЭКIУМЭКIЫХЬ`,image:`Zaiats`},{id:44,question:`КЪАДЗ-НАДЗУ АНДЗОР И КЪУЭР ЗЫГЪАШХЭ`,answer:`КХЪУЗАНЭ`,image:`Sito`},{id:45,question:`КЪАН ХЪЫДЖЭБЗИТI ЗЭЛЪЭПАГЪЩ`,answer:`НАБДЗИТI`,image:`Brovi`},{id:46,question:`КЪАНИТI ЗЭРОШХРИ ЯКУ ШХЫН КЪЫДОКI`,answer:`ЩХЬЭЛ`,image:null},{id:47,question:`ЛЪЭМАКЪЫНШЭУ КЪЭЗЫКIУХЬ, ХЬЭЩIЭ КЪИХЬЭМЭ, МЫТЭДЖ, КЪЭТЭДЖАМИ УМЫГЪУЭТ`,answer:`ДЖЭДУ`,image:`Koshka`},{id:48,question:`ЛЪЭЩIАБГЪУЭ, ЩХЬЭГЪУАНЭ, ЩIЫБЫШЭ, ПЭ ШИЯ`,answer:`КЪУБГЪАН`,image:`Kubgan`},{id:49,question:`МАЗЭМ ХУЭДЭУ ХЪУРЕЯБЗЭЩ, БЗЭГУУ ИIЭР ДАГЪЭ ЗАЩIЭЩ, ЩIЫМ КЪЫХЭПЩМЭ, ДЫГЪЭМ ХУОПЛЪЭ`,answer:`СЭХУРАН`,image:`Podsolnukh`},{id:50,question:`МАХУЭМ ЛЫ ГУЛЪЭ, ЖЭЩЫМ ГУНЭЩI`,answer:`ВАКЪЭ`,image:`Obuv`},{id:51,question:`МО КЪАКIУЭР ШУИ ЛЪЭСИ, АР ЩЫЗЕКIУЭР ЩIЫЛЪИ УАФИ, АБЫ ИРИФЫР ФОУИ ФАДИ`,answer:`КХЪУХЬЛЪАТЭ`,image:`Samolet`},{id:52,question:`МОДЭ КЪИКI ЛЪАКЪУЭ КIЫХЬ, ДИЩI КЪИХЬЭ СЭРЭБЖЭН, ЗИ НЭ ХЬЭДЖАФЭНЭ, ЗИ ФЭ ФЭРАФИБЛ, КЪУАЖИБЛ КЪЫЗЭПТАМИ УЭЗМЫТЫН`,answer:`КЪРУ`,image:`Zhuravl`},{id:53,question:`ПХЭ ЦIЫЧ, ПХЪЭ ЧЭУ, ПХЪЭ КУМЫЛЭ, ПХЪЭ ЛЪЭДАКЪЭ, ЩЫХЬЫМ И БЖЬЭ, БЖЬОМ И ЩIЫБ`,answer:`ФОЧ`,image:`Okhotniche_oruzhie`},{id:54,question:`ПШЭРЫМ И УЭД, УЭДЫМ И ДАГЪЭ`,answer:`ШЫГЪУ`,image:`Sol`},{id:55,question:`ПЩIЭГЪУАЛАЩХЪУЭ, КУАФЭ ЩХЪУАНТIЭ, КУМБЫМ ЙОПКIЭ, КЪОПКIЭТЫЖ`,answer:`ХЬЭНДЫРКЪУАКЪУЭ`,image:`Liagushka`},{id:56,question:`УАФЭМ ЩЫКЪАРЭ-ЩЫКЪАРЭ, ЩIЫЛЪЭМ ЩЫКЪЭРАГЪУЛ, ХЬЭЦЫБАНЭ ГЪЭГЪУ, ПХЪЭГЪУРЫКIЭ ЩЫП`,answer:`ЛЫГЪЭ`,image:`Ogon`},{id:57,question:`ХЬЭЛЪЭ ТЕМЫЛЪУ БОМ ЩIЭМЫХЬЭ`,answer:`БЖЭМЫШХ`,image:`Lozhka`},{id:58,question:`ЩЫГЪЫН ХЫЩI ЗЫЩЫГЪ, ЩЫГЪЫНУ ЩЫГЪРИ ЩIЫIУНШЭ, ХЭТ ИТIЭЩIМИ ЕГЪАГЪ`,answer:`БЖЬЫН`,image:`Luk`},{id:59,question:`ЩIЫМ И IЭФIЫР КЪЫЩIЭЗЫШ, ШЭМ И ХУЖЬЫР КЪЫЗЭРЫЖ, ЖЫЛЭР ЗЫГЪЭУНЭ, БЫНЫР КЪЭЗЫГЪАТХЪЭ`,answer:`НАРТЫХУ`,image:`Kukuruza`},{id:60,question:`МАХУЭМ ЗЫНЭ, ЖЭЩЫМ НЭБЭ`,answer:`УАФЭ`,image:`Nebo`},{id:61,question:`IУДАНЭ ЗИ КУЭДУ, ЗЫ МАСТИ ЗИМЫIЭ`,answer:`БЭДЖ`,image:`Pauk`},{id:62,question:`IУПЭ IУШЭ ПЩЭ ГЪЭША, ЗИ ЩЫБЫКУР КЪЫДЭША`,answer:`МАХЪШЭ`,image:`Verbliud`},{id:63,question:`IУПЭХУ ЕХУЭКI`,answer:`ЩХЬЭЛ`,image:null},{id:64,question:`IУФИТI ЗЭЗЫПХ`,answer:`ЛЪЭМЫЖ`,image:`Most`},{id:65,question:`IЭ ЗИМЫIЭ БЖЭIУХ`,answer:`ЖЬЫБГЪЭ`,image:`Veter`},{id:66,question:`IЭДЭ ЗИ КУЭД, УАДЭ ЗИМЫIЭ`,answer:`ЕЛЫРКЪЭШ`,image:`Rak`},{id:67,question:`IЭДЭ ИIЭ ЩХЬЭКIЭ ПХЪАЩIЭКЪЫМ, ПСЫМ ХЭС ЩХЬЭКIЭ БДЗЭЖЬЕЙКЪЫМ`,answer:`ЕЛЫРКЪЭШ`,image:`Rak`},{id:68,question:`IЭДЭ-УАДЭНШЭУ ПСЫМ ЛЪЭМЫЖ ТЕЗЫЛЪХЬЭ`,answer:`МЫЛ`,image:`Led`},{id:69,question:`IЭЛЪЭНЫКЪУЭ ШЭМЭДЖ, ШЭМЭДЖ КЪАЗЫДЗЭ`,answer:`ГЪУБЖЭ`,image:`Serp`},{id:70,question:`IЭМЭПСЫМЭНШЭУ УНЭ ЗЫЩI`,answer:`КЪУАЛЭБЗУ`,image:`Ptitsy`},{id:71,question:`IЭПАПIЭКIЭ НЭХЪ ЗЭПЭМЫЖЫЖЬЭ, ГЪУДЖЭ ЯМЫIЭУ ЗЭРЫМЫЛЪАГЪУ`,answer:`НИТI`,image:`Glaza`},{id:72,question:`IЭФIЫЛЪЭ ПСЭУАЛЪЭ`,answer:`БЖЬЭМАТЭ`,image:`Ulei`},{id:73,question:`IЭФIЫР ЗЫГЪЭДЫДЖ, ДЫДЖЫР ЗЫГЪЭIЭФI`,answer:`ШЫГЪУ`,image:`Sol`},{id:74,question:`АБРЭМЫВЭМ ЗЕГЪАЗЭРИ, КУПРАУЗ КЪЫЩОКI`,answer:`ЩХЬЭЛ`,image:null},{id:75,question:`АДАКЪЭ МЫЩУ ХЬЭЩIЭЩ КIУЭРЕЙ`,answer:`ЩХЬЭНТЭ`,image:null},{id:76,question:`АДАКЪЭКIЭМ ХУЭДЭУ КЪАГЪЭШ, КЪАЗШЫРЫДЗЭМ ХУЭДЭУ ДАБЗЫКI`,answer:`ГЪУБЖЭ`,image:`Serp`},{id:77,question:`АДАКЪЭКIЭУ КЪЭГЪЭШАУЭ ПШАХЪУЭМ ХЭТ`,answer:`МАЗЭ`,image:`Luna`},{id:78,question:`АДРЫЩIК, IЭ ЛЭГЪУП ЦIЫКIУ КЪЫЩОВЭ`,answer:`ЛУЛЭ`,image:`Mundshtuk`},{id:79,question:`АДРЫЩIЫМ УЗЭПРЫПЛЪМЭ, ЦЕИПЛЪ ЕДЗАЩ`,answer:`ЛЫГЪЭ`,image:`Ogon`},{id:80,question:`АЛЭРЫБГЪУ ХУЖЬЫБЗЭ, ДЫГЪЭМ ИГЪЭЖАБЗЭ`,answer:`УЭС`,image:`Sneg`},{id:81,question:`АР КЪЫЩЫФЭМ ЗЫКЪЕГЪЭПЩ, АР КЪЭФАМЭ МЭПЩЭХЫЖ`,answer:`ГУЭГУШ`,image:`Indiuk`},{id:82,question:`АР УИМЫIЭУ ЗЫРИ ПХУЖЫМЫIЭ`,answer:`БЗЭГУ`,image:`Iazyk`},{id:83,question:`БАЦЭ ЦЫБЭ ЩХЬЭХЫНЭЖЬ`,answer:`МЫЩЭ`,image:`Medved`},{id:84,question:`БАШХЭР ЗЫТЕДЖАГУЭ, ДЖЭГУХЭР КЪЭЗЫГЪАФЭ`,answer:`БЭРЭБАН`,image:`Baraban`},{id:85,question:`БГЫКЪУНШЭ УНЭ`,answer:`УАФЭ`,image:`Nebo`},{id:86,question:`БГЫРЫПХЫБГЪУЭ, ЛIЫБГЪУЭ КIЭЩI`,answer:`ЧЕЙ`,image:`Bochka`},{id:87,question:`БГЫЩХЬЭМ КЪЫЩЫФЭ, УНАЩХЬЭМ ЩЫФИЙ`,answer:`ЖЬЫБГЪЭ`,image:`Veter`},{id:88,question:`БЖЬАКЪУЭ ЦIЫНЭ КЪУПЩХЬЭ ДЖАНЭ`,answer:`НЭЩIЭПКIЭ`,image:`Ulitka`},{id:89,question:`БЖЭР IУИМЫХЫУ УНЭМ КЪЫЩIЫХЬЭ, БЖЭР IУИМЫХЫУ УНЭМ ЩIЭКIЫЖ`,answer:`КIЫФI`,image:`Temnota`},{id:90,question:`БЗУ ШЫРИТХУ, ЗЫ АБГЪУЭ ИСЩ`,answer:`IЭЛЪЭ`,image:`Perchatki`},{id:91,question:`БЗЭГУ ДЫКЪУАКЪУЭ, НЫБЭГУ ЛЪАКЪУЭ`,answer:`БЛЭ`,image:`Zmeya`},{id:92,question:`БЗЭГУ ЗИМЫIЭУ КЪОПСЭЛЪЭЖ`,answer:`ДЖЭРПЭДЖЭЖ`,image:`Ekho`},{id:93,question:`БЗЭГУ ЗИМЫIЭУ КЪЭПСАЛЪЭ, IЭ ЗИМЫIЭУ ПШЫНАУЭ`,answer:`РАДИО`,image:`Radio`},{id:94,question:`БЫДЭУ КЪРАТЫР, ЩАБЭУ ЗЫТЫЖ`,answer:`ЩХЬЭЛ`,image:null},{id:95,question:`БЫНЫР КЪЭЗЫГЪАТХЪЭУ ПХЪЭБГЪУ ХЪУРЕЙ`,answer:`IЭНЭ`,image:`Stol`},{id:96,question:`ВАГЪУИТIЫМ ЯКУ IУАЩХЬЭ ДЭТЩ`,answer:`ПЭ`,image:`Nos`},{id:97,question:`ВАГЪЭР ХУЖЬЩ, ЖЫЛЭР ФIЫЦIЭЩ`,answer:`ТХЫЛЪ`,image:`Kniga`},{id:98,question:`ВАКIУЭ ДЭКIЫМ КIЭЛЪОДЖЭ, КЪАДЖЭ-НАДЖЭ КЪЕКIУХЬ`,answer:`ХЬЭРХУП`,image:`Udod`},{id:99,question:`ВАКЪЭ ЛЪАПЭ КIЫХЬУ МЭЗ ЩIЫХЬЭРЕЙ`,answer:`IЭЖЬЭ`,image:`Sanki`},{id:100,question:`ВЫ ПЛЪЫЖЬ ЗДЭЩЫСАМ УДЗ КЪЫЩЫКIЫЖКЪЫМ`,answer:`МАФIЭ`,image:`Ogon`},{id:101,question:`ГУАХЪУЭ ЗИМЫIЭУ, IЭМБАТЭР ЗЫIЭТ`,answer:`ЖЬЫБГЪЭ`,image:`Veter`},{id:102,question:`ГУБГЪУЭМ ЩЫХУАРЗЭУ, МЭЗЫМ ХЫХЬЭГЪУЕЙ`,answer:`ШЭМЭДЖ`,image:null},{id:103,question:`ГУПСЫСЭ ЗИМЫIЭ, ЖАIЭР ЖЫЗЫIЭЖ`,answer:`ДЖЭРПЭДЖЭЖ`,image:`Ekho`},{id:104,question:`ГЪАТХЭ ПАСЭ НАКЪЫГЪЭ, УЭС ЩIАГЪЫМ ЩЫГЪАГЪЭ`,answer:`АЖЭГЪУЭМЭ`,image:`Podsnezhnik`},{id:105,question:`ГЪУАГЪУЭРЭ ЦIЫЧЭУ ХЪУАСКIЭР КЪЫПЫЛЪЭЛЪУ`,answer:`УАФЭХЪУЭПСКI`,image:`Molniia`},{id:106,question:`ГЪУДЭ ЩХЬЭХУЭЛАЖЬЭУ КЪИЛЭЖЬЫР КЪЫЗЫIАХ`,answer:`БЖЬЭ`,image:`Pchela`},{id:107,question:`ГЪУЩI ЛЪЭБЖЬАНЭБЭ, ВАГЪЭ ГЪЭЩАБЭ`,answer:`КЪИТХЪ`,image:`Plug`},{id:108,question:`ГЪУЩI ТХЬЭМПЭР ЗИ НАПЭ, БЖЭГЪУ ГЪУРЫР ЗИ КIАПЭ`,answer:`БЕЛ`,image:`Lopata`},{id:109,question:`ГЪУЩIЫДЗЭ ДЗАХЪЭ, ПХЪЭ ЗЭПЫШХЫКI`,answer:`ПХЪЭХ`,image:`Pila`},{id:110,question:`ГЪУЭГУ НАПЩIЭ ЛЪЫ ПЦIА ТЕЛЪЩ`,answer:`МЭРАКIУЭ`,image:`Iagoda_malina`},{id:111,question:`ГЪУЭГУ НАПЩIЭ УДЗЫМ ЦЫ МЫУДЭ ХЭЛЪЩ`,answer:`ТХЬЭКIУМЭКIЫХЬ`,image:`Zaiats`},{id:112,question:`ГЪУЭГУ НАПЩIЭМ ДЖАТЭ ИХА ТЕЛЪЩ`,answer:`БЛЭ`,image:`Zmeya`},{id:113,question:`ГЪУЭГУБГЪУМ ЛЪЫНЭ IЭГУ ТЕЛЪЩ`,answer:`НЫБГЪУЭ`,image:`Pereppelka`},{id:114,question:`ГЪУЭЛЪЫПIЭ ЗЕКIУЭ, ЗЕКIУЭ МЫКIУАТЭ`,answer:`ГУЩЭ`,image:`Liulka`},{id:115,question:`ГЪЭМ ЩИФIЫГЪУЭ, ГЪАВЭР ЩЫБАГЪУЭ ЗЭМАН`,answer:`ГЪЭМАХУЭ`,image:`Leto`},{id:116,question:`ГЪЭМАХУЭМ ИХУАПЭ, ЩIЫМАХУЭМ ИТIЭЩI`,answer:`ЖЫГ`,image:`Derevo`},{id:117,question:`ГЪЭМАХУЭМ ЯЖЬАФЭ, ЩIЫМАХУЭМ ХУЖЬЫФЭ`,answer:`ТХЬЭКIУМЭКIЫХЬ`,image:`Zaiats`},{id:118,question:`ГЪЭМИ ЩIЫМИ ПЫIЭ ХУЖЬ, ДИ КЪУРШЫЖЬХЭМ Я НЭХЪЫЖЬ`,answer:`IУАЩХЬЭМАХУЭ`,image:`Gora-Elbrus`},{id:119,question:`ДАДЭ И ЖЬАКIЭ МАУФАФЭРИ ПСЫ IУФЭМ IУТЩ`,answer:`КЪАМЫЛ`,image:`Kamysh`},{id:120,question:`ДАКЪЭЖЬ ЦIЫКIУ ГЪУЭНИБЛЩ`,answer:`ЩХЬЭ`,image:null},{id:121,question:`ДАМЭ ТЕТМИ, МЫБГЪЭ,
ГЪУЭ ИIЭМИ, МЫБАЖЭ,
И ДАМЭР ЩЫГЪЭЦIЫВЩ
И ГЪУЭ ЦIЫКIУР ЗЭВЩ`,answer:`ЦIЫВ`,image:`Zhuk`},{id:122,question:`ДАРИЙ МЭЗ ШЫБЗЫБЭ ЩIАХУ`,answer:`УЖЬГЪЭ`,image:`Ujga`},{id:123,question:`ДЕЛЪЭIУКIИ КЪЭМЫКIУЭ,
ДЕМЫЛЪЭIУМИ КЪАКIУЭ,
ЕЗЫР МЫШУ, МЫЛЪЭС,
ЩIЫМ И КIАПИ ЕЛЪЭС,
ИГЪУЭУ КЪАКIУЭМ ДЫБЕЙЩ,
ЩIРИГЪЭГЪУМЭ, ДИ БИЙЩ`,answer:`УЭШХ`,image:`Dozhd`},{id:124,question:`ДЖАНЭ ЗИ КУЭД, БГЫРЫПХ ЗИМЫIЭ`,answer:`КЪЭБЫСТЭ`,image:`Kapusta`},{id:125,question:`ДЖЭРЭЗУ ЯХУАПЭ, ДЖЭРЭЗУ ЯТIЭЩI`,answer:`ЦЫКIУЭКI`,image:`Vereteno`},{id:126,question:`ДЗЭ ИМЫIЭУ МЭДЗАКЪЭ, ДЭП ИМЫIЭУ УКЪЕС`,answer:`ШЫПСЫРАНЭ`,image:`Krapiva`},{id:127,question:`ДЗЭ УЗ ЗЫМЫЩIЭ, ДЗЭ КУЭД ЗЫIУТ`,answer:`ПХЪЭХ`,image:`Pila`},{id:128,question:`ДЗЭПКЪЫБЭУ ТIАХЪУЭРЕЙ`,answer:`МАЖЬЭ`,image:`Rascheska`},{id:129,question:`ДИ БЖЫХЬ ЛЪАБЖЬЭ ЛЫ IЭШКIЭ КIЭЩIЭЛЪЩ`,answer:`ХЬЭНДЫРКЪУАКЪУЭ`,image:`Liagushka`},{id:130,question:`ДИ БЖЬЫХЬЫПЭ ЛЫ ЦIЫКIУ ПЫЗЩ`,answer:`БЗУ`,image:`Ptichka`},{id:131,question:`ДИ БЖЭГЪУ ЩХЬЭКIЭ ДЖЭДЫКIЭ ХУЖЬ ЦIЫКIУ ПЫСЩ`,answer:`УЭС`,image:`Sneg`},{id:132,question:`ДИ БОУШХУЭ КЪАЗ ГУП ЩIЭСЩ`,answer:`ДЗЭ`,image:`Zuby`},{id:133,question:`ДИ ВЫ ХУЖЬ ЦIЫКIУ ШЫГЪУ БЭШХЩ`,answer:`ДЖЭДЫКIЭ`,image:`Iaitso`},{id:134,question:`ДИ ГУЭН ЛЪАБЖЬЭР ЩIЭЗЫТIЫКI, СЫТ ДЫМЫЩIЭМ ТКIЭРЫМЫКI`,answer:`ДЗЫГЪУЭ`,image:`Mysh`},{id:135,question:`ДИ ГУЭН ЦIЫКIУ ЛЫ ИЗЩ`,answer:`IЭПХЪУАЛЪЭ`,image:`Naperstok`},{id:136,question:`ДИ ГУЭЩЫЖЬЫМ ЩЫЗЕУЭ, ДИ IЭЩ IУСХЭМ НЫХЭУЭ`,answer:`ДЗЫГЪУЭ`,image:`Mysh`},{id:137,question:`ДИ ДЖАБЭ ПХЪЭ IЭПЛIЭ ЩIЭЛЪЩ`,answer:`ХЬЭЗЫР`,image:`Gazyri`},{id:138,question:`ДИ ДЖЭД ХУЖЬ ЦIЫКIУ ПСЫ ЙОФЭ`,answer:`КХЪУЕЙ`,image:`Syr`},{id:139,question:`ДИ ПСЫ КЪУЭКIИЙ УЭС ДОСЭ`,answer:`ЩХЬЭЛ`,image:null},{id:140,question:`ДИ ПЩIАНТIЭ ГУЭДЗ ХЬЭЖЫГЪЭ ДЭЗЩ`,answer:`УЭС`,image:`Sneg`},{id:141,question:`ДИ ПЩIАНТIЭ ПIЭ ТЕПХЪУЭ ХУЖЬ ТЕПХЪУАЩ`,answer:`УЭС`,image:`Sneg`},{id:142,question:`ДИ УНЭ БЖЭIУПЭМ ХЬЭ КЪАРЭ ЦIЫКIУ IУСЩ, ИКIИ МЫДЗАКЪЭ, ИКIИ МЫПСАЛЪЭ, УНЭМИ УЩIИМЫГЪЭХЬЭ`,answer:`IУНКIЫБЗЭ`,image:`Kluch`},{id:143,question:`ДИ УНЭ НАТIЭМ ЛЪЭГЪУПЖЬЕЙ КЪЫЩОВЭ`,answer:`ЩIЫIУБ`,image:null},{id:144,question:`ДИ ЧЕЙ ЦIЫКIУ МАХЪСЫМЭ ЛIЭУЖЬЫГЪУИТI ИТЩ`,answer:`ДЖЭДЫКIЭ`,image:`Iaitso`},{id:145,question:`ДИГЪУНЭГЪУ Я БЖЭ КЪУАГЪ СЫКЪУЭПЛЪРИ
НЫСАЩIЭ ДАХЭ КЪУЭТУ КЪЭСЛЪЭГЪУАЩ`,answer:`ЖЫХЪАПХЪЭ`,image:`Venik`},{id:146,question:`ДУНЕЙ ЩIЭУФЭ, ФЭШЭХУ`,answer:`ПШАГЪУЭ`,image:`Tuman`},{id:147,question:`ДУНЕЙМ ЛЪЭМЫЖ ПЛЪЫЖЬ ТРАЛЪХЬАЩ`,answer:`ЛЪАГЪУПЫКЪУ`,image:`Raduga`},{id:148,question:`ДУНЕЙР ЗЫГЪЭНЭХУ, ПСЭР ЗЫГЪЭХУАБЭ`,answer:`ДЫГЪЭ`,image:`Solntse`},{id:149,question:`ДЫГЪУЭРАБЗ УБЗЭРЕЙ`,answer:`ДЖЭДУ`,image:`Koshka`},{id:150,question:`ДЫГЪЭ КЪЕПСМЭ, СИ ГЪУСЭЩ, ПЭШ СЫЩIЫХЬЭМЭ, ЗЕГЪЭПЩКIУ`,answer:`НЫБЖЬ`,image:`Ten`},{id:151,question:`ДЫГЪЭРЫГЪУ, ПСЫ ГЪЭГЪУЩIЭ IЭПХЪУАМБИПЩI, НЭ ПЩЫКIУЗ`,answer:`АРДЖЭН`,image:`Tsinovka`},{id:152,question:`ДЫЖЬЫНЫФЭ ФЭ ТЕЛЪЭЛЪ`,answer:`БДЗЭЖЬЕЙ`,image:`Ryba`},{id:153,question:`ДЫЩЭ ПЫIЭ НЫСАЩIЭ, ХЬЭСЭМ ЩЫЩIЭРАЩIЭ`,answer:`СЭХУРАН`,image:`Podsolnukh`},{id:154,question:`ДЭКIЫПIЭМ ЩЫЗЕКIУЭ, ДЭКIЫПIЭМ ФIЭМЫКI`,answer:`КУЭБЖЭ`,image:`Vorota`},{id:155,question:`ДЭМ И ЖЫЛЭР КЪИЗЫШХЫКI, ДАФЭР ЗИ ГЪУЭМ КЪИЗЫПХЪЫКI `,answer:`КIЭПХЪ`,image:`Belka`},{id:156,question:`ЕЗЫМ ХУЭДИЗ БДЗАМЦIЭ ЗЫIЭТ`,answer:`ХЪУМПIЭЦIЭДЖ`,image:`Muravei`},{id:157,question:`ЕЗЫР СЫХЬЭТКЪЫМ, АУЭ КЪОУЭ`,answer:`ГУ`,image:`Serdtse`},{id:158,question:`ЕЗЫР ХЪУРЕЙЩ, ИХЪУРЕЯГЪКIЭ КЪЫПЩОГУФIЫКI`,answer:`ХЪАРБЫЗ`,image:`Arbuz`},{id:159,question:`ЕПТМЭ – КЪОЗЫТ,
КЪУИТМЭ – БЕРЫЧЭТ`,answer:`ЖЭМ`,image:`Korova`},{id:160,question:`ЖЕЙР КЪЭЗЫГЪЭУШ, КЪЭУШАР ЗЫГЪЭПIАЩIЭ`,answer:`СЫХЬЭТ`,image:`Chasy`},{id:161,question:`ЖЫГ ЛЪАБЖЬЭ ЕГЪУ, ГЪУЩIЫДЗЭ ГЪУР`,answer:`ПХЪЭХ`,image:`Pila`},{id:162,question:`ЖЫГХЭР ЗЫГЪЭХЪЕЙ, САБЭР ДЭЗЫПХЪЕЙ`,answer:`ЖЬЫБГЪЭ`,image:`Veter`},{id:163,question:`ЖЫГХЭР ЗЫТIЭЩI, ЩIЫЛЪЭР ЗЫХУАПЭ`,answer:`ЩIЫМАХУЭ`,image:null},{id:164,question:`ЖЫГЫЖЬ ГЪУАНЭР ЗИ АБГЪУЭ, IЭГЪЭБЭГУР ЗИ ГЪУЭМЫЛЭ`,answer:`КIЭПХЪ`,image:`Belka`},{id:165,question:`ЖЫЛЭ ИЗУ КХЪУЗАНЭ`,answer:`СЭХУРАН`,image:`Podsolnukh`},{id:166,question:`ЖЬЫРЫТЭДЖУ ПАСЭУ КЪАДЖЭ, САБИЙ ЦIЫКIУХЭМ ЯХУЭБЗАДЖЭ`,answer:`АДАКЪЭ`,image:`Petukh`},{id:167,question:`ЖЭЩ УЭЗДЫГЪЭ, ГУБГЪУЭР ЗЫГЪЭДАХЭ`,answer:`МАЗЭ`,image:`Luna`},{id:168,question:`ЖЭЩИ МАХУИ КIУЭУЭ БЖЬИЗ ЗЫМЫКIУ`,answer:`ГУЩЭ`,image:`Liulka`},{id:169,question:`ЖЭЩИ МАХУИ МАКIУЭ, ЗЫЩIЫПIИ МЫКIУЭУ ДУНЕЙР КЪЕКIУХЬ`,answer:`ГУ`,image:`Serdtse`},{id:170,question:`ЖЭЩКIЭ ЩАКIУЭ ЩАБЭРЫКIУЭ`,answer:`ДЖЭДУ`,image:`Koshka`},{id:171,question:`ЖЭЩЫМ ЗЕУБГЪУ, МАХУЭМ ЗЕШЫХЬ`,answer:`УЭНШЭКУ`,image:`Matras`},{id:172,question:`ЖЭЩЫМ КЪОЛЪЫХ, ПЩЭДЖЫЖЬЫМ ДОЛЪЕЙ`,answer:`ЩХЬЭНТЭ`,image:null},{id:173,question:`ЖЭЩЫР ХЪУАМЭ ЛЪЭТЭРЕЙ, ЖЕЙУЭ ХЭЛЪХЭМ ЩЫХЬЭРЕЙ`,answer:`АРГЪУЕЙ`,image:`Komar`},{id:174,question:`ЗАНЩIЭУ СЫКIУЭУ СЫЗЭПЛЪЭКIМЭ, СИ КIЭР КЪУАНШЭУ СОЛЪАГЪУ`,answer:`БЛЭ`,image:`Zmeya`},{id:175,question:`ЗДЭКIУЭМ ЗИ КIЭР ЗЫЛЪЭФ,  ТIЫБЖЬЭУ КIЭРЭФ`,answer:`НЭЩIЭПКIЭ`,image:`Ulitka`},{id:176,question:`ЗЕБЫРШЭУ ЗЕКIУЭ, КЪИМЫКIУЭТУ БЭНАКIУЭ`,answer:`МЫЩЭ`,image:`Medved`},{id:177,question:`ЗЕКIУЭЛIЫР ЗИ ЩЫГУ, ГЪУЩIЫКIЭР ЗИ ЛЪЭГУ`,answer:`ШЫ`,image:null},{id:178,question:`ЗЕКIУЭМ И ЛЪЭГУ, ЛЪЭГУРЫДЗ КIЫХЬ`,answer:`ГЪУЭГУ`,image:`Doroga`},{id:179,question:`ЗЕПХЬЭНУ ТЫНШ, УБЖЫНУ ГУГЪУЩ`,answer:`ЩХЬЭЦ`,image:null},{id:180,question:`ЗИ БЖАКЪУЭР ТЕХУКIЭ ЗЫФIЭМЫIУЭХУ`,answer:`ЩЫХЬ`,image:null},{id:181,question:`ЗИ БЫН ПСОРИ ДЗЫГЪУАЩЭ`,answer:`ДЖЭДУ`,image:`Koshka`},{id:182,question:`ЗИ ДЖАНЭР БЫДАБЗЭ, ЗЫ ЩIЫФЭР ТIАТIАБЗЭ`,answer:`НЭЩIЭПКIЭ`,image:`Ulitka`},{id:183,question:`ЗИ КIАПЭР КIЫХЬ, ЗИ ДЗАПЭР ЩХЪУХЬ`,answer:`БЛЭ`,image:`Zmeya`},{id:184,question:`ЗИ КIЭР ДЫКЪУАКЪУЭУ БГЫКЪУР ЗИ УНАПIЭ`,answer:`ПЦIАЩХЪУЭ`,image:`Lastochka`},{id:185,question:`ЗИ КУР ФОУПС, ЗИ ФЭР IЭЩ IУС`,answer:`ХЪАРБЫЗ`,image:`Arbuz`},{id:186,question:`ЗИ ЛЫР ЗИ КIУЭЦIУ, ЗИ КЪУПЩХЬЭР ЗИ ЩIЫФЭ`,answer:`ДЖЭДЫКIЭ`,image:`Iaitso`},{id:187,question:`ЗИ ЛЭЖЬЫГЪЭР НЭРЫЛЪАГЪУ, АУЭ ЕЗЫР УМЫЛЪАГЪУ`,answer:`ЖЬЫБГЪЭ`,image:`Veter`},{id:188,question:`ЗИ МАКЪЫМ ЩIЫЛЪЭР КЪИГЪАДЖЭ, ЗИ ХЪУАСКIЭ УАФЭМ ЩЫДЖЭГУ`,answer:`ЩЫБЛЭ`,image:`Molniia`},{id:189,question:`ЗИ НАТIЭР УАДЭ, ЗИ ДЗЭПКЪЫР ДЖАТЭ`,answer:`ДЖЫДЭ`,image:`Topor`},{id:190,question:`ЗИ НЭР КЪЭМЫПЛЪЭ МЫПЛЪЭУ ЛЪАТЭ`,answer:`ДЗЫГЪУЭНЭФ`,image:`Letuchaia_mysh`},{id:191,question:`ЗИ ПЭР IЭДЭ, ЗИ ЩХЬЭР УАДЭ`,answer:`ЖЫГЫIУ`,image:`Diatel`},{id:192,question:`ЗИ ПЭР ПАПЦIЭ, ЗИ КIЭР ГЪУАНЭ`,answer:`МАСТЭ`,image:`Igolka`},{id:193,question:`ЗИ САХУЭР СЭХУ`,answer:`МЫВЭ`,image:`Kamen`},{id:194,question:`ЗИ УНЭР ЗЫКЪУТЭУ ДУНЕЙМ КЪЫТЕХЬЭ`,answer:`ДЖЭДЖЬЕЙ`,image:`Tsyplenok`},{id:195,question:`ЗИ УНЭР КIЫФI, ЗИ IУСЫР ФО`,answer:`БЖЬЭ`,image:`Pchela`},{id:196,question:`ЗИ ФЭР БАНЭ, ЗИ ПЭР ПЦIАНЭ`,answer:`ЦЫЖЬБАНЭ`,image:`Yez`},{id:197,question:`ЗИ ФЭР ТЕЛЪУ ЯГЪАВЭ, ФЭР ТЕМЫЛЪУ ЯГЪАЖЬЭ`,answer:`ДЖЭДЫКIЭ`,image:`Iaitso`},{id:198,question:`ЗИ ЩIЭР ЩIЭПХКIЭ ЩIЭНШЭ МЫХЪУ`,answer:`МАЩЭ`,image:`Iama`},{id:199,question:`ЗИ ЩХЬЭР ГЪУАПЛЪЭУ ЗИ ЛЪЭР БАШ`,answer:`ГУЭГУШ`,image:`Indiuk`},{id:200,question:`ЗИ ЩХЬЭР ЗЕКIУЭ, ЗИ ЛЪЭР МЫКIУЭ`,answer:`СЭХУРАН`,image:`Podsolnukh`},{id:201,question:`ЗИ ЩХЬЭР ХЪУАСКIЭ, ЗИ КIЭР ЛАСКIЭ`,answer:`МАФIЭДЗ`,image:`Spichki`},{id:202,question:`ЗИ ЩЫГУР МЫЛЫЛЪЭ, ЗИ ЛЪАБЖЬЭР МЭЗЫЛЪЭ`,answer:`КЪУРШ`,image:`Kamenistye_gory`},{id:203,question:`ЗИIУАНТIЭ ЗИЛЭУ ПСЫХЪУАЛЭ ДЭС`,answer:`БЛЭ`,image:`Zmeya`},{id:204,question:`ЗЫЗЫГЪЭПЩ, ПЩЭ ПЦIАНЭ`,answer:`ГУЭГУШ`,image:`Indiuk`},{id:205,question:`ЗЫЗЫГЪЭЩIЭРАЩIЭУ ХЬЭЩIЭМ ЖЭУАП ЕЗЫТ`,answer:`САМОВАР`,image:`Samovar`},{id:206,question:`ЗЭИ ЗИ ПАЩIЭР ЗЫМЫУПС, IУПСКIЭ ЗИ НАПЭР ЗЫЛЪЭЩI`,answer:`ДЖЭДУ`,image:`Koshka`},{id:207,question:`ЗЭКIУЭЦIАЛЪХЬЭМЭ–БАШ ЗАКЪУЭ, ЗЭКIУЭЦIАХМЭ–ЗЫ ЩIАКIУЭ`,answer:`ЖЬАУЭ`,image:`Zont`},{id:208,question:`ЗЭКЪУЭШИПЛIЫМ ЗЫ ПЫIЭ ЯЩХЬЭРЫГЪЩ, ЗЫ БГЫРЫПХИ ЯЩIЭПХАЩ`,answer:`СТIОЛ`,image:`Stol2`},{id:209,question:`ЗЭКЪУЭШИПЩIЫМ ДЖЭДЫГУИТI ЯЩЫГЪЩ`,answer:`IЭЛЪИТI`,image:`Perchatki`},{id:210,question:`ЗЭКЪУЭШИТХУ БЭНАКIУЭ`,answer:`IЭ`,image:`Ruka`},{id:211,question:`ЗЭМ ПШЭР МЭХЪУ, ЗЭМ УЭД МЭХЪУ, МАКЪКIЭ УНЭР ЕГЪЭХЪЕЙ`,answer:`ПШЫНЭ`,image:`Garmon`},{id:212,question:`ЗЭШЫПХЪУИТIУ ЗЭЛЪЭПАГЪЫУ ИЛЪ`,answer:`НАБЗЭ`,image:`Brovi`},{id:213,question:`И КIЭР ЩIЫБЫМ ДЭТЩ, И ЩХЬЭР ГЪУЭМБЫМ ИСЩ, И КIЭР БГЪЭКIЭРАХЪУЭМЭ, УНЭМ УЩIЫХЬЭНУЩ`,answer:`IУНКIЫБЗЭ`,image:`Kluch`},{id:214,question:`И ПIЭМ ИМЫЗАГЪЭ, УДЫН ЗЫХЭЗАГЪЭ`,answer:`ТОП`,image:`Miach`},{id:215,question:`И ПЭР КIЫХЬЩ, И ПКЪЫР ИНЩ, И ЩХЬЭР IЕЙЩ`,answer:`ПЫЛ`,image:`Slon`},{id:216,question:`И ТХЬЭКIУМЭР ДЗАСЭЩ, И ПЭР СЫРИНЭЩ, И НЭХЭР ВАГЪУЭЩ, И ГЪУЭР МАХЭЩ, ГУХЭ-ГУПХЪЭЩ, ПХЪЭЛЪЭДИИГЪУЩ, ГУРЫГЪУИХЭМЫКIЩ, И КIЭР ЗАЛЭЩ, И ЛЫР МАЕЩ, ФIАЛЪАГЪУЭКIЭБДЗАУЭЩ, ТЕУЭР ХУЭМЫГЪУЭЩ, ГУБГЪУЭР ИУНЭЩ`,answer:`ТХЬЭКIУМЭКIЫХЬ`,image:`Zaiats`},{id:217,question:`И ФЭР ФIЫЦIЭЩ И ФЭР IЕЙЩ И ШЭР IЭФIЩ`,answer:`ХЫВ`,image:null},{id:218,question:`И ЩХЬЭР ИНУ, И НЭР ЦIЫКIУУ, ЕКIУУ ХЬЭЛЪЭ ЗЫХЬ`,answer:`ХЪУМПIЭЦIЭДЖ`,image:`Muravei`},{id:219,question:`И ЩХЬЭР МАТЭРЭ И БГЫР ДАХЭУ`,answer:`АСЛЪЭН`,image:`Lev`},{id:220,question:`И ЩХЬЭР ПКЪУТЭМЭ, ДЫЖЬЫН КЪОКI, ДЫЖЬЫНЫР ПКЪУТЭМЭ, ДЫЩЭ КЪОКI`,answer:`ДЖЭДЫКIЭ`,image:`Iaitso`},{id:221,question:`И ГУР ПСЫНЩIЭЩ, IУКIМЭ ИРЕХЬЭЖЬЭ`,answer:`ТХЬЭКIУМЭКIЫХЬ`,image:`Zaiats`},{id:222,question:`ИЛЪМЭ ПСЫНЩIЭЩ, НЭЩIМЭ ХЬЭЛЪЭЩ`,answer:`НЫБЭ`,image:`Zhivot`},{id:223,question:`ИПЛЪХЬЭ-ИПЛЪХЬЭМИ ЗЫЗЫМЫГЪЭНЩI`,answer:`ХЬЭКУ`,image:`Pech`},{id:224,question:`ИРАМЫПЭСУ ИРАУПСЕЙ`,answer:`ЖЫХЪАПХЪЭ`,image:`Venik`},{id:225,question:`КIАПСЭРЫЖЭ ЖЫГ ДЭЖЕЙ`,answer:`ЖЫЗУМЕЙ`,image:`Vinograd`},{id:226,question:`КIАПСЭУ ЩЫIЭМ Я НЭХЪ КIЫХЬ, АУЭ ЗЫМИ ХУЭМЫШЫХЬ`,answer:`ГЪУЭГУ`,image:`Doroga`},{id:227,question:`КIАПСЭШХУЭКIЭ КЪРАШУ, УЭЩЫШХУЭКIЭ ЯКЪУТЭ`,answer:`КЪЭБ`,image:`Tykva`},{id:228,question:`КIАПЭГЪЭСЫСУ ЖЫГЫЩХЬЭРЫС, ЖЫГЫЩХЬЭРЫСУ ПЦIЫУПСЫРЕЙ`,answer:`КЪАНЖЭ`,image:`Soroka`},{id:229,question:`КIУЭМ ДЭКIУАТЭ, ЩЫТЫМ ПЭПЛЪЭ, ПЛЪЭМ ИЛЪАГЪУ`,answer:`НЫБЖЬ`,image:`Ten`},{id:230,question:`КIЫЩ ЦIЫКIУ СЭБАЛЪЭ`,answer:`ЛУЛЭ`,image:`Mundshtuk`},{id:231,question:`КIЭ БЭЛАЦЭ ДЫГЪУЭРЕЙ, ДИ ДЖЭДКЪАЗХЭМ ТЕУЭРЕЙ`,answer:`БАЖЭ`,image:`Lisa`},{id:232,question:`КЪАТ-КЪАТУ ЗЭТОПЩIЫКI,
ЦIЫХУ БЛЭГУЩIЭМ КЪЫЩIЭМЫКI,
УЭ УЩЕПЛЪКIЭ АР КЪОПСАЛЪЭ,
АКЪЫЛЫБЭ И ПЩАЛЪЭЩ.
ЖЫЛЭУ ТЕПСЭМ, КЪЭМЫКI,
ДЫЩЭУ ЩЫIЭМ ЙОФIЭКI`,answer:`ТХЫЛЪ`,image:`Kniga`},{id:233,question:`КЪИМЫКIУЭТ КIУАТЭРЕЙ`,answer:`ЗЭМАН`,image:`Vremia`},{id:234,question:`КЪУ ЗИМЫIЭ ПЭГУН ЦIЫКIУ`,answer:`IЭПХЪУАЛЪЭ`,image:`Naperstok`},{id:235,question:`КЪУАЖЭРИ ЖЫЛЭРИ ЗАГЪАПЦIЭ`,answer:`КIЫГУУГУ`,image:`Kukushka`},{id:236,question:`КЪУДАМЭ ЛЪАБЖЬЭ, ДЖЫДЭЖЬ ГЪЭЛЪЕЙ`,answer:`ГУАНЭ`,image:`Suchok`},{id:237,question:`КЪЫХЭТХ ПЭТМИ, ЗЫ ХЭМЫЩI, МАЩIЭ ХЪУУИ УМЫЛЪАГЪУ`,answer:`ПСЫ`,image:`Voda`},{id:238,question:`КЪЭЗЫГЪУЭТЫР ЗЫШХ, ЗЫШХЫР ЗЫМЫПШЫНЫЖ`,answer:`ДЫГЪУЖЬ`,image:`Volk`},{id:239,question:`КЪЭПIЭТЫНУ ПСЫНЩIЭЩ, ХЫФIЭБДЗЭНУ ХЬЭЛЪЭЩ`,answer:`КЪАЗЫЦ`,image:`Gusinoe_pero`},{id:240,question:`КЪЭРАБЭ ПЛЪЫФЭЩ, УАФЭМ ЕДЗЭКIАЩ`,answer:`ПШЭПЛЪ`,image:`Zarya`},{id:241,question:`ЛIЫЖЬ ЦIЫКIУ ШЫГЪУЭБЭШХ`,answer:`ДЖЭДЫКIЭ`,image:`Iaitso`},{id:242,question:`ЛЪАГЪУЭ ЗЫМЫЩIУ ЩIЫЛЪЭМ ЩЫЗЕКIУЭ`,answer:`НЫБЖЬ`,image:`Ten`},{id:243,question:`ЛЪАКЪУЭ ЖЭРХЭМ КЪРАХЬЭКI, ИЛЪЭС КЪЭСКIЭ ЗИ БЖЬЭР ФIЭКI`,answer:`ЩЫХЬ`,image:null},{id:244,question:`ЛЪАКЪУЭ ЗИМЫIЭУ УНЭМ ЩЫЗЕКIУЭ`,answer:`БЖЭ`,image:`Dver`},{id:245,question:`ЛЪАКЪУЭ ЗИМЫIЭУ, БЖАКЪУЭ ЗЫТЕТ`,answer:`НЭЩIЭПКIЭ`,image:`Ulitka`},{id:246,question:`ЛЪАКЪУЭ ЩIЭМЫТУ КЪЭТЭДЖ`,answer:`ТХЬЭВ`,image:`Testo`},{id:247,question:`ЛЪАКЪУЭ ЩIЭМЫТУ ЩIЫЛЪЭМ ЩЫЗЕКIУЭ, ДАМЭ ТЕМЫТУ УАФЭМ ЩЫЛЪАТЭ`,answer:`ПШАГЪУЭ`,image:`Tuman`},{id:248,question:`ЛЪЭГУ ХЪУРЫФЭ, ЩIЫФЭ ДЖАФЭ`,answer:`ДЖЭДЫГУ`,image:`Shuba_dublenka`},{id:249,question:`ЛЪЭНКIАПIЭ ЩIЭХ, НЭМ И ПСЭР IУЗЫХ`,answer:`ЖЕЙ`,image:`Son`},{id:250,question:`МАСТЭ ЗИ КУЭД, IУДАНЭ ЗА МАЩIЭ`,answer:`ЦЫЖЬБАНЭ`,image:`Yez`},{id:251,question:`МАФIЭМ ПЭРЫХЬЭ, ДЭП КЪЕЗЫХЬЭКI`,answer:`ПЭРЫIЭМБЭ`,image:`Shchiptsy_dlia_uglei`},{id:252,question:`МАФIЭР ЕЗЫХЬЭЖЬЭ, ЯЖЬЭР ДЭЗЫПХЪЕЙ`,answer:`ЖЬЫБГЪЭ`,image:`Veter`},{id:253,question:`МАХУЭМ ДУНЕЙМ КЪЫТЕМЫХЬЭ, 
ЖЭЩЫМ БГЫЩХЬЭМ ЩОПЫХЬЭ,
И НЭХЭР ЖЭЩЫНЭЩ,
ДЗЫГЪУЭКIЭ ЕМЫНЭЩ`,answer:`ЖЬЫНДУ`,image:`Sova`},{id:254,question:`МЫIЭФI, МЫДЫДЖ, ДЖЭД ЛЫБЖЬЭ ГУРЫХЬ ЗЫЩI`,answer:`ДЖЭДГЫН`,image:`Chabrets`},{id:255,question:`МЫЛЫР ЩЫКЪУТЭ, КЪУТАР ЩЫТКIУЖ ЗЭМАН`,answer:`ГЪАТХЭ`,image:`Vesna`},{id:256,question:`МЭЖЭЩIАЛIЭУ ГЪАЩIЭР ЗЫХЬ, ЩЫНЭР МЭЛЫХЪУЭМ ФIЭЗЫХЬ`,answer:`ДЫГЪУЖЬ`,image:`Volk`},{id:257,question:`МЭКЪУР ДЗЭКIЭ ЗЕЗЫХЬЭ, АУЭ ЕЗЫР IЫХЬЭНШЭ`,answer:`ГУАХЪУЭ`,image:`Vily`},{id:258,question:`НАРТЫЖЬ ГЪАВЭУ БЭВЫРЫКI, ГЪАВЭУ КЪЭКIЫМ ЩХЬЭПЫРЫКI`,answer:`НАРТЫХУ`,image:`Kukuruza`},{id:259,question:`НЫСАЩIИПЛIРИ ЗЫ ЩХЬЭТЕПХЪУЭМ ЩIЭТЩ`,answer:`СТIОЛ`,image:`Stol2`},{id:260,question:`НЭ ЦIЫКIУ, ПЭ ЦIЫКIУ, ДЖЭДЫГУ ЦIЫКIУ ЗЫЩЫГЪ`,answer:`ДЗЫГЪУЭ`,image:`Mysh`},{id:261,question:`НЭХЪЫБЭ КЪИПХЫХУ, НЭХЪ ИН МЭХЪУ`,answer:`МАЩЭ`,image:`Iama`},{id:262,question:`НЭХЪЫЖЬЫФI И ПСАЛЪЭ, IЭНЭМ КЪЫЩАПСЭЛЪ`,answer:`ХЪУЭХЪУ`,image:`Tost`},{id:263,question:`ПIАСТЭМ ХЭIЭБЭРЕЙ, АУЭ МЫШХЭРЕЙ`,answer:`БЭЛАГЪ`,image:`Lopatka`},{id:264,question:`ПЛIЫРИ ЗЭДОЖЭ, ЗЫРИ КЪЫТЕЖКЪЫМ`,answer:`ШЭРХЪИПЛI`,image:null},{id:265,question:`ПСАЛЪЭГЪУ УМЫЛЪАГЪУ`,answer:`ДЖЭРПЭДЖЭЖ`,image:`Ekho`},{id:266,question:`ПСАЛЪЭКIЭ ЗЫМЫЩIЭ, ЗЭМАНЫР КЪЭЗЫЩIЭ`,answer:`СЫХЬЭТ`,image:`Chasy`},{id:267,question:`ПСЫ ЖЭМ И ЩХЬЭТЕПIЭ, ЩХЬЭТЕПIЭ IЭТА`,answer:`ЛЪЭМЫЖ`,image:`Most`},{id:268,question:`ПСЫМ АЛЭРЫБГЪУ ТЕУБГЪУАЩ`,answer:`МЫЛ`,image:`Led`},{id:269,question:`ПСЫМ КЪЫХАХ, ПСЫМ ХЫХЬЭЖ`,answer:`ШЫГЪУ`,image:`Sol`},{id:270,question:`ПСЫМ ХЭХУЭМЭ, ЗЭПКЪЫРЫХУ, УАФЭМ КЪЕХУЭХМЭ, МЫКЪУТЭ`,answer:`ТХЫЛЪЫМПIЭ`,image:`Bumaga`},{id:271,question:`ПСЭУЩХЬЭ ЩХЬЭ ГЪУАНЭ`,answer:`ДЖЕЙ`,image:`Kit`},{id:272,question:`ПХЪУАНТЭ IЭРЫМЫЩI МЫЩIЭ КЪЫДОЛЪЭЛЪ`,answer:`ДЖЭШ`,image:`Fasol`},{id:273,question:`ПХЪЭ ЗЭГУЭДЗЭ, БЛЫН ЕДЗЫН`,answer:`ПКIЭЛЪЕЙ`,image:`Lestnitsa2`},{id:274,question:`ПХЪЭ ЗЭПЫДЗЭ, ПСЫ ТЕДЗЭН`,answer:`ЛЪЭМЫЖ`,image:`Most`},{id:275,question:`ПЩЭДДЖЫЖЬКIЭ УДЗ ЩЫГЪЭ,  БЗЭХЫЖ ТЕПСЭМ ДЫГЪЭ`,answer:`УЭСЭПС`,image:`Rosa`},{id:276,question:`САБЭ ЗЕПХЪЭ, ПХЫР ЗЭПХА`,answer:`ЖЫХЪАПХЪЭ`,image:`Venik`},{id:277,question:`ТОПЩИ МЭДЖЭРЭЗ,
ИМЫIЫХХЭ НЭЗ,
ДУНЕЙ ПСОР ЕГЪАШХЭ,
ЕЗЫР ТIЫСУ МЫШХЭ`,answer:`ЩIЫ`,image:null},{id:278,question:`ТХЬЭМПЭУ ЗЭГУЭЛЪ, АКЪЫЛ ЗЫХЭЛЪ`,answer:`ТХЫЛЪ`,image:`Kniga`},{id:279,question:`УАФЭМ И ШАБЗЭ, ШАБЗЭПЭ МАФIЭ`,answer:`ЩЫБЛЭ`,image:`Molniia`},{id:280,question:`УД БЫН ДИ БЖЫХЬ ГЪУАНЭ КЪЫДОПЛЪ`,answer:`ШЫБЖИЙ`,image:`Perets`},{id:281,question:`УДЗ ГЪЭГЪАХЭМ ТЕЛЪЭТЫХЬ, УНЭМ IЭФIЫКIЭ КЪЭЗЫХЬ`,answer:`БЖЬЭ`,image:`Pchela`},{id:282,question:`УЕПЛЪМЭ КЪОПЛЪЫЖ`,answer:`ГЪУДЖЭ`,image:`Zerkalo`},{id:283,question:`УЕУЭКIЭ МЫГЪЫНАНЭ, ПСЫМ ХЭБДЗЭКIИ ЩIИМЫГЪАНЭ`,answer:`ТОП`,image:`Miach`},{id:284,question:`УКIУЭКIИ УЛЪЭЩIЭМЫХЬЭ, КЪАКIУЭКIИ КЪЫПЛЪЭЩIЭМЫХЬЭ`,answer:`УАФЭНЭЗ`,image:`Gorizont`},{id:285,question:`УКIУЭМЭ МАКIУЭ, УТIЫСМЭ МЭТIЫС, УТЭДЖМЭ МЭТЭДЖ, УЕДЖЭМЭ ДЭГУЩ`,answer:`НЫБЖЬ`,image:`Ten`},{id:286,question:`УМЫЛЪАГЪУУ КЪАКIУЭ, КЪАКIУЭМЭ КЪЫПТЕКIУЭ`,answer:`ЖЕЙ`,image:`Son`},{id:287,question:`УМЫЛЪАГЪУУ КЪЭЗЫЖЫХЬ, ДИ МЭКЪУ IЭТЭР ИЗЫКЪУХЬ`,answer:`ЖЬЫБГЪЭ`,image:`Veter`},{id:288,question:`УНАГЪУЭМ ИРАХ, НЭГЪУЭЩI ЩIЫПIЭ ЩАШХ`,answer:`ГЪУЭМЫЛЭ`,image:`Nabor_edy_s_soboi`},{id:289,question:`УНЭ ЛЪЭГУМ ЩЫЗЕКIУЭ, ЗЕМЫКIУЭФЫР КЪЕЗЫХЬЭКI`,answer:`ГУЩЭ`,image:`Liulka`},{id:290,question:`УНЭМ И НЭ`,answer:`ЩХЬЭГЪУБЖЭ`,image:null},{id:291,question:`УНЭМ ИКI, ЩIЫМ ИКIЫЖ`,answer:`IУГЪУЭ`,image:`Dym`},{id:292,question:`УПIАЩIЭМИ МЭПIАЩIЭ
УЖЬАЖЬЭМЭ МЭЖЬАЖЬЭ
МАХУЭМ ПКIЭРЫМЫКI
ЖЭЩЫМ КЪЫКЪУЭМЫКI`,answer:`НЫБЖЬ`,image:`Ten`},{id:293,question:`УПЛЪЭМЭ ПЛЪАГЪУ – УКIУЭМЭ УНЭМЫС`,answer:`УЭГУ`,image:`Nebo`},{id:294,question:`УПЩIЭ ПЫIЭШХУЭ, ЛЪАКЪУЭШХУЭ ЗАКЪУЭ`,answer:`IЭГЪЭБЭГУ`,image:`Grib`},{id:295,question:`УТЕМЫСУ ЗЕМЫКIУЭФ, УТЕТIЫСХЬЭМЭ ЗЕЖЭФ`,answer:`ЛЪАКЪУЭРЫГЪАЖЭ`,image:`Velosiped`},{id:296,question:`УЭ НЭХЪРИ НЭХЪ ЖЭРЩ, СЭ НЭХЪРИ НЭХЪ ЖЭРЩ,  УДЭЖЭКIИ УЛЪЭЩIЫХЬЭНУКЪЫМ`,answer:`ЖЬЫ`,image:`Veter`},{id:297,question:`УЭГУМ ЩИТЫМ БАДЗЭ ХУЖЬУ, ЩIЫЛЪЭМ КЪЭСЫМ ТЕПIЭН ХЪУЖ`,answer:`УЭС`,image:`Sneg`},{id:298,question:`УЭНЖАКЪЫЩХЬЭР ЗИ ТIЫСЫПIЭ, ХАДЭ КIЫФIЫР ЗИ ЩАКIУАПIЭ`,answer:`ЖЬЫНДУ`,image:`Sova`},{id:299,question:`УЭСЫР КЪЕЗЫХЬЭКI, ПШЭХЭР КЪЕЗЫХУЭКI`,answer:`ЖЬЫБГЪЭ`,image:`Veter`},{id:300,question:`УЭШХЫМ ИГЪЭБАГЪУЭ, КIЭПХЪМ И ГЪУЭМЫЛЭ`,answer:`IЭГЪЭБЭГУ`,image:`Grib`},{id:301,question:`ФАЩЭМ И ЗЫ IЫХЬЭ, IЫХЬЭМ И НЭХЪ ЖАН`,answer:`КЪАМЭ`,image:`Kinzhal`},{id:302,question:`ХАДЭХЭКIХЭМ Я НЭХЪ ИН, УЭ УИ ЗАКЪУЭ ПХУЭМЫХЬЫН`,answer:`КЪЭБ`,image:`Tykva`},{id:303,question:`ХУАБЭ ХЪУМЭ МЭДЫД, ЩIЫIЭ ХЪУМЭ МЭДИЙ`,answer:`БАДЗЭ`,image:`Mukha`},{id:304,question:`ХЫМ МАФIЭ КЪЫХОПС`,answer:`САМОВАР`,image:`Samovar`},{id:305,question:`ХЬЭ КЪАРИТI ЗЭГЪУНЭГЪУЩ`,answer:`НЭ`,image:`Glaza`},{id:306,question:`ХЬЭ ХУЖЬИТI ЗЭРОШХ`,answer:`ДЗЭ`,image:`Zuby`},{id:307,question:`ХЬЭЖЬЫМ КЪИГЪЭШЫНЭ, ШЫНЭУ ЖЫГЫМ ТЕС`,answer:`ДЖЭДУ`,image:`Koshka`},{id:308,question:`ХЬЭКIЭКХЪУЭКIЭ ЩЫКУЭД ЩIЫПIЭ, КЪУАЛЭБЗУХЭМ Я ХЭЩIАПIЭ`,answer:`МЭЗ`,image:`Les`},{id:309,question:`ХЬЭКУ ЦIЫКУI МАФIАЛЪЭЩ`,answer:`ЛУЛЭ`,image:`Mundshtuk`},{id:310,question:`ХЬЭКЪУЩЫКЪУ ГЪУАНЭПЩIАНЭ`,answer:`ЧЫМЧЫР`,image:`Shumovka`},{id:311,question:`ХЬЭСЭМ ЩЫХЪУАКIУЭ, ХЪУАКIУЭ ГЪУЩIЫДЗЭ`,answer:`КОМБАЙН`,image:`Kombain`},{id:312,question:`ХЬЭУАЗЭ И КЪУЭ ЩIЫБЫБГЪУЭ`,answer:`ЩIАКХЪУЭ`,image:null},{id:313,question:`ЦIЫРУ ПЭТIИНЭ, ДУ ЛЪАБЖЬЭР ЗИ УНЭ`,answer:`ДЗЫГЪУЭ`,image:`Mysh`},{id:314,question:`ЦIЫХУ ИМЫСУ КЪЭРАЛ, УНЭ ДЭМЫТУ КЪУАЖЭ, ЖЫГ ЩЫМЫКIЫУ МЭЗ, ПСЫ ИМЫТУ ТЕНДЖЫЗ`,answer:`КАРТЭ`,image:`Karta`},{id:315,question:`ЦIЫХУМ И НЫБЖЬЭГЪУ, ДЖЭДУМ И ЖАГЪУЭГЪУ`,answer:`ХЬЭ`,image:`Sobaka`},{id:316,question:`ЧО ГЪУАНЭМ СЫДЭПЛЪМЭ, БЫН ПЛЪЫЖЬ САХОПЛЪЭ`,answer:`ШЫБЖИЙ`,image:`Perets`},{id:317,question:`ЧЫ МАТЭ УНЭ, УНЭ ГЪЭВАЛЪЭ`,answer:`ДУ`,image:`Sapetka`},{id:318,question:`ЧЫГУ ГУЭН, ГУЭН IЭТА`,answer:`ДУ`,image:`Sapetka`},{id:319,question:`ШАКЪЭ НАПЭ ЩХЬЭ ХЪУРЕЙ, ЩЫХЬЭТ ТХЫЛЪХЭМ ТЕУЭРЕЙ`,answer:`МЫХЪУР`,image:`Pechat`},{id:320,question:`ШЭРХЪИТI ЗЕМЫКIУЭ, ЗЕКIУЭМ И ГЪУАЗЭ`,answer:`НЭГЪУДЖЭ`,image:`Ochki`},{id:321,question:`ШЭРХЪЫМ ТЕТУ ТАФЭМ ТЕЖ, ЖЭУРЭ ЛЪАТЭУ УЭМ ИХЬЭЖ`,answer:`КХЪУХЬЛЪАТЭ`,image:`Samolet`},{id:322,question:`ЩIЫ ЩIАГЪР ЗИ УНЭ, УНЭ НЭХУ ХУЭМЕЙ`,answer:`ЩIЫIУБ`,image:null},{id:323,question:`ЩIЫМ КЪЫЩЫЗЫКIУХЬ, ПСЫМ ХЫХЬАМ ИМЫХЬ`,answer:`ГЪУЭГУ`,image:`Doroga`},{id:324,question:`ЩIЫМ ТЕМЫТУ ЩIЫР КЪЭЗЫТI`,answer:`ЩIЫIУБ`,image:null},{id:325,question:`ЩIЫМАХУЭ БАДЗЭ, БАДЗЭ МЫДЗАКЪЭ`,answer:`УЭС`,image:`Sneg`},{id:326,question:`ЩIЫЩIАГЪЫМ АНЭЩIЭ ХУЖЬ ЦIЫКIУ КЪЫЩОКIАЦIЭ`,answer:`БЖЬЫНЫХУ`,image:`Chesnok`},{id:327,question:`ЩХЪУЭКIЭПЛЪЫКIЭУ КЪЫФIАДЗАЩ, ГЪУЭБЖЭГЪУЭЩУ КIУЭДЫЖАЩ`,answer:`ЛЭГЪУПЫКЪУ`,image:`Raduga`},{id:328,question:`ЩХЬЭМ ХУЭЛАЖЬЭ, ЛЭЖЬЭРЕЙ`,answer:`МАЖЬЭ`,image:`Rascheska`},{id:329,question:`ЩЫГЪАГЪЭМ ДАНАГЪУЭЩ,
КЪЫЩIАПIЫТIЫКIЫР ДАГЪЭЩ,
ХЪУРЕЯБЗЭЩ МАЗЭУ,
ДЫГЪЭМ ЗЫДЕГЪАЗЭ`,answer:`СЭХУРАН`,image:`Podsolnukh`},{id:330,question:`ЩЫТУ ЗЕЖЭ, МЫЖЭМ ДЖАЛЭ`,answer:`ЛЪАКЪУЭРЫГЪАЖЭ`,image:`Velosiped`},{id:331,question:`ЯГЪЭТIЫЛЪМЭ ЛЪЭМЫЖ, ЯГЪЭУВМЭ – ЛЪЭУЕЙ`,answer:`ПКIЭЛЪЕЙ`,image:`Lestnitsa2`},{id:332,question:`ЯМЫГУАУЭ ХУГУ НЭД, ЯМЫДАУЭ ДАРИЙ ДЖАНЭ`,answer:`ПIЫРЫПI`,image:`Fizalis`},{id:333,question:`ЯМЫГЪАШХЭУ ПШЭР ХЪУА`,answer:`ХЪЭУАН`,image:`Dynia`},{id:334,question:`ЯШХЫР ЗЭIЫЗЫЩIЭ, IЭФIРИ ФIЭIУРИ КЪЭЗЫЩIЭФ`,answer:`БЗЭГУ`,image:`Iazyk`}]),t=Object.freeze(`А.Э.Б.В.Г.Гу.Гъ.Гъу.Д.Дж.Дз.Е.Ё.Ж.Жь.З.И.Й.К.Ку.КI.КIу.Къ.Къу.Кхъ.Кхъу.Л.Лъ.ЛI.М.Н.О.П.ПI.Р.С.Т.ТI.У.Ф.ФI.Х.Ху.Хь.Хъ.Хъу.Ц.ЦI.Ч.Ш.Щ.ЩI.Ы.ъ.ь.Ю.Я.I.Iу`.split(`.`)),n=e=>e.normalize(`NFC`).toLocaleUpperCase(`ru-RU`),r=t.map(e=>n(e)).sort((e,t)=>t.length-e.length);function i(e,t=r){let i=n(e),a=[];for(;i.length>0;){let e=t.find(e=>i.startsWith(n(e)));if(!e)throw Error(`Cannot tokenize answer near “${i}”`);a.push(n(e)),i=i.slice(n(e).length)}return a}function a(e,r=16,i=Math.random){let a=new Set(e.map(n)),o=t.map(n);if(r>o.length)throw Error(`Keyboard size ${r} exceeds the alphabet size`);for(;a.size<r;)a.add(o[Math.floor(i()*o.length)]);let s=[...a];for(let e=s.length-1;e>0;--e){let t=Math.floor(i()*(e+1));[s[e],s[t]]=[s[t],s[e]]}return s}function o(e,t){let r=[...e];for(let e=0;e<t.length;e+=1){if(e>=r.length)return r.push(t[e]),r;if(n(r[e])!==n(t[e]))return r[e]=t[e],r.slice(0,e+1)}return r}function s(e,t){return n(e.join(``))===n(t)}function c(e,t,n){let r=t.findIndex(t=>t.id===e);if(r===-1)return null;for(let e=1;e<=t.length;e+=1){let i=t[(r+e)%t.length];if(!n.has(i.id))return i}return null}function l(e,t){return e.find(e=>e.id===t)??null}var u=`adyghe-riddles.progress.v2`;function d(e=globalThis.localStorage){try{let t=JSON.parse(e.getItem(`adyghe-riddles.progress.v2`)??`[]`);return Array.isArray(t)?new Set(t.filter(e=>Number.isInteger(e)&&e>0)):new Set}catch{return new Set}}function f(e,t=globalThis.localStorage){let n=[...e].sort((e,t)=>e-t);t.setItem(u,JSON.stringify(n))}function p(e=globalThis.localStorage){e.removeItem(u)}async function m(){if(`serviceWorker`in navigator){let e=await navigator.serviceWorker.getRegistrations();await Promise.all(e.filter(e=>[e.active,e.waiting,e.installing].filter(Boolean).some(e=>e.scriptURL.includes(`flutter_service_worker.js`))).map(e=>e.unregister()))}if(`caches`in globalThis){let e=await caches.keys();await Promise.all(e.filter(e=>e.includes(`flutter`)).map(e=>caches.delete(e)))}}var h=`aria-hidden="true" focusable="false" viewBox="0 0 24 24"`,g={arrowLeft:`<svg ${h}><path d="M19 12H5m6 6-6-6 6-6"/></svg>`,backspace:`<svg ${h}><path d="M21 6H9l-6 6 6 6h12V6Z"/><path d="m13 10 4 4m0-4-4 4"/></svg>`,help:`<svg ${h}><circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.35 2.35 0 0 1 4.57.78c0 1.72-2.37 1.85-2.37 3.72"/><path d="M12 17h.01"/></svg>`,info:`<svg ${h}><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7h.01"/></svg>`,reset:`<svg ${h}><path d="M20 11a8 8 0 1 0-2.34 5.66"/><path d="M20 5v6h-6"/></svg>`,star:`<svg ${h} class="star-icon"><path d="m12 2.8 2.55 6.02 6.52.56-4.95 4.28 1.48 6.38L12 16.65l-5.6 3.39 1.48-6.38-4.95-4.28 6.52-.56L12 2.8Z"/></svg>`};function _(e){return g[e]??``}function v(){return`
    <svg class="brand-mark" aria-hidden="true" focusable="false" viewBox="0 0 52 52">
      <g fill="currentColor">
        <circle cx="26" cy="5" r="2"/><circle cx="16" cy="8" r="2"/>
        <circle cx="36" cy="8" r="2"/><circle cx="9" cy="15" r="2"/>
        <circle cx="43" cy="15" r="2"/><circle cx="6" cy="25" r="2"/>
        <circle cx="46" cy="25" r="2"/><circle cx="9" cy="35" r="2"/>
        <circle cx="43" cy="35" r="2"/><circle cx="16" cy="42" r="2"/>
        <circle cx="36" cy="42" r="2"/><circle cx="26" cy="46" r="2"/>
      </g>
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
        <path d="M26 44V18m0 0-3.5 5m3.5-5 3.5 5"/>
        <path d="m26 31-12-12m0 0 .9 6m-.9-6 6 .9"/>
        <path d="m26 31 12-12m0 0-.9 6m.9-6-6 .9"/>
      </g>
    </svg>`}var y=e=>`./${e}`,b=e=>String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`);function x(e){let t=e.replace(/^#/,``)||`/`;if(t===`/`||t===``)return{name:`home`};if(t===`/about`)return{name:`about`};if(t===`/success`)return{name:`success`};let n=t.match(/^\/question\/(\d+)$/);return n?{name:`question`,id:Number(n[1])}:{name:`not-found`}}function S(e,t,n){let r=t===0?0:Math.round(e/t*100);return`
    <div class="progress-summary" aria-label="${b(n)}: ${e} / ${t}">
      <span class="progress-count">${e} / ${t}</span>
      <span class="progress-track" aria-hidden="true">
        <span class="progress-value" style="width: ${r}%"></span>
      </span>
    </div>`}function C(t){return`
    <header class="app-header">
      <div class="header-inner">
        <a class="brand" href="#/" aria-label="Адыгэ къуажэхьхэр — тхьэщIапIэ">
          ${v()}
          <span>Адыгэ къуажэхьхэр</span>
        </a>

        <div class="header-actions">
          <a class="header-link" href="#/about" aria-label="Приложением теухуауэ">
            ${_(`info`)}
            <span>Приложением теухуауэ</span>
          </a>
          ${S(t,e.length,`КъэпщIа къуажэхьхэр`)}
          <button
            class="header-link reset-button"
            type="button"
            data-action="reset"
            aria-label="ЩIэрыщIэу джэгу"
          >
            ${_(`reset`)}
            <span>ЩIэрыщIэу джэгу</span>
          </button>
        </div>
      </div>
    </header>`}function w(t){let n=e.map(e=>{let n=t.has(e.id);return`
        <a
          class="question-tile${n?` is-completed`:``}"
          href="#/question/${e.id}"
          aria-label="Къуажэхь ${e.id}${n?`, къэпщIащ`:``}"
        >
          <span>${e.id}</span>
          ${n?`<span class="sr-only">КъэпщIащ</span>`:``}
        </a>`}).join(``);return`
    <div class="home-shell">
      ${C(t.size)}
      <main class="home-page" id="main-content">
        <section class="home-intro" aria-labelledby="home-title">
          <h1 id="home-title" tabindex="-1">Къуажэхьыр къыхэх</h1>
          <div class="title-ornament" aria-hidden="true">
            <span></span>${_(`star`)}<span></span>
          </div>
        </section>

        <nav class="question-grid" aria-label="Къуажэхьхэр">
          ${n}
        </nav>
      </main>
    </div>`}function T(e,t=``){return`
    <header class="page-header">
      <div class="page-header-inner">
        <a class="icon-link" href="#/" aria-label="ТхьэщIапIэм кIуэжын">
          ${_(`arrowLeft`)}
        </a>
        <div class="page-title">${b(e)}</div>
        <div class="page-header-trailing">${t}</div>
      </div>
    </header>`}function E(e,t){let n=e.userTokens.map((e,t)=>`
        <button
          type="button"
          class="answer-token"
          data-action="remove-token"
          data-index="${t}"
          aria-label="${b(e)} къутэн"
        >${b(e)}</button>`).join(``);return`
    <div class="answer-area${t?` is-solved`:``}">
      <div class="answer-tokens" aria-live="polite">
        ${n}
        ${t?``:`<span class="answer-slot" aria-hidden="true"></span>`}
      </div>
      <button
        type="button"
        class="answer-control"
        data-action="backspace"
        aria-label="Иужь и буквар къутэн"
        ${e.userTokens.length===0?`disabled`:``}
      >${_(`backspace`)}</button>
    </div>`}function D(){return`
    <div class="missing-illustration" role="status">
      ${_(`star`)}
      <span>Иллюстрация пока не добавлена</span>
    </div>`}function O(e){return`
    <div class="solved-content">
      ${e.image?`
      <figure class="question-illustration">
        <img
          data-question-image
          data-src="${y(`assets/pictures/${e.image}.svg`)}"
          alt="Къуажэхь ${e.id} и сурэт"
          decoding="async"
        />
      </figure>`:D()}
      <button class="primary-button next-button" type="button" data-action="next">
        <span>АдэкIэ</span>
        ${_(`star`)}
      </button>
    </div>`}function k(e){return`<div class="keyboard" role="group" aria-label="Адыгэ алфавит">${e.keyboard.map(e=>`
        <button
          class="keyboard-key"
          type="button"
          data-action="key"
          data-token="${b(e)}"
        >${b(e)}</button>`).join(``)}</div>`}function A(t,n){let r=s(n.userTokens,t.answer),i=S(t.id,e.length,`Къуажэхь и номер`);return`
    <div class="question-shell">
      ${T(`Къуажэхь ${t.id}`,i)}
      <main class="question-page" id="main-content">
        <article class="riddle-stage${r?` is-solved`:``}" aria-labelledby="question-title">
          <h1 id="question-title" class="riddle-text" tabindex="-1">${b(t.question)}</h1>

          <div class="answer-block">
            ${E(n,r)}
            <button class="hint-button" type="button" data-action="hint" aria-label="Подсказка">
              ${_(`help`)}
            </button>
          </div>

          <div class="stage-divider" aria-hidden="true">
            <span></span>${_(`star`)}<span></span>
          </div>

          ${r?O(t):k(n)}
        </article>
      </main>
    </div>`}function j(e=`start`){return`
    <section class="subscribe subscribe-${e}" aria-labelledby="subscribe-title">
      <p id="subscribe-title">Къуажэхьхэм теухуауэ хъыбарыщ1эхэр къэпщ1эну ухуеймэ ди гупхэм къыхыхьэ</p>
      <div class="social-links">
        <a href="https://www.instagram.com/cherkesskye_zagadky/" target="_blank" rel="noopener noreferrer">
          <img src="${y(`assets/brand/instagram.jpg`)}" alt="" width="44" height="44" />
          <span>@Cherkesskye_zagadky</span>
        </a>
        <a href="https://t.me/Cherkesskye_zagadky" target="_blank" rel="noopener noreferrer">
          <img src="${y(`assets/brand/telegram.png`)}" alt="" width="44" height="44" />
          <span>@Cherkesskye_zagadky</span>
        </a>
      </div>
    </section>`}function M(){return`
    <div class="content-shell">
      ${T(`Приложением теухуауэ`)}
      <main class="content-page" id="main-content">
        <h1 class="sr-only" tabindex="-1">Приложением теухуауэ</h1>
        <img
          class="about-flag"
          src="${y(`assets/brand/flag.png`)}"
          alt="Адыгэ нып"
          width="1280"
          height="640"
        />

        <section class="about-story">
          <p>Къуажэхь – адыгэ джэкIукIэ, цIыхуитI е нэхъыбэ зэдэджэгут. Зым и къуажэхьыр къыхилъхьэти зыми къыхуэмыщIэм: «Къуажэ къызэти, жэуапыр бжесIэнщ», - жиIэт.</p>
        </section>

        ${j()}

        <section class="credits" aria-label="Авторхэр">
          ${[[`Разработкэ зыщ1ар:`,`Шериев Ахмед`],[`Контентыр:`,`Гонова Аида`],[`Тестировать зыщ1ар:`,`Шериева Агнесса`],[`Къэзыгупсысар:`,`Максидова Марина`]].map(([e,t])=>`
                <div class="credit-row">
                  <h2>${b(e)}</h2>
                  <p>${b(t)}</p>
                </div>`).join(``)}
        </section>
        <p class="version">Version: 2.0.0</p>
      </main>
    </div>`}function N(){return`
    <div class="content-shell">
      ${T(`Сынохъуэхъу!`)}
      <main class="success-page" id="main-content">
        <div class="success-mark" aria-hidden="true">${v()}</div>
        <h1 tabindex="-1">Сынохъуэхъу!</h1>
        <p class="success-copy">Утек1уащ, къуажэхьхэр псори къэпщ1ащ</p>
        ${j(`center`)}
        <a class="primary-button home-button" href="#/">Къуажэхьхэм кIуэжын</a>
      </main>
    </div>`}var P=class{constructor(e,t=globalThis.localStorage){this.root=e,this.storage=t,this.completedIds=d(t),this.session=null,this.route={name:`home`},this.onHashChange=this.onHashChange.bind(this),this.onClick=this.onClick.bind(this)}start(){window.addEventListener(`hashchange`,this.onHashChange),document.addEventListener(`click`,this.onClick),window.location.hash||window.history.replaceState(null,``,`#/`),this.syncRoute(!1)}onHashChange(){this.syncRoute(!0)}syncRoute(t){let n=x(window.location.hash);if(n.name===`not-found`){window.location.hash=`#/`;return}if(n.name===`question`){let t=l(e,n.id);if(!t){window.location.hash=`#/`;return}if(!this.session||this.session.id!==t.id){let e=i(t.answer);this.session={id:t.id,answerTokens:e,keyboard:a(e),userTokens:[]}}}this.route=n,this.render(),t&&(window.scrollTo({top:0,behavior:`auto`}),requestAnimationFrame(()=>this.root.querySelector(`h1`)?.focus()))}render(){if(this.route.name===`home`)this.root.innerHTML=w(this.completedIds);else if(this.route.name===`about`)this.root.innerHTML=M();else if(this.route.name===`success`)this.root.innerHTML=N();else if(this.route.name===`question`){let t=l(e,this.route.id);this.root.innerHTML=A(t,this.session),this.loadQuestionImage()}}loadQuestionImage(){let e=this.root.querySelector(`[data-question-image]`);e&&(e.addEventListener(`error`,()=>{e.closest(`.question-illustration`)?.replaceWith(this.createMissingIllustration())}),e.src=e.dataset.src)}createMissingIllustration(){let e=document.createElement(`template`);return e.innerHTML=D().trim(),e.content.firstElementChild}onClick(t){let n=t.target.closest(`[data-action]`);if(!n)return;let r=n.dataset.action;if(r===`reset`){document.querySelector(`#reset-dialog`)?.showModal();return}if(r===`confirm-reset`){p(this.storage),this.completedIds.clear(),document.querySelector(`#reset-dialog`)?.close(),this.route.name===`success`?window.location.hash=`#/`:this.render();return}if(!(this.route.name!==`question`||!this.session)){if(r===`key`)this.session.userTokens.push(n.dataset.token),this.updateQuestion();else if(r===`remove-token`)this.session.userTokens.splice(Number(n.dataset.index),1),this.render();else if(r===`backspace`)this.session.userTokens.pop(),this.render();else if(r===`hint`)this.session.userTokens=o(this.session.userTokens,this.session.answerTokens),this.updateQuestion();else if(r===`next`){let t=c(this.session.id,e,this.completedIds);window.location.hash=t?`#/question/${t.id}`:`#/success`}}}updateQuestion(){let t=l(e,this.session.id);s(this.session.userTokens,t.answer)&&(this.completedIds.add(t.id),f(this.completedIds,this.storage)),this.render()}},F=document.querySelector(`#app`);if(!F)throw Error(`Application root not found`);new P(F).start(),m().catch(()=>{});