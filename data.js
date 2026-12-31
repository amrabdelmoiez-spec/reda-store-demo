const DAY=864e5;
const SETS={ab:['52','54','56','58','60'],wr:['S','M','L','XL'],kd:['2','4','6','8'],sh:['37','38','39','40','41'],one:['one'],hj:['rose','sage','ink','ivory','wine','sky','mocha','lilac']};
const HX={rose:['وردي','Rose','#C97F86'],sage:['زيتي','Sage','#7F9A86'],ink:['أسود','Black','#2B2B33'],ivory:['عاجي','Ivory','#EDE6DB'],wine:['عنابي','Wine','#6B2F45'],sky:['سماوي','Sky','#8FA9C4'],mocha:['موكا','Mocha','#A98672'],lilac:['ليلكي','Lilac','#A995BD']};
const CAT=[['all',['الكل','All']],['ab',['عبايات','Abayas']],['hj',['طرح ومستلزمات','Hijabs']],['hw',['هوم وير','Homewear']],['kd',['أطفال','Kids']],['bg',['شنط','Bags']],['sh',['أحذية','Shoes']],['ln',['لانجري','Lingerie']]];
const seed=()=>{const st=(z,...a)=>Object.fromEntries(SETS[z].map((s,i)=>[s,a[i]??a[0]]));const P=[
{k:'hj',c:'hj',z:'hj',n:['طرحة شيفون سادة','Plain chiffon hijab'],p:45,o:0,s:st('hj',14,9,22,11,6,8,1,0),nw:1,d:['شيفون خفيف ثابت، 180 × 75 سم','Light non-slip chiffon, 180 × 75 cm']},
{k:'ab1',c:'ab',z:'ab',n:['عباية سوداء بتطريز ذهبي','Black abaya with gold trim'],p:389,o:459,s:st('ab',3,6,5,2,1),d:['كريب ثقيل وشريط مطرز على الأكمام والأطراف','Heavy crepe with trim on sleeves and edges']},
{k:'ab2',c:'ab',z:'ab',n:['عباية رمادي لؤلؤي','Pearl grey abaya'],p:349,o:0,s:st('ab',2,4,6,3,0),nw:1,d:['قماش انسيابي وقصة مستقيمة','Flowing fabric, straight cut']},
{k:'ab3',c:'ab',z:'ab',n:['عباية وردة مطرزة','Embroidered flower abaya'],p:520,o:0,s:st('ab',1,2,3,2,1),nw:1,d:['تطريز يدوي وبطانة ساتان','Hand embroidery with satin lining']},
{k:'ab4',c:'ab',z:'ab',n:['عباية كلوش بيج','Beige flared abaya'],p:329,o:0,s:st('ab',4,5,7,3,2),d:['قصة واسعة من تحت وحزام','Flared hem with a belt']},
{k:'ab5',c:'ab',z:'ab',n:['عباية كتف أبيض','White shoulder abaya'],p:445,o:0,s:st('ab',2,3,2,2,1),d:['تفاصيل بيضاء على كتف واحد','White detail on one shoulder']},
{k:'ab6',c:'ab',z:'ab',n:['عباية أكمام فضي','Silver sleeve abaya'],p:410,o:0,s:st('ab',3,4,4,1,1),d:['شغل فضي ناعم على الأكمام','Fine silver work on the sleeves']},
{k:'set1',c:'hj',z:'one',n:['طقم طرحة وبندانة كريمي','Cream hijab and under scarf'],p:69,o:85,s:{one:12},d:['طرحة قطن مع بندانة بنفس الدرجة','Cotton hijab with a matching under scarf']},
{k:'hw1',c:'hw',z:'wr',n:['بيجامة مخططة','Striped pyjamas'],p:159,o:0,s:st('wr',4,8,6,3),d:['قطن ناعم بأزرار','Soft cotton with buttons']},
{k:'hw2',c:'hw',z:'wr',n:['روب قطن وردي','Pink cotton robe'],p:139,o:169,s:st('wr',3,5,5,1),d:['خفيف وطويل بحزام','Long and light with a belt']},
{k:'kd1',c:'kd',z:'kd',n:['طقم صوف أولادي','Boys knit set'],p:119,o:0,s:st('kd',3,4,2,1),d:['بلوفر وبنطلون','Jumper and trousers']},
{k:'kd2',c:'kd',z:'kd',n:['فستان بناتي بياقة دانتيل','Girls lace collar dress'],p:99,o:0,s:st('kd',5,6,4,3),nw:1,d:['قطن، ثلاث ألوان','Cotton, three colours']},
{k:'kd3',c:'kd',z:'one',n:['طقم مواليد بفيست','Newborn set with vest'],p:89,o:0,s:{one:7},d:['من 0 إلى 6 شهور','0 to 6 months']},
{k:'bg1',c:'bg',z:'one',n:['شنطة كروس رمادي','Grey satchel'],p:229,o:0,s:{one:5},d:['حزام قابل للتعديل','Adjustable strap']},
{k:'bg2',c:'bg',z:'one',n:['شنطة يد وردي','Rose handbag'],p:199,o:259,s:{one:4},d:['جلد صناعي مبطن','Quilted faux leather']},
{k:'bg3',c:'bg',z:'one',n:['شنطة عملية بني','Tan work bag'],p:279,o:0,s:{one:2},d:['تاخد لابتوب 13 بوصة','Fits a 13 inch laptop']},
{k:'sh1',c:'sh',z:'sh',n:['كعب كريمي','Cream heels'],p:189,o:0,s:st('sh',2,4,5,3,1),d:['كعب 7 سم','7 cm heel']},
{k:'sh2',c:'sh',z:'sh',n:['كعب مجدول أسود','Black woven heels'],p:215,o:0,s:st('sh',1,3,3,2,0),d:['كعب 5 سم','5 cm heel']},
{k:'sh3',c:'sh',z:'sh',n:['كعب مخمل كحلي','Navy velvet heels'],p:199,o:239,s:st('sh',2,2,4,1,1),d:['كعب 8 سم','8 cm heel']},
{k:'ln1',c:'ln',z:'wr',pv:1,n:['طقم ساتان','Satin set'],p:179,o:0,s:st('wr',4,6,5,2),d:['ساتان ناعم وردي','Soft pink satin']},
{k:'ln2',c:'ln',z:'wr',pv:1,n:['طقم دانتيل','Lace set'],p:149,o:189,s:st('wr',3,7,4,1),d:['دانتيل قطني','Cotton lace']},
{k:'ln3',c:'ln',z:'wr',pv:1,n:['قميص شيفون ليلكي','Lilac chiffon gown'],p:199,o:0,s:st('wr',2,4,4,2),d:['شيفون ببطانة','Lined chiffon']}];
const now=Date.now(),L=(k,s,q=1)=>({k,s,q,p:P.find(p=>p.k===k).p});
return {v:1,lang:'ar',seq:3127,hue:'rose',P,cart:[],fav:['ab3'],fit:null,user:{n:'ريم العنزي',t:'55 234 5678',a:'حي الملقا، شارع الأمير محمد بن سعد، الرياض'},cp:[{c:'REDA10',v:10,on:1}],set:{ship:25,free:300,vat:15},
O:[{id:3126,n:'ريم العنزي',t:'55 234 5678',ts:now-22*36e5,st:'ship',it:[L('ab1','56'),L('ln1','M')],a:'حي الملقا، الرياض',pay:'mada',mine:1,h:[now-22*36e5,now-20*36e5,now-3*36e5]},
{id:3125,n:'نوف الدوسري',t:'50 333 1190',ts:now-2*36e5,st:'new',it:[L('ab3','58'),L('hj','wine',2)],a:'حي الشاطئ، جدة',pay:'tabby',h:[now-2*36e5]},
{id:3124,n:'هند القحطاني',t:'53 611 7742',ts:now-3*36e5,st:'new',it:[L('ln2','L')],a:'حي الراكة، الخبر',pay:'apple',h:[now-3*36e5]},
{id:3122,n:'أمل الشهري',t:'56 118 2045',ts:now-5*36e5,st:'prep',it:[L('kd2','4',2),L('sh1','38')],a:'حي العليا، الرياض',pay:'cod',h:[now-5*36e5,now-4*36e5]},
{id:3110,n:'ريم العنزي',t:'55 234 5678',ts:now-13*DAY,st:'done',it:[L('ab4','56')],a:'حي الملقا، الرياض',pay:'mada',mine:1,h:[now-13*DAY,now-13*DAY+36e5,now-12*DAY,now-11*DAY]}],
X:[{id:1,o:3098,n:'سارة المطيري',k:'ab2',f:'54',t:'56',st:'new',ts:now-8*36e5}],wk:[2140,1780,2630,1950,3120,4260]}};
