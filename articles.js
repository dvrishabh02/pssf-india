/* PSSF India: articles, on-site article reader and "Publish an Article" section.
   To add a new article, copy one object in the ARTICLES list below and edit it. */
(function () {
  var IMG = function (id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 1200) + '&q=80'; };
  var EMAIL = 'pssfindiainfo@gmail.com';

  var ARTICLES = [
    {
      slug: 'women-in-the-indian-legal-system',
      title: 'Women and the Indian Legal System: From the Past to the Present',
      category: 'Women & Law',
      author: 'PSSF Legal Desk',
      date: 'November 2026',
      image: IMG('1637589267610-6c66fc2a086b'),
      excerpt: 'From being barred from the bar to sitting on the Supreme Court bench, women’s place in Indian law has changed enormously. Here is how the law got here, and what still needs to change.',
      body: [
        '<p>A century ago, an Indian woman could not even enrol as a lawyer. Today women argue in every court in the country, sit on High Court and Supreme Court benches, and are protected by some of the most detailed equality laws in the world. The journey between those two points tells us a great deal about how law can drive social change, and about how far there is still to go.</p>',
        '<h3>The early years: opening the doors of the profession</h3>',
        '<p>In the colonial period women were largely shut out of public and professional life. Cornelia Sorabji, the first woman to study law at Oxford, spent years working as a legal adviser for women in purdah because she was not allowed to practise as a pleader. That changed with the <strong>Legal Practitioners (Women) Act, 1923</strong>, which made it clear that women could not be refused enrolment as advocates simply because of their sex. It was a narrow reform, but it opened a door that has never closed since.</p>',
        '<h3>The Constitution: equality as a fundamental right</h3>',
        '<p>The Constitution of India, which came into force in 1950, made equality between men and women a basic promise of the Republic:</p>',
        '<ul><li><strong>Article 14</strong> guarantees equality before the law and equal protection of the laws.</li><li><strong>Article 15</strong> forbids discrimination on the ground of sex, and <strong>Article 15(3)</strong> allows the State to make special provisions for women and children.</li><li><strong>Article 16</strong> guarantees equal opportunity in public employment.</li><li>The Directive Principles ask the State to secure equal pay for equal work (<strong>Article 39(d)</strong>) and humane conditions of work and maternity relief (<strong>Article 42</strong>).</li><li><strong>Article 51A(e)</strong> makes it a fundamental duty of every citizen to renounce practices derogatory to the dignity of women.</li></ul>',
        '<p>Article 15(3) is particularly important: it is the constitutional foundation for nearly every protective law that followed.</p>',
        '<h3>Reforming family and property law</h3>',
        '<p>Personal laws have often been where inequality was most deeply rooted. The <strong>Hindu Succession Act, 1956</strong> gave women inheritance rights, but daughters were still kept out of ancestral (coparcenary) property. The <strong>2005 amendment</strong> to that Act made daughters coparceners by birth, with the same rights and liabilities as sons. In <em>Vineeta Sharma v. Rakesh Sharma</em> (2020), the Supreme Court confirmed that a daughter has this right whether or not her father was alive when the amendment came into force.</p>',
        '<p>Other milestones include the <strong>Dowry Prohibition Act, 1961</strong>, and the Supreme Court’s decision in <em>Shayara Bano v. Union of India</em> (2017), which struck down instant triple talaq. Parliament followed with the <strong>Muslim Women (Protection of Rights on Marriage) Act, 2019</strong>.</p>',
        '<h3>Protection from violence and harassment</h3>',
        '<ul><li><strong>Protection of Women from Domestic Violence Act, 2005:</strong> gives women civil remedies such as protection orders, residence orders and monetary relief, covering physical, sexual, verbal, emotional and economic abuse.</li><li><strong>Workplace harassment:</strong> In <em>Vishaka v. State of Rajasthan</em> (1997) the Supreme Court laid down guidelines against sexual harassment at work. These later became the <strong>Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013</strong>, which requires every employer with ten or more employees to set up an Internal Committee.</li><li><strong>Criminal law:</strong> After December 2012, the Criminal Law (Amendment) Act, 2013 widened the definition of sexual offences and added offences such as stalking and voyeurism. The <strong>Bharatiya Nyaya Sanhita, 2023</strong>, which replaced the Indian Penal Code from 1 July 2024, keeps offences against women and children together in a dedicated chapter.</li></ul>',
        '<h3>Work, opportunity and public life</h3>',
        '<p>The <strong>Maternity Benefit (Amendment) Act, 2017</strong> extended paid maternity leave to 26 weeks for most women employees. In <em>Secretary, Ministry of Defence v. Babita Puniya</em> (2020), the Supreme Court held that women officers in the Army are entitled to permanent commission on an equal footing with men.</p>',
        '<p>In politics, the <strong>Constitution (106th Amendment) Act, 2023</strong> reserves one-third of seats in the Lok Sabha and State Legislative Assemblies for women. It will take effect after the next census and delimitation exercise.</p>',
        '<h3>Women in the legal profession today</h3>',
        '<p>Justice M. Fathima Beevi became the first woman judge of the Supreme Court in 1989. Since then many women have risen to the higher judiciary and to senior positions at the bar. Yet women remain a minority among judges of the High Courts and the Supreme Court, and among senior advocates. Long working hours, a lack of childcare and informal networks that favour men still keep many talented women out of the top ranks.</p>',
        '<h3>The road ahead</h3>',
        '<p>Strong laws are only the first step. Many women still do not know their rights, cannot afford a lawyer, or face pressure from family and society not to go to court. Real equality needs legal awareness, affordable legal help, sensitive police and courts, and more women in decision-making roles.</p>',
        '<p>This is why the Prem Swarup Sharma Foundation runs legal awareness programmes and offers online legal guidance. If you or someone you know needs advice on a family, property or workplace matter, you can <a href="#legal-advice">submit a query to our advocates</a>.</p>'
      ]
    },
    {
      slug: 'pre-nuptial-agreements-in-india',
      title: 'Pre-Nuptial Agreements in India: Are They Valid, and Do You Need One?',
      category: 'Family Law',
      author: 'PSSF Legal Desk',
      date: 'November 2026',
      image: IMG('1790808735605-6ead35de2fee'),
      excerpt: 'More Indian couples are asking about pre-nups. Indian law does not expressly recognise them, but a carefully drafted agreement can still be useful. Here is what you should know.',
      body: [
        '<p>A pre-nuptial agreement, or “pre-nup”, is a written contract that two people sign before they marry. It records how their property, income and debts will be handled during the marriage and what will happen to them if the marriage ends. Pre-nups are common in many countries. In India they are still unusual, but more couples are asking about them, especially when one or both partners own a business, family property or significant savings.</p>',
        '<h3>What does Indian law say?</h3>',
        '<p>No Indian statute expressly recognises or regulates pre-nuptial agreements. Their validity therefore depends on general contract law and on the personal law that governs the marriage.</p>',
        '<ul><li><strong>Contract law:</strong> Under the <strong>Indian Contract Act, 1872</strong>, an agreement is enforceable only if it is made with free consent for a lawful object. Section 23 makes an agreement void if its object is “opposed to public policy”. Courts have traditionally treated agreements that plan for a future separation or divorce with suspicion on exactly this ground.</li><li><strong>Hindu marriages:</strong> Under the Hindu Marriage Act, 1955, marriage is treated as a sacrament and not merely a contract. Divorce, maintenance and custody are decided by the court under the Act, and private agreements cannot take away that power.</li><li><strong>Special Marriage Act, 1954:</strong> Civil marriages under this Act are also silent on pre-nups.</li><li><strong>Muslim marriages:</strong> A Muslim marriage (nikah) is a civil contract. Terms can be written into the nikahnama, including the amount of mehr and, in some cases, a delegated right of divorce to the wife (talaq-e-tafweez), and such terms are generally recognised.</li><li><strong>Goa:</strong> Goa is the clear exception. Under the civil law that applies in Goa, the default rule is “communion of assets”, meaning property is shared equally between spouses. Couples can opt for a different property regime, such as separation of assets, through an ante-nuptial agreement made before the marriage is registered.</li></ul>',
        '<h3>So are pre-nups enforceable?</h3>',
        '<p>Outside Goa, there is no settled rule. Indian courts have not laid down that pre-nups are binding, nor that they are always void. In practice a court is likely to:</p>',
        '<ul><li>refuse to enforce any clause that is unfair, was signed under pressure, or tries to contract out of rights that the law gives to a spouse or child;</li><li>but treat a fair, voluntarily signed agreement as evidence of what the couple intended, especially about property each person owned before the marriage.</li></ul>',
        '<h3>What a pre-nup cannot do</h3>',
        '<ul><li><strong>It cannot take away maintenance rights.</strong> A wife’s right to claim maintenance under Section 144 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (formerly Section 125 of the Code of Criminal Procedure), the Hindu Adoptions and Maintenance Act, 1956, or the Domestic Violence Act cannot be waived by a private contract.</li><li><strong>It cannot decide child custody.</strong> Courts always decide custody on the basis of the welfare of the child, whatever the parents agreed earlier.</li><li><strong>It cannot create a right to divorce.</strong> Divorce is available only on the grounds and through the procedure that the law provides.</li><li><strong>It cannot permit anything unlawful</strong>, such as giving or taking dowry.</li></ul>',
        '<h3>Why couples still find them useful</h3>',
        '<p>Even with these limits, a pre-nup can be valuable. It creates a clear written record of:</p>',
        '<ul><li>property, investments and business interests each person owned before the marriage;</li><li>gifts and inheritances, including stridhan;</li><li>existing loans and who is responsible for them;</li><li>how household expenses will be shared.</li></ul>',
        '<p>Having these facts agreed and recorded in advance can prevent long and bitter disputes later, and families with businesses often find this reassuring.</p>',
        '<h3>Practical tips if you are considering one</h3>',
        '<ol><li>Sign it well before the wedding, not on the day, so no one can claim pressure.</li><li>Each partner should take advice from their own, independent lawyer.</li><li>Make full and honest disclosure of assets, income and debts, and attach a list.</li><li>Keep the terms fair and reasonable to both sides; one-sided agreements are the least likely to be respected.</li><li>Execute it on stamp paper of the correct value, sign it before two witnesses and have it notarised.</li><li>Review it after major life events, such as the birth of a child or the purchase of a home.</li></ol>',
        '<h3>The bottom line</h3>',
        '<p>A pre-nuptial agreement in India is not a guarantee, but it is not meaningless either. Drafted carefully, it can protect separately owned property and reduce future conflict, as long as it does not try to override rights that the law protects.</p>',
        '<p>Every family’s situation is different. If you are thinking about a pre-nup, or are facing a property or maintenance dispute, you can <a href="#legal-advice">ask our advocates for guidance online</a>.</p>'
      ]
    },
    {
      slug: 'law-and-obscenity-in-the-digital-age',
      title: 'Law and Obscenity in the Digital Age',
      category: 'Cyber Law',
      author: 'PSSF Legal Desk',
      date: 'November 2026',
      image: IMG('1614064641938-3bbee52942c7'),
      excerpt: 'Obscene and sexually explicit content spreads online faster than ever. Indian law draws a firm line, especially to protect children and people whose private images are shared without consent.',
      body: [
        '<p>The internet has made it possible to share any image or video with millions of people in seconds. Alongside its many benefits, this has led to a flood of obscene and sexually explicit material, much of it shared without the consent of the people shown, and some of it involving children. Indian law has several layers of protection against this. Knowing them helps citizens stay on the right side of the law and helps victims get justice.</p>',
        '<h3>Freedom of speech and its limits</h3>',
        '<p>Article 19(1)(a) of the Constitution protects freedom of speech and expression, including artistic and literary expression. Article 19(2), however, allows the State to impose reasonable restrictions in the interests of, among other things, <strong>decency or morality</strong>. Obscenity laws sit within this space. They must be applied carefully so that genuine art, literature, education and journalism are not punished.</p>',
        '<h3>What counts as “obscene”?</h3>',
        '<p>For decades Indian courts used the old English “Hicklin test”, which asked whether material tended to deprave and corrupt people whose minds are open to such influences. The Supreme Court applied it in <em>Ranjit D. Udeshi v. State of Maharashtra</em> (1964). In <em>Aveek Sarkar v. State of West Bengal</em> (2014), the Court moved to the <strong>“contemporary community standards” test</strong>: material must be judged as a whole, in its context, by the standards of an ordinary reasonable person today. Nudity or sexual content alone does not make something obscene; the question is whether, taken as a whole, it is lascivious or appeals to prurient interest.</p>',
        '<h3>The main laws</h3>',
        '<ul><li><strong>Bharatiya Nyaya Sanhita, 2023 (BNS):</strong> Section 294 punishes selling, distributing, publicly exhibiting or circulating obscene material, expressly including material in electronic form. Section 295 deals with selling or showing such material to a child, and Section 296 with obscene acts and songs in public places. These replace Sections 292 to 294 of the old Indian Penal Code.</li><li><strong>Information Technology Act, 2000, Section 67:</strong> publishing or transmitting obscene material electronically is punishable with up to three years’ imprisonment and a fine of up to ₹5 lakh on first conviction, and up to five years and ₹10 lakh on a later conviction.</li><li><strong>Section 67A:</strong> material containing sexually explicit acts attracts up to five years and a fine of up to ₹10 lakh, rising to seven years on a later conviction.</li><li><strong>Section 67B:</strong> creating, collecting, browsing, downloading, sharing or promoting child sexual abuse material carries the same heavy penalties. The <strong>POCSO Act, 2012</strong> adds further serious offences for using children for pornographic purposes.</li><li><strong>Section 66E:</strong> capturing or sharing images of a person’s private parts without consent is a violation of privacy, punishable with up to three years’ imprisonment or a fine of up to ₹2 lakh, or both.</li><li><strong>Indecent Representation of Women (Prohibition) Act, 1986:</strong> prohibits indecent depiction of women in advertisements, publications and other material.</li></ul>',
        '<h3>Responsibilities of online platforms</h3>',
        '<p>Under the <strong>Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021</strong>, social media platforms and other intermediaries must act on complaints. Where a complaint is about content that shows a person’s private area, shows them in a sexual act, or is an impersonation such as a morphed image, the platform must remove or disable access to it within 24 hours. Platforms that fail to follow these rules risk losing their legal protection for user content.</p>',
        '<h3>If you are a victim: what to do</h3>',
        '<ol><li><strong>Do not delete anything.</strong> Take screenshots that show the content, the profile or URL, and the date and time.</li><li><strong>Report it to the platform</strong> using its reporting or grievance tools, and keep a copy of your complaint.</li><li><strong>File a complaint</strong> on the National Cyber Crime Reporting Portal (cybercrime.gov.in) or call the helpline <strong>1930</strong>. You can also go to your nearest police station or cyber cell and ask them to register an FIR.</li><li><strong>Talk to someone you trust</strong>, and get legal advice about both criminal action and civil remedies such as an injunction or damages.</li></ol>',
        '<p>Remember that the shame belongs to the person who shared the content, not to you. The law is on your side.</p>',
        '<h3>A shared responsibility</h3>',
        '<p>Laws alone cannot clean up the internet. Parents should talk to children about online safety, schools should teach digital citizenship, and every user should refuse to forward obscene or non-consensual content; forwarding can itself be an offence.</p>',
        '<p>If you need help understanding your rights or the steps to take after an online offence, you can <a href="#legal-advice">submit a confidential query to our advocates</a>.</p>'
      ]
    }
  ];

  /* ---------- Styles for cards, reader and publish section ---------- */
  var css = [
    '.article{cursor:pointer}',
    '.article-cat{font-size:.72rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--saffron-dark)}',
    '.reader{position:fixed;inset:0;z-index:200;background:var(--cream);overflow-y:auto;display:none}',
    '.reader.open{display:block}',
    'body.reading{overflow:hidden}',
    '.reader-bar{position:sticky;top:0;z-index:2;background:rgba(251,247,240,.95);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}',
    '.reader-bar .wrap{display:flex;align-items:center;justify-content:space-between;height:64px}',
    '.reader-back{background:none;border:0;font:inherit;font-weight:600;color:var(--ink);cursor:pointer;display:flex;align-items:center;gap:8px;font-size:.95rem}',
    '.reader-back:hover{color:var(--saffron-dark)}',
    '.reader-share{background:none;border:1px solid var(--line);border-radius:999px;padding:8px 16px;font:inherit;font-size:.85rem;cursor:pointer;color:var(--ink-soft)}',
    '.reader-share:hover{border-color:var(--gold);color:var(--ink)}',
    '.reader-article{max-width:760px;margin:0 auto;padding:48px 24px 40px}',
    '.reader-article h1{font-size:clamp(2.1rem,5vw,3.2rem);margin:10px 0 18px}',
    '.reader-meta{color:var(--ink-soft);font-size:.92rem;padding-bottom:26px;border-bottom:1px solid var(--line);margin-bottom:30px}',
    '.reader-meta strong{color:var(--ink)}',
    '.reader-hero{border-radius:var(--radius);overflow:hidden;aspect-ratio:16/8;margin-bottom:36px}',
    '.reader-hero img{width:100%;height:100%;object-fit:cover}',
    '.reader-body{font-size:1.08rem;line-height:1.8;color:#24304a}',
    '.reader-body p{margin-bottom:20px}',
    '.reader-body h3{font-size:1.65rem;margin:38px 0 14px;color:var(--ink)}',
    '.reader-body ul,.reader-body ol{margin:0 0 22px 22px}',
    '.reader-body li{margin-bottom:10px;padding-left:4px}',
    '.reader-body a{color:var(--saffron-dark);font-weight:600}',
    '.reader-note{margin-top:36px;padding:18px 22px;background:var(--sand);border-left:4px solid var(--gold);border-radius:8px;font-size:.88rem;color:var(--ink-soft)}',
    '.reader-cta{margin-top:34px;background:var(--ink);color:#fff;border-radius:var(--radius);padding:30px;display:flex;flex-wrap:wrap;gap:18px;align-items:center;justify-content:space-between}',
    '.reader-cta h4{font-family:var(--serif);font-size:1.5rem}',
    '.reader-cta p{opacity:.75;font-size:.93rem}',
    '.reader-more{max-width:1180px;margin:0 auto;padding:10px 24px 80px}',
    '.reader-more h3{font-size:1.6rem;margin-bottom:22px}',
    '.reader-more .articles-grid{grid-template-columns:repeat(2,1fr)}',
    '.publish{background:var(--sand)}',
    '.publish-grid{display:grid;grid-template-columns:1fr 1.25fr;gap:56px;align-items:start}',
    '.publish-info h2{font-size:clamp(2rem,4vw,2.8rem);margin-bottom:18px}',
    '.publish-info > p{color:var(--ink-soft);margin-bottom:26px}',
    '.guides{list-style:none;display:grid;gap:14px;margin-bottom:28px}',
    '.guides li{display:grid;grid-template-columns:28px 1fr;gap:12px;color:var(--ink-soft);font-size:.97rem}',
    '.guides li::before{content:"\\2713";width:28px;height:28px;border-radius:50%;background:var(--ink);color:var(--gold);display:grid;place-items:center;font-size:.8rem;font-weight:700}',
    '.publish .form-card{border-top-color:var(--ink)}',
    '.publish textarea#p-body{min-height:220px}',
    '.field small{font-size:.78rem;color:var(--ink-soft)}',
    '@media (max-width:960px){.publish-grid{grid-template-columns:1fr}}',
    '@media (max-width:720px){.reader-more .articles-grid{grid-template-columns:1fr}.reader-cta{padding:24px}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- Helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function words(a) { return a.body.join(' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length; }
  function readTime(a) { return Math.max(1, Math.round(words(a) / 200)) + ' min read'; }
  function card(a) {
    return '<a class="article" href="#article/' + a.slug + '">' +
      '<div class="article-img"><img src="' + a.image.replace('w=1200', 'w=700') + '" alt="" loading="lazy"></div>' +
      '<div class="article-body"><span class="article-cat">' + esc(a.category) + '</span>' +
      '<h3>' + esc(a.title) + '</h3><p>' + esc(a.excerpt) + '</p>' +
      '<div class="article-meta"><strong>' + esc(a.author) + '</strong> · ' + esc(a.date) + ' · ' + readTime(a) + '</div></div></a>';
  }

  /* ---------- Article cards on the home page ---------- */
  var grid = document.getElementById('articlesGrid');
  if (grid) grid.innerHTML = ARTICLES.map(card).join('');

  /* ---------- Reader ---------- */
  var reader = document.createElement('div');
  reader.className = 'reader'; reader.setAttribute('role', 'dialog'); reader.setAttribute('aria-modal', 'true');
  document.body.appendChild(reader);
  var lastScroll = 0;

  function openArticle(slug) {
    var a = ARTICLES.filter(function (x) { return x.slug === slug; })[0];
    if (!a) return closeArticle();
    if (!reader.classList.contains('open')) lastScroll = window.scrollY;
    var others = ARTICLES.filter(function (x) { return x.slug !== slug; }).slice(0, 2);
    reader.innerHTML =
      '<div class="reader-bar"><div class="wrap">' +
        '<button class="reader-back" data-close>&larr; Back to all articles</button>' +
        '<button class="reader-share" data-share>Copy link</button>' +
      '</div></div>' +
      '<article class="reader-article">' +
        '<span class="eyebrow">' + esc(a.category) + '</span>' +
        '<h1>' + esc(a.title) + '</h1>' +
        '<div class="reader-meta">By <strong>' + esc(a.author) + '</strong> · ' + esc(a.date) + ' · ' + readTime(a) + '</div>' +
        '<div class="reader-hero"><img src="' + a.image + '" alt=""></div>' +
        '<div class="reader-body">' + a.body.join('') + '</div>' +
        '<div class="reader-note">This article is for general information and awareness only. It is not legal advice. The law may change and every case depends on its own facts, so please consult an advocate about your situation.</div>' +
        '<div class="reader-cta"><div><h4>Need help with a legal problem?</h4><p>Send your question to our advocates and get guidance by email.</p></div>' +
          '<a href="#legal-advice" class="btn btn-primary">Ask for Online Advice &rarr;</a></div>' +
      '</article>' +
      (others.length ? '<div class="reader-more"><h3>More articles</h3><div class="articles-grid">' + others.map(card).join('') + '</div></div>' : '');
    reader.classList.add('open'); document.body.classList.add('reading');
    reader.scrollTop = 0;
    document.title = a.title + ' | PSSF India';
  }
  function closeArticle() {
    if (!reader.classList.contains('open')) return;
    reader.classList.remove('open'); document.body.classList.remove('reading');
    document.title = 'Prem Swarup Sharma Foundation Trust | PSSF India';
  }
  function route() {
    var h = location.hash;
    if (h.indexOf('#article/') === 0) { openArticle(h.slice(9)); return; }
    var wasOpen = reader.classList.contains('open');
    closeArticle();
    if (wasOpen) {
      var target = h && h.length > 1 ? document.getElementById(h.slice(1)) : null;
      if (target) target.scrollIntoView(); else window.scrollTo(0, lastScroll);
    }
  }
  reader.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) { location.hash = 'articles'; }
    var sh = e.target.closest('[data-share]');
    if (sh) {
      var url = location.href;
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { sh.textContent = 'Link copied'; }, function () { window.prompt('Copy this link:', url); });
      setTimeout(function () { sh.textContent = 'Copy link'; }, 2000);
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && reader.classList.contains('open')) location.hash = 'articles'; });
  window.addEventListener('hashchange', route);
  route();

  /* ---------- Publish an Article section ---------- */
  var pub = document.getElementById('publish');
  if (pub) {
    pub.innerHTML =
      '<div class="wrap publish-grid">' +
        '<div class="publish-info">' +
          '<span class="eyebrow">Publish With Us</span>' +
          '<h2>Publish your article</h2>' +
          '<p>Are you an advocate, law student, researcher or social worker? Share your knowledge with our readers. We publish articles that help ordinary people understand the law and their rights.</p>' +
          '<ul class="guides">' +
            '<li>Original and unpublished work, written by you.</li>' +
            '<li>Clear, simple language: 800 to 3,000 words is ideal.</li>' +
            '<li>Topics on law, rights, social justice, education or welfare.</li>' +
            '<li>Cite statutes and judgments correctly; add references at the end.</li>' +
            '<li>Include a short bio (2 to 3 lines) and your designation.</li>' +
          '</ul>' +
          '<p style="font-size:.93rem">Our editorial team reviews every submission and will contact you by email. Published articles carry your name and credentials.</p>' +
        '</div>' +
        '<div class="form-card">' +
          '<h3>Submit Your Article</h3>' +
          '<p>Fields marked <span style="color:#b3261e">*</span> are required.</p>' +
          '<form id="publishForm" novalidate>' +
            '<input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off">' +
            '<div class="form-row">' +
              '<div class="field"><label for="p-name">Author name <span class="req">*</span></label><input id="p-name" name="Author" required></div>' +
              '<div class="field"><label for="p-email">Email <span class="req">*</span></label><input id="p-email" name="email" type="email" required></div>' +
            '</div>' +
            '<div class="form-row">' +
              '<div class="field"><label for="p-desig">Designation / Institution <span class="req">*</span></label><input id="p-desig" name="Designation" required placeholder="e.g. Advocate, Delhi High Court"></div>' +
              '<div class="field"><label for="p-phone">Phone</label><input id="p-phone" name="Phone" type="tel" placeholder="+91"></div>' +
            '</div>' +
            '<div class="field"><label for="p-title">Article title <span class="req">*</span></label><input id="p-title" name="Article Title" required></div>' +
            '<div class="field"><label for="p-cat">Category <span class="req">*</span></label><select id="p-cat" name="Category" required>' +
              '<option value="">Select a category</option><option>Women &amp; Law</option><option>Family Law</option><option>Criminal Law</option><option>Cyber Law</option><option>Constitutional Law</option><option>Property Law</option><option>Labour &amp; Employment</option><option>Social Welfare</option><option>Other</option>' +
            '</select></div>' +
            '<div class="field"><label for="p-summary">Short summary <span class="req">*</span></label><textarea id="p-summary" name="Summary" required style="min-height:90px" placeholder="2 to 3 sentences describing your article"></textarea></div>' +
            '<div class="field"><label for="p-body">Full article</label><textarea id="p-body" name="Article Text" placeholder="Paste the full text of your article here"></textarea></div>' +
            '<div class="field"><label for="p-link">Or link to your document</label><input id="p-link" name="Document Link" type="url" placeholder="https://docs.google.com/..."><small>If you share a Google Docs or Drive link, set it to “Anyone with the link can view”.</small></div>' +
            '<div class="field"><label for="p-bio">Short author bio</label><textarea id="p-bio" name="Author Bio" style="min-height:80px"></textarea></div>' +
            '<label class="check"><input type="checkbox" id="p-consent" required> I confirm this is my original work and I allow PSSF India to edit and publish it with credit to me.</label>' +
            '<button type="submit" class="btn" id="p-submit">Submit Article &rarr;</button>' +
            '<div class="form-status" id="p-status" role="status"></div>' +
          '</form>' +
        '</div>' +
      '</div>';

    var form = document.getElementById('publishForm');
    var status = document.getElementById('p-status');
    var btn = document.getElementById('p-submit');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'form-status';
      var body = document.getElementById('p-body').value.trim();
      var link = document.getElementById('p-link').value.trim();
      if (!form.checkValidity() || (!body && !link)) {
        status.textContent = !body && !link && form.checkValidity()
          ? 'Please paste your article or share a link to your document.'
          : 'Please fill in all required fields, enter a valid email and tick the confirmation box.';
        status.className = 'form-status err';
        form.reportValidity();
        return;
      }
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      data._subject = 'Article Submission: ' + (data['Article Title'] || '');
      data._replyto = data.email;
      data._template = 'table';
      btn.disabled = true; btn.textContent = 'Sending…';
      fetch('https://formsubmit.co/ajax/' + EMAIL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
        body: JSON.stringify(data)
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (out) {
          if (!res.ok || out.success === 'false' || out.success === false) throw new Error('Send failed');
          form.reset();
          status.textContent = 'Thank you! Your article has been submitted. Our editorial team will contact you by email.';
          status.className = 'form-status ok';
        });
      }).catch(function () {
        status.innerHTML = 'We could not send your article automatically. Please email it to <a href="mailto:' + EMAIL + '?subject=' + encodeURIComponent(data._subject) + '">' + EMAIL + '</a>.';
        status.className = 'form-status err';
      }).then(function () { btn.disabled = false; btn.textContent = 'Submit Article →'; });
    });
  }
})();
