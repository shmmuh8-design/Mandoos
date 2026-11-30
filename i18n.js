/* السوق العام — English layer. Arabic stays the source; when English is on, the interface text is translated.
   Ads written by users (titles, descriptions, seller names) are left as written (marked data-raw). */
(function(){
  let lang=null;
  try{lang=localStorage.getItem('souq-lang')}catch(e){}
  if(lang!=='ar'&&lang!=='en')lang=/^ar/i.test(navigator.language||'ar')?'ar':'en';
  window.LANG=lang;
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='en'?'ltr':'rtl';
  window.setLang=l=>{try{localStorage.setItem('souq-lang',l)}catch(e){}location.reload()};
  window.L=(ar,en)=>lang==='en'?en:ar;
  if(lang==='en'){const st=document.createElement('style');st.textContent='html[dir=ltr] .setlist i:last-child,html[dir=ltr] .mandoos.addb button{transform:scaleX(-1)}html[dir=ltr] .shk{direction:ltr}html[dir=ltr] .cat{font-size:.5rem!important;letter-spacing:-.35px;white-space:nowrap;padding-inline:0!important}html[dir=ltr] .sheet,html[dir=ltr] .wrap{text-align:start}';document.head.appendChild(st)}
})();

const I18N={
  /* brand & header */
  'السوق العام':'Al Souq','بيع واشترِ كل شي في عُمان':'Buy & sell anything in Oman','بيع واشترِ كل شي في عُمان — مباشرة بدون وسيط':'Buy & sell anything in Oman — directly, no middleman',
  'السوق العام — بيع وشراء كل شي بدون وسيط':'Al Souq — buy & sell anything, no middleman','السوق العام 🛒 بيع واشترِ في عُمان':'Al Souq 🛒 Buy & sell in Oman',
  'مفضلتي':'Favorites','دخول':'Sign in','شارك':'Share','شارك السوق العام':'Share Al Souq','دوّر: سيارة، جوال، كنب، خنجر…':'Search: car, phone, sofa, khanjar…',
  'بحث':'Search','الرئيسية':'Home','التصنيفات':'Categories','أعلن':'Post','المفضلة':'Favorites','الإعدادات':'Settings','القائمة':'Menu','المزيد':'More',
  'ادخل السوق العام':'Enter Al Souq','ادخل السوق':'Enter the souq','اعرض أغراضك مجاناً، ويوصلك المشتري على الواتساب':'List your items for free — buyers reach you on WhatsApp',
  'خناجر، فضيات، أحجار كريمة، عملات ونحاسيات. بِع واشترِ مباشرة بدون وسيط.':'Khanjars, silver, gemstones, coins and brass. Buy and sell directly, no middleman.',
  'السوق العام: بيع واشترِ كل شي في عُمان — سيارات، عقارات، جوالات، أثاث، أجهزة، ملابس، مواشي، خدمات، وركن خاص للتراث.':'Al Souq: buy & sell anything in Oman — cars, real estate, phones, furniture, appliances, clothes, livestock, services, and a special heritage corner.',
  'السوق العام · سلطنة عُمان · © سالم الجابري ·':'Al Souq · Sultanate of Oman · © Salem Aljabri ·','السوق العام · © سالم الجابري، مسقط':'Al Souq · © Salem Aljabri, Muscat',
  'تطبيقاتنا: techlights.app':'Our apps: techlights.app',
  /* categories */
  'الكل':'All','سيارات':'Cars','عقارات':'Property','جوالات وإلكترونيات':'Phones & electronics','جوالات':'Phones','إلكترونيات':'Tech','أثاث البيت':'Furniture','أثاث':'Furniture',
  'أجهزة منزلية':'Appliances','أجهزة':'Appliances','ملابس وعطور':'Clothes & perfumes','ملابس':'Clothes','أزياء':'Fashion','أطفال وألعاب':'Kids & toys','أطفال':'Kids','رياضة ورحلات':'Sports & trips','رياضة':'Sports',
  'مواشي وحيوانات':'Livestock & animals','مواشي':'Animals','معدات وعدد':'Equipment & tools','الخدمات':'Services','وظائف':'Jobs','ركن التراث':'Heritage corner','تراث':'Heritage','أغراض ثانية':'Other items',
  'خدمات: صيانة وتصليح':'Services: maintenance & repair','خدمات: تكييف وتبريد':'Services: AC & cooling','خدمات: كهرباء وسباكة':'Services: electrical & plumbing','خدمات: تنظيف ومكافحة حشرات':'Services: cleaning & pest control',
  'خدمات: نقل وتوصيل':'Services: moving & delivery','خدمات: مقاولات وبناء ودهان':'Services: contracting, building & painting','خدمات: سيارات وورش':'Services: cars & garages','خدمات: دروس وتعليم':'Services: lessons & tutoring',
  'خدمات: تصميم وتصوير':'Services: design & photography','خدمات: حفلات ومناسبات':'Services: parties & events','خدمات: تجميل وعناية':'Services: beauty & care','خدمات: برمجة وتقنية':'Services: software & tech','خدمات: ثانية':'Services: other',
  'تراث: خناجر وسيوف':'Heritage: khanjars & swords','تراث: فضيات وحُلي':'Heritage: silver & jewelry','تراث: أحجار كريمة':'Heritage: gemstones','تراث: عملات وطوابع':'Heritage: coins & stamps',
  'تراث: نحاسيات وفخار':'Heritage: brass & pottery','تراث: خشبيات ومناديس':'Heritage: woodwork & chests','تراث: راديوهات وساعات':'Heritage: radios & watches','تراث: كتب وصور قديمة':'Heritage: old books & photos','تراث: متفرقات':'Heritage: misc',
  /* condition */
  'جديد':'New','ممتاز / شبه جديد':'Excellent / like new','جيد':'Good','مستعمل':'Used','مجدّد / مرمّم':'Refurbished / restored','يحتاج صيانة':'Needs repair','الحالة':'Condition',
  /* governorates & wilayat */
  'كل عُمان':'All of Oman','المحافظة':'Governorate','الولاية':'Wilayat',
  'مسقط':'Muscat','ظفار':'Dhofar','مسندم':'Musandam','البريمي':'Al Buraimi','الداخلية':'Ad Dakhiliyah','شمال الباطنة':'North Al Batinah','جنوب الباطنة':'South Al Batinah','جنوب الشرقية':'South Ash Sharqiyah','شمال الشرقية':'North Ash Sharqiyah','الظاهرة':'Ad Dhahirah','الوسطى':'Al Wusta',
  'مطرح':'Muttrah','بوشر':'Bawshar','السيب':'Seeb','العامرات':'Al Amerat','قريات':'Quriyat','صلالة':'Salalah','طاقة':'Taqah','مرباط':'Mirbat','رخيوت':'Rakhyut','ثمريت':'Thumrait','ضلكوت':'Dhalkut','المزيونة':'Al Mazyouna','مقشن':'Muqshin','شليم وجزر الحلانيات':'Shalim & Hallaniyat Islands','سدح':'Sadah',
  'خصب':'Khasab','دبا':'Dibba','بخا':'Bukha','مدحاء':'Madha','محضة':'Mahdah','السنينة':'As Sunaynah','نزوى':'Nizwa','بهلاء':'Bahla','منح':'Manah','الحمراء':'Al Hamra','أدم':'Adam','إزكي':'Izki','سمائل':'Samail','بدبد':'Bidbid','الجبل الأخضر':'Al Jabal Al Akhdar',
  'صحار':'Sohar','شناص':'Shinas','لوى':'Liwa','صحم':'Saham','الخابورة':'Al Khaburah','السويق':'As Suwaiq','الرستاق':'Rustaq','العوابي':'Al Awabi','نخل':'Nakhal','وادي المعاول':'Wadi Al Maawil','بركاء':'Barka','المصنعة':'Al Musanaah',
  'صور':'Sur','الكامل والوافي':'Al Kamil Wal Wafi','جعلان بني بو حسن':'Jaalan Bani Bu Hassan','جعلان بني بو علي':'Jaalan Bani Bu Ali','مصيرة':'Masirah','إبراء':'Ibra','المضيبي':'Al Mudhaibi','بدية':'Bidiyah','القابل':'Al Qabil','وادي بني خالد':'Wadi Bani Khalid','دماء والطائيين':'Dima Wa Al Taeen',
  'عبري':'Ibri','ينقل':'Yanqul','ضنك':'Dhank','هيماء':'Haima','محوت':'Mahout','الدقم':'Duqm','الجازر':'Al Jazer',
  /* listing & sorting */
  'كل الإعلانات':'All ads','🔥 أحدث الإعلانات':'🔥 Latest ads','الترتيب':'Sort','الأحدث':'Newest','الأرخص':'Cheapest','الأغلى':'Most expensive','الأقسام':'Sections','عرض المزيد':'Show more','جاري التحميل…':'Loading…',
  '↓ اسحب للتحديث':'↓ Pull to refresh','↻ اترك عشان يتحدّث':'↻ Release to refresh','↻ أحدّث…':'↻ Refreshing…','تحدّثت القائمة ✅':'List updated ✅','👁️ شاهدتها مؤخرًا':'👁️ Recently viewed',
  'ما فيه إعلانات هنا للحين. كن أول واحد، اضغط «＋ أعلن مجانًا» 🙌':'No ads here yet. Be the first — tap “＋ Post for free” 🙌',
  'مجانًا':'Free','أمس':'Yesterday','انباع':'Sold','✅ انباع':'✅ Sold','هذا الغرض انباع.':'This item has been sold.','الإعلان انتهى أو انحذف':'This ad has ended or was removed',
  /* ad page */
  'البائع':'Seller','📞 اتصال':'📞 Call','✉️ رسالة':'✉️ Message','💬 واتساب':'💬 WhatsApp','📧 إيميل':'📧 Email','🤝 سُم (اعرض سعرك)':'🤝 Make an offer',
  '📤 أرسله لصديق':'📤 Send to a friend','📤 شارك إعلانك في قروبات الواتساب':'📤 Share your ad in WhatsApp groups','✏️ عدّل الإعلان والصور':'✏️ Edit ad & photos','📋 إعلاناتي':'📋 My ads','نفس البائع':'this seller',
  'نصيحة: عاين الغرض بنفسك قبل ما تدفع، ولا تحوّل فلوس مقدّم لأحد ما تعرفه.':'Tip: inspect the item yourself before paying, and never send money in advance to someone you don’t know.',
  '♡ أضف لمفضلتي':'♡ Add to favorites','♥ في مفضلتي':'♥ In favorites','أضف للمفضلة':'Add to favorites','شيل من المفضلة':'Remove from favorites','انحفظ في مفضلتي ♥':'Saved to favorites ♥','انشال من المفضلة':'Removed from favorites',
  '♡ مفضلتي':'♡ Favorites','♥ مفضلتي':'♥ Favorites','اضغط ♡ على أي إعلان عشان ينحفظ هنا.':'Tap ♡ on any ad to save it here.','🚩 إبلاغ':'🚩 Report','🚫 إخفاء':'🚫 Hide','انخفى الإعلان':'Ad hidden','شارك الإعلان':'Share ad',
  /* offer */
  '💬 أرسل عرضي':'💬 Send my offer','سعرك (ر.ع)':'Your price (OMR)','اكتب سعرك بالأرقام':'Enter your price in numbers','ملاحظة (اختياري): مثلًا أقدر أعاين بكره العصر':'Note (optional): e.g. I can come see it tomorrow afternoon',
  'السوم بالأدب والذوق، والبائع حر يقبل أو يرفض.':'Make offers politely — the seller is free to accept or decline.',
  /* report */
  'اختار السبب':'Choose a reason','نصب أو احتيال':'Scam or fraud','غرض ممنوع أو مسروق':'Prohibited or stolen item','غرض مقلّد':'Counterfeit item','الصور مو حقيقية':'Photos aren’t real','محتوى غير لائق':'Inappropriate content','غير ذلك':'Other',
  'أرسل البلاغ':'Send report','وصل البلاغ، شكرًا لك 🙏':'Report received, thank you 🙏',
  'البلاغ يوصل لإدارة السوق العام ونراجعه خلال 24 ساعة، والإعلان بيختفي عندك على طول.':'Reports go to the Al Souq team and are reviewed within 24 hours. The ad is hidden for you right away.',
  /* post ad */
  '＋ أعلن مجانًا':'＋ Post for free','＋ أعلن مجاناً':'＋ Post for free','＋ إعلان جديد':'＋ New ad','＋ أضف إعلانك في السوق العام':'＋ Post your ad on Al Souq','أضف إعلان':'Post an ad','أضف إعلانك الآن':'Post your ad now',
  'العنوان':'Title','القسم':'Category','الوصف':'Description','السعر (ر.ع)':'Price (OMR)','بالريال العماني (0 = مجانًا)':'In Omani rials (0 = free)','الصور (لين 6)':'Photos (up to 6)','أضف صور':'Add photos','شيل الصورة':'Remove photo',
  'مثال: كنبة 3 مقاعد نظيفة':'e.g. Clean 3-seat sofa','الحالة، المقاس، سبب البيع، العيوب إن وجدت…':'Condition, size, reason for selling, any defects…',
  'الصورة الأولى هي اللي تطلع في القائمة. صوّر الغرض الحقيقي في مكان فيه نور.':'The first photo is shown in the list. Photograph the real item in good light.',
  'اكتب عنوان واضح':'Write a clear title','اكتب السعر بالأرقام':'Enter the price in numbers','أضف صورة وحدة على الأقل':'Add at least one photo','صورة ما انقرت':'Couldn’t read the photo',
  'انشر الإعلان':'Publish ad','أنشر…':'Publishing…','أرفع الصور…':'Uploading photos…','احفظ التعديل':'Save changes','انحفظ التعديل ✅':'Changes saved ✅',
  '🎉 انتشر إعلانك!':'🎉 Your ad is live!','انتشر إعلانك ✅':'Your ad is live ✅','شاركه في قروبات الواتساب عشان يوصل لأكثر ناس. اللي يضغط الرابط يفتح له إعلانك على طول بالصور.':'Share it in WhatsApp groups to reach more people. Anyone who taps the link sees your ad with photos right away.',
  'ممنوع: الأغراض المسروقة أو الممنوعة قانونيًا، والأسلحة، والأدوية، والحيوانات المهددة، والصور مو الحقيقية.':'Not allowed: stolen or illegal items, weapons, medicines, endangered animals, and fake photos.',
  'القطع الأثرية المحمية بالقانون ممنوع بيعها وشراؤها.':'Selling or buying legally protected antiquities is prohibited.',
  /* my ads */
  '✏️ تعديل':'✏️ Edit','✏️ تعديل الإعلان':'✏️ Edit ad','🗑️ حذف':'🗑️ Delete','الغرض انباع':'Item sold','مبروك البيع 🎉':'Congrats on the sale 🎉','انحذف الإعلان':'Ad deleted','متأكد؟':'Are you sure?','اضغط مرة ثانية للتأكيد':'Tap again to confirm',
  'ما نزّلت إعلانات للحين.':'You haven’t posted any ads yet.','📋 إدارة إعلاني':'📋 Manage my ad','مخفي (بلاغات)':'Hidden (reports)','موقوف':'Paused','شغّال':'Active','↩️ رجّعه شغّال':'↩️ Make it active again','رجع شغّال ✅':'Active again ✅',
  /* account */
  '🧺 حساب البائع':'🧺 Seller account','🔑 دخول البائع':'🔑 Seller sign-in','🔑 دخول':'🔑 Sign in','تسجيل الدخول':'Sign in','حساب جديد':'New account','سجّل وكمّل':'Sign up & continue','عندي حساب، أدخل برمزي':'I have an account — sign in with my code',
  'اسمك (يطلع للمشترين)':'Your name (shown to buyers)','مثال: أبو محمد':'e.g. Abu Mohammed','اكتب اسمك':'Enter your name','رقم الجوال':'Mobile number','رمز الدخول':'Sign-in code','مثال: 8E7B9F24':'e.g. 8E7B9F24',
  'رقم الجوال لازم 8 أرقام ويبدأ بـ 9 أو 7':'Mobile number must be 8 digits starting with 9 or 7','اكتب الرقم والرمز صح':'Enter the number and code correctly',
  'مرة وحدة بس. المشترين يتواصلون معك مباشرة بالطرق اللي تختارها هنا.':'Just once. Buyers contact you directly using the methods you choose here.',
  'بالتسجيل توافق على شروط السوق العام: إعلانات حقيقية بس، بدون أغراض مسروقة أو ممنوعة أو مقلّدة تنباع على إنها أصلية، والمخالف ينحذف حسابه.':'By signing up you agree to Al Souq’s terms: real ads only — no stolen, prohibited, or counterfeit items sold as genuine. Violators’ accounts are deleted.',
  '🎉 تم! هذا رمز الدخول حقك':'🎉 Done! This is your sign-in code','احفظه (صوّر الشاشة أو انسخه). تحتاجه عشان تدير إعلاناتك لو غيّرت جوالك أو حذفت التطبيق:':'Keep it (screenshot or copy it). You’ll need it to manage your ads if you change phones or delete the app:',
  '📋 نسخ':'📋 Copy','انسخ ✅':'Copied ✅','حفظته، كمّل':'Saved it, continue','حدده وانسخه':'Select and copy it','بتحتاج رمزك ترجع، متأكد؟':'You’ll need your code to come back. Sure?',
  'هلا فيك 👋':'Welcome 👋','👤 حسابي':'👤 My account','👤 حسابي · إعلاناتي':'👤 My account · My ads','حسابي وإعلاناتي':'My account & ads','حسابي':'My account','🚪 تسجيل خروج':'🚪 Sign out','طلعت من حسابك':'You’re signed out',
  '🗑️ حذف حسابي وكل إعلاناتي':'🗑️ Delete my account and all my ads','انحذف حسابك ✅':'Your account was deleted ✅',
  '📞 طرق التواصل معك':'📞 How buyers contact you','📞 طرق التواصل معي':'📞 My contact methods','📞 رقم الجوال (للاتصال والرسائل)':'📞 Mobile (calls & messages)','💬 رقم الواتساب':'💬 WhatsApp number','💬 رقم الواتساب (اختياري)':'💬 WhatsApp number (optional)',
  '📧 الإيميل':'📧 Email','📧 الإيميل (اختياري)':'📧 Email (optional)','لو غير رقم الجوال':'If different from mobile','رقم الواتساب مو صحيح':'WhatsApp number isn’t valid','الإيميل مو صحيح':'Email isn’t valid',
  /* settings */
  '⚙️ الإعدادات':'⚙️ Settings','لون التطبيق':'App color','🎨 لون التطبيق':'🎨 App color','المظهر':'Appearance','تلقائي':'Auto','نهاري':'Light','ليلي':'Dark','بنفسجي':'Purple','أزرق':'Blue','فيروزي':'Teal','أخضر':'Green','وردي':'Pink','عنّابي':'Maroon',
  '🌓 المظهر: تلقائي مع الجوال':'🌓 Appearance: follows your phone','🌙 الوضع الليلي':'🌙 Dark mode','☀️ الوضع النهاري':'☀️ Light mode',
  'نصائح الشراء الآمن':'Safe buying tips','🛡️ نصائح الشراء الآمن':'🛡️ Safe buying tips','سياسة الخصوصية':'Privacy policy','الخصوصية والشروط':'Privacy & terms','الدعم والتواصل':'Support & contact','اللغة':'Language',
  'اقرأها قبل ما تشتري':'Read before you buy','فهمت 👍':'Got it 👍',
  'عاين الغرض بنفسك قبل ما تدفع، ولا تحوّل فلوس مقدّم لأحد ما تعرفه.':'Inspect the item yourself before paying, and never send money in advance to someone you don’t know.',
  'قابل البائع في مكان عام وواضح، ويفضّل مع أحد يعرف في القطع.':'Meet the seller in a clear public place — ideally with someone who knows the item.',
  'لا تثق بسعر رخيص بشكل غريب، خاصة في الفضيات والأحجار الكريمة.':'Don’t trust a suspiciously cheap price, especially for silver and gemstones.',
  'اطلب صور واضحة من كل الجهات، وصورة للختم أو التوقيع إن وجد.':'Ask for clear photos from every side, plus the hallmark or signature if any.',
  'إذا شكّيت في إعلان، اضغط «🚩 إبلاغ» ونراجعه خلال 24 ساعة.':'If an ad looks suspicious, tap “🚩 Report” and we’ll review it within 24 hours.',
  /* share */
  'مشاركة':'Share','📤 شارك':'📤 Share','📤 شارك في الواتساب والسناب':'📤 Share on WhatsApp & Snapchat','نسخ الرابط':'Copy link','انسخ الرابط ✅':'Link copied ✅','انسخ الرابط ✅ الصقه في الستوري أو الرسالة بإنستقرام':'Link copied ✅ Paste it in your Instagram story or message',
  'واتساب':'WhatsApp','سناب شات':'Snapchat','إنستقرام':'Instagram','فيسبوك':'Facebook','X تويتر':'X (Twitter)',
  /* generic */
  'إغلاق':'Close','إلغاء':'Cancel','حفظ':'Save','انحفظ ✅':'Saved ✅','رجوع':'Back','بعدين':'Later','ملاحظة':'Note','صور':'Photos',
  'صار خطأ، حاول مرة ثانية':'Something went wrong, try again','حاول مرة ثانية':'Try again','ما فيه اتصال بالإنترنت، حاول مرة ثانية':'No internet connection, try again',
  'English':'English','العربية':'العربية','اللغة · Language':'Language','ادخل السوق ‹':'Enter the souq ›'
};
const I18N_RX=[
  [/^قبل (\d+) دقيقة$/,(m,n)=>`${n} min ago`],[/^قبل (\d+) ساعة$/,(m,n)=>`${n}h ago`],[/^قبل (\d+) يوم$/,(m,n)=>`${n} ${n==1?'day':'days'} ago`],
  [/^([\d,.]+) ر\.ع$/,(m,n)=>`${n} OMR`],
  [/^(\d+\+?) إعلان$/,(m,n)=>`${n} ${n==='1'?'ad':'ads'}`],[/^🆕 (\d+) جديد$/,(m,n)=>`🆕 ${n} new`],
  [/^اسحب للصور الثانية \((\d+) صور\)$/,(m,n)=>`Swipe for more photos (${n})`],
  [/^🤝 سُم «([\s\S]+)»$/,(m,a)=>`🤝 Make an offer on “${a}”`],[/^🚩 إبلاغ عن «([\s\S]+)»$/,(m,a)=>`🚩 Report “${a}”`],
  [/^🏪 إعلانات ثانية عند ([\s\S]+)$/,(m,a)=>`🏪 More ads from ${a==='نفس البائع'?'this seller':a}`],
  [/^باسم ([\s\S]+)$/,(m,a)=>`Name: ${a}`],[/^كل ولايات (.+)$/,(m,a)=>`All of ${trCore(a)||a}`],[/^(.+) في (.+)$/,(m,a,b)=>`${trCore(a)||a} in ${trCore(b)||b}`],
  [/^السعر المعروض: (.+?)\. اكتب سعرك، وتروح رسالة مهذبة للبائع بالواتساب\.$/,(m,p)=>`Listed price: ${trCore(p)||p}. Enter your price and a polite message goes to the seller on WhatsApp.`],
  [/^ما لقيت شي بـ«([\s\S]+)»\. جرّب كلمة ثانية أو وسّع المنطقة\.$/,(m,a)=>`Nothing found for “${a}”. Try another word or a wider area.`],
  [/^ما قدرت أرفع الصورة \((\d+)\)$/,(m,n)=>`Couldn’t upload the photo (${n})`],[/^أرفع الصور… (\d+)\/(\d+)$/,(m,a,b)=>`Uploading photos… ${a}/${b}`],
  [/^صورة (\d+)$/,(m,n)=>`Photo ${n}`],[/^مثال: (\d+)$/,(m,n)=>`e.g. ${n}`],[/^نسيت الرمز؟ راسل الإدارة: (.+)$/,(m,a)=>`Forgot your code? Contact us: ${a}`],
  [/^رقم الجوال \+(\d+) للاتصال والرسائل\. والباقي اختياري، فلو تركته فاضي ما يطلع للمشتري\.$/,(m,n)=>`Mobile +${n} is used for calls & messages. The rest is optional — if you leave it empty, buyers won’t see it.`],
  [/^المظهر: (.+)$/,(m,a)=>`Appearance: ${trCore(a)||a}`]
];
function trCore(s){if(I18N[s]!=null)return I18N[s];for(const [rx,f] of I18N_RX){const m=s.match(rx);if(m)return f(...m)}return null}
function trText(raw){
  const s=raw.trim();if(!s||!/[؀-ۿ]/.test(s))return null;
  let r=trCore(s);if(r!=null)return raw.replace(s,r);
  const m=s.match(/^([^\p{L}\p{N}]*)([\s\S]*?)([^\p{L}\p{N})».]*)$/u);
  if(m&&m[2]&&m[2]!==s){r=trCore(m[2]);if(r!=null)return raw.replace(s,m[1]+r+m[3])}
  for(const sep of [' — ',' · ','، ',' – ']){if(s.includes(sep)){const parts=s.split(sep).map(p=>trText(p)??p);return raw.replace(s,parts.join(sep==='، '?', ':sep))}}
  return null;
}
function trNode(n){
  if(n.nodeType===3){const p=n.parentNode;if(p&&p.closest&&p.closest('[data-raw]'))return;const t=trText(n.nodeValue);if(t!=null&&t!==n.nodeValue)n.nodeValue=t;return}
  if(n.nodeType!==1||n.tagName==='SCRIPT'||n.tagName==='STYLE'||n.tagName==='TEXTAREA'||n.hasAttribute('data-raw'))return;
  if(n.tagName==='INPUT'&&n.type!=='button'&&n.type!=='submit'){for(const k of ['placeholder','aria-label']){const v=n.getAttribute(k);if(v){const t=trText(v);if(t!=null)n.setAttribute(k,t)}}return}
  for(const a of ['placeholder','aria-label','title','alt']){const v=n.getAttribute(a);if(v){const t=trText(v);if(t!=null)n.setAttribute(a,t)}}
  if(n.getAttribute('dir')==='rtl')n.setAttribute('dir','ltr');
  for(const c of n.childNodes)trNode(c);
}
if(window.LANG==='en'){
  const run=()=>{const hi=document.querySelector('.hero3 img');if(hi)hi.src='hero-en.jpg';trNode(document.body);
    new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')trNode(m.target);else m.addedNodes.forEach(trNode)}}).observe(document.body,{childList:true,subtree:true,characterData:true})};
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',run):run();
}
