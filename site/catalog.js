(() => {
  'use strict';
  const url = new URL(location.href);
  const key = 'taberi-language';
  const explicit = url.searchParams.get('lang');
  let saved;
  try { saved = localStorage.getItem(key); } catch (_) {}
  const valid = v => v === 'ka' || v === 'en';
  const lang = valid(explicit) ? explicit : valid(saved) ? saved :
    /^en(-|$)/i.test(navigator.language) ? 'en' : 'ka';
  const english = lang === 'en';
  document.documentElement.lang = lang;
  if (valid(explicit)) {
    try { localStorage.setItem(key,lang); } catch (_) {}
  }
  const words = {
"სხვა ნამუშევრები":"More works","სიმაღლე":"Height","დამზადების ვადა":"Production time","მასალა":"Material","სანთლების რაოდენობა":"Candle capacity","მოგვწერეთ":"Message us","შეკვეთა ტელეფონით":"Call to order","ჯვარცმა კლდის ფორმის საყრდენზე. ჯვრის გლუვ ზედაპირს მაცხოვრის ფიგურის ნატიფი რელიეფი გამოარჩევს.":"A crucifix on a rock-shaped base. The finely carved figure of Christ stands out against the smooth surface of the cross.","წმინდა გიორგი შუბით განგმირავს გველეშაპს. სურათზე ერთი ქანდაკება სამი რაკურსითაა ნაჩვენები.":"Saint George strikes the dragon with his spear. The image shows the same sculpture from three angles.",
  "50 სმ":"50 cm","ძვირფასი მარმარილო":"Fine marble",
  "ანგელოზი გაშლილი ფრთებით": "Angel with Outstretched Wings",
  "ანგელოზი გულთან შეკრული ხელებით": "Angel with Hands Clasped to the Heart",
  "მუხლმოდრეკილი ანგელოზი დახრილი თავით": "Kneeling Angel with Bowed Head",
  "მაღალი მლოცველი ანგელოზები": "Tall Angels in Prayer",
  "ანგელოზი ჯვრის ტოტთან": "Angel by the Arm of a Cross",
  "ფრთაში ჩაძინებული ანგელოზი": "Angel Asleep in a Wing",
  "ჩაფიქრებული ქერუბიმი": "Pensive Cherub",
  "მლოცველი ანგელოზი ხვეული თმით": "Curly-Haired Angel in Prayer",
  "ანგელოზი გაწვდილი ხელებით": "Angel with Outstretched Arms",
  "პატარა მლოცველი ანგელოზი": "Little Angel in Prayer",
  "ანგელოზი გულით ხელში": "Angel Holding a Heart",
  "ანგელოზი ფრთების წრეში": "Angel Encircled by Wings",
  "ქალი დოქით": "Woman with a Pitcher",
  "ქალის ბიუსტი შეკრული თმით": "Bust of a Woman with Her Hair Tied Back",
  "კლასიკური ბიუსტი მხარზე მოსასხამით": "Classical Bust with a Draped Shoulder",
  "მინიატიურული პორტრეტი": "Miniature Portrait",
  "წაგრძელებული აბსტრაქტული ფიგურა": "Elongated Abstract Figure",
  "ყალყზე შემდგარი ცხენები": "Rearing Horses",
  "ლომები სფეროზე დაყრდნობილი თათით": "Lions Resting a Paw on a Sphere",
  "მტრედების წყვილი": "Pair of Doves",
  "ჯვარი კლდოვან საყრდენზე": "Cross on a Rocky Base",
  "ჯვარი ორნამენტიანი კიდით": "Cross with an Ornamental Border",
  "ანგელოზი ჯვართან": "Angel by a Cross",
  "ჯვარცმა ვაზის რელიეფით": "Crucifix with Grapevine Relief",
  "ჯვარცმა": "Crucifix",
  "ვაზის მტევნებით შემკული ჯვარი": "Cross with Grape Clusters",
  "ჯვარცმის რელიეფი ჰორიზონტალური ხაზებით": "Crucifixion Relief with Horizontal Lines",
  "ჯვარცმა გეომეტრიულ საყრდენზე": "Crucifix on a Geometric Base",
  "ჯვარცმა გლუვი მკლავებით": "Crucifix with Smooth Arms",
  "ჯვარი გაშლილი ბოლოებით": "Cross with Flared Ends",
  "ღვთისმშობელი ყრმით": "Madonna and Child",
  "მაცხოვრის სახე რელიეფზე": "Face of Christ in Relief",
  "მემორიალური ქვა ჯვრითა და ვარდებით": "Memorial Stone with a Cross and Roses",
  "გულის ფორმის ყვავილოვანი ჩარჩო": "Heart-Shaped Floral Frame",
  "შავი ფილა ფოთლოვანი ტოტით": "Black Slab with a Leafy Branch",
  "ვარდის რელიეფი მოგრძო ფილაზე": "Rose Relief on an Elongated Slab",
  "ფილა ქართული წარწერით": "Slab with a Georgian Inscription",
  "ჰერალდიკური ფარი წარწერით": "Heraldic Shield with an Inscription",
  "ფრიზი მცენარეული ხვეულებით": "Frieze with Foliage Scrolls",
  "ოთხფურცლა როზეტი": "Four-Petal Rosette",
  "ფრიზი გადაბმული რგოლებით": "Frieze with Interlocking Rings",
  "ქვის ზოლი წნული ორნამენტით": "Stone Band with a Braided Motif",
  "რელიეფური ზოლი მრგვალი მედალიონებით": "Relief Band with Round Medallions",
  "პანო ჩიტისა და ვაზის მოტივით": "Panel with a Bird and Grapevine",
  "ჯვრის მედალიონი ტალღოვანი ორნამენტით": "Cross Medallion with a Wave Motif",
  "კვადრატული როზეტი წვეტიანი ფოთლებით": "Square Rosette with Pointed Leaves",
  "კვადრატული როზეტი ოთხი ხვეულით": "Square Rosette with Four Scrolls",
  "სამფოთოლა ორნამენტი": "Trefoil Ornament",
  "აჟურული ორნამენტული პანო": "Openwork Decorative Panel",
  "გერბის რელიეფი გვირგვინით": "Crowned Coat of Arms in Relief",
  "ნავი ჯვრით": "Boat with a Cross",
  "ხის სკამი მომრგვალებული კიდეებით": "Wooden Chair with Rounded Edges",
  "ხის ჩარჩო ლითონის ზოლებით": "Wooden Frame with Metal Bands",
  "ბოთლის სადგამი მრგვალი ძირით": "Bottle Stand with a Round Base",
  "ბოთლის სადგამი ვაზის ფოთლის ძირით": "Bottle Stand with a Vine Leaf Base",
  "კონუსური ფორმა სამოსის რელიეფით": "Conical Form with Drapery in Relief",
  "სახელოსნოს თარო რამდენიმე ნამუშევრით": "Sculptures on a Studio Shelf",
  "ვაზის ჯვარი": "Grapevine Cross",
  "სამტოტა სასანთლე": "Three-Branch Candleholder",
  "წმინდა გიორგი": "Saint George",
  "taberi · თამაზ ბერიძის ქანდაკებების სახელოსნო": "TABERI · Tamaz Beridze Sculpture Studio",
  "თამაზ ბერიძის ნამუშევრები მარმარილოსა და ხეში. დაათვალიერეთ ქანდაკებები, ბიუსტები და რელიეფები. სახელოსნო იღებს ინდივიდუალურ შეკვეთებს.": "Explore marble and wood sculptures, busts and reliefs by Tamaz Beridze. Contact the studio for a custom commission.",
  "კოლექციაზე გადასვლა": "Skip to collection",
  "მთავარი მენიუ": "Main navigation",
  "ნამუშევრები": "Collection",
  "მაღაზია": "Shop",
  "მოქანდაკე": "Artist",
  "შეკვეთა": "Order",
  "კონტაქტი": "Contact",
  "დარეკვა +995 555 48 66 64": "Call +995 555 48 66 64",
  "მენიუ": "Menu",
  "რჩეული ნამუშევრები": "Featured works",
  "წმინდა გიორგის ქანდაკება სამი რაკურსით": "Saint George sculpture seen from three angles",
  "თამაზ ბერიძის სახელოსნო": "Tamaz Beridze Studio",
  "ქვისა და ხის": "Stone & Wood",
  "ქანდაკებები": "Sculptures",
  "40 წელზე მეტი გამოცდილება ქანდაკებაში": "Over 40 years of sculpting",
  "წინა ნამუშევარი": "Previous work",
  "შემდეგი ნამუშევარი": "Next work",
  "ნამუშევრის ძიება": "Search the collection",
  "მოძებნეთ ნამუშევარი": "Search works",
  "კატეგორია": "Category",
  "ყველა კატეგორია": "All categories",
  "ანგელოზები": "Angels",
  "ფიგურები და ბიუსტები": "Figures and busts",
  "ცხოველები და ფრინველები": "Animals and birds",
  "ჯვრები და რელიეფები": "Crosses and reliefs",
  "მემორიალური ქვა": "Memorial stones",
  "ორნამენტები და არქიტექტურა": "Ornament and architecture",
  "საგნები და მცირე ფორმები": "Objects and miniatures",
  "სამუშაო მასალა": "Studio studies",
  "კატეგორიები": "Categories",
  "ნამუშევარი ვერ მოიძებნა": "No works found",
  "ფილტრების გასუფთავება": "Clear filters",
  "ჯვარცმა კლდის ფორმის საყრდენზე, სამი ხედით": "Three views of the crucifix on a rock-shaped base",
  "ჯვარცმა კლდის ფორმის საყრდენზე. ჯვრის გლუვ ზედაპირს მაცხოვრის ფიგურის ნატიფი რელიეფი გამოარჩევს. სიმაღლე — 50 სმ. დამზადების ვადა — 4–5 დღე.": "A crucifix on a rock-shaped base. The finely carved figure of Christ stands out against the smooth cross. Height 50 cm. Made in 4–5 days.",
  "შეკვეთა ტელეფონით ↗": "Call to order ↗",
  "თეთრი მარმარილოს სამი ჯვარი მწვანე ფონზე": "Three white marble crosses against a green background",
  "ჯვარი ძვირფასი თეთრი მარმარილოსგანაა გამოკვეთილი. სინათლე ვაზის გრეხილ ხაზებს მიუყვება და ქვის ბუნებრივ ბზინვარებას აჩენს.": "Carved from fine white marble, the cross follows the twisting lines of a grapevine. Light catches the curves and brings out the natural sheen of the stone.",
  "სამტოტა სასანთლე ანთებული სანთლებით": "Three-branch candleholder with lit candles",
  "სასანთლის სამი ტოტი სხვადასხვა სიმაღლეზე იშლება. სანთლის შუქი თეთრი ზედაპირის რელიეფს გამოკვეთს.": "Three branches rise to different heights. Candlelight brings out the texture of the carved surface.",
  "თამაზ ბერიძე": "Tamaz Beridze",
  "თამაზ ბერიძე 40 წელზე მეტია ქანდაკებაზე მუშაობს. მის სახელოსნოში, ქალაქგარეთ, იქმნება ბიუსტები, ფიგურები, რელიეფები და არქიტექტურული ორნამენტები.": "Tamaz Beridze has been sculpting for over 40 years. In his studio outside the city, he carves busts, figures, reliefs and architectural ornaments.",
  "თამაზი ძირითადად მარმარილოსა და ხეს იყენებს. მასალა და ზომა შეგიძლიათ მასთან ერთად შეარჩიოთ.": "Tamaz works mainly in marble and wood. He can help you choose the material and dimensions for your piece.",
  "როგორ შევუკვეთო": "How to order",
  "სახელოსნო": "Studio",
  "გამოგვიგზავნეთ ნამუშევრის ფოტო ან თქვენი ჩანახატი. მოგვწერეთ სასურველი ზომა, მასალა და ვადა, რომ ფასი და დამზადების დრო შეგითანხმოთ.": "Send us a photo of a piece you like or a sketch of your idea. Include your preferred dimensions, material and deadline so we can give you a quote and a timeline.",
  "მოგვწერეთ facebook-ზე": "Message us on Facebook",
  "შეიძლება ნამუშევრის განმეორებით დამზადება?": "Can I order another version of a work?",
  "დიახ, ერთი და იმავე ქანდაკების რამდენჯერმე დამზადება შესაძლებელია. გამოგვიგზავნეთ კოლექციიდან შერჩეული ნამუშევრის ბმული და მიუთითეთ რაოდენობა.": "Yes. Send us a link to the piece in our collection and tell us how many you would like.",
  "იღებთ ინდივიდუალურ შეკვეთებს?": "Do you take custom commissions?",
  "დიახ. იდეა შეგიძლიათ სიტყვიერადაც აღწეროთ. მოქანდაკესთან ერთად შეათანხმებთ ფორმას, ზომას და მასალას.": "Yes. You can describe your idea in words. The sculptor will work with you to choose the form, size and material.",
  "როგორ განისაზღვრება ფასი და ვადა?": "How much will it cost and how long will it take?",
  "ფასი და დამზადების ვადა თითოეულ შეკვეთაზე ინდივიდუალურად თანხმდება, მასალის, ზომისა და სამუშაოს სირთულის მიხედვით.": "We quote each piece individually. The material, size and complexity of the work determine the price and production time.",
  "შესაძლებელია თბილისში მიწოდება?": "Do you deliver in Tbilisi?",
  "თბილისში მიწოდება შესაძლებელია წინასწარი შეთანხმებით და დამოკიდებულია ნამუშევრის ღირებულებაზე. პირობებს შეკვეთის დადასტურებამდე დავაზუსტებთ.": "Delivery in Tbilisi is available by prior arrangement and depends on the value of the piece. We will agree on the details before you confirm your order.",
  "დაგვირეკეთ ან მოგვწერეთ facebook-ზე.": "Call us or send a message on Facebook.",
  "© taberi · თამაზ ბერიძე": "© TABERI · Tamaz Beridze",
  "თავში დაბრუნება": "Back to top",
  "მაღაზია · taberi": "Shop · TABERI",
  "თამაზ ბერიძის გასაყიდი ნამუშევრები. ნახეთ ფასები და დაუკავშირდით სახელოსნოს შეკვეთისთვის.": "Explore sculptures for sale by Tamaz Beridze. View prices and contact the studio to order.",
  "გასაყიდი ნამუშევრები": "Works for Sale",
  "თეთრი მარმარილო · 40 სმ": "White marble · 40 cm",
  "თეთრ მარმარილოში გამოკვეთილი წმინდა გიორგი შუბით განგმირავს გველეშაპს. სიმაღლე — 40 სმ. სურათზე ერთი ქანდაკება სამი რაკურსითაა ნაჩვენები.": "Saint George strikes the dragon with his spear. Carved in white marble, the sculpture stands 40 cm tall. The image shows one piece from three angles.",
  "დარეკვა": "Call",
  "დეტალურად ↗": "View details ↗",
  "სიმაღლე 50 სმ · 4–5 დღე": "50 cm tall · 4–5 days",
  "თეთრი მარმარილო": "White marble",
  "სამი სანთლისთვის": "For three candles",
  "კატალოგში დაბრუნება": "Back to collection",
  "ფოტოს გადიდება": "Zoom in",
  "მაღაზიაში დაბრუნება": "Back to shop",
  "თამაზ ბერიძის სახელოსნო taberi": "TABERI Sculpture Studio",
  "40 სმ": "40 cm",
  "4–5 დღე": "4–5 days",
  "სიმაღლე 50 სმ": "50 cm tall",
  "სტატისტიკის პარამეტრები": "Analytics settings",
  "ვიზიტების სტატისტიკა": "Visitor analytics",
  "როგორ ამუშავებს google მონაცემებს": "How Google uses your data",
  "ვეთანხმები": "Accept",
  "უარყოფა": "Decline",
  "ნამუშევრის ბმულის კოპირება": "Copy link to artwork",
  "დახურვა": "Close",
  "წინა ფოტო": "Previous photo",
  "შემდეგი ფოტო": "Next photo",
  "ფოტოები": "Photos",
  "ბმული დაკოპირდა": "Link copied",
  "ფოტოს შემცირება": "Zoom out",
  "გალერეაში დაბრუნება": "Back to gallery",
  "ფოტო ვერ ჩაიტვირთა": "Unable to load photo",
  "ფოტო": "Photo",
  "თქვენი თანხმობით google analytics აღრიცხავს ვიზიტებს, ნანახ გვერდებს, მოწყობილობასა და ვიზიტის წყაროს და იყენებს სტატისტიკურ ქუქი-ფაილებს. არჩევანის შეცვლა ნებისმიერ დროს შეგიძლიათ საიტის ქვედა ნაწილში.": "With your permission, Google Analytics uses analytics cookies to record visits, pages viewed, device information and traffic sources. You can change your choice in the footer at any time."
};
  function translate(value) {
    if (!english || !/[ა-ჰᲐ-Ჿ]/.test(value)) return value;
    const clean = value.trim(), lower = clean.toLowerCase();
    let result = words[lower];
    if (!result && /^\d+ ფოტო$/.test(lower)) result = parseInt(lower,10) + (parseInt(lower,10) === 1 ? ' photo' : ' photos');
    if (!result && clean.includes(' · ')) result = clean.split(' · ').map(translate).join(' · ');
    return result ? value.replace(clean, () => result) : value;
  }
  function localize(root) {
    if (!english) return;
    const walk = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let n;
    while ((n=walk.nextNode())) {
      if (n.parentElement?.matches('script,style,noscript')) continue;
      const translated = translate(n.data);
      if (n.data !== translated) n.data = translated;
    }
    for(const el of root.querySelectorAll('[alt],[title],[aria-label],[placeholder],meta[content]')) {
      for(const attr of ['alt','title','aria-label','placeholder','content']) {
        if(el.hasAttribute(attr)) el.setAttribute(attr,translate(el.getAttribute(attr)));
      }
    }
    for(const template of root.querySelectorAll('template')) localize(template.content);
  }
  localize(document);
  const head = document.querySelector('.site-head .shell');
  if (head) {
    const css = document.createElement('style');
    css.textContent = `
    .site-head .lang-link{font:600 14px/1 system-ui,sans-serif;display:inline-flex;align-items:center;justify-content:center;min-width:42px;height:44px;flex:none;color:var(--olive);letter-spacing:.04em;gap:6px}
    .lang-link:hover{text-decoration:underline;text-underline-offset:4px}
    .lang-link svg{width:16px;height:16px}
    @media(min-width:961px) and (max-width:1190px){.site-head .call span{display:none}.site-head .call{width:44px;padding:0}.site-head nav{gap:16px}}
    @media(max-width:440px){.site-head .lang-link svg{display:none}.site-head .shell{gap:5px}.site-head .brand img{width:min(33vw,126px)}}
    html:lang(en) .intro h1{font-size:clamp(38px,4.55vw,76px)}
    html:lang(en) .caption small{text-transform:none}
    @media(max-width:720px){html:lang(en) .intro h1{font-size:clamp(28px,9.4vw,54px)}}
    `;
    document.head.append(css);
    const link = document.createElement('a');
    const other = english ? 'ka' : 'en';
    const target = new URL(url);
    target.searchParams.set('lang',other);
    link.className='lang-link';
    link.href=target.href;
    link.hreflang=link.lang=other;
    link.title=english?'ქართული':'English';
    link.setAttribute('aria-label',link.title);
    link.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>'+other.toUpperCase();
    link.onclick=()=>{target.hash=location.hash;link.href=target.href};
    head.insertBefore(link,head.querySelector('.call'));
  }
/* TABERI | Analytics only after a visitor opts in. */
(() => {
  'use strict';
  if (!['taberi.ge', 'www.taberi.ge'].includes(location.hostname)) return;
  const id = 'G-RVVQYV5Z4K';
  const key = 'taberi_analytics_consent_v1';
  let choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  let started = false;
  const permitted = () => choice === 'yes';
  const disableKey = 'ga-disable-' + id;
  window[disableKey] = !permitted();
  function start() {
    if (!permitted()) return;
    window[disableKey] = false;
    if (started) {
      window.gtag('consent', 'update', {analytics_storage: 'granted'});
      return;
    }
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', {analytics_storage: 'granted'});
    window.gtag('js', new Date());
    window.gtag('config', id, {allow_google_signals: false, allow_ad_personalization_signals: false});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }
  function stop() {
    window[disableKey] = true;
    if (started) window.gtag('consent', 'update', {analytics_storage: 'denied'});
    for (const part of document.cookie.split(';')) {
      const name = part.trim().split('=')[0];
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; domain=taberi.ge', '; domain=' + location.hostname]) {
        document.cookie = name + '=; Max-Age=0; path=/' + domain + '; SameSite=Lax; Secure';
      }
    }
  }
  const css = document.createElement('style');
  css.textContent = '.taberi-analytics-panel{position:fixed;bottom:max(12px,env(safe-area-inset-bottom));right:12px;z-index:30;width:min(390px,calc(100% - 24px));max-height:calc(100dvh - 24px);overflow:auto;padding:18px;background:var(--paper,#faf7ef);color:var(--ink,#243122);border:1px solid var(--line,#d7d3c5);border-radius:14px;box-shadow:0 6px 32px #0002;font:inherit}.taberi-analytics-panel h2{font-size:17px;margin:0 0 6px}.taberi-analytics-panel p{font-size:13px;margin:0 0 12px;line-height:1.55}.taberi-analytics-panel a{text-decoration:underline}.taberi-analytics-panel .choice{display:flex;gap:8px;flex-wrap:wrap}.taberi-analytics-panel .choice button{flex:1;min-width:110px;border:1px solid var(--olive,#293827);border-radius:8px;min-height:44px;padding:6px 10px;font-size:14px;font-weight:600}.taberi-analytics-panel .choice button:first-child{background:var(--olive,#293827);color:var(--paper,#faf7ef)}.taberi-analytics-settings{font-size:13px;text-decoration:underline;min-height:44px;color:inherit}';
  document.head.append(css);
  const panel = document.createElement('section');
  panel.className = 'taberi-analytics-panel';
  panel.setAttribute('aria-label', translate('სტატისტიკის პარამეტრები'));
  panel.innerHTML = '<h2>ვიზიტების სტატისტიკა</h2><p>თქვენი თანხმობით Google Analytics აღრიცხავს ვიზიტებს, ნანახ გვერდებს, მოწყობილობასა და ვიზიტის წყაროს და იყენებს სტატისტიკურ ქუქი-ფაილებს. არჩევანის შეცვლა ნებისმიერ დროს შეგიძლიათ საიტის ქვედა ნაწილში. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">როგორ ამუშავებს Google მონაცემებს</a>.</p><div class="choice"><button type="button" data-consent="yes">ვეთანხმები</button><button type="button" data-consent="no">უარყოფა</button></div>';
  localize(panel);
  panel.hidden = choice === 'yes' || choice === 'no';
  document.body.append(panel);
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'taberi-analytics-settings';
  settings.textContent = translate('სტატისტიკის პარამეტრები');
  settings.addEventListener('click', () => { panel.hidden = false; panel.querySelector('button').focus(); });
  (document.querySelector('footer .foot-end') || document.querySelector('footer') || document.body).append(settings);
  panel.querySelectorAll('[data-consent]').forEach(button => {
    button.addEventListener('click', () => {
      choice = button.dataset.consent;
      try { localStorage.setItem(key, choice); } catch (_) {}
      panel.hidden = true;
      if (permitted()) start(); else stop();
    });
  });
  if (permitted()) start();
  document.addEventListener('click', event => {
    if (!permitted() || !started) return;
    const link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;
    const url = link.getAttribute('href');
    const type = url.startsWith('tel:') ? 'phone' : /^https:\/\/(www\.)?(facebook\.com|m\.me)\//i.test(url) ? 'facebook' : '';
    if (type) window.gtag('event', 'contact_click', {contact_method: type});
  }, true);
})();

(() => {
  'use strict';
  const select = selector => document.querySelector(selector);
  const cards = [...document.querySelectorAll('a.card')];
  const search = select('#catalog-search');
  const category = select('#catalog-category');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const normalize = text => text.normalize('NFC').toLowerCase().trim();

  // Browsers may skip Georgian case conversion in CSS. Keep generated pages consistent too.
  for (const heading of document.querySelectorAll('h1, h2, h3, .caption strong')) {
    for (const node of heading.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) node.data = node.data.toUpperCase();
    }
  }

  const nav = select('#site-nav');
  if (nav && !nav.querySelector('a[href="shop.html"]')) nav.firstElementChild.insertAdjacentHTML('afterend','<a href="shop.html">' + translate('მაღაზია') + '</a>');
  const toggle = select('.menu-toggle');
  if (toggle) {
    const menu = select('#site-nav');
    const hide = () => toggle.setAttribute('aria-expanded','false');
    toggle.hidden = false;
    toggle.onclick = () => {
      const opening = toggle.getAttribute('aria-expanded') === 'false';
      toggle.setAttribute('aria-expanded', String(opening));
      if (opening) menu.querySelector('a').focus({preventScroll:true});
    };
    menu.onclick = hide;
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        hide();
        toggle.focus();
      }
    });
    const outside = e => {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) hide();
    };
    document.addEventListener('click',outside);
    document.addEventListener('focusin', outside);
    matchMedia('(max-width:960px)').addEventListener('change', hide);
  }

  if (search) {
    const picker = select('.filter');
    const trigger = select('.category-trigger');
    const menu = select('#category-menu');
    const options = [...category.options].map((option, i) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.setAttribute('role', 'option');
      item.tabIndex = -1;
      item.textContent = option.textContent;
      item.onclick = () => {
        category.selectedIndex = i;
        closeMenu(true);
        filter();
      };
      menu.append(item);
      return item;
    });
    category.hidden = true;
    trigger.hidden = false;

    function closeMenu(restoreFocus = false) {
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus({preventScroll:true});
    }
    function positionMenu() {
      if (menu.hidden) return;
      const rect = picker.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom - 18;
      const above = rect.top - 18;
      const upwards = below < menu.scrollHeight && above > below;
      menu.classList.toggle('above', upwards);
      menu.style.maxHeight = Math.max(100, upwards ? above : below) + 'px';
    }
    function openMenu() {
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      positionMenu();
      const selected = options[category.selectedIndex];
      selected.focus({preventScroll:true});
      menu.scrollTop = selected.offsetTop - (menu.clientHeight - selected.offsetHeight) / 2;
    }
    trigger.onclick = () => menu.hidden ? openMenu() : closeMenu();
    trigger.onkeydown = event => {
      if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        openMenu();
      }
    };
    menu.onkeydown = event => {
      const current = options.indexOf(event.target);
      const last = options.length - 1;
      const target = {ArrowDown:current === last ? 0 : current + 1,
        ArrowUp:current === 0 ? last : current - 1, Home:0, End:last}[event.key];
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
      } else if (Number.isInteger(target)) {
        event.preventDefault();
        options[target].focus({preventScroll:true});
        options[target].scrollIntoView({block:'nearest', behavior:'instant'});
      }
    };
    document.addEventListener('pointerdown', event => {
      if (!picker.contains(event.target)) closeMenu();
    });
    picker.addEventListener('focusout', event => {
      if (event.relatedTarget && !picker.contains(event.relatedTarget)) closeMenu();
    });
    window.addEventListener('resize', positionMenu);
    window.addEventListener('scroll', positionMenu, {passive:true});

    const groups = [...document.querySelectorAll('.category')].map(section => ({
      section,
      works: [...section.querySelectorAll('.card')].map(card => ({
        card,
        text: normalize(card.querySelector('.caption').textContent + ' ' + section.querySelector('h3').textContent)
      }))
    }));
    const filter = () => {
      const label = category.selectedOptions[0].textContent;
      trigger.querySelector('span').textContent = label;
      trigger.setAttribute('aria-label', translate('კატეგორია') + ', ' + label);
      options.forEach((button, i) => button.setAttribute('aria-selected', String(i === category.selectedIndex)));
      let total = 0;
      const terms = normalize(search.value).split(/\s+/);
      for (const {section, works} of groups) {
        const allowed = !category.value || category.value === section.id;
        let count = 0;
        for (const {card, text} of works) {
          card.hidden = !allowed || !terms.every(term => text.includes(term));
          if (!card.hidden) count++;
        }
        section.hidden = !count;
        total += count;
      }
      select('#catalog-results').textContent = total;
      select('.empty').hidden = total > 0;
    };
    search.addEventListener('input', filter);
    category.addEventListener('change', filter);
    select('#catalog-reset').onclick = () => {
      search.value = category.value = '';
      filter();
      search.focus();
    };
    filter();

    const featured = [15, 6, 18, 14].map(id => select('#work-' + id)).filter(Boolean);
    const feature = select('.feature');
    const firstPhoto = feature.querySelector('img');
    featured.unshift({href: feature.href, src: firstPhoto.src, alt: firstPhoto.alt});
    let current = 0;
    let requestId = 0;
    const switchWork = async delta => {
      const id = ++requestId;
      current = (current + delta + featured.length) % featured.length;
      const card = featured[current];
      const img = new Image();
      img.alt = card.alt || card.querySelector('strong').textContent;
      img.src = card.src || card.dataset.studio?.split(",")[0] || card.dataset.photo || 'assets/' + card.id + '/1.webp';
      try {
        await img.decode();
      } catch {
        if (!img.naturalWidth) return;
      }
      if (id !== requestId) return;
      feature.querySelector('img').replaceWith(img);
      feature.href = card.href;
      select('.position').textContent = String(current+1).padStart(2,'0') + ' / ' + String(featured.length).padStart(2,'0');
      if (!reduced.matches) feature.animate([{opacity:.78}, {opacity:1}], {duration:260, easing:"ease-out"});
    };
    select('.slider .prev').onclick = () => switchWork(-1);
    select('.slider .next').onclick = () => switchWork(1);
  }

  if (!window.HTMLDialogElement) return;
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-labelledby', 'work-title');
  viewer.innerHTML = `
    <div class="viewer-head">
      <h2 id="work-title"></h2>
      <span class="count" aria-live="polite"></span>
      <button class="copy" aria-label="ნამუშევრის ბმულის კოპირება" title="ნამუშევრის ბმულის კოპირება">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><path d="M10 13.5a4.7 4.7 0 0 0 6.8 0l3.5-3.5a4.7 4.7 0 0 0-6.7-6.7l-2.1 2.1M14 10.5a4.7 4.7 0 0 0-6.8 0L3.7 14a4.7 4.7 0 0 0 6.7 6.7l2.1-2.1"/></svg>
      </button>
      <span class="copy-status" role="status"></span>
      <button autofocus class="icon close" aria-label="დახურვა"></button>
    </div>
    <div class="stage">
      <button class="icon prev" aria-label="წინა ფოტო"><span class="arrow left"></span></button>
      <img class="large" tabindex="0" role="button" aria-label="ფოტოს გადიდება" alt="">
      <button class="icon next" aria-label="შემდეგი ფოტო"><span class="arrow"></span></button>
    </div>
    <div class="thumbs" role="group" aria-label="ფოტოები"></div>`;
  document.body.append(viewer);
  localize(viewer);
  const stage = viewer.querySelector('.stage');
  let photo = viewer.querySelector('.large');
  const thumbs = viewer.querySelector('.thumbs');
  const close = viewer.querySelector('.close');
  const prev = viewer.querySelector('.prev');
  const next = viewer.querySelector('.next');
  const count = viewer.querySelector('.count');
  const title = viewer.querySelector('h2');
  let photos = [];
  let index = 0;
  let opener;
  const status = viewer.querySelector('.copy-status');
  let notice;
  viewer.querySelector('.copy').onclick = async () => {
    const target = opener.href || location.href;
    const url = new URL(target);
    url.hash = '';
    url.search = '';
    if (english && /\.html$/.test(url.pathname)) url.searchParams.set('lang','en');
    clearTimeout(notice);
    try {
      await navigator.clipboard.writeText(url.href);
      if (!viewer.open || target !== (opener.href || location.href)) return;
      status.textContent = translate('ბმული დაკოპირდა');
      notice = setTimeout(() => status.textContent = '',2200);
    } catch {
      status.textContent = url.href;
    }
  };
  const expand = active => {
    status.textContent = '';
    viewer.classList.toggle('expanded', active);
    photo.setAttribute('aria-label', active ? translate('ფოტოს შემცირება') : translate('ფოტოს გადიდება'));
    close.setAttribute('aria-label', active ? translate('გალერეაში დაბრუნება') : translate('დახურვა'));
  };
  const show = number => {
    index = (number + photos.length) % photos.length;
    // A fresh image cannot paint the previous request while the next file loads.
    const image = new Image();
    image.className = 'large';
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', photo.getAttribute('aria-label'));
    image.alt = title.textContent + ' · ' + (index + 1);
    image.fetchPriority = 'high';
    image.onload = () => {
      if (image !== photo) return;
      stage.removeAttribute('aria-busy');
      if (!reduced.matches) image.animate([{opacity:0}, {opacity:1}], {duration:160});
    };
    image.onerror = () => {
      if (image !== photo) return;
      stage.removeAttribute('aria-busy');
      image.alt = translate('ფოტო ვერ ჩაიტვირთა');
    };
    const focused = document.activeElement === photo;
    stage.setAttribute('aria-busy', 'true');
    photo.replaceWith(image);
    photo = image;
    image.src = photos[index];
    if (focused) image.focus({preventScroll:true});
    count.textContent = (index + 1) + ' / ' + photos.length;
    for (const [i, button] of [...thumbs.children].entries()) {
      button.setAttribute('aria-current', String(i === index));
    }
    const item = thumbs.children[index];
    if (item) thumbs.scrollLeft = item.offsetLeft - thumbs.offsetLeft - (thumbs.clientWidth - item.offsetWidth) / 2;
  };
  const openWork = (trigger, name, sources, start = 0, id = '') => {
    viewer.querySelector('.sale-info')?.remove();
    const sale = document.getElementById('sale-' + id)?.content.firstElementChild || document.querySelector('.standalone .sale-info');
    if (sale) viewer.append(sale.cloneNode(true));
    opener = trigger;
    lastSwipe = -Infinity;
    touch = null;
    title.textContent = name.toUpperCase();
    photos = sources;
    const single = photos.length === 1;
    prev.hidden = next.hidden = thumbs.hidden = count.hidden = single;
    thumbs.replaceChildren();
    if (!single) photos.forEach((url, i) => {
      const button = document.createElement('button');
      const thumbnail = new Image();
      button.setAttribute('aria-label', translate('ფოტო')+' ' + (i + 1));
      thumbnail.alt = '';
      thumbnail.loading = 'lazy';
      thumbnail.src = url;
      button.append(thumbnail);
      button.onclick = () => show(i);
      thumbs.append(button);
    });
    expand(false);
    viewer.showModal();
    show(start);
    history.pushState({...history.state, sculptureViewer:true}, '', location.href);
  };
  const dismiss = () => {
    if (viewer.classList.contains('expanded')) {
      expand(false);
      photo.focus({preventScroll:true});
    } else if (history.state?.sculptureViewer) {
      history.back();
    } else viewer.close();
  };
  window.addEventListener('popstate', () => {
    if (viewer.open) viewer.close();
  });
  viewer.onclose = () => {
    if (viewer.open) return;
    photo.removeAttribute('src');
    photo.alt = '';
    thumbs.replaceChildren();
    opener?.focus({preventScroll:true});
  };
  viewer.oncancel = event => {
    event.preventDefault();
    dismiss();
  };
  close.onclick = dismiss;
  viewer.onclick = event => {
    if ([viewer, stage, thumbs].includes(event.target)) dismiss();
  };
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
    if (event.target === photo && ['Enter', ' '].includes(event.key)) {
      event.preventDefault();
      photo.click();
    }
  };
  let touch;
  let lastSwipe = -Infinity;
  stage.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  stage.addEventListener('touchend', event => {
    if (!touch || photos.length < 2) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touch.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > 1.4 * Math.abs(end.clientY - touch.clientY)) {
      show(index + (dx < 0 ? 1 : -1));
      lastSwipe = performance.now();
    }
    touch = null;
  }, {passive:true});
  stage.addEventListener('click', event => {
    if (event.target === photo && performance.now() - lastSwipe > 350) {
      expand(!viewer.classList.contains('expanded'));
    }
  });
  if (select('.standalone') && !select('.site-head')) {
    // Fallback for newly generated catalog pages.
    const bar = select('.bar');
    const brand = document.createElement('a');
    brand.className = 'brand';
    brand.href = './';
    brand.innerHTML = '<img src="taberi.svg" width="253" height="79" alt="TABERI Sculpture Atelier">';
    const order = document.createElement('a');
    order.className = 'pill';
    order.href = './#order';
    order.textContent = translate('შეკვეთა');
    bar.prepend(brand);
    bar.append(order);
  }
  const standalone = [...document.querySelectorAll('.photo-zoom')];
  standalone.forEach((button, i) => {
    button.onclick = () => openWork(button, select('.product h1, .bar h2').textContent,
      standalone.map(item => item.querySelector('img').src), i);
  });
  // The static cards and sync script share the same numbered photo paths.
  for (const link of document.querySelectorAll('a.card, a.feature')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const card = link.id ? link : cards.find(item => item.href === link.href);
      if (!card && link.matches('.feature') && link.href === link.querySelector('img').src) {
        event.preventDefault();
        openWork(link, link.querySelector('img').alt, [link.href]);
        return;
      }
      if (!card) return;
      const studio = (card.dataset.studio || "").split(",").filter(Boolean);
      const size = card.dataset.photo ? 1 : parseInt(card.querySelector('small').textContent, 10) - studio.length;
      if (!size) return;
      event.preventDefault();
      const sources = card.dataset.photo ? [card.dataset.photo] : Array.from({length:size}, (_, i) => 'assets/' + card.id + '/' + (i + 1) + '.webp?v=4');
      openWork(link, card.querySelector('strong').textContent, studio.concat(sources), 0, card.id);
    });
  }
})();

// Keep links usable even when the browser blocks local storage.
if (english || valid(explicit)) {
  for (const item of document.querySelectorAll('a[href]')) {
    const raw = item.getAttribute('href');
    if (!raw || raw.startsWith('#') || item.classList.contains('lang-link')) continue;
    const next = new URL(raw,location.href);
    if (next.origin !== location.origin || !/(?:\/|\.html)$/.test(next.pathname)) continue;
    next.searchParams.set('lang',lang);
    item.href=next.href;
  }
}
})();