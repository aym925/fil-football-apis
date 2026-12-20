/* ==========================================================================
   FIL — قاعدة بيانات الواجهات
   المصدر: مستودع public-apis (قُرِئ في 2026-12-20) + توثيق كل مزوّد.
   auth: "none" = بلا مفتاح إطلاقًا | "free" = يحتاج تسجيل ومفتاح مجاني
   cors: هل يسمح المتصفح بالطلب المباشر (حسب المستودع)
   trust: "repo" = مُدرَج في المستودع | "docs" = من توثيق المزوّد
   ========================================================================== */

const CATS = [
  { id: "matches",  ar: "مباريات ونتائج", en: "Matches & results" },
  { id: "standings",ar: "ترتيب ودوريات",  en: "Standings & leagues" },
  { id: "live",     ar: "بث مباشر",        en: "Live scores" },
  { id: "stats",    ar: "إحصاءات ومتقدّم", en: "Stats & advanced" },
  { id: "odds",     ar: "احتمالات وأسعار", en: "Odds & models" },
  { id: "media",    ar: "ملخصات ووسائط",   en: "Highlights & media" },
  { id: "news",     ar: "أخبار",           en: "News" },
  { id: "datasets", ar: "بيانات مفتوحة",   en: "Open datasets" }
];

const APIS = [
  {
    id: "openligadb", name: "OpenLigaDB", auth: "none", https: true, cors: true,
    url: "https://www.openligadb.de", docs: "https://www.openligadb.de/api",
    cats: ["matches", "standings"],
    desc: { ar: "نتائج وجداول دوريات ألمانية (بوندسليغا، الدرجة الثانية، كأس ألمانيا) بصيغة JSON مباشرة بلا تسجيل. أفضل نقطة بداية لبناء نموذج أولي لأنه لا يحتاج أي إعداد.", en: "German league results and tables (Bundesliga, 2. Bundesliga, DFB-Pokal) as plain JSON with no signup. The fastest starting point for a prototype because it needs no setup at all." },
    coverage: { ar: "بوندسليغا · 2. بوندسليغا · كأس ألمانيا · دوريات إقليمية", en: "Bundesliga · 2. Bundesliga · DFB-Pokal · regional leagues" },
    limit: { ar: "غير معلن — استخدمه بلطف", en: "Not published — be polite" },
    sample: "https://api.openligadb.de/getmatchdata/bl1/2025/2026",
    note: { ar: "البيانات مجتمعية، قد تتأخر دقائق بعد صافرة النهاية.", en: "Community-maintained data; can lag a few minutes after the final whistle." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "scorebat", name: "ScoreBat", auth: "none", https: true, cors: true,
    url: "https://www.scorebat.com/video-api/", docs: "https://www.scorebat.com/video-api/",
    cats: ["media", "news"],
    desc: { ar: "أكواد تضمين لأهداف وملخصات الدوريات الكبرى (البريميرليغ، البوندسليغا، الدوري الإيطالي وغيرها) مع شعارات الفرق. تُدرج الفيديو داخل موقعك دون رفع أي ملف.", en: "Embed codes for goals and highlights from the big leagues (Premier League, Bundesliga, Serie A and more) plus team badges. You place the video in your page without hosting a file." },
    coverage: { ar: "دوريات أوروبية كبرى + كؤوس", en: "Major European leagues + cups" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "https://www.scorebat.com/video-api/v3/",
    note: { ar: "الاستخدام التجاري يحتاج مراجعة شروطهم؛ للاستخدام الشخصي حر.", en: "Commercial use needs a terms review; personal use is open." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "football-standings", name: "Football Standings", auth: "none", https: true, cors: true,
    url: "https://github.com/azharimm/football-standings-api", docs: "https://github.com/azharimm/football-standings-api",
    cats: ["standings"],
    desc: { ar: "ترتيب الدوريات (البريميرليغ، الليغا، السيري آ، والبوندسليغا) مبني على بيانات ESPN، مع شعارات الفرق وتاريخ كل موسم. مستضاف على Vercel ومفتوح المصدر.", en: "League tables (Premier League, La Liga, Serie A, Bundesliga) built on ESPN data, with club badges and full season history. Hosted on Vercel, open source." },
    coverage: { ar: "أكثر من 20 دوريًا", en: "20+ leagues" },
    limit: { ar: "غير معلن — نسخة مجانية مشتركة", en: "Not published — shared free instance" },
    sample: "https://api-football-standings.azharimm.dev/leagues/eng.1/standings?season=2024",
    note: { ar: "خدمة مجتمعية: قد تتعطّل. ضع مسارًا بديلًا في كودك.", en: "Community service: it can go down. Keep a fallback path in your code." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "sportscore", name: "SportScore", auth: "none", https: true, cors: true,
    url: "https://sportscore.com/developers/", docs: "https://sportscore.com/developers/",
    cats: ["live", "matches", "standings", "stats"],
    desc: { ar: "نتائج مباشرة ومباريات وترتيب وإحصاءات لأربع رياضات بينها كرة القدم — كل ذلك بمفتاح عام مضمّن في الرابط، بلا تسجيل.", en: "Live scores, fixtures, standings and stats across four sports including football — with a public key embedded in the URL, no signup." },
    coverage: { ar: "كرة القدم · السلة · التنس · الكريكيت", en: "Football · basketball · tennis · cricket" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "https://sportscore.com/api/widget/matches/?sport=football&limit=5",
    note: { ar: "الأشمل بين الخيارات المجانية: نتائج + ترتيب + إحصاءات في واجهة واحدة.", en: "The broadest free option: scores, tables and stats behind one endpoint." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "qiuxiaoce", name: "QiuXiaoCe Football", auth: "none", https: true, cors: false,
    url: "https://www.qiuxiaoce.com/data-docs/", docs: "https://www.qiuxiaoce.com/data-docs/",
    cats: ["stats", "matches", "standings"],
    desc: { ar: "بيانات فرق ودوريات وترتيب وهدافين مع مؤشرات تحليل مباريات، بلا مفتاح. التوثيق بالصينية والإنجليزية.", en: "Teams, leagues, standings and top scorers with match-intelligence indicators, no key required. Docs in Chinese and English." },
    coverage: { ar: "الدوريات الأوروبية والصينية", en: "European and Chinese leagues" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "https://www.qiuxiaoce.com/",
    note: { ar: "CORS غير مؤكّد: استدعِه من سيرفرك لا من المتصفح.", en: "CORS unconfirmed: call it from your server, not the browser." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "asianscore", name: "AsianScore", auth: "none", https: true, cors: true,
    url: "https://github.com/AIYIXIU/asianscore-xg-ledger-dataset", docs: "https://github.com/AIYIXIU/asianscore-xg-ledger-dataset",
    cats: ["odds", "datasets", "stats"],
    desc: { ar: "احتمالات فوز قبل المباراة لكرة القدم ودوري السلة، مُقفلة بتجزئة SHA-256 قبل الانطلاق ومُقيَّمة بنتيجة Brier. مفيدة لبناء سجل تحقق من دقة نموذجك.", en: "Pre-match win probabilities for football and basketball, locked with SHA-256 hashes before kickoff and graded with Brier scores. Useful for auditing your own model's accuracy." },
    coverage: { ar: "كرة القدم + الدوري الأمريكي للسلة", en: "Football + NBA" },
    limit: { ar: "ملفات ثابتة على GitHub", en: "Static files on GitHub" },
    sample: "https://github.com/AIYIXIU/asianscore-xg-ledger-dataset",
    note: { ar: "ليست API حيّة بل مجموعة ملفات — نزّلها دوريًا.", en: "Not a live API but a dataset — pull it on a schedule." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "betbetter", name: "Bet Better", auth: "none", https: true, cors: true,
    url: "https://betbetter.world/api/", docs: "https://betbetter.world/api/",
    cats: ["odds"],
    desc: { ar: "احتمالات فوز وأسعار عادلة من نموذج إحصائي لثلاثة عشر دوريًا، بلا تسجيل. يعطيك رقمًا واحدًا نظيفًا بدل جدول أسعار مركّب.", en: "Model win probabilities and fair odds across thirteen leagues, no signup. One clean number instead of a compound odds table." },
    coverage: { ar: "13 دوريًا", en: "13 leagues" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "https://betbetter.world/api/",
    note: { ar: "تقديرات نموذج لا أسعار سوق — لا تُقارن بأسعار المراهنات مباشرة.", en: "Model estimates, not market prices — don't compare them to bookmaker odds directly." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "moviodds", name: "MoviOdds", auth: "none", https: true, cors: true,
    url: "https://moviodds.com/doc", docs: "https://moviodds.com/doc",
    cats: ["odds", "live"],
    desc: { ar: "أسعار bet365 لكرة القدم، كل الأسواق، قبل المباراة وأثناءها، عبر REST و WebSocket. أوسع تغطية أسواق مجانية وجدناها.", en: "bet365 football odds, every market, pre-match and in-play, over REST and WebSocket. The widest free market coverage in this catalogue." },
    coverage: { ar: "دوريات عالمية", en: "Global leagues" },
    limit: { ar: "غير معلن — حدود اتصال على WebSocket", en: "Not published — connection caps on WebSocket" },
    sample: "https://moviodds.com/doc",
    note: { ar: "استخدمه لأغراض بحثية؛ إعادة النشر قد تخالف الشروط.", en: "Use for research; redistribution may breach their terms." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "fanlinewire", name: "FanLine Wire", auth: "none", https: true, cors: true,
    url: "https://fanlinewire.com/docs", docs: "https://fanlinewire.com/docs",
    cats: ["odds", "live"],
    desc: { ar: "أسعار FanDuel المباشرة وقبل المباراة، مع لقطة عامة بلا مفتاح. مفيد لمقارنة اتجاه السعر لحظة بلحظة.", en: "FanDuel live and pre-match odds with a keyless public snapshot. Handy for watching price movement moment to moment." },
    coverage: { ar: "رياضات أمريكية + كرة القدم", en: "US sports + football" },
    limit: { ar: "لقطة عامة محدودة، الطبقة الكاملة بمفتاح", en: "Limited public snapshot; full tier needs a key" },
    sample: "https://fanlinewire.com/docs",
    note: { ar: "اللقطة العامة للاستكشاف فقط — تحقّق من الحدود قبل الإنتاج.", en: "The public snapshot is for exploration — check limits before production." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "auodds", name: "AU Odds", auth: "none", https: true, cors: false,
    url: "https://lucasfox.dev/odds/docs/", docs: "https://lucasfox.dev/odds/docs/",
    cats: ["odds"],
    desc: { ar: "أسعار موقوتة من أحد عشر وكيل مراهنات أسترالي، مع تاريخ تغيّر الخط وإجماع منزوع الهامش. مشروع فردي صغير وتوثيقه صريح.", en: "Timestamped odds from eleven Australian bookmakers, with line history and a de-vigged consensus. A small solo project with unusually honest docs." },
    coverage: { ar: "11 وكيلًا أستراليًا", en: "11 Australian bookmakers" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "https://lucasfox.dev/odds/docs/",
    note: { ar: "CORS مغلق: استدعِه من الخادم.", en: "CORS closed: call it from a server." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "oddsmagnet", name: "Oddsmagnet", auth: "none", https: true, cors: true,
    url: "https://data.oddsmagnet.com", docs: "https://data.oddsmagnet.com",
    cats: ["odds", "datasets"],
    desc: { ar: "تاريخ أسعار من وكلاء بريطانيين متعددين. قيمته في العمق الزمني لا اللحظة: حركة الخط عبر الأسابيع.", en: "Price history from multiple UK bookmakers. Its value is depth over time rather than the instant: line movement across weeks." },
    coverage: { ar: "دوريات بريطانية", en: "UK leagues" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "https://data.oddsmagnet.com",
    note: { ar: "مثالي لتدريب نموذج على سلوك السوق.", en: "Ideal for training a model on market behaviour." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "oddsbench", name: "OddsBench", auth: "none", https: true, cors: true,
    url: "https://oddsbench.xyz/api/", docs: "https://oddsbench.xyz/api/",
    cats: ["odds", "datasets"],
    desc: { ar: "قياس شهري مستقل لزمن استجابة واجهات الأسعار، مع بيانات JSON و CSV مجانية. يساعدك تختار مزوّدًا بالرقم لا بالإعلان.", en: "An independent monthly latency benchmark of odds APIs, with free JSON and CSV data. Choose a provider by measurement, not marketing." },
    coverage: { ar: "مزوّدو أسعار", en: "Odds providers" },
    limit: { ar: "ملفات مجانية", en: "Free files" },
    sample: "https://oddsbench.xyz/api/",
    note: { ar: "استخدمه قبل الاشتراك في أي مزوّد مدفوع.", en: "Use it before paying any provider." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "deepchamp", name: "DeepChamp for Agents", auth: "none", https: true, cors: true,
    url: "https://deepchampai.com/docs/agents", docs: "https://deepchampai.com/docs/agents",
    cats: ["stats", "odds"],
    desc: { ar: "سياق بحث جاهز للوكلاء: قائمة مباريات اليوم وتحليل موجز لكل مواجهة، عبر REST و MCP، بلا مفتاح. مصمّم ليُغذّي نموذجًا لغويًا لا واجهة بشرية.", en: "Ready research context for agents: today's slate and a short brief per matchup, over REST and MCP, keyless. Designed to feed a language model rather than a human UI." },
    coverage: { ar: "رياضات أمريكية + كرة القدم", en: "US sports + football" },
    limit: { ar: "طبقة مجانية للبحث", en: "Free research tier" },
    sample: "https://deepchampai.com/docs/agents",
    note: { ar: "الاستخدام بحثي فقط بحسب توثيقهم.", en: "Research-only per their docs." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "touchlinewire", name: "Touchline Wire", auth: "none", https: true, cors: true,
    url: "https://touchlinewire.com/docs", docs: "https://touchlinewire.com/docs",
    cats: ["stats", "matches"],
    desc: { ar: "تشكيلات البريميرليغ المتوقّعة، الخطط، الإصابات، والترتيب — بلا مفتاح. أقرب شيء لـ«أخبار الفريق» بشكل مُهيكل.", en: "Predicted Premier League lineups, tactics, injuries and the table — keyless. The closest thing to structured team news." },
    coverage: { ar: "البريميرليغ فقط", en: "Premier League only" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "https://touchlinewire.com/docs",
    note: { ar: "دوري واحد، لكن العمق في التشكيلات يستحق.", en: "One league, but the lineup depth is worth it." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "koreanstandings", name: "Korean League Standings", auth: "none", https: true, cors: true,
    url: "https://thesportswave.net/developers", docs: "https://thesportswave.net/developers",
    cats: ["standings"],
    desc: { ar: "ترتيب دوري K League الكوري لكرة القدم، مع دوري البيسبول والسلة والكرة الطائرة في نفس الواجهة.", en: "K League football standings, alongside Korean baseball, basketball and volleyball tables on the same endpoint." },
    coverage: { ar: "K League + دوريات كورية أخرى", en: "K League + other Korean leagues" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "https://thesportswave.net/developers",
    note: { ar: "الخيار الأول إن كنت تبني لجمهور آسيوي.", en: "First choice if you build for an Asian audience." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "openfootball", name: "OpenFootball", auth: "none", https: true, cors: true,
    url: "https://github.com/openfootball", docs: "https://github.com/openfootball",
    cats: ["datasets", "matches"],
    desc: { ar: "مجموعات بيانات نصية مفتوحة لكل الدوريات الكبرى (تنسيق بسيط يشبه CSV/YAML) داخل GitHub. تنزيل مباشر بلا أي طبقة API — أسرع من أي واجهة للبيانات التاريخية.", en: "Open plain-text datasets for the major leagues (a simple CSV/YAML-like format) inside GitHub. Direct download with no API layer — faster than any endpoint for historical data." },
    coverage: { ar: "دوريات أوروبية وعالمية", en: "European and world leagues" },
    limit: { ar: "حدود GitHub", en: "GitHub rate limits" },
    sample: "https://github.com/openfootball/football.json",
    note: { ar: "حدّثها بـ git pull دوريًا بدل الطلبات المتكرّرة.", en: "Refresh with a scheduled git pull instead of repeated requests." },
    trust: "docs", src: "GitHub"
  },
  {
    id: "statsbomb", name: "StatsBomb Open Data", auth: "none", https: true, cors: true,
    url: "https://github.com/statsbomb/open-data", docs: "https://github.com/statsbomb/open-data",
    cats: ["datasets", "stats"],
    desc: { ar: "بيانات أحداث كاملة على مستوى الحدث (تمريرات، تسديدات، ضغط) لمباريات مختارة، بصيغة JSON. المرجع الذهبي لمن يبني مؤشرات xG و xT.", en: "Full event-level data (passes, shots, pressures) for selected matches as JSON. The reference set for anyone building xG and xT metrics." },
    coverage: { ar: "مباريات مختارة من دوريات وكؤوس", en: "Selected matches across leagues and cups" },
    limit: { ar: "مستودع GitHub", en: "GitHub repository" },
    sample: "https://github.com/statsbomb/open-data",
    note: { ar: "ثقيل الحجم: نزّل ملفات الموسم الذي تحتاجه فقط.", en: "Heavy: download only the season you need." },
    trust: "docs", src: "GitHub"
  },
  {
    id: "footballdatacouk", name: "Football-Data.co.uk", auth: "none", https: true, cors: false,
    url: "https://www.football-data.co.uk/data.php", docs: "https://www.football-data.co.uk/data.php",
    cats: ["datasets", "odds", "matches"],
    desc: { ar: "ملفات CSV لأكثر من عشرين موسمًا: النتائج مع أسعار عشرات الوكلاء. الحجر الأساس لأي بحث في تسعير المباريات.", en: "CSV files spanning more than twenty seasons: results with odds from dozens of bookmakers. The bedrock of match-pricing research." },
    coverage: { ar: "الدوريات الأوروبية الكبرى", en: "Major European leagues" },
    limit: { ar: "ملفات ثابتة", en: "Static files" },
    sample: "https://www.football-data.co.uk/mmz4281/2425/E0.csv",
    note: { ar: "صيغة ثابتة منذ سنوات — كودك لن ينكسر.", en: "A format unchanged for years — your code won't break." },
    trust: "docs", src: "football-data.co.uk"
  },
  {
    id: "noozra", name: "Noozra", auth: "none", https: true, cors: true,
    url: "https://noozra.com/api", docs: "https://noozra.com/api",
    cats: ["news"],
    desc: { ar: "عناوين من أكثر من مئتي مصدر RSS منسّقة في JSON، بلا مفتاح. تُصفّي بالمصدر أو التصنيف لتجمع أخبار كرة القدم من الصحافة نفسها.", en: "Headlines from 200+ curated RSS sources shaped into JSON, keyless. Filter by source or category to gather football news from the press itself." },
    coverage: { ar: "200+ مصدر إخباري", en: "200+ news sources" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "https://noozra.com/api",
    note: { ar: "الأخبار تأتي كعناوين وروابط — لا نصوص كاملة.", en: "You get headlines and links — not full article text." },
    trust: "repo", src: "News"
  },
  {
    id: "suredbits", name: "SuredBits", auth: "none", https: false, cors: false,
    url: "https://suredbits.com/api/", docs: "https://suredbits.com/api/",
    cats: ["matches", "stats"],
    desc: { ar: "استعلام عن فرق ولاعبين ومباريات ونتائج وإحصاءات عبر HTTP فقط. قديم الطراز لكنه يعمل.", en: "Query teams, players, games, scores and stats over plain HTTP. Old-fashioned but it works." },
    coverage: { ar: "رياضات أمريكية بشكل أساسي", en: "Mainly US sports" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "http://api.suredbits.com/nfl/v0/teams",
    note: { ar: "بلا HTTPS — لا تستخدمه في الإنتاج أو مع بيانات حساسة.", en: "No HTTPS — avoid it in production or with sensitive data." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "squiggle", name: "Squiggle", auth: "none", https: true, cors: true,
    url: "https://api.squiggle.com.au", docs: "https://api.squiggle.com.au",
    cats: ["matches", "standings", "odds"],
    desc: { ar: "مباريات ونتائج وتوقعات دوري كرة القدم الأسترالي (AFL — قواعد أسترالية، ليست كرة القدم العالمية). مدرج هنا للاكتمال.", en: "AFL fixtures, results and predictions (Australian rules, not association football). Listed for completeness." },
    coverage: { ar: "AFL أستراليا", en: "Australian AFL" },
    limit: { ar: "غير معلن", en: "Not published" },
    sample: "https://api.squiggle.com.au/?q=teams",
    note: { ar: "انتبه: رياضة مختلفة — لا تخلطها مع بيانات السوكر.", en: "Careful: a different sport — don't mix it with soccer data." },
    trust: "repo", src: "Sports & Fitness"
  },

  /* ---------- تحتاج مفتاحًا مجانيًا (مسجّلة للتسجيل) ---------- */
  {
    id: "thesportsdb", name: "TheSportsDB", auth: "free", https: true, cors: true,
    url: "https://www.thesportsdb.com/api.php", docs: "https://www.thesportsdb.com/api.php",
    cats: ["matches", "standings", "media", "stats"],
    desc: { ar: "بيانات فرق ولاعبين ومباريات وشعارات وقمصان — مجتمعي وشامل. المفتاح التجريبي 123 يعمل للاستكشاف، والمدفوع 9 دولار شهريًا.", en: "Teams, players, fixtures, badges and kits — crowdsourced and broad. The test key 123 works for exploration; paid tiers start at $9/month." },
    coverage: { ar: "كل الدوريات تقريبًا + رياضات أخرى", en: "Nearly every league + other sports" },
    limit: { ar: "30 طلبًا/دقيقة على الطبقة المجانية", en: "30 req/min on the free tier" },
    sample: "https://www.thesportsdb.com/api/v1/json/123/search_all_leagues.php?s=Soccer",
    note: { ar: "أفضل مصدر مجاني لشعارات الأندية.", en: "The best free source for club badges." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "footballdataorg", name: "football-data.org", auth: "free", https: true, cors: true,
    url: "https://www.football-data.org", docs: "https://www.football-data.org/documentation/quickstart",
    cats: ["matches", "standings", "stats"],
    desc: { ar: "الواجهة التي يعتمدها كثير من المطوّرين: مباريات وترتيب وهدافون لعشر مسابقات في الطبقة المجانية، وحدود واضحة مكتوبة.", en: "The one most developers end up on: fixtures, tables and scorers for ten competitions on the free tier, with limits written plainly." },
    coverage: { ar: "10 مسابقات (البريميرليغ، الليغا، السيري آ، دوري الأبطال...)", en: "10 competitions (PL, La Liga, Serie A, Champions League…)" },
    limit: { ar: "10 طلبات/دقيقة", en: "10 requests/minute" },
    sample: "https://api.football-data.org/v4/competitions/PL/matches",
    note: { ar: "التسجيل بدقيقة، والاستجابة نظيفة جدًا.", en: "Signup takes a minute and the responses are unusually clean." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "apifootball", name: "API-FOOTBALL", auth: "free", https: true, cors: true,
    url: "https://www.api-football.com/documentation-v3", docs: "https://www.api-football.com/documentation-v3",
    cats: ["matches", "standings", "stats", "live"],
    desc: { ar: "الأوسع تغطية: أكثر من ألف دوري، تشكيلات، أحداث مباشرة، وإحصاءات لاعبين. الطبقة المجانية 100 طلب يوميًا.", en: "The widest coverage: 1,000+ leagues, lineups, live events and player stats. The free tier gives 100 requests a day." },
    coverage: { ar: "1000+ دوري", en: "1,000+ leagues" },
    limit: { ar: "100 طلب/يوم", en: "100 requests/day" },
    sample: "https://v3.football.api-sports.io/fixtures?league=39&season=2025",
    note: { ar: "حدّ يومي منخفض: خزّن الاستجابات في قاعدة بياناتك.", en: "A low daily cap: cache responses in your own database." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "sportmonks", name: "Sportmonks Football", auth: "free", https: true, cors: false,
    url: "https://docs.sportmonks.com/football/", docs: "https://docs.sportmonks.com/football/",
    cats: ["matches", "standings", "news", "stats"],
    desc: { ar: "الوحيدة في هذه القائمة التي تقدّم نقطة أخبار صريحة إلى جانب النتائج والترتيب وقنوات البث. الطبقة التجريبية محدودة.", en: "The only entry here with an explicit news endpoint alongside scores, standings and TV listings. Trial tier is limited." },
    coverage: { ar: "دوريات عالمية", en: "Global leagues" },
    limit: { ar: "طبقة تجريبية محدودة", en: "Limited trial tier" },
    sample: "https://api.sportmonks.com/v3/football/fixtures",
    note: { ar: "إن كان الخبر أولويتك، ابدأ من هنا.", en: "If news is the priority, start here." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "openfootapi", name: "OpenFoot API", auth: "free", https: true, cors: true,
    url: "https://openfootapi.com/docs", docs: "https://openfootapi.com/docs",
    cats: ["matches", "standings", "stats", "live"],
    desc: { ar: "مباريات ونتائج وترتيب وتشكيلات وأحداث مباشرة مع xG على مستوى التسديدة، عبر 75 مسابقة.", en: "Fixtures, results, standings, lineups and live events with shot-level xG across 75 competitions." },
    coverage: { ar: "75 مسابقة", en: "75 competitions" },
    limit: { ar: "طبقة مجانية", en: "Free tier" },
    sample: "https://openfootapi.com/docs",
    note: { ar: "الـ xG على مستوى التسديدة ميزة نادرة في الطبقات المجانية.", en: "Shot-level xG is rare at this price point." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "kickoffapi", name: "KickoffAPI", auth: "free", https: true, cors: true,
    url: "https://kickoffapi.com", docs: "https://kickoffapi.com",
    cats: ["live", "matches", "odds", "stats"],
    desc: { ar: "نتائج مباشرة ومباريات وأسعار ونماذج xG تنبؤية في واجهة واحدة.", en: "Live scores, fixtures, odds and predictive xG models behind one endpoint." },
    coverage: { ar: "دوريات كبرى", en: "Major leagues" },
    limit: { ar: "طبقة مجانية", en: "Free tier" },
    sample: "https://kickoffapi.com",
    note: { ar: "تحقّق من حدود الطبقة المجانية قبل الاعتماد عليها.", en: "Confirm the free-tier limits before relying on it." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "strikerapi", name: "StrikerAPI", auth: "free", https: true, cors: true,
    url: "https://strikerapi.com/docs", docs: "https://strikerapi.com/docs",
    cats: ["stats", "matches", "odds"],
    desc: { ar: "ستة عشر دوريًا بينها البريميرليغ و MLS: تشكيلات، خرائط تسديد، xG، وأسعار.", en: "Sixteen leagues including the Premier League and MLS: lineups, shot maps, xG and odds." },
    coverage: { ar: "16 دوريًا", en: "16 leagues" },
    limit: { ar: "طبقة مجانية", en: "Free tier" },
    sample: "https://strikerapi.com/docs",
    note: { ar: "خرائط التسديد تُغني عن بناء أداتك الخاصة.", en: "Shot maps save you building your own." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "playerelo", name: "PlayerElo", auth: "free", https: true, cors: false,
    url: "https://playerelo.football/api-access", docs: "https://playerelo.football/api-access",
    cats: ["stats", "odds"],
    desc: { ar: "تصنيف Elo على مستوى اللاعب مع توقّعات وتاريخ، لـ176 دوريًا. زاوية تحليلية مختلفة عن الجداول التقليدية.", en: "Player-level Elo ratings with predictions and history across 176 leagues. An analytical angle the usual tables don't give you." },
    coverage: { ar: "176 دوريًا", en: "176 leagues" },
    limit: { ar: "طبقة مجانية", en: "Free tier" },
    sample: "https://playerelo.football/api-access",
    note: { ar: "CORS مغلق: عبر الخادم.", en: "CORS closed: route through a server." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "footballcharts", name: "Football Charts", auth: "free", https: true, cors: true,
    url: "https://www.football-charts.com/developers", docs: "https://www.football-charts.com/developers",
    cats: ["standings", "odds"],
    desc: { ar: "جداول ونتائج واحتمالات نموذج مع محاكاة مونت كارلو لتوقّع الموسم، لـ93 دوريًا.", en: "Tables, results, model probabilities and Monte Carlo season projections across 93 leagues." },
    coverage: { ar: "93 دوريًا", en: "93 leagues" },
    limit: { ar: "طبقة مجانية", en: "Free tier" },
    sample: "https://www.football-charts.com/developers",
    note: { ar: "محاكاة الموسم ميزة لا تجدها مجانًا في مكان آخر.", en: "Season simulation is hard to find free elsewhere." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "sportsdataplatform", name: "Sports Data Platform", auth: "free", https: true, cors: false,
    url: "https://sportsdataplatform.me/docs", docs: "https://sportsdataplatform.me/docs",
    cats: ["datasets", "standings", "odds"],
    desc: { ar: "ترتيب تاريخي من 1938 إلى 2026، إحصاءات مباريات وأسعار إغلاق، عبر مواصفة OpenAPI 3.1 نظيفة.", en: "Historical standings from 1938 to 2026, match stats and closing odds behind a clean OpenAPI 3.1 spec." },
    coverage: { ar: "دوريات متعددة، عمق تاريخي", en: "Multiple leagues, deep history" },
    limit: { ar: "طبقة مجانية", en: "Free tier" },
    sample: "https://sportsdataplatform.me/docs",
    note: { ar: "مواصفة OpenAPI تعني توليد عميل جاهز بأمر واحد.", en: "An OpenAPI spec means a generated client in one command." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "realtimesports", name: "Realtime Sports", auth: "free", https: true, cors: true,
    url: "https://www.realtimesportsapi.com/docs", docs: "https://www.realtimesportsapi.com/docs",
    cats: ["live", "matches", "odds"],
    desc: { ar: "نتائج مباشرة ولعب نقطة بنقطة وجداول وأسعار لخمس رياضات بينها كرة القدم.", en: "Live scores, play-by-play, schedules and odds across five sports including football." },
    coverage: { ar: "NFL · NBA · MLB · NHL · NCAA · سوكر", en: "NFL · NBA · MLB · NHL · NCAA · soccer" },
    limit: { ar: "طبقة مجانية", en: "Free tier" },
    sample: "https://www.realtimesportsapi.com/docs",
    note: { ar: "لعب نقطة بنقطة مفيد لتطبيقات المتابعة الحيّة.", en: "Play-by-play suits live-following apps." },
    trust: "repo", src: "Sports & Fitness"
  },
  {
    id: "fivedollarfootball", name: "5DollarFootball", auth: "free", https: true, cors: true,
    url: "https://5dollarfootballapi.com/", docs: "https://5dollarfootballapi.com/",
    cats: ["matches", "standings", "odds"],
    desc: { ar: "مباريات ونتائج وترتيب وأسعار تاريخية مع خطوط الركنيات والبطاقات — بسعر رمزي.", en: "Fixtures, results, standings and historical odds including corner and card lines — at a token price." },
    coverage: { ar: "دوريات أوروبية", en: "European leagues" },
    limit: { ar: "حسب الخطة (رخيصة)", en: "Plan-based (cheap)" },
    sample: "https://5dollarfootballapi.com/",
    note: { ar: "خطوط الركنيات نادرة؛ مفيدة لنماذج الأسواق الفرعية.", en: "Corner lines are rare; useful for secondary-market models." },
    trust: "repo", src: "Sports & Fitness"
  }
];

window.FIL_DATA = { CATS, APIS };
