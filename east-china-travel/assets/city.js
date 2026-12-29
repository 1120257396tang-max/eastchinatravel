(function () {
  'use strict';
  // S(en, zh) -> pick one by current language
  function S(en, zh) { return { en: en, zh: zh }; }
  function pick(x) { return (window.CG && window.CG.isZh()) ? x.zh : x.en; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var CITIES = [
    {
      id: 'shanghai', img: 'assets/images/shanghai-bund.webp', region: S('Shanghai', '上海'),
      days: S('3 days', '3 天'), budget: S('¥600–900 / day', '¥600–900 / 天'),
      lede: S('China\'s biggest city and the easiest entry point to East China. Glass skyline on one side, old lanes on the other.', '中国最大的城市，也是华东最方便的入口。一边是玻璃幕墙天际线，一边是老弄堂。'),
      arrive: S('Two airports (PVG, SHA) and four high-speed rail stations. Maglev from PVG to the city in 8 minutes.', '两个机场（浦东、虹桥）与四个高铁站。浦东磁悬浮 8 分钟直达市区。'),
      stay: S('Stay near People\'s Square or Jing\'an — central, on the metro, and walkable to the Bund.', '住人民广场或静安寺一带——居中、通地铁、步行可达外滩。'),
      blocks: [
        { t: S('Getting around', '市内交通'), d: S('The metro is cheap, clean and covers everything. Scan a QR code with Alipay or WeChat to ride.', '地铁便宜干净、四通八达。用支付宝或微信扫码即可乘车。') },
        { t: S('Payments', '支付'), d: S('Card is rarely accepted for small shops. Set up Alipay / WeChat Pay with an international card before you arrive.', '小店基本不收外卡。抵达前用国际卡开通支付宝/微信支付。') },
        { t: S('Best photo time', '最佳拍照时间'), d: S('The Bund at blue hour, just after sunset, when the Pudong towers light up.', '外滩蓝调时刻——日落后天色将暗未暗时，浦东高楼亮灯。') }
      ],
      highlights: [
        { t: S('The Bund', '外滩'), d: S('The classic skyline walk, free, best at dusk.', '经典天际线步道，免费，黄昏最佳。'), intro: S("A 1.5-km riverside promenade lined with 1920s and 1930s banks, clubs and customs houses, facing the glass towers of Pudong. It is the single best orientation walk for a first arrival in Shanghai.", "沿黄浦江 1.5 公里的滨江步道，一侧是二三十年代的银行、会所与海关大楼，另一侧是浦东玻璃天际线。第一次到上海，从这里开始认路最直观。"), how: [S("Walk from Waibaidu Bridge south towards the Jin Mao tower, about 45 minutes.", "从外白渡桥往南走到金茂大厦一带，约 45 分钟。"), S("Return at blue hour, roughly 30 minutes after sunset, when the Pudong lights come on.", "日落后约 30 分钟再回来，浦东灯光亮起，就是蓝调时刻。"), S("Cross to Pudong for the classic photo back towards the historic Bund buildings.", "过江到浦东，拍外滩万国建筑群的经典机位。")], fee: S("Free", "免费"), when: S("Open 24 hours; lighting usually until 22:00", "全天开放；景观灯通常亮至 22:00"), img: 'assets/images/shanghai-bund.webp' },
        { t: S('Yu Garden', '豫园'), d: S('A Ming-era classical garden in the old city.', '老城厢里的明代古典园林。'), intro: S("A 400-year-old Ming scholar's garden packed with rockeries, koi ponds and a nine-turn bridge, right beside the old city bazaar. Small but dense — allow 60 to 90 minutes.", "老城厢旁一座 400 多年的明代私家园林，假山、锦鲤池与九曲桥一步一景。园子不大但很密，留 60–90 分钟足够。"), how: [S("Use the north gate on Fuyou Road; the south gate by the Nine-Zigzag Bridge is mainly an exit.", "走福佑路北门进；九曲桥旁的南门主要作出口。"), S("Come at opening time or after 15:00 to avoid tour groups.", "一开门或 15:00 之后来，避开旅行团。"), S("Combine it with the free Nine-Zigzag Bridge and the surrounding old bazaar.", "连同免费的九曲桥和周边老城厢市集一起逛。")], fee: S("¥40 peak (Apr–Jun, Sep–Nov); ¥30 low season", "旺季 ¥40（4–6 月、9–11 月），淡季 ¥30"), when: S("09:00–16:30, last entry 16:00; closed Mondays except public holidays", "09:00–16:30，16:00 停止入园；周一闭园，法定节假日除外"), img: 'assets/images/shanghai-yuyuan.webp' },
        { t: S('Wukang Road', '武康路'), d: S('Tree-lined French concession street, ideal for a slow walk.', '法租界林荫道，适合慢走。'), intro: S("A shaded former French concession street of 1920s villas, best known for the wedge-shaped Wukang Mansion. It is a neighbourhood walk, not a ticketed site.", "原法租界的林荫街，两侧是上世纪二十年代花园洋房，最出名的是三角形的武康大楼。这里适合街区漫步，不是收费景点。"), how: [S("Start at Wukang Mansion (1856 Huaihai Middle Road) and walk north towards Huaihai Road.", "从武康大楼（淮海中路 1856 号）出发，往北走到淮海路。"), S("Turn into Anfu Road for cafés and small galleries.", "拐进安福路，沿途是咖啡馆和小画廊。"), S("Early morning is quiet; weekends get busy at the mansion photo spot.", "清晨最安静；周末大楼拍照点会排长队。")], fee: S("Free", "免费"), when: S("Street open 24 hours; shops usually 10:00–22:00", "街道全天可走；店铺多为 10:00–22:00"), img: 'assets/images/shanghai-wukang.webp' },
        { t: S('Shanghai Disney Resort', '上海迪士尼度假区'), d: S('The only Disney park on the mainland, with the Enchanted Storybook Castle and Zootopia.', '内地首座迪士尼乐园，奇幻童话城堡与疯狂动物城都在这里。'), intro: S('Shanghai Disney Resort is the only Disney theme park on the Chinese mainland, opened in 2016 in Pudong Chuansha. Its centrepiece is the Enchanted Storybook Castle — the largest Disney castle and the only one you can walk inside to meet the princesses. Recent headline additions include the Zootopia land and its Hot Pursuit trackless ride.', '上海迪士尼度假区是内地首座迪士尼主题乐园，2016 年在浦东川沙开园。中心是奇幻童话城堡——规模最大的迪士尼城堡，也是唯一可以走进内部与公主见面的城堡。近年新增的疯狂动物城园区及「热力追踪」无轨项目是最热门的看点。'), how: [S('Book a date-specific ticket on the official app or website; buying 10 or more days ahead saves ¥50–70. Bring your passport — it is the valid ID for entry.', '在官方 App 或网站按日期购票，提前 10 天以上一般便宜 ¥50–70。入园须带护照，护照是有效身份证件。'), S('Download the Shanghai Disney Resort app for live queue times, show schedules and mobile food orders. Head to TRON Lightcycle Run or Zootopia Hot Pursuit first thing in the morning.', '下载官方 App 看实时排队时间、演出场次并手机点餐。开园后直奔创极速光轮或疯狂动物城热力追踪最省时间。'), S('Stay for the evening Ignite the Dream castle show and fireworks. Disneytown next door is free to enter with no park ticket — handy for a meal if you skip the rides.', '留到晚上看「奇梦之光幻影秀」城堡灯光烟花。旁边的迪士尼小镇免费开放、不用乐园门票，不玩项目时吃饭很方便。')], fee: S('1-day standard ticket (12–64) ¥475 regular day, then ¥539 / ¥599 / ¥659 / ¥719 up to ¥799 on super-peak days; children 3–11 and seniors 60+ ¥356–599; under 3 or under 1.0 m free. Two-day tickets about 10% cheaper; Premier Access skip-the-line bundles from about ¥870.', '一日标准票（12–64 岁）按日期分档：常规日 ¥475，之后 ¥539 / ¥599 / ¥659 / ¥719，特别高峰日 ¥799；3–11 岁儿童与 60 岁以上长者 ¥356–599；未满 3 周岁或身高 1.0 米以下免票。两日票约便宜 10%；尊享卡免排队套装约 ¥870 起。'), when: S('Usually 08:30–21:30, but hours change daily by date and season — check the official app the day before. Disneytown generally 10:00–22:00.', '通常为 08:30–21:30，但每天随日期季节调整——出发前一天在官方 App 确认。迪士尼小镇一般 10:00–22:00。'), img: 'assets/images/shanghai-skyline.webp' }
      ],
      plan: [
        { k: S('Day 1 · Old meets new', '第 1 天 · 新旧交汇'), items: [S('Morning: Yu Garden and the old city bazaar', '上午：豫园与老城厢市集'), S('Afternoon: Wukang Road and former French concession', '下午：武康路与原法租界'), S('Evening: the Bund at dusk, then Nanjing Road', '傍晚：外滩蓝调，之后南京路')] },
        { k: S('Day 2 · Skyline & museums', '第 2 天 · 天际线与博物馆'), items: [S('Shanghai Tower observation deck', '上海中心观光厅'), S('Shanghai Museum or Power Station of Art', '上海博物馆或 PSA 当代艺术馆'), S('Dinner in the Xintiandi lanes', '新天地晚餐')] },
        { k: S('Day 3 · Disney', '第 3 天 · 迪士尼'), items: [S('Morning: arrive at Shanghai Disneyland, head to TRON or Zootopia', '上午：抵达上海迪士尼乐园，直奔创极速光轮或疯狂动物城'), S('Midday: Enchanted Storybook Castle and a show in the park', '中午：奇幻童话城堡与园内演出'), S('Evening: Ignite the Dream castle show, then dinner at Disneytown', '傍晚：奇梦之光幻影秀，之后去迪士尼小镇晚餐')] }
      ],
      tips: [S('Stand on the Pudong side for a photo of the historic Bund buildings.', '想拍外滩万国建筑，要到浦东一侧。'), S('Book the Shanghai Tower ticket online to skip the queue.', '上海中心门票建议提前网上订，免排队。')]
    },
    {
      id: 'suzhou', img: 'assets/images/suzhou-garden.webp', region: S('Jiangsu', '江苏'),
      days: S('2 days', '2 天'), budget: S('¥400–650 / day', '¥400–650 / 天'),
      lede: S('A city of classical gardens and canals, an easy day trip or overnight from Shanghai.', '古典园林与水巷之城，从上海出发当日往返或住一晚都很轻松。'),
      arrive: S('High-speed rail from Shanghai in 25–30 minutes to Suzhou Station or Suzhou North.', '高铁从上海 25–30 分钟到苏州站或苏州北站。'),
      stay: S('Stay inside the old town near Pingjiang Road for canals at your doorstep.', '住平江路附近的老城内，出门就是水巷。'),
      blocks: [
        { t: S('Garden etiquette', '园林游览'), d: S('Arrive early — the famous gardens get busy after 10am. Humble Administrator\'s Garden is the largest.', '早到——名园上午 10 点后游客很多。拙政园是最大的一座。') },
        { t: S('Canal boats', '水巷游船'), d: S('A short boat ride on Pingjiang Road is the classic way to see the old town.', '在平江路坐一小段手摇船，是逛老城的经典方式。') }
      ],
      highlights: [
        { t: S('Humble Administrator\'s Garden', '拙政园'), d: S('The most famous Ming garden, a UNESCO site.', '最著名的明代园林，世界遗产。'), intro: S("The largest and most famous of Suzhou's classical gardens, a UNESCO site laid out around water pavilions and rockeries by a Ming official. It gets crowded quickly.", "苏州古典园林中最大、最出名的一座，世界文化遗产，明代官员以水榭与假山布局而成。游客来得早才看得清格局。"), how: [S("Book ahead via the Suzhou Gardens official channel and arrive at 07:30 in peak season.", "提前在「苏州园林旅游」官方渠道订票，旺季 07:30 就到。"), S("Follow the central axis: Hall of Distant Fragrance, lotus pool, then the pavilion islands.", "沿中轴线走：远香堂、荷花池，再到水岛亭台。"), S("Pair it with Suzhou Museum next door, then walk to Pingjiang Road.", "顺访旁边的苏州博物馆，再步行去平江路。")], fee: S("¥80 peak (Apr–May, Jul–Oct); ¥70 low season", "旺季 ¥80（4–5 月、7–10 月），淡季 ¥70"), when: S("07:30–17:30, to 17:00 in winter; last entry 30 min before close", "07:30–17:30，冬季至 17:00；闭园前 30 分钟停止入园"), img: 'assets/images/suzhou-garden.webp' },
        { t: S('Lingering Garden', '留园'), d: S('Renowned for its rockeries and spatial design.', '以假山与空间布局著称。'), intro: S("A smaller, tightly designed garden famous for its cloud-capped rockery and the way corridors frame each courtyard. It rewards slow looking more than the bigger gardens.", "面积不大却极见功力，以冠云峰假山和廊道框景著称。比大园林更适合慢看细看。"), how: [S("Enter through the narrow front sequence — the deliberate squeeze makes the main courtyard feel larger.", "从狭窄的前导空间进入，刻意的收紧让主庭院显得更开阔。"), S("Find the Cloud-Capped Peak and the Hall of Wind and Rain.", "找冠云峰与风雨长廊，是这里的精华。"), S("Allow 60–75 minutes; it is a short taxi ride from the Humble Administrator's Garden.", "留 60–75 分钟；从拙政园打车过来很近。")], fee: S("¥55 peak (Apr–May, Jul–Oct); ¥45 low season", "旺季 ¥55（4–5 月、7–10 月），淡季 ¥45"), when: S("07:30–17:00", "07:30–17:00"), img: 'assets/images/suzhou-garden2.webp' },
        { t: S('Pingjiang Road', '平江路'), d: S('Old canal street with teahouses and bridges.', '老水巷街，茶馆与石桥相伴。'), intro: S("A 1.6-km canal-side lane in the old town with stone bridges, whitewashed houses and teahouses. It is the easiest way to feel Suzhou without buying a garden ticket.", "老城里 1.6 公里长的水巷，石桥、白墙与茶馆依次展开。不买园林票也能感受到苏州老城生活。"), how: [S("Walk from Xianghua Bridge north towards Shiqiao Street; the canal runs parallel to the lane.", "从相化桥往北走到石桥街，运河与街巷平行。"), S("Take a 30-minute hand-pulled boat from the Pingjiang Road pier for the water view.", "在平江路码头坐 30 分钟手摇船，换个角度看老城。"), S("Come in the late afternoon and stay for dinner — lanterns go on around dusk.", "下午晚些来，留下吃晚饭，黄昏时灯笼亮起。")], fee: S("Street free; canal boat about ¥40–50 per person", "街道免费；手摇船约 ¥40–50/人"), when: S("Lane open 24 hours; shops and boats mostly 09:00–21:00", "街巷全天开放；店铺与游船多为 09:00–21:00"), img: 'assets/images/suzhou-pingjiang.webp' }
      ],
      plan: [
        { k: S('Day 1 · Gardens', '第 1 天 · 园林'), items: [S('Morning: Humble Administrator\'s Garden', '上午：拙政园'), S('Afternoon: Suzhou Museum and Lion Grove Garden', '下午：苏州博物馆与狮子林'), S('Evening: walk Pingjiang Road', '傍晚：逛平江路')] },
        { k: S('Day 2 · Old town', '第 2 天 · 老城'), items: [S('Lingering Garden', '留园'), S('Canal boat and the Humble Administrator\'s neighbourhood', '水巷游船与拙政园周边'), S('Return to Shanghai', '返回上海')] }
      ],
      tips: [S('Buy garden tickets online; entry is often timed.', '园林门票网上买，常需分时段入园。'), S('Combine with a side trip to the water town of Zhouzhuang.', '可顺路去水乡周庄。')]
    },
    {
      id: 'wuxi', img: 'assets/images/wuxi-taihu.webp', region: S('Jiangsu', '江苏'),
      days: S('1–2 days', '1–2 天'), budget: S('¥350–600 / day', '¥350–600 / 天'),
      lede: S('A lakeside city on Taihu, known for the giant Lingshan Buddha and cherry blossoms at Turtle Head Park.', '太湖之滨的城市，以灵山大佛与鼋头渚樱花闻名。'),
      arrive: S('High-speed rail from Shanghai or Nanjing to Wuxi Station, about 1 hour.', '高铁从上海或南京到无锡站，约 1 小时。'),
      stay: S('Stay near the city centre or beside Taihu for lake views.', '住市中心或太湖边，方便看湖景。'),
      blocks: [
        { t: S('Lake scenery', '太湖风光'), d: S('Turtle Head Park is the classic spot for Taihu views and spring cherry blossom.', '鼋头渚是看太湖与春季樱花经典之地。') },
        { t: S('Easy rail access', '高铁便利'), d: S('Wuxi sits right on the Shanghai–Nanjing line, ideal as a stopover.', '无锡就在沪宁线上，非常适合作为中转站。') }
      ],
      highlights: [
        { t: S('Turtle Head Park', '鼋头渚'), d: S('Taihu lake views and famous cherry blossoms.', '太湖风光与著名樱花。'), intro: S("The classic Taihu viewpoint on a peninsula shaped like a turtle's head, with long lake walks, a cherry valley and a ferry to the Immortal Island. Spring cherry blossom is the headline.", "伸入太湖的龟形半岛，湖岸步道、樱花谷与通往太湖仙岛的渡船都在这里。春天樱花是最出名的看点。"), how: [S("Take the included ferry to Taihu Immortal Island first, then walk back along the lake.", "先坐含在票内的渡船去太湖仙岛，再沿湖走回来。"), S("Cherry season runs late February to mid-April; night viewing is a separate ticket in March.", "樱花季从 2 月下旬到 4 月中旬；3 月夜赏需另买票。"), S("Allow 4–6 hours — the site is large and the free shuttle bus helps.", "留 4–6 小时；园区很大，免费接驳车能省不少脚力。")], fee: S("¥85 adult including return ferry; night cherry event about ¥90", "成人票 ¥85（含往返渡船）；樱花夜赏季约 ¥90"), when: S("08:00–17:00, last entry 16:30; night events vary", "08:00–17:00，16:30 停止入园；夜间活动另行公告"), img: 'assets/images/wuxi-taihu.webp' },
        { t: S('Lingshan Grand Buddha', '灵山大佛'), d: S('A towering bronze Buddha at a Buddhist theme park.', '佛教园区里高耸的青铜大佛。'), intro: S("An 88-metre bronze Buddha set in a large Buddhist complex with the Brahma Palace, the Nine Dragons Baptism fountain and a Tibetan-style mandala hall.", "88 米高的青铜大佛，周边是梵宫、九龙灌浴与藏式五印坛城组成的大型佛教文化景区。"), how: [S("Time your visit for the Nine Dragons Baptism performance, then walk the axis to the Buddha.", "按九龙灌浴演出时间到场，再沿中轴线走到大佛。"), S("Buy online at least one day ahead — same-day gate tickets cost more.", "至少提前一天网上订票，当日票价更高。"), S("Allow 5–7 hours; an internal electric cart saves a lot of walking.", "留 5–7 小时；园内电瓶车能省很多路。")], fee: S("¥210 same-day at the gate; about ¥195 booked a day ahead; overseas visitor tickets may differ", "当日票 ¥210，提前一天线上约 ¥195；外籍游客票种可能不同"), when: S("07:00–17:00 in winter, to 17:30 in summer; halls close earlier", "冬季 07:00–17:00，夏季至 17:30；各场馆时间略短"), img: 'assets/images/wuxi-lingshan.webp' },
        { t: S('Nanchang Street', '南长街'), d: S('Old canal-side street at night.', '夜晚的古运河街。'), intro: S("A restored canal-side street at Qingming Bridge, with old warehouses, teahouses and boat piers. The lit stone bridges at night are the reason to come after dark.", "清名桥旁修复后的运河老街，旧仓库、茶馆与码头连成一线。亮灯后的石桥倒影，才是这里最值得等的画面。"), how: [S("Walk from Nanchan Temple south along the canal to Qingming Bridge.", "从南禅寺沿运河南行到清名桥。"), S("Take a day boat (about ¥70–80) or a night cruise (about ¥90–100) from the Kuatang Bridge pier.", "在跨塘桥码头坐日游船（约 ¥70–80）或夜游（约 ¥90–100）。"), S("Late afternoon to 21:00 is the best window for both food and lights.", "傍晚到 21:00 之间，吃和看灯两不误。")], fee: S("Street free; canal boat ¥70–80 by day, ¥90–100 at night", "街道免费；运河游船日游 ¥70–80，夜游 ¥90–100"), when: S("Street open 24 hours; boats roughly 09:00–21:00", "街道全天开放；游船约 09:00–21:00"), img: 'assets/images/wuxi-nanchang.webp' }
      ],
      plan: [
        { k: S('Day 1 · Lake & Buddha', '第 1 天 · 湖与佛'), items: [S('Morning: Turtle Head Park', '上午：鼋头渚'), S('Afternoon: Lingshan Grand Buddha', '下午：灵山大佛'), S('Evening: Nanchang Street', '傍晚：南长街')] },
        { k: S('Day 2 · Slow canal', '第 2 天 · 慢运河'), items: [S('Canal boat ride', '古运河游船'), S('Wuxi Museum or a teahouse', '无锡博物院或茶馆'), S('Continue to Suzhou or Nanjing', '前往苏州或南京')] }
      ],
      tips: [S('Cherry blossom season in spring is the busiest — book ahead.', '春季樱花季最拥挤，需提前订。'), S('Lingshan is some distance from the centre — allow half a day.', '灵山离市区较远，预留半天。')]
    },
    {
      id: 'changzhou', img: 'assets/images/changzhou-tianning.webp', region: S('Jiangsu', '江苏'),
      days: S('1 day', '1 天'), budget: S('¥300–500 / day', '¥300–500 / 天'),
      lede: S('A canal city between Nanjing and Shanghai, best known for Tianning Temple and its theme parks.', '南京与上海之间的运河城市，以天宁寺和主题乐园知名。'),
      arrive: S('High-speed rail on the Shanghai–Nanjing line to Changzhou Station.', '沪宁高铁到常州站。'),
      stay: S('Stay near the city centre for easy access to the temple and old streets.', '住市中心，去寺庙和老街都方便。'),
      blocks: [
        { t: S('Theme parks', '主题乐园'), d: S('China Dinosaur Park makes Changzhou a popular family stop.', '中华恐龙园让常州成为亲子游热门地。') },
        { t: S('Old canal', '古运河'), d: S('The Grand Canal runs through the city; an evening walk is pleasant.', '大运河穿城而过，傍晚散步很舒服。') }
      ],
      highlights: [
        { t: S('Tianning Temple', '天宁寺'), d: S('A large Buddhist temple with a towering pagoda.', '香火旺盛的大寺，宝塔高耸。'), intro: S("A working Chan Buddhist temple beside Hongmei Park, with red walls and a 153-metre pagoda that dominates the city skyline. The halls are free; the pagoda is a separate climb.", "红梅公园旁的禅宗寺院，红墙殿宇与 153 米高的天宁宝塔构成常州地标。殿堂免费，登塔另行收费。"), how: [S("Enter from the Yanling Road gate and walk the main hall axis before paying for the pagoda.", "从延陵东路山门进入，先走完主殿轴线，再决定是否登塔。"), S("Climb the pagoda for the city view — lifts cover most of the way.", "登塔看城景，大部分楼层有电梯。"), S("Combine with Hongmei Park and Qingguo Lane in one afternoon.", "和红梅公园、青果巷放在同一个下午。")], fee: S("Temple free; Tianning Pagoda charged separately, check on site", "寺院免费；天宁宝塔另收费，以现场为准"), when: S("08:00–17:00", "08:00–17:00"), img: 'assets/images/changzhou-tianning.webp' },
        { t: S('Grand Canal', '古运河'), d: S('Historic waterway through the city centre.', '穿城而过的历史水道。'), intro: S("The Beijing–Hangzhou Grand Canal runs straight through Changzhou. The most walkable stretches are around Canal 5 creative campus and the old Biji Lane piers.", "京杭大运河穿常州城而过。最好走的两段在运河五号创意街区与篦箕巷码头一带。"), how: [S("Walk the Canal 5 campus first — old mill buildings now hold cafés and small museums.", "先逛运河五号，老厂房里现在是咖啡馆和小博物馆。"), S("Boats run from Biji Lane to Dongpo Park: ¥40 one way, ¥70 return; from Canal 5, ¥60 / ¥100.", "篦箕巷到东坡公园游船单程 ¥40、往返 ¥70；运河五号出发 ¥60 / ¥100。"), S("Departures are limited, around 09:00, 14:00 and 10:30, 15:00 — check the day's schedule.", "班次有限，约 09:00、14:00 与 10:30、15:00，先问当天时刻。")], fee: S("Canal walk free; boat ¥40 one way / ¥70 return, or ¥60 / ¥100 from Canal 5", "岸边步行免费；游船单程 ¥40、往返 ¥70；运河五号出发 ¥60 / ¥100"), when: S("Canal 5 open all day; boats usually 09:00–15:00", "运河五号全天开放；游船多为 09:00–15:00 间发船"), img: 'assets/images/changzhou-canal.webp' },
        { t: S('China Dinosaur Park', '中华恐龙园'), d: S('A large theme park, popular with families.', '大型主题乐园，亲子热门。'), intro: S("A large dinosaur-themed amusement park built around a real fossil museum, with roller coasters, a 4D ride and a summer water park. It is a full-day family destination, not a quick sight.", "围绕恐龙化石博物馆建起的大型主题乐园，过山车、4D 项目与夏季水世界齐备。适合用一整天慢慢玩，不是打卡型景点。"), how: [S("A one-day adult ticket is about ¥260; afternoon-only entry around ¥99.", "单日成人票约 ¥260，下午场约 ¥99。"), S("Queue for the main coaster at opening, then visit the fossil museum when the heat peaks.", "开园先冲热门过山车，最热的时候进化石博物馆。"), S("Use the resort app for ride queues and show times.", "用度假区官方小程序看排队时间和演出场次。")], fee: S("1-day adult about ¥260; afternoon entry about ¥99; two-day ticket about ¥318", "单日成人票约 ¥260，下午场约 ¥99，两日票约 ¥318"), when: S("Usually 09:00–17:00, extended to 21:00 on summer and holiday evenings", "通常 09:00–17:00，暑期与节假日夜场延至 21:00"), img: 'assets/images/changzhou-dinosaur.webp' }
      ],
      plan: [
        { k: S('Day 1 · Temple & canal', '第 1 天 · 寺庙与运河'), items: [S('Morning: Tianning Temple and pagoda', '上午：天宁寺与宝塔'), S('Afternoon: Qingguo Lane old street', '下午：青果巷老街'), S('Evening: walk the Grand Canal', '傍晚：逛古运河'), S('Full-day alternative: China Dinosaur Park instead of the above', '整日备选：改去中华恐龙园，需单独一整天')] }
      ],
      tips: [S('Theme parks need a full day — plan separately.', '主题乐园需一整天，单独安排。'), S('Changzhou works well as a day trip from Nanjing or Shanghai.', '从南京或上海当日往返常州很合适。')]
    },
    {
      id: 'hangzhou', img: 'assets/images/hangzhou-westlake.webp', region: S('Zhejiang', '浙江'),
      days: S('2–3 days', '2–3 天'), budget: S('¥450–700 / day', '¥450–700 / 天'),
      lede: S('West Lake, tea hills and willow-lined causeways — the classic Jiangnan landscape, an hour from Shanghai.', '西湖、茶山与柳堤——最经典的江南景致，距上海一小时高铁。'),
      arrive: S('High-speed rail from Shanghai Hongqiao in about 1 hour to Hangzhou East.', '高铁从上海虹桥约 1 小时到杭州东站。'),
      stay: S('Stay near West Lake (Huanglong or Wulin area) for easy walking and lake-side evenings.', '住西湖附近（黄龙或武林一带），步行方便、夜晚可沿湖。'),
      blocks: [
        { t: S('West Lake is free', '西湖免费'), d: S('The whole lake area has no entry fee. Rent a bike or walk the Su Causeway.', '西湖全域免门票。可骑车或步行苏堤。') },
        { t: S('Tea country', '茶乡'), d: S('Longjing village grows the famous green tea; a tasting is cheap and worth it.', '龙井村产名茶绿茶，品茶不贵、值得一试。') },
        { t: S('Lingyin Temple', '灵隐寺'), d: S('A major Buddhist site — free with advance reservation (get your guide).', '重要佛寺，免费但需提前预约（可找向导讲解）。') }
      ],
      highlights: [
        { t: S('West Lake', '西湖'), d: S('Walk the Su Causeway or take a boat to the islands.', '走苏堤或坐船到湖心岛。'), intro: S("A lake ringed by willows, causeways and hills — the image most people have of Hangzhou. The lake and its public paths are free; only boats and a few islands cost money.", "柳堤、长桥与远山围成的湖，就是大多数人印象里的杭州。湖区与环湖步道免费，只有船和少数小岛收费。"), how: [S("Walk the Su Causeway north to south, then take a boat to Three Pools Mirroring the Moon.", "沿苏堤从北走到南，再坐船上三潭印月。"), S("A ferry plus the island ticket is about ¥70; a simple round-lake cruise starts around ¥48.", "上岛船票含门票约 ¥70；单纯环湖游船约 ¥48 起。"), S("Sunrise on the causeway and the music fountain after dark are the best free moments.", "苏堤日出与夜里的音乐喷泉，是不花钱的两个高光时刻。")], fee: S("Lake and paths free; boat to Three Pools about ¥70 including island entry; round-lake cruise from ¥48", "湖区与步道免费；上三潭印月船票含门票约 ¥70；环湖游船约 ¥48 起"), when: S("Public areas 24 hours; boats roughly 08:00–16:00", "公共区域全天；游船约 08:00–16:00"), img: 'assets/images/hangzhou-westlake.webp' },
        { t: S('Longjing Tea Village', '龙井村'), d: S('Tea terraces and a village tasting.', '茶园梯田与村中品茶。'), intro: S("A hillside village above West Lake where Dragon Well tea has been grown for centuries. Houses still double as tea workshops, and the terraces behind them are worth the walk.", "西湖群山中的茶村，龙井茶在这里种了数百年。民居仍兼作炒茶作坊，屋后的茶梯田值得走一走。"), how: [S("Walk up from the Longjing Road bus stop to the village square, then continue to the terraces.", "从龙井路公交站走上茶村广场，再继续往茶山走。"), S("Sit for a tasting — a pot of Longjing is usually ¥30–80 depending on grade.", "坐下来品一壶龙井，按等级一般 ¥30–80。"), S("Combine with Lingyin Temple in the same half-day; they are a short bus ride apart.", "和灵隐寺放在同一个半天，两地公交距离不远。")], fee: S("Village free; tea tasting usually ¥30–80 per pot", "村落免费；品茶一般 ¥30–80/壶"), when: S("Village open all day; tea shops mostly 08:00–18:00", "村落全天；茶铺多为 08:00–18:00"), img: 'assets/images/hangzhou-longjing.webp' },
        { t: S('Lingyin Temple', '灵隐寺'), d: S('Ancient temple below the Feilai Feng carvings.', '飞来峰石刻下的古刹。'), intro: S("One of China's oldest Buddhist temples, tucked into a wooded valley below Feilai Peak, whose cliffs carry hundreds of stone carvings. Temple and peak are now free but require advance booking.", "中国最古老的寺院之一，藏在飞来峰下的林谷中，崖壁上刻有数百尊造像。寺院与飞来峰现已免票，但需提前预约。"), how: [S("Reserve at least one day ahead via the official Lingyin Feilai Peak channel — same-day online booking is not accepted.", "至少提前一天在「杭州灵隐飞来峰」官方渠道预约，不接受当天线上预约。"), S("See the Feilai Peak carvings first, then the temple halls.", "先看飞来峰造像，再进寺院大殿。"), S("Morning slot is 07:30–12:00, afternoon 12:00–17:00; arrive early.", "上午场 07:30–12:00，下午场 12:00–17:00，早点到。")], fee: S("Free with advance reservation", "免费，但需提前预约"), when: S("07:30–17:30, last entry 17:00", "07:30–17:30，17:00 停止入园"), img: 'assets/images/hangzhou-lingyin.webp' },
        { t: S("Xixi National Wetland Park", "西溪国家湿地公园"), d: S("Reed beds, water lanes and a boat ride west of the city.", "城西的芦苇荡、水巷与摇橹船。"), intro: S("China's first national wetland park — 11.5 sq km of ponds, reed marshes and persimmon groves linked by waterways rather than roads. It sits only 20 minutes west of West Lake, yet feels like another world. Most visitors take a boat and leave; the real reward is the quieter eastern boardwalks.", "中国首个国家湿地公园——11.5 平方公里的池塘、芦苇沼泽与柿林靠水网相连，而非道路。距西湖仅约 20 分钟，氛围却截然不同。多数人坐一趟船就走，真正精彩的是东侧安静的木栈道。"), how: [S("Take metro Line 3 to Xixi Wetland South station and walk 10 minutes to the Zhoujia Village entrance.", "地铁 3 号线到「西溪湿地南」站，步行 10 分钟到周家村入口。"), S("Ride the electric boat loop first (about ¥60), then walk the boardwalk to Shen Tankou and Yanshui Fishing Village.", "先坐电动船环线（约 ¥60），再沿栈道走到深潭口与烟水渔庄。"), S("The Fudi and Lvdi embankments and the wetland museum are free — enough if you only want an easy walk. Autumn brings silver reeds and ripe persimmons.", "福堤、绿堤与湿地博物馆免费，只想散步也够；秋季有银白芦花与红柿。")], fee: S("¥80 adult (about ¥70 online); children and seniors ¥40; electric boat about ¥60 extra. Outer embankments are free.", "成人票 ¥80（线上约 ¥70）；儿童/长者 ¥40；电动船另约 ¥60。外围堤道免费。"), when: S("Paid core area 07:30–18:30 Apr–Oct, 08:00–17:30 Nov–Mar; free outer paths open dawn to dusk.", "收费核心区 4–10 月 07:30–18:30，11–3 月 08:00–17:30；外围免费步道黎明至黄昏开放。"), img: 'assets/images/hangzhou-xixi.webp' },
        { t: S('Chenghuang Pavilion', '城隍阁'), d: S('Seven-storey tower on Wushan Hill with the best panorama over West Lake.', '吴山之巅的七层楼阁，俯瞰西湖与杭城全景。'), intro: S("A 41.6-metre, seven-storey traditional pavilion on Wushan Hill, built in the style of Yuan and Ming palace architecture. The lower floors explore Southern Song history and old Hangzhou folk life; floors three and four are the observation decks where West Lake, the city and the Qiantang River open out at once.", "吴山之巅 41.6 米高的七层仿古楼阁，融合元明殿宇风格。一二层展示南宋历史与老杭州民俗，三四层是观景层，西湖、杭城与钱塘江一并铺开。"), how: [S("Walk up Wushan Hill from Hefang Street or take a taxi to Wushan No. 3; the climb from the old town is gentle.", "从河坊街步行上吴山，或打车到吴山 3 号；从老城上来不算费力。"), S("Head to the lift and the third- and fourth-floor decks for the West Lake panorama — the classic photo spot.", "坐电梯上三四层观景台看西湖全景，是最经典的机位。"), S("Come near sunset for the city lights, then walk down to Hefang Street and Yuanbao Street for dinner.", "傍晚上来看城市亮灯，再下山去河坊街、元宝街吃晚饭。")], fee: S("¥30 adult; ¥15 concession; bookable up to 3 days ahead", "成人票 ¥30；儿童/学生/长者优待票 ¥15；可提前 3 天购票"), when: S("08:00–20:00", "08:00–20:00"), img: 'assets/images/hangzhou-chenghuangge.webp' },
        { t: S("Hu Xueyan's Former Residence", '胡雪岩故居'), d: S('Late Qing merchant mansion with carved halls and the Zhi Garden rockeries.', '晚清红顶商人的豪宅，雕花厅堂与芝园假山。'), intro: S("Built in 1872 for Hu Xueyan, the powerful late-Qing 'red-top merchant' behind Hu Qing Yu Tang pharmacy, this 5,800 sq m mansion is one of the finest surviving merchant houses in China. Dark wood carvings, blue-glass windows and the Zhi Garden's ponds, pavilions and Taihu rockeries make it a quiet counterpoint to the busy Hefang Street outside.", "1872 年为「红顶商人」胡雪岩所建，他也是胡庆余堂的创办者。5800 多平方米的宅第分中轴院落与西侧芝园，深色木雕、蓝玻璃花窗与假山池亭，和门外热闹的河坊街形成强烈反差。"), how: [S("Enter from Yuanbao Street and follow the central axis through the sedan-chair hall and the Hundred Lions Hall.", "从元宝街入口进，沿中轴线看轿厅、百狮楼。"), S("Spend the most time in Zhi Garden on the west side — the rockery, zigzag bridge and waterside pavilion are the highlight.", "把时间留给西侧芝园：假山、曲桥与水亭最出彩。"), S("Combine with Chenghuang Pavilion and Hefang Street in one old-town afternoon; an audio guide adds the merchant history.", "和城隍阁、河坊街放在同一个老城下午；租讲解器能听懂胡雪岩的兴衰故事。")], fee: S("¥20 adult; ¥10 concession; bookable up to 3 days ahead", "成人票 ¥20；优待票 ¥10；可提前 3 天购票"), when: S("08:00–17:00, last entry around 16:30", "08:00–17:00，约 16:30 停止入园"), img: 'assets/images/hangzhou-huxueyan.webp' }
      ],
      plan: [
        { k: S('Day 1 · The lake', '第 1 天 · 西湖'), items: [S('Morning: Su Causeway by bike', '上午：骑车游苏堤'), S('Afternoon: boat to Three Pools Mirroring the Moon', '下午：坐船到三潭印月'), S('Evening: lakeside walk and music fountain', '傍晚：湖滨散步与音乐喷泉')] },
        { k: S('Day 2 · Tea, temple & old town', '第 2 天 · 茶、寺与老城'), items: [S('Morning: Longjing tea village and a tasting', '上午：龙井村品茶'), S('Lingyin Temple and Feilai Feng', '灵隐寺与飞来峰'), S('Hu Xueyan\'s Former Residence and Hefang Street', '胡雪岩故居与河坊街'), S('Sunset at Chenghuang Pavilion on Wushan Hill', '傍晚登吴山城隍阁看日落')] },
        { k: S('Day 3 · Wetland', '第 3 天 · 湿地'), items: [S('Metro Line 3 to Xixi Wetland South, enter at Zhoujia Village', '地铁 3 号线到西溪湿地南，从周家村入口进'), S('Electric boat loop, then the boardwalk to Shen Tankou', '坐电动船环线，再沿栈道走到深潭口'), S('Free Fudi embankment walk, then back to the city', '走免费的福堤，之后返回市区')] }
      ],
      tips: [S('Avoid the lake at midday in summer — early morning is far better.', '夏天避开正午的湖边，清晨体验好得多。'), S('Leifeng Pagoda has a lift if you want the view without the climb.', '雷峰塔有电梯，不想爬楼也能看景。')]
    },
    {
      id: 'nanjing', img: 'assets/images/nanjing-confucius.webp', region: S('Jiangsu', '江苏'),
      days: S('3 days', '3 天'), budget: S('¥400–650 / day', '¥400–650 / 天'),
      lede: S('An ancient capital with a serious history: city walls, Ming tombs and a lively river-front at night.', '六朝古都，历史厚重：城墙、明陵，还有入夜热闹的秦淮河。'),
      arrive: S('High-speed rail from Shanghai in about 1.5–2 hours to Nanjing South.', '高铁从上海约 1.5–2 小时到南京南站。'),
      stay: S('Stay near Xinjiekou or the Confucius Temple area for food and metro access.', '住新街口或夫子庙一带，吃饭方便、通地铁。'),
      blocks: [
        { t: S('Old capital', '古都'), d: S('Ming Xiaoling, the Sun Yat-sen Mausoleum, the Ming city wall and Niushou Mountain are the big historical draws.', '明孝陵、中山陵、明城墙与牛首山是最重头的历史景点。') },
        { t: S('Night river', '夜游秦淮'), d: S('Confucius Temple and the Qinhuai River light up after dark — the best time to go.', '夫子庙与秦淮河入夜亮灯，是最佳游览时段。') }
      ],
      highlights: [
        { t: S('Confucius Temple & Qinhuai', '夫子庙·秦淮河'), d: S('Lantern-lit river, best after sunset.', '灯火秦淮，日落后最佳。'), intro: S("A lively riverside quarter around the Confucian temple and old examination halls. By day it is a historic street; by night the illuminated boats and Laomendong lanes take over.", "以夫子庙与江南贡院为中心的热闹河街区。白天是老街与科举遗迹，夜里则属于灯影画舫和老门东的巷子。"), how: [S("The core scenic area is free; enter the temple hall or the Imperial Examination Museum for the history.", "核心街区免费；想看历史再买大成殿或科举博物馆票。"), S("A day boat is about ¥75, a night cruise about ¥100, from the Panchi pier.", "泮池码头日游船约 ¥75，夜游约 ¥100。"), S("Walk east to Laomendong for dinner — fewer crowds than the main street.", "往东走到老门东吃晚饭，比主街人少。")], fee: S("Area free; Confucius Temple hall ¥35 day / ¥50 night; Qinhuai boat ¥75 day, ¥100 night", "街区免费；大成殿日场 ¥35、夜场 ¥50；秦淮河游船日游 ¥75、夜游 ¥100"), when: S("Area 24 hours; attractions roughly 09:00–22:00", "街区全天；场馆约 09:00–22:00"), img: 'assets/images/nanjing-confucius.webp' },
        { t: S('Sun Yat-sen Mausoleum', '中山陵'), d: S('Grand stairway up to the republican leader\'s tomb.', '层层台阶通向民国领袖的陵墓。'), intro: S("Sun Yat-sen's hilltop tomb, reached by 392 steps from a grand southern gate. The architecture blends Chinese and Western styles and the view over Nanjing is the reward at the top.", "孙中山先生的山陵，从牌坊拾级 392 级而上。建筑中西合璧，登顶后俯瞰南京城是最好的回报。"), how: [S("Free but real-name reservation is compulsory — book via the Zhongshan Scenic Area official channel.", "免费但必须实名预约，在「南京钟山风景区」官方渠道办理。"), S("The tomb chamber opens only Tuesday to Friday; the gate area above is open daily except Monday.", "墓室仅周二至周五开放；陵门以上区域除周一外每天开放。"), S("Wear proper shoes — the climb is short but steep.", "穿合适的鞋——台阶不长但很陡。")], fee: S("Free with reservation", "免费，须实名预约"), when: S("Gate area 08:30–17:00, closed Mondays; tomb chamber Tue–Fri only", "陵门以上 08:30–17:00，周一关闭；墓室仅周二至周五开放"), img: 'assets/images/nanjing-sunyatsen.webp' },
        { t: S('Ming Xiaoling Mausoleum', '明孝陵'), d: S('UNESCO tomb of the Ming founder, famous for the Stone Elephant Sacred Way.', '明太祖朱元璋的陵寝，以石象路神道闻名，世界文化遗产。'), intro: S("The burial place of Zhu Yuanzhang, founder of the Ming dynasty, and Empress Ma, at the foot of Zhongshan Hill and listed as a UNESCO World Heritage Site. Its 600-metre sacred way curves around the hills with twelve pairs of stone animals — the 'Stone Elephant Road' that turns golden with ginkgo and maple in late autumn.", "明太祖朱元璋与马皇后的合葬陵，位于钟山南麓，列入世界文化遗产。600 米长的神道依山势蜿蜒，排列狮、獬豸、骆驼、象、麒麟、马共 12 对石兽，深秋银杏与红枫染金，被称为「南京最美 600 米」。"), how: [S("Take metro Line 2 to Muxuyuan Station and enter via the Shixiang Road / 5th gate for the sacred way.", "地铁 2 号线到苜蓿园站，从石象路（5 号门）进，直接走神道。"), S("Walk the Stone Elephant Road to the Wenwu Gate, then continue to the mausoleum courtyard and treasure mound.", "沿石象路走到文武方门，再往陵宫与宝顶走。"), S("Late October to early December is peak autumn colour; do Ming Xiaoling and Sun Yat-sen Mausoleum together in one day.", "10 月底到 12 月初秋色最浓；明孝陵与中山陵安排在同一天最顺。")], fee: S("¥70 at the gate, about ¥68 online; Zhongshan scenic-area combo ticket about ¥100", "门票 ¥70，线上约 ¥68；钟山风景区联票约 ¥100"), when: S("06:30–18:00 (18:30 in some seasons)", "06:30–18:00（部分季节至 18:30）"), img: 'assets/images/nanjing-mingxiaoling.webp' },
        { t: S('Nanjing City Wall', '南京城墙'), d: S('One of the best-preserved Ming walls in China.', '中国保存最好的明代城墙之一。'), intro: S("The Ming city wall is the longest surviving ancient city wall in China. At Taicheng and Zhonghuamen you can walk on the original brick ramparts above the city.", "明代南京城墙是中国现存最长的古代城垣。在台城段和中华门，可以直接走在原来的城砖上俯瞰城市。"), how: [S("For easy access, take the Taicheng / Jiefang Gate section, about ¥30.", "想省事就走台城（解放门）段，约 ¥30。"), S("Zhonghuamen is the larger fortified gate at about ¥47, with a night light show.", "中华门是更大的瓮城，约 ¥47，有夜间灯光秀。"), S("The wall is not one continuous walkable loop — pick one section.", "城墙不是一圈都能走通，选一段就好。")], fee: S("Sections priced separately: Taicheng about ¥30, Zhonghuamen ¥47, night shows extra", "各段分别售票：台城约 ¥30，中华门 ¥47，夜游另计"), when: S("Most sections 08:00–18:00; Zhonghuamen night entry to 21:00", "多数段落 08:00–18:00；中华门夜游至 21:00"), img: 'assets/images/nanjing-city2.webp' },
        { t: S('Niushou Mountain & Foding Palace', '牛首山·佛顶宫'), d: S('A golden dome built inside an abandoned mine, enshrining a Buddhist relic.', '废弃矿坑中建起的金色穹顶地宫，供奉佛顶骨舍利。'), intro: S("Niushou Mountain's centrepiece is Foding Palace, a vast golden-domed structure built into a former iron mine, with a sunken underground complex and the Foding Pagoda beside it. It enshrines the crest bone relic of Sakyamuni and is one of the most striking pieces of contemporary Buddhist architecture in China.", "牛首山的核心是建在废弃铁矿坑里的佛顶宫：地上金色大穹顶形似袈裟，地下为禅境大观与千佛殿，旁边立着佛顶塔。这里长期供奉释迦牟尼佛顶骨舍利，是当代佛教建筑中极震撼的一处。"), how: [S("Take metro Line 1 to Tianlongsi Station and transfer to bus 712 to Niushou Mountain, or take a taxi from the city centre.", "地铁 1 号线到天隆寺站换 712 路到牛首山，或从市区直接打车。"), S("Follow the route Niushou Square → Foding Temple → Foding Pagoda → Foding Palace, and use the site's shuttle bus to save energy.", "按牛首广场 → 佛顶寺 → 佛顶塔 → 佛顶宫的顺序走，园内接驳车很省脚力。"), S("Allow 4–5 hours; descend into the underground palace for the golden hall and the reclining Buddha.", "留 4–5 小时；一定要下到地宫看金色千佛殿与卧佛。")], fee: S("¥160 list price, ¥145 online or for overseas visitors; concession ¥80", "挂牌全票 ¥160，线上及外籍游客票约 ¥145；儿童/学生/长者优待票 ¥80"), when: S("Mar–Oct 08:30–17:30; Nov–Feb 09:00–17:00; Foding Palace closes at 17:00", "3–10 月 08:30–17:30；11–2 月 09:00–17:00；佛顶宫 17:00 关闭"), img: 'assets/images/nanjing-niushoushan.webp' }
      ],
      plan: [
        { k: S('Day 1 · Ming Nanjing', '第 1 天 · 明代南京'), items: [S('Sun Yat-sen Mausoleum and Ming Xiaoling', '中山陵与明孝陵'), S('Walk a section of the city wall', '走一段明城墙'), S('Evening: Confucius Temple', '傍晚：夫子庙')] },
        { k: S('Day 2 · Museums & river', '第 2 天 · 博物馆与秦淮'), items: [S('Nanjing Museum', '南京博物院'), S('Presidential Palace', '总统府'), S('Qinhuai River boat at night', '夜游秦淮河')] },
        { k: S('Day 3 · Buddhist architecture', '第 3 天 · 佛教建筑'), items: [S('Morning: depart for Niushou Mountain in Jiangning', '上午：前往江宁牛首山'), S('Foding Temple, Foding Pagoda and the golden Foding Palace', '佛顶寺、佛顶塔与金色佛顶宫'), S('Descend into the underground palace, then return to the centre', '下地宫参观，之后返回市区')] }
      ],
      tips: [S('The mausoleum has many steps — go early and bring water.', '中山陵台阶很多，早去并带水。'), S('Nanjing Museum is free but needs a reservation.', '南京博物院免费但需预约。'), S('Niushou Mountain is in Jiangning district — give it a separate half day.', '牛首山在江宁区，最好单独留半天。')]
    },
    {
      id: 'yangzhou', img: 'assets/images/yangzhou.webp', region: S('Jiangsu', '江苏'),
      days: S('1–2 days', '1–2 天'), budget: S('¥350–550 / day', '¥350–550 / 天'),
      lede: S('A garden city on the Grand Canal, famous for its slim West Lake and slow morning tea culture.', '大运河畔的园林城市，以瘦西湖与慢悠悠的早茶文化闻名。'),
      arrive: S('High-speed rail from Nanjing or Shanghai; Yangzhou East Station.', '高铁从南京或上海抵达扬州东站。'),
      stay: S('Stay near Slender West Lake or the old city centre.', '住瘦西湖附近或老城中心。'),
      blocks: [
        { t: S('Morning tea', '早茶'), d: S('Start the day with baozi and Dumpling Garden tea — a local ritual worth waking early for.', '用包子和富春茶社的早茶开启一天——值得早起的地方仪式。') },
        { t: S('Garden city', '园林之城'), d: S('Ge Garden and He Garden showcase Yangzhou\'s refined garden design.', '个园与何园展现扬州精致的园林艺术。') }
      ],
      highlights: [
        { t: S('Slender West Lake', '瘦西湖'), d: S('A long, narrow lake park with bridges and pavilions.', '狭长的湖上园林，桥与亭台相映。'), intro: S("A narrow lake garden with willow banks, the Five-Pavilion Bridge and the Twenty-Four Bridge. It is Yangzhou's flagship sight and deserves half a day.", "狭长湖面上分布着五亭桥、二十四桥与长堤春柳，是扬州最有代表性的园林式湖区，值得留半天。"), how: [S("Enter at the South Gate and walk north to the Twenty-Four Bridge; a boat back saves the return walk.", "南门进，往北走到二十四桥；坐船回南门省一段路。"), S("Morning light is best on the Five-Pavilion Bridge.", "五亭桥在晨光里最好看。"), S("A ticket plus boat combination is around ¥110–158.", "门票加游船套票约 ¥110–158。")], fee: S("¥100 peak (Feb–Oct); ¥60 low season (Nov–Jan); boat extra ¥55–100", "旺季 ¥100（2–10 月），淡季 ¥60（11–1 月）；游船另约 ¥55–100"), when: S("06:00–17:30", "06:00–17:30"), img: 'assets/images/yangzhou.webp' },
        { t: S('Ge Garden', '个园'), d: S('Famous for its four-season rockeries.', '以四季假山著称。'), intro: S("A salt merchant's garden built around four rockeries representing the four seasons. The bamboo-lined paths and the spring rockery are the signature.", "盐商宅园，以四组分别表现春夏秋冬的假山著名。竹林小径与春山是这里最有代表性的画面。"), how: [S("Follow the seasonal rockeries in order — spring, summer, autumn, winter.", "按春夏秋冬的顺序看四组假山。"), S("Allow 60–90 minutes; it pairs easily with He Garden or the old city.", "留 60–90 分钟，和何园或老城放在一天很顺。"), S("Morning is quieter than the afternoon tour groups.", "上午比下午的旅行团安静。")], fee: S("¥48 peak (Feb–Oct); ¥30 low season (Nov–Jan)", "旺季 ¥48（2–10 月），淡季 ¥30（11–1 月）"), when: S("07:15–17:15", "07:15–17:15"), img: 'assets/images/yangzhou2.webp' },
        { t: S('Daming Temple', '大明寺'), d: S('Ancient temple overlooking the city.', '俯瞰全城的古刹。'), intro: S("A Buddhist temple on a low hill north of the old city, best known as the place where the monk Jianzhen taught before his journeys to Japan. The hilltop hall looks out over Slender West Lake.", "城北蜀冈上的佛寺，因鉴真东渡前在此讲经授戒而闻名。山顶殿堂可以远眺瘦西湖。"), how: [S("Start at the gate and walk up through the main halls to the Qixia Pagoda viewpoint.", "从山门进入，沿主殿一路上到栖灵塔观景点。"), S("Combine it with Slender West Lake — the two sites are next to each other.", "和瘦西湖一起看，两地相邻。"), S("Allow 60–90 minutes.", "留 60–90 分钟。")], fee: S("¥48 peak (Feb–Oct); ¥30 low season (Nov–Jan)", "旺季 ¥48（2–10 月），淡季 ¥30（11–1 月）"), when: S("08:00–17:00, last entry 16:30", "08:00–17:00，16:30 停止入园"), img: 'assets/images/yangzhou-daming.webp' }
      ],
      plan: [
        { k: S('Day 1 · Classic Yangzhou', '第 1 天 · 经典扬州'), items: [S('Morning tea at a famous teahouse', '名茶社吃早茶'), S('Slender West Lake and Daming Temple next door', '瘦西湖与旁边的大明寺'), S('Evening stroll by the canal', '傍晚运河边散步')] },
        { k: S('Day 2 · Gardens', '第 2 天 · 园林'), items: [S('Ge Garden and He Garden', '个园与何园'), S('Old street of Dongguan', '东关老街'), S('Depart', '返程')] }
      ],
      tips: [S('Teahouses get crowded — arrive before 8am.', '茶社很热闹，8 点前到较好。'), S('Slender West Lake is best in spring and autumn.', '瘦西湖春秋两季最美。')]
    },
    {
      id: 'wuzhen', img: 'assets/images/wuzhen.webp', region: S('Zhejiang', '浙江'),
      days: S('1–2 days', '1–2 天'), budget: S('¥300–500 / day', '¥300–500 / 天'),
      lede: S('One of the best-known Jiangnan water towns: whitewashed houses, stone bridges and canals at night.', '最知名的江南水乡之一：白墙黛瓦、石桥与夜色中的水巷。'),
      arrive: S('Bus or private transfer from Hangzhou or Shanghai; about 1–2 hours.', '从杭州或上海乘大巴/包车约 1–2 小时。'),
      stay: S('Sleep inside the West Scenic Zone for the best night atmosphere and early-morning quiet.', '住西栅景区内，夜景最好、清晨也安静。'),
      blocks: [
        { t: S('West vs East', '西栅与东栅'), d: S('The West Scenic Zone is larger and better restored; the East is more lived-in. Tickets are separate.', '西栅更大、修复更好；东栅更有生活气。门票分开卖。') },
        { t: S('Night boats', '夜游船'), d: S('A boat through the lit canals is the signature Wuzhen experience.', '坐船穿过灯火水巷是乌镇的招牌体验。') }
      ],
      highlights: [
        { t: S("Wuzhen East & West Zones", "乌镇东栅与西栅"), d: S("East for daytime life, West for lantern-lit canals and night views.", "东栅看生活，西栅看灯影夜景。"), intro: S("Wuzhen is one water town split into two ticketed zones. The East Zone keeps old workshops, shadow-puppet theatre and residential lanes; the West Zone is the larger, carefully restored half where almost all the famous night views happen. They sit a short walk apart but have separate tickets — a combined ticket is the good-value choice if you want both.", "乌镇是一座水乡、分成两个分别售票的景区。东栅保留老作坊、皮影戏与民居巷弄；西栅更大、修复更完整，几乎所有著名夜景都在这里。两区步行可达但门票分开，两区都想看就买联票更划算。"), how: [S("East Zone by day: old workshops, the shadow-puppet show and canal-side houses; allow half a day.", "白天逛东栅：老作坊、皮影戏与临水民居，留半天。"), S("West Zone from late afternoon into evening: walk the boardwalk from Ruyi Bridge to the White Lotus Pagoda and stay for the lights.", "西栅从傍晚玩到夜里：沿如意桥走到白莲塔的栈道，留下来看灯。"), S("Enter the West Zone before 17:00 and one ticket covers both afternoon and night; a shared one-way boat is ¥60 per person, private boat ¥480.", "17:00 前进西栅，一张票可看下午与夜景；拼船单程 ¥60/人，包船 ¥480。")], fee: S("East Zone ¥110; West Zone ¥150; East + West combined ticket ¥190. Shared boat ¥60 one way; private boat ¥480.", "东栅 ¥110；西栅 ¥150；东西栅联票 ¥190。拼船单程 ¥60/人，包船 ¥480。"), when: S("East Zone 07:00–18:00; West Zone 09:00–22:00.", "东栅 07:00–18:00；西栅 09:00–22:00。"), img: 'assets/images/wuzhen.webp' },
      ],
      plan: [
        { k: S('Day 1 · Water town', '第 1 天 · 水乡'), items: [S('Arrive and check into the West Zone', '抵达并入住西栅'), S('Wander the canals and old workshops', '逛水巷与老作坊'), S('Night boat ride', '夜游船')] },
        { k: S('Day 2 · Slow morning', '第 2 天 · 慢早晨'), items: [S('Sunrise on the canals', '运河边的清晨'), S('East Scenic Zone', '东栅'), S('Return to Hangzhou/Shanghai', '返回杭州/上海')] }
      ],
      tips: [S('Stay overnight — day trippers miss the best lit-up hours.', '建议住一晚，当日往返会错过最美的亮灯时段。'), S('The West Zone ticket is pricier but worth it.', '西栅门票较贵，但值。')]
    },
    {
      id: 'huangshan', img: 'assets/images/huangshan.webp', region: S('Anhui', '安徽'),
      days: S('2–3 days', '2–3 天'), budget: S('¥500–800 / day', '¥500–800 / 天'),
      lede: S('China\'s most famous granite mountain, with sea-of-clouds views and pine trees clinging to the cliffs.', '中国最著名花岗岩名山，云海与峭壁上的松树闻名。'),
      arrive: S('High-speed rail to Huangshan North, then a bus to the mountain base at Tangkou.', '高铁到黄山北站，再乘大巴到汤口登山口。'),
      stay: S('Stay at the mountain summit for sunrise, or in Tangkou at the base for lower prices.', '看日出住山顶，或住山脚汤口更便宜。'),
      blocks: [
        { t: S('Cable cars', '索道'), d: S('Two cable lines cut the climb. Most visitors go up by cable and hike between peaks.', '两条索道可减少攀登。多数游客索道上山、峰间徒步。') },
        { t: S('Weather', '天气'), d: S('Cloud and rain are common; check the forecast and bring a raincoat, not an umbrella.', '多云多雨，看天气预报，带雨衣而非雨伞。') },
        { t: S('Sunrise', '日出'), d: S('Stay overnight on the summit if you want the classic sunrise over the clouds.', '想看经典云海日出，需在山顶住一晚。') }
      ],
      highlights: [
        { t: S('Huangshan peaks', '黄山群峰'), d: S('Granite peaks and the famous Guest-Greeting Pine.', '花岗岩群峰与著名的迎客松。'), intro: S("A granite massif of strange-shaped pines, vertical peaks and viewing platforms above a sea of cloud. The classic route links a cable car up, Guest-Greeting Pine and a summit loop.", "花岗岩峰林、奇松与云海之上的观景台组成黄山。经典路线是索道上山、迎客松、再走一圈峰间环线。"), how: [S("Book the ¥190 ticket via the official Huangshan platform and choose your entry gate and time slot.", "在「黄山旅游官方平台」订 ¥190 门票，并选定进山方向与时段。"), S("Take Yun Valley cable up (¥80) and Jade Screen down (¥90) to save your legs.", "云谷索道上（¥80）、玉屏索道下（¥90），省很多体力。"), S("Once you check in on day one, the ticket allows re-entry for three consecutive days.", "第一天检票后，门票三天内可多次入园。")], fee: S("¥190 peak (21 Jan–19 Dec); ¥150 winter (20 Dec–20 Jan); cable cars ¥80 / ¥90 one way peak, ¥65 / ¥75 winter", "平旺季 ¥190（1 月 21 日–12 月 19 日），冬游 ¥150（12 月 20 日–1 月 20 日）；索道单程平旺季 ¥80 / ¥90，冬游 ¥65 / ¥75"), when: S("Gate around 07:00–16:40; summit areas open longer", "山门约 07:00–16:40；山上区域开放更晚"), img: 'assets/images/huangshan.webp' },
        { t: S('Sea of clouds', '云海'), d: S('Best at dawn after rain.', '雨后清晨最佳。'), intro: S("A weather phenomenon rather than a separate site: cloud filling the valleys below the peaks, most likely after rain and at sunrise. It is one of the reasons to stay overnight on the mountain.", "不是独立景点，而是一种天气景观：云雾填满峰下山谷，雨后与日出时最常见。这也是值得在山上住一晚的理由。"), how: [S("Check sunrise time and be at Guangming Ding or a west-facing viewpoint 40 minutes early.", "查好日出时间，提前 40 分钟到光明顶或朝西的观景点。"), S("Cloud probability is highest in late spring and after rain clears.", "春末和雨过天晴时看到云海的概率最高。"), S("It is included in the Huangshan ticket — no extra fee.", "包含在黄山门票内，不另收费。")], fee: S("Included in Huangshan entrance ticket", "包含在黄山景区门票内"), when: S("Best at sunrise, roughly 05:30–07:00 depending on season", "以日出前后最佳，约 05:30–07:00，随季节变化"), img: 'assets/images/huangshan2.webp' },
        { t: S("Where to stay & get there", "住宿与交通"), d: S("Sleep in Tangkou for the mountain; in the village or Yixian for Hongcun.", "上山住汤口，宏村住村内或黟县。"), intro: S("Huangshan Scenic Area and Hongcun are not in the same place — plan them as two separate bases about an hour apart. For the mountain, stay in Tangkou town just below the South Gate: it has the shuttle terminal, cable cars, cheap hotels and night-time supplies. For Hongcun, sleep inside the village for the dawn and dusk light, or in Yixian county town for better value and easier transport.", "黄山风景区与宏村并不在同一处，相距约一小时，要按两个住宿点来安排。上山住南大门下方的汤口镇：换乘中心、索道、平价酒店与夜间补给都在这里。去宏村则住村内，方便拍清晨与黄昏；想省钱、交通方便可住黟县县城。"), how: [S("Huangshan North station → South Gate: tourist shuttle about ¥20–33, roughly 50–70 minutes. From the South Gate transfer centre take the ¥19 shuttle to the Yungu or Ciguang cable base. Tangkou town is a 5–10 minute walk from the transfer centre.", "黄山北站→南大门：旅游专线约 ¥20–33，约 50–70 分钟。到南大门换乘中心后坐 ¥19 景区交通车到云谷或慈光阁索道站；汤口镇离换乘中心步行 5–10 分钟。"), S("Tangkou / South Gate → Hongcun: direct bus about ¥23, about 1 hour; Huangshan North station → Hongcun about ¥33, around 1 hour. A shared taxi from the station is about ¥40 per person; a private car for a day about ¥300.", "汤口/南大门→宏村：直达班车约 ¥23，约 1 小时；黄山北站→宏村约 ¥33，约 1 小时。车站拼车约 ¥40/人，包车一天约 ¥300。"), S("Where to sleep: Tangkou has chain hotels from about ¥150–400 a night; summit hotels cost much more but save the dawn climb. In Hongcun, converted old-house guesthouses run about ¥150–500; stay at least one night to see the village empty at dawn and lit at night.", "住宿：汤口连锁酒店约 ¥150–400/晚；山顶酒店贵得多，但省去凌晨爬山。宏村内老宅客栈约 ¥150–500，住一晚才能看到清晨空巷与夜里灯光。")], fee: S("Shuttle Huangshan North → South Gate about ¥20–33; scenic-area shuttle ¥19; South Gate → Hongcun about ¥23; North station → Hongcun about ¥33.", "黄山北站→南大门专线约 ¥20–33；景区换乘车 ¥19；南大门→宏村约 ¥23；北站→宏村约 ¥33。"), when: S("Tangkou is open year-round; mountain shuttles run in daylight and summit hotels must be booked well ahead.", "汤口镇全年可住；景区交通车白天运行，山顶酒店需提前很久预订。"), img: 'assets/images/huangshan-tangkou.webp' },
      ],
      plan: [
        { k: S('Day 1 · Up the mountain', '第 1 天 · 上山'), items: [S('Cable car up, hike the peaks', '索道上山，徒步群峰'), S('Guest-Greeting Pine and viewpoint loop', '迎客松与观景环线'), S('Overnight at the summit', '山顶住宿')] },
        { k: S('Day 2 · Sunrise & down', '第 2 天 · 日出与下山'), items: [S('Sunrise viewpoint', '日出观景点'), S('Second cable line down', '第二条索道下山'), S('Hot spring or rest in Tangkou', '汤口泡温泉或休息')] }
      ],
      tips: [S('Book summit hotels well in advance — they sell out.', '山顶住宿要提前很久订，很容易满。'), S('Trails are steep; wear proper shoes.', '山路陡峭，穿合适的鞋。')]
    },
    {
      id: 'hongcun', img: 'assets/images/hongcun.webp', region: S('Anhui', '安徽'),
      days: S('1–2 days', '1–2 天'), budget: S('¥250–450 / day', '¥250–450 / 天'),
      lede: S('Three Hui-style villages in southern Anhui — Hongcun, Chengkan and Tangmo — with white walls, black tiles and night fish-lantern parades.', '皖南三座徽派古村——宏村、呈坎、唐模——白墙黛瓦，夜里还有鱼灯巡游。'),
      arrive: S('Huangshan North station is the gateway: direct bus to Hongcun about ¥33 / 1 hour; Chengkan about 30–40 minutes by taxi; Tangmo about 1 hour by car.', '黄山北站是门户：到宏村直达大巴约 ¥33、1 小时；呈坎打车约 30–40 分钟；唐模约 1 小时车程。'),
      stay: S('Stay inside Hongcun for dawn and dusk light (guesthouses ¥150–500); Chengkan has village stays by Yongxing Lake; for value and transport, base yourself in Yixian town.', '宏村住村内老宅客栈（¥150–500）拍晨昏；呈坎可住永兴湖边；想省钱与交通方便就住黟县县城。'),
      blocks: [
        { t: S('Three villages, one trip', '三村一线'), d: S('Hongcun, Chengkan and Tangmo are the core Hui-style villages. Chengkan is closest to Huangshan North station; Hongcun and Tangmo are about an hour away.', '宏村、呈坎、唐模是徽派古村的核心。呈坎离黄山北站最近，宏村与唐模约一小时车程。') },
        { t: S('Best light', '最佳光线'), d: S('Early morning and dusk, when the moon pond reflects the white walls and few tourists are around.', '清晨与黄昏，月沼倒映白墙、游客稀少。') },
        { t: S('Fish lantern nights', '鱼灯夜游'), d: S('Chengkan performs every night; Hongcun on Friday and Saturday; Tangmo most nights except Monday. Wangmantian and Zhanqi are the most traditional, but only around Lunar New Year.', '呈坎每晚都有；宏村周五、周六；唐模除周一外多数夜晚。汪满田与瞻淇最原生态，但只在正月前后。') },
      ],
      highlights: [
        { t: S("Hongcun", "宏村"), d: S("Moon Pond, South Lake and the UNESCO water-channel village.", "月沼、南湖与世界遗产水圳古村。"), intro: S("The best-known Hui village, laid out around the crescent Moon Pond and the larger South Lake with its painting bridge. White walls reflect in still water and channels run past every doorway. It is still lived in, so early morning and late evening are when it looks its best.", "最出名的徽派古村，以半月形月沼与画桥所在的南湖布局，白墙倒映水面、水圳流过门前。村里仍有人居住，清晨与傍晚最好看。"), how: [S("Walk Moon Pond, then South Lake and the Nanhu Study Hall, then the old lanes behind.", "月沼 → 南湖与南湖书院 → 后面的老巷。"), S("The ¥94 ticket is valid for several days and includes the fish-lantern parade on Friday and Saturday evenings, 18:30–19:30.", "¥94 门票多日有效，含周五、周六 18:30–19:30 的鱼灯巡游。"), S("Arrive before 07:00 for a reflection without tour groups; stay overnight to see the village after the day crowds leave.", "07:00 前到可拍到没有旅行团的倒影；住一晚能看到游客散去后的村子。")], fee: S("About ¥94 online, up to ¥104 at the gate; students half price. Fish-lantern nights included.", "线上约 ¥94，现场约 ¥104；学生半价。鱼灯夜场包含在门票内。"), when: S("Village open 24 hours; ticketed houses roughly 08:00–17:00; fish lantern Fri & Sat 18:30–19:30.", "村落全天开放；收费宅院约 08:00–17:00；鱼灯周五、周六 18:30–19:30。"), img: 'assets/images/hongcun.webp' },
        { t: S("Chengkan", "呈坎"), d: S("A thousand-year bagua village — the most reliable nightly fish lantern.", "千年八卦村，最稳定的每晚鱼灯表演。"), intro: S("Chengkan is a 1,000-year-old village laid out on a bagua pattern, with Yongxing Lake reflecting grey-tiled houses. It is the only Huizhou village with a fish-lantern show every single night of the year, so it is the safest choice if you want to guarantee seeing one.", "呈坎是依八卦布局的千年古村，永兴湖倒映青瓦老屋。这里是徽州唯一每晚都有鱼灯表演的村子，想保证看到鱼灯，选这里最稳妥。"), how: [S("Fish lanterns circle Yongxing Lake nightly — about 18:38–19:38 in winter, from 18:58 in summer; rain cancels the show.", "鱼灯每晚绕永兴湖巡游——冬季约 18:38–19:38，夏季 18:58 起；雨天停演。"), S("A lake-area ticket is about ¥65; the village combo ticket is about ¥103 and includes the parade and a firework finale.", "永兴湖区票约 ¥65；古村联票约 ¥103，含鱼灯巡游与烟花。"), S("Walk the bagua lanes in daylight, then return to the lake after dark for the lantern reflection.", "白天走八卦巷弄，天黑后回到湖边看鱼灯倒影。")], fee: S("Village combo about ¥103; lake-area fish-lantern ticket about ¥65.", "古村联票约 ¥103；永兴湖区鱼灯票约 ¥65。"), when: S("Village all day; fish lantern every night, roughly 18:38–19:58 by season (closed in rain).", "古村全天；鱼灯每晚演出，约 18:38–19:58 随季节调整，雨天取消。"), img: 'assets/images/hongcun-chengkan.webp' },
        { t: S("Tangmo", "唐模"), d: S("A water-street village with the giant \"flying giant fish\" lantern.", "水街古村，看六米「鳌鱼飞天」灯。"), intro: S("Tangmo is a quieter Hui village built along a water street, famous for the six-metre giant fish lantern that \"flies\" down the canal at night. It feels less commercial than Hongcun and pairs naturally with Chengkan in the same day.", "唐模是沿水街而建的安静徽村，最出名的是夜里\"飞\"过水巷的六米巨型鳌鱼灯。比宏村商业气淡，和呈坎放在同一天很顺。"), how: [S("The giant fish-lantern show starts around 19:18; it rests on Mondays and is cancelled in rain.", "鳌鱼灯约 19:18 开始；周一休演，雨天取消。"), S("Tangmo is about ¥58 (some platforms around ¥80); walk the water street, the Seven Wells and the Zhejiang clock tower.", "门票约 ¥58（部分平台约 ¥80）；逛水街、七眼井与浙江钟楼。"), S("Combine with Chengkan: the two villages are close, so do one by day and one after dark.", "与呈坎同游：两村距离近，一个白天看、一个晚上看。")], fee: S("About ¥58 (some platforms around ¥80); night fish-lantern show included.", "约 ¥58（部分平台约 ¥80）；夜间鱼灯表演包含在内。"), when: S("Village all day; giant fish lantern around 19:18, Monday rest and rain cancellation.", "村落全天；鳌鱼灯约 19:18，周一休演、雨天取消。"), img: 'assets/images/hongcun-tangmo.webp' },
      ],
      plan: [
        { k: S('Day 1 · Hongcun', '第 1 天 · 宏村'), items: [S('Arrive and check into a village guesthouse', '抵达入住村内老宅'), S('Moon Pond, South Lake and the old lanes', '月沼、南湖与老巷'), S('Friday or Saturday: fish-lantern parade at 18:30', '周五或周六：18:30 鱼灯巡游')] },
        { k: S('Day 2 · Chengkan & Tangmo', '第 2 天 · 呈坎与唐模'), items: [S('Chengkan bagua lanes and Yongxing Lake in daylight', '白天看呈坎八卦巷与永兴湖'), S('Tangmo water street and the Seven Wells', '唐模水街与七眼井'), S('Night fish lantern: Chengkan nightly or Tangmo except Monday', '夜看鱼灯：呈坎每晚或唐模（周一除外）')] },
      ],
      tips: [S('Chengkan is the only village with fish lanterns every night — the safest bet if you have one evening.', '呈坎是唯一每晚都有鱼灯的村——只有一个晚上时选它最稳。'), S('Wangmantian and Zhanqi fish lanterns are the most traditional but run mainly around Lunar New Year.', '汪满田与瞻淇的鱼灯最原生态，但主要在正月前后。')]
    }
  ];

  var MODE_META = {
 "travel": {
  "en": "Travel",
  "zh": "旅行",
  "enD": "Culture, family, food, city life & nature",
  "zhD": "文化旅行 · 家庭旅行 · 美食 · 城市生活 · 自然体验"
 },
 "business": {
  "en": "Business",
  "zh": "商务",
  "enD": "Business visits, company tours, market research & trade",
  "zhD": "商务访问 · 企业参访 · 市场考察 · 供应链与贸易"
 },
 "special": {
  "en": "Special Trips",
  "zh": "特殊行程",
  "enD": "Photo shoots, anniversaries, weddings, wellness & extended stays",
  "zhD": "旅拍 · 纪念日 · 婚礼 · 康养照护 · 长期停留"
 }
};
  var MODE_ORDER = ["travel", "business", "special"];
  var CITY_MODES = {
 "shanghai": {
  "travel": {
   "lede": {
    "en": "Old and new China side by side: free walks, serious museums and a skyline that needs no ticket.",
    "zh": "新旧中国在同一座城并肩：免费步道、扎实的博物馆，还有不需要门票的天际线。"
   },
   "items": [
    {
     "en": "Morning at Yu Garden and the old bazaar; afternoon on Wukang Road and the former French concession.",
     "zh": "上午豫园与老城厢，下午武康路与原法租界。"
    },
    {
     "en": "Dusk on the Bund, then the lights of Nanjing Road.",
     "zh": "傍晚外滩蓝调，之后南京路看灯。"
    },
    {
     "en": "Shanghai Tower deck for the full skyline; on rainy days, Shanghai Museum or Power Station of Art.",
     "zh": "上海中心观光厅看全景；雨天改去上海博物馆或 PSA。"
    },
    {
     "en": "Take a Bund-view suite and leave the morning for breakfast and the river — no checklist.",
     "zh": "选外滩景观套房，把早晨留给早餐和江景，不排景点清单。"
    }
   ],
   "note": {
    "en": "The Bund is free; book the observation deck online in advance for a timed slot.",
    "zh": "外滩免费；观光厅需提前网上订分时票。"
   }
  },
  "business": {
   "lede": {
    "en": "China's business capital: Lujiazui's financial towers, Jing'an and People's Square for meetings, two airports and four high-speed rail stations.",
    "zh": "中国的商务中心：陆家嘴金融城、静安与人民广场的会议资源，两大机场加四座高铁站衔接全国。"
   },
   "items": [
    {
     "en": "Base in Lujiazui or Jing'an — business centres, interpretation and meeting rooms are on site, and client visits are half a day apart at most.",
     "zh": "住陆家嘴或静安——商务中心、同传与会议室齐备，客户拜访半天内基本都能覆盖。"
    },
    {
     "en": "Pair a tower-top meeting with a client dinner: private rooms on the Bund or in Xintiandi work best for hosting.",
     "zh": "高楼会议之后接客户晚宴：外滩或新天地的包间最适合招待。"
    },
    {
     "en": "Hongqiao hub puts the airport and high-speed rail together — same-day client visits across the Yangtze Delta are realistic.",
     "zh": "虹桥枢纽把机场与高铁连成一体，长三角当日往返拜访客户很现实。"
    },
    {
     "en": "Market research: Yu Garden, Nanjing Road and Xintiandi show how premium retail and F&B brands localise for China.",
     "zh": "市场考察：豫园、南京路与新天地，看零售与餐饮品牌如何做中国本土化。"
    }
   ],
   "note": {
    "en": "In exhibition season (such as CIIE) hotels fill up fast and rates jump — book two to three months ahead.",
    "zh": "展会旺季（如进博会）酒店紧张且涨价，至少提前两三个月订。"
   }
  },
  "special": {
   "lede": {
    "en": "International-standard clinics, serviced apartments and mature city services make Shanghai the practical base for longer stays, milestone trips and wedding planning.",
    "zh": "国际诊所、服务式公寓与成熟的城市配套，让上海成为长期停留、纪念之旅与婚礼筹备最省心的基地。"
   },
   "items": [
    {
     "en": "Photo shoots: the Bund at blue hour, Wukang Road and the plane-tree lanes of the former French concession.",
     "zh": "旅拍：蓝调时刻的外滩、武康路与法租界梧桐街巷。"
    },
    {
     "en": "Anniversaries & weddings: Bund-view banquet halls, garden terraces and private riverside dining.",
     "zh": "纪念日与婚礼：外滩景观宴会厅、花园露台与江边私宴。"
    },
    {
     "en": "Extended stays & care: international clinics, long-stay serviced apartments and same-day rail links across the Delta.",
     "zh": "长期停留与照护：国际诊所、长住服务式公寓，高铁当日通达长三角。"
    }
   ],
   "note": {
    "en": "Long-stay apartments need a registered address for residence registration — confirm with the landlord or hotel before booking.",
    "zh": "长住公寓办理住宿登记需有合规地址，订房前先向房东或酒店确认。"
   }
  }
 },
 "suzhou": {
  "travel": {
   "lede": {
    "en": "A city of classical gardens and canals, with a museum scene to match — the UNESCO sites are the draw.",
    "zh": "古典园林与水巷之城，博物馆同样精彩——世界遗产是核心看点。"
   },
   "items": [
    {
     "en": "Humble Administrator's Garden early, then Suzhou Museum and Lion Grove Garden.",
     "zh": "清早拙政园，接着苏州博物馆与狮子林。"
    },
    {
     "en": "Lingering Garden for rockeries and spatial design.",
     "zh": "留园看假山与空间布局。"
    },
    {
     "en": "Walk Pingjiang Road and take a canal boat in the evening.",
     "zh": "傍晚逛平江路并坐水巷游船。"
    },
    {
     "en": "Stay inside the old town near Pingjiang Road and step out onto canals at dawn.",
     "zh": "住平江路附近老城内，清晨出门就是水巷。"
    }
   ],
   "note": {
    "en": "Buy garden tickets online; entry is often timed and sells out on holidays.",
    "zh": "园林票网上买，常分时段、节假日易售罄。"
   }
  },
  "business": {
   "lede": {
    "en": "A manufacturing and garden city on the Shanghai–Nanjing line; the SIP business district near Jinji Lake hosts many foreign firms.",
    "zh": "沪宁线上的制造业与园林城市；金鸡湖畔的工业园区聚集大量外资企业。"
   },
   "items": [
    {
     "en": "Stay near Jinji Lake for modern business hotels and quick access to SIP offices.",
     "zh": "住金鸡湖附近，现代商务酒店多、到园区公司快。"
    },
    {
     "en": "Pair a factory or supplier visit with a formal dinner in a garden-side private room.",
     "zh": "参观工厂或供应商之后，安排在园林旁包间正式晚宴。"
    },
    {
     "en": "Shanghai Hongqiao is 25–30 minutes by rail — same-day meetings in both cities are easy.",
     "zh": "高铁 25–30 分钟到上海虹桥，两城当日会议很方便。"
    },
    {
     "en": "Supply chain: SIP manufacturing and biomedical clusters make supplier audits and factory visits efficient.",
     "zh": "供应链：园区制造与生物医药集群，供应商审核与工厂参访效率高。"
    }
   ],
   "note": {
    "en": "Garden tickets are often timed; book online and arrive early if a visit is on the agenda.",
    "zh": "园林票常分时段，若安排参观请网上订票并早到。"
   }
  },
  "special": {
   "lede": {
    "en": "Gardens, old canals and a quieter pace make Suzhou a favourite for wedding photography, anniversaries and restorative breaks.",
    "zh": "园林、水巷与安静节奏，让苏州成为婚礼摄影、纪念日与康养慢假的热门选择。"
   },
   "items": [
    {
     "en": "Photo shoots: Humble Administrator's Garden at dawn, Pingjiang Road's stone bridges and a silk-qipao session.",
     "zh": "旅拍：清晨拙政园、平江路石桥，再来一套丝绸旗袍写真。"
    },
    {
     "en": "Weddings & anniversaries: a garden-side ceremony, a canal-side private dinner and a hand-rowed boat for two.",
     "zh": "婚礼与纪念日：园林旁仪式、水巷私宴与双人手摇船。"
    },
    {
     "en": "Wellness & slow stays: teahouse mornings, a quiet old-town guesthouse and 25-minute rail access to Shanghai's international clinics.",
     "zh": "康养与慢住：茶馆清晨、老城安静客栈，25 分钟高铁可达上海国际医疗。"
    }
   ],
   "note": {
    "en": "Garden photography needs an advance ticket and an early slot — morning light and smaller crowds are both worth it.",
    "zh": "园林旅拍要提前订票并选早场——光线好、人也少。"
   }
  }
 },
 "wuxi": {
  "travel": {
   "lede": {
    "en": "Taihu views, a monumental Buddha and an old canal street cover Wuxi's essentials.",
    "zh": "太湖风光、恢弘大佛与古运河街，覆盖无锡精华。"
   },
   "items": [
    {
     "en": "Morning at Turtle Head Park for Taihu views.",
     "zh": "上午鼋头渚看太湖。"
    },
    {
     "en": "Afternoon at the Lingshan Grand Buddha.",
     "zh": "下午看灵山大佛。"
    },
    {
     "en": "Evening on Nanchang Street by the old canal.",
     "zh": "傍晚逛古运河边的南长街。"
    },
    {
     "en": "Stay beside Taihu and wake to lake views instead of a city rush.",
     "zh": "住太湖边，醒来就是湖景，不必赶城市节奏。"
    }
   ],
   "note": {
    "en": "Lingshan is a themed park some distance from the centre — transport and time need planning.",
    "zh": "灵山是主题园区、离市区远，交通和时间都要规划。"
   }
  },
  "business": {
   "lede": {
    "en": "A lakeside manufacturing hub on the Shanghai–Nanjing line, known for industry and a growing convention scene.",
    "zh": "沪宁线上的太湖制造重镇，工业基础雄厚、会展业成长中。"
   },
   "items": [
    {
     "en": "Stay in the city centre or beside Taihu for business hotels with lake views for clients.",
     "zh": "住市中心或太湖边，商务酒店带湖景，适合招待客户。"
    },
    {
     "en": "Combine a supplier visit with a Taihu-side dinner for a memorable client evening.",
     "zh": "供应商拜访之后安排太湖边晚宴，招待效果更好。"
    },
    {
     "en": "Wuxi Station sits on the main high-speed line — Shanghai and Nanjing are about an hour away.",
     "zh": "无锡站在沪宁高铁主线上，到上海、南京约一小时。"
    },
    {
     "en": "Supply chain: the Taihu industrial belt is strong in precision manufacturing, electronics and new energy.",
     "zh": "供应链：太湖工业带在精密制造、电子与新能源领域集中。"
    }
   ],
   "note": {
    "en": "Lingshan is well outside the centre — allow a full half a day if it is on the schedule.",
    "zh": "灵山离市区较远，若安排行程请预留整整半天。"
   }
  },
  "special": {
   "lede": {
    "en": "Taihu lake scenery and hot-spring resorts suit a low-key restorative break, though Wuxi works better as a short add-on than a long-stay base.",
    "zh": "太湖风光与温泉度假适合低调的康养休整，但无锡更适合短停或顺访，而非长期驻地。"
   },
   "items": [
    {
     "en": "Wellness: lakefront resort hotels and hot springs around Taihu for a gentle two-day reset.",
     "zh": "康养：太湖边度假酒店与温泉，适合两天的温和休整。"
    },
    {
     "en": "Anniversaries: a Taihu sunset dinner followed by an evening boat on the old canal.",
     "zh": "纪念日：太湖日落晚餐，加一段古运河夜游船。"
    },
    {
     "en": "Photo shoots: Turtle Head Park's lakeside bridges and the spring cherry blossom season.",
     "zh": "旅拍：鼋头渚湖畔石桥，以及春季樱花季。"
    }
   ],
   "note": {
    "en": "For extended stays or specialist medical care, base in Shanghai or Nanjing and visit Wuxi by high-speed rail.",
    "zh": "长期停留或专科医疗更适合住上海、南京，再乘高铁顺访无锡。"
   }
  }
 },
 "changzhou": {
  "travel": {
   "lede": {
    "en": "A canal city with a big temple, old lanes and a theme park for families.",
    "zh": "运河城市，有大寺、老街，也有适合亲子的主题乐园。"
   },
   "items": [
    {
     "en": "Morning at Tianning Temple and the pagoda.",
     "zh": "上午天宁寺与宝塔。"
    },
    {
     "en": "Afternoon on Qingguo Lane old street.",
     "zh": "下午青果巷老街。"
    },
    {
     "en": "Evening walk along the Grand Canal.",
     "zh": "傍晚逛古运河。"
    },
    {
     "en": "China Dinosaur Park is a full-day family highlight — plan it as the anchor.",
     "zh": "中华恐龙园是亲子一整天的重头戏，可作核心安排。"
    }
   ],
   "note": {
    "en": "The Grand Canal runs through the centre — an evening walk needs no ticket or planning.",
    "zh": "大运河穿城而过，傍晚散步无需门票、也无需特别计划。"
   }
  },
  "business": {
   "lede": {
    "en": "A manufacturing city between Nanjing and Shanghai on the high-speed line, with industrial parks and a growing business base.",
    "zh": "沪宁高铁之间的制造业城市，工业园区聚集、商务基础稳步增长。"
   },
   "items": [
    {
     "en": "Stay near the station or city centre for fast rail links and client access.",
     "zh": "住车站或市中心附近，高铁与客户拜访都快。"
    },
    {
     "en": "Combine an industrial-park visit with a dinner on Qingguo Lane's old street.",
     "zh": "园区参观之后，安排在青果巷老街晚餐。"
    },
    {
     "en": "Same-day meetings in both Nanjing and Shanghai are realistic from here.",
     "zh": "从这里当天往返南京、上海开会都很现实。"
    },
    {
     "en": "Supply chain: industrial parks here are a practical stop for equipment, components and new-energy suppliers.",
     "zh": "供应链：园区适合考察设备、零部件与新能源供应商。"
    }
   ],
   "note": {
    "en": "Theme parks need a full separate day — do not mix them into a business schedule.",
    "zh": "主题乐园需单独留一整天，不要塞进商务日程。"
   }
  },
  "special": {
   "lede": {
    "en": "Canal-side calm and a full-day family theme park make Changzhou a relaxed short milestone trip rather than a long-stay base.",
    "zh": "运河边的安静与整日亲子乐园，让常州适合轻松的短期纪念之旅，而非长期驻地。"
   },
   "items": [
    {
     "en": "Family milestone: China Dinosaur Park for a full day of rides, built around a birthday or family anniversary.",
     "zh": "家庭纪念：中华恐龙园玩满一整天，适合生日或家庭纪念。"
    },
    {
     "en": "Photo shoots: Qingguo Lane's white walls and the Grand Canal bridges at dusk.",
     "zh": "旅拍：青果巷白墙与傍晚的大运河石桥。"
    },
    {
     "en": "Slow break: a quiet canal-side hotel and an unhurried morning at Tianning Temple.",
     "zh": "慢休整：运河边安静酒店，天宁寺从容过一个上午。"
    }
   ],
   "note": {
    "en": "Changzhou works best as a one-to-two night break from Shanghai or Nanjing; longer stays are better based in those hubs.",
    "zh": "常州适合从上海或南京出发住一两晚；更久的停留建议以上海、南京为基地。"
   }
  }
 },
 "hangzhou": {
  "travel": {
   "lede": {
    "en": "The classic Jiangnan landscape — lake, tea hills, ancient temples, old merchant houses and a wetland — all within easy reach.",
    "zh": "经典江南景致——湖、茶山、古刹、巨商故居与湿地——都在近处。"
   },
   "items": [
    {
     "en": "Cycle the Su Causeway, then boat to the islands in West Lake.",
     "zh": "骑车游苏堤，再坐船到西湖湖心岛。"
    },
    {
     "en": "Longjing tea village, Lingyin Temple and the Feilai Feng carvings.",
     "zh": "龙井村、灵隐寺与飞来峰石刻。"
    },
    {
     "en": "Hu Xueyan's Former Residence and Chenghuang Pavilion above Hefang Street.",
     "zh": "胡雪岩故居与河坊街上的城隍阁。"
    },
    {
     "en": "Xixi Wetland by electric boat and boardwalk west of the city.",
     "zh": "城西西溪湿地，坐电动船与走栈道。"
    },
    {
     "en": "Stay by the lake and start the day with a slow walk rather than a schedule.",
     "zh": "住湖边，用一段慢走而不是日程表开启一天。"
    }
   ],
   "note": {
    "en": "Lingyin Temple is free but needs an advance reservation; book at least a day ahead and consider a guide (get your guide).",
    "zh": "灵隐寺免费但需提前预约，至少提前一天办理，并考虑请向导讲解。"
   }
  },
  "business": {
   "lede": {
    "en": "A digital-economy and e-commerce hub with strong conference facilities, one hour from Shanghai.",
    "zh": "数字经济与电商重镇，会展设施完善，距上海一小时高铁。"
   },
   "items": [
    {
     "en": "Stay near Wulin or the lake for conference venues, business hotels and client dinners.",
     "zh": "住武林或西湖附近，会展场地、商务酒店与客户晚宴都方便。"
    },
    {
     "en": "Pair a meeting with a refined lake-view dinner to impress visiting clients.",
     "zh": "会议之后安排湖景精致晚宴，招待来访客户很得体。"
    },
    {
     "en": "Hangzhou East links by high-speed rail to Shanghai in about an hour for same-day commuting.",
     "zh": "杭州东站高铁约一小时到上海，当日通勤可行。"
    },
    {
     "en": "Market & digital: e-commerce, livestream commerce and digital-payment operators are headquartered here.",
     "zh": "市场与数字：电商、直播与移动支付企业总部集中，适合数字渠道考察。"
    }
   ],
   "note": {
    "en": "Conference and hotel demand peaks during major expos — reserve early.",
    "zh": "大型展会期间会场与酒店紧张，请尽早预订。"
   }
  },
  "special": {
   "lede": {
    "en": "West Lake, tea hills and Xixi Wetland make Hangzhou one of East China's strongest bases for photo shoots, weddings, wellness and extended stays.",
    "zh": "西湖、茶山与西溪湿地，让杭州成为华东最适合旅拍、婚礼、康养与长期停留的城市之一。"
   },
   "items": [
    {
     "en": "Photo shoots: Su Causeway at sunrise, Longjing tea terraces, Hu Xueyan's Former Residence and Xixi Wetland.",
     "zh": "旅拍：清晨苏堤、龙井茶田、胡雪岩故居与西溪湿地。"
    },
    {
     "en": "Weddings & anniversaries: lakeside ceremony venues, tea-hill banquets and a private boat on West Lake.",
     "zh": "婚礼与纪念日：湖畔仪式场地、茶山宴会与西湖私船。"
    },
    {
     "en": "Wellness & long stays: tea-country guesthouses, Xixi wetland retreats and a one-hour rail link to Shanghai for specialist care.",
     "zh": "康养与长住：茶乡民宿、西溪湿地静修，高铁一小时到上海享专科医疗。"
    }
   ],
   "note": {
    "en": "West Lake is most photogenic at sunrise and blue hour; book lakeside wedding venues several months ahead.",
    "zh": "西湖最美光线在日出与蓝调时刻；湖畔婚礼场地建议提前数月预订。"
   }
  }
 },
 "nanjing": {
  "travel": {
   "lede": {
    "en": "Ming walls, imperial and republican mausoleums, a golden Buddhist palace and a lantern-lit river.",
    "zh": "明城墙、明清与民国陵寝、金色佛顶宫与灯火秦淮。"
   },
   "items": [
    {
     "en": "Sun Yat-sen Mausoleum and Ming Xiaoling, then a stretch of city wall.",
     "zh": "中山陵与明孝陵，再走一段城墙。"
    },
    {
     "en": "Nanjing Museum and the Presidential Palace.",
     "zh": "南京博物院与总统府。"
    },
    {
     "en": "Niushou Mountain and the golden Foding Palace in Jiangning.",
     "zh": "江宁牛首山与金色佛顶宫。"
    },
    {
     "en": "Confucius Temple and a night boat on the Qinhuai River.",
     "zh": "夫子庙与秦淮河夜游船。"
    },
    {
     "en": "Stay by the Qinhuai River and take unhurried evening walks along the water.",
     "zh": "住秦淮河畔，傍晚沿河慢走。"
    }
   ],
   "note": {
    "en": "Nanjing Museum is free but requires a reservation; book the slot online.",
    "zh": "南京博物院免费但需预约，请网上订时段。"
   }
  },
  "business": {
   "lede": {
    "en": "The provincial capital: government, universities and a growing tech scene, with solid business hotels near Xinjiekou.",
    "zh": "江苏省会：政府、高校与成长中的科技产业，新街口一带商务酒店成熟。"
   },
   "items": [
    {
     "en": "Stay around Xinjiekou for central access, restaurants and metro links.",
     "zh": "住新街口一带，居中、吃饭方便、通地铁。"
    },
    {
     "en": "Host a client dinner in the Confucius Temple area for history and atmosphere.",
     "zh": "在夫子庙一带招待客户晚宴，有历史氛围。"
    },
    {
     "en": "Nanjing South connects by high-speed rail to Shanghai in about 1.5–2 hours.",
     "zh": "南京南站高铁约 1.5–2 小时到上海。"
    },
    {
     "en": "Company & institutional visits: universities, research institutes and the tech sector around Xinjiekou and Jiangning.",
     "zh": "企业与机构参访：高校、科研院所与江宁、新街口一带的科技产业。"
    }
   ],
   "note": {
    "en": "Nanjing Museum is free but needs a reservation — plan client visits around it.",
    "zh": "南京博物院免费但需预约，客户参观要提前安排。"
   }
  },
  "special": {
   "lede": {
    "en": "Imperial architecture, tree-lined avenues and a calm river make Nanjing a meaningful setting for commemorative trips and editorial photography.",
    "zh": "帝陵古迹、梧桐大道与安静河水，让南京成为纪念之旅与纪实旅拍的厚重背景。"
   },
   "items": [
    {
     "en": "Photo shoots: Ming Xiaoling's Stone Elephant Road in autumn, the Ming city wall and Niushou Mountain's golden Foding Palace.",
     "zh": "旅拍：秋日明孝陵石象路、明城墙与牛首山金色佛顶宫。"
    },
    {
     "en": "Anniversaries & milestones: a Qinhuai River night boat and a private dinner near the Presidential Palace.",
     "zh": "纪念日与人生节点：秦淮夜游船，加总统府附近私宴。"
    },
    {
     "en": "Extended stays & care: university-city apartments, major public hospitals and a 1.5–2 hour rail link to Shanghai.",
     "zh": "长住与照护：高校区公寓、大型公立医院，高铁 1.5–2 小时直达上海。"
    }
   ],
   "note": {
    "en": "Stone Elephant Road is at its best in late autumn — allow a full morning rather than rushing between sites.",
    "zh": "石象路深秋最美，建议留足一整个上午，不要赶场。"
   }
  }
 },
 "yangzhou": {
  "travel": {
   "lede": {
    "en": "A refined garden city: slim West Lake, seasonal rockeries and an old canal street.",
    "zh": "精致园林城：瘦西湖、四季假山与古街。"
   },
   "items": [
    {
     "en": "Morning tea at a famous teahouse, then Slender West Lake and Daming Temple.",
     "zh": "名茶社吃早茶，接着逛瘦西湖与大明寺。"
    },
    {
     "en": "Ge Garden and He Garden for garden design.",
     "zh": "个园与何园看园林艺术。"
    },
    {
     "en": "Dongguan old street and a canal-side evening walk.",
     "zh": "东关老街与傍晚运河散步。"
    },
    {
     "en": "Base near Slender West Lake and keep mornings for tea, not schedules.",
     "zh": "住瘦西湖附近，把早晨留给早茶而非日程。"
    }
   ],
   "note": {
    "en": "The morning-tea ritual is part of the visit — go early and order dim sum, not just tea.",
    "zh": "早茶本身就是体验——早去，点上点心而不只是茶。"
   }
  },
  "business": {
   "lede": {
    "en": "A smaller canal city on the Grand Canal — suited to low-key business, team outings and hospitality.",
    "zh": "大运河畔的中等城市，适合低调商务、团队活动与招待。"
   },
   "items": [
    {
     "en": "Stay near Slender West Lake or the old centre for a calm, walkable base.",
     "zh": "住瘦西湖或老城中心，安静、宜步行。"
    },
    {
     "en": "A morning-tea meeting is a distinctive, relaxed way to host a client here.",
     "zh": "用早茶会客，是当地独特又放松的招待方式。"
    },
    {
     "en": "Reach Nanjing or Shanghai by high-speed rail when a wider meeting is needed.",
     "zh": "需要更大场合时，高铁可达南京或上海。"
    },
    {
     "en": "Low-key hospitality and team outings; for a wider supplier network continue to Nanjing or Shanghai.",
     "zh": "适合低调招待与团队活动；大型供应商网络请转往南京或上海。"
    }
   ],
   "note": {
    "en": "Teahouses fill before 8am — reserve if the meeting needs a quiet table.",
    "zh": "茶社 8 点前就满座，若需安静座位请预订。"
   }
  },
  "special": {
   "lede": {
    "en": "Morning tea, gardens and slow canals make Yangzhou a gentle choice for restorative care, anniversaries and unhurried longer stays.",
    "zh": "早茶、园林与慢运河，让扬州成为康养照护、纪念日与从容长住的温柔之选。"
   },
   "items": [
    {
     "en": "Wellness & slow living: morning tea before 8am, Ge Garden rockeries and long canal-side evenings.",
     "zh": "康养与慢生活：8 点前吃早茶、个园看假山、傍晚沿运河慢走。"
    },
    {
     "en": "Anniversaries: a private garden dinner and a hand-rowed boat on Slender West Lake.",
     "zh": "纪念日：园林私宴与瘦西湖手摇船。"
    },
    {
     "en": "Photo shoots: Slender West Lake's willow bridges and Dongguan old street in soft morning light.",
     "zh": "旅拍：晨光里的瘦西湖柳桥与东关老街。"
    }
   ],
   "note": {
    "en": "Yangzhou has no international-level specialist hospital cluster; travel to Shanghai or Nanjing for major medical care.",
    "zh": "扬州缺少国际级专科医疗集群，重大医疗需求请转往上海或南京。"
   }
  }
 },
 "wuzhen": {
  "travel": {
   "lede": {
    "en": "The best-known Jiangnan water town — canals, old workshops and dozens of stone bridges.",
    "zh": "最知名的江南水乡——水巷、老作坊与数十座石桥。"
   },
   "items": [
    {
     "en": "West Scenic Zone for canals, old houses and night lighting.",
     "zh": "西栅看水巷、老屋与夜景灯光。"
    },
    {
     "en": "Walk the stone bridges and visit a traditional workshop.",
     "zh": "走过石桥、参观传统作坊。"
    },
    {
     "en": "East Scenic Zone for a quieter, more lived-in water town.",
     "zh": "东栅看更安静、更具生活气的水乡。"
    },
    {
     "en": "Sleep inside the West Scenic Zone for the best night atmosphere and quiet mornings.",
     "zh": "住西栅景区内，夜景最好、清晨也安静。"
    }
   ],
   "note": {
    "en": "West and East zones need separate tickets; staying in the West Zone is the better choice.",
    "zh": "西栅东栅门票分开；住西栅是更好的选择。"
   }
  },
  "business": {
   "lede": {
    "en": "A water town with real conference credentials — the Wuzhen Summit puts it on the MICE map.",
    "zh": "有真实会展实力的水乡——世界互联网大会让乌镇进入会展版图。"
   },
   "items": [
    {
     "en": "Conference facilities sit inside the scenic zones, so delegates can host and stay in one place.",
     "zh": "会展设施就在景区内，与会者可在同一处开会与住宿。"
    },
    {
     "en": "Team dinners in old-house courtyards give a business event a memorable setting.",
     "zh": "在老宅院落里安排团队晚宴，让商务活动更有记忆点。"
    },
    {
     "en": "Transfers from Hangzhou or Shanghai take roughly one to two hours by road.",
     "zh": "从杭州或上海车程约一至两小时可达。"
    },
    {
     "en": "Company offsites: conference venues inside the scenic zones suit leadership retreats and summit-style events.",
     "zh": "企业活动：景区内会场适合管理层静修与峰会式活动。"
    }
   ],
   "note": {
    "en": "Confirm exactly which scenic zone your venue is in — West and East tickets are separate.",
    "zh": "确认会场在哪个景区——西栅与东栅门票分开。"
   }
  },
  "special": {
   "lede": {
    "en": "Lit canals, stone bridges and restored old houses make Wuzhen one of East China’s most atmospheric settings for weddings, anniversaries and photography.",
    "zh": "灯火水巷、石桥与修复老宅，让乌镇成为华东最具氛围感的婚礼、纪念日与旅拍目的地。"
   },
   "items": [
    {
     "en": "Photo shoots: West Zone's stone bridges at dawn, mist over the canals and lantern-lit alleys at night.",
     "zh": "旅拍：清晨西栅石桥、水巷薄雾与夜里灯笼巷。"
    },
    {
     "en": "Weddings & anniversaries: an old-house courtyard ceremony, a private night boat and a quiet breakfast over the water.",
     "zh": "婚礼与纪念日：老宅院落仪式、包船夜游与水边安静早餐。"
    },
    {
     "en": "Extended stays: stay inside the West Zone to slow down for several days, with Hangzhou or Shanghai one to two hours away by road.",
     "zh": "长期停留：住西栅内慢住数日，车程一至两小时可达杭州或上海。"
    }
   ],
   "note": {
    "en": "West Zone accommodation is pricier but includes the night atmosphere; confirm venue rules early for any wedding event.",
    "zh": "西栅住宿更贵但含夜景氛围；办婚礼活动请尽早确认场地规定。"
   }
  }
 },
 "huangshan": {
  "travel": {
   "lede": {
    "en": "China's most famous granite mountain: peaks, pines, cloud seas and an Hui village at its foot.",
    "zh": "中国最著名的花岗岩名山：群峰、奇松、云海，山脚还有徽派古村。"
   },
   "items": [
    {
     "en": "Cable car up, Guest-Greeting Pine and the peak viewpoint loop.",
     "zh": "索道上山、迎客松与群峰观景环线。"
    },
    {
     "en": "Sunrise over the sea of clouds if you stay at the summit.",
     "zh": "住山顶可看云海日出。"
    },
    {
     "en": "Second cable line down, then hot spring or a rest in Tangkou.",
     "zh": "第二条索道下山，再泡温泉或在汤口休息。"
    },
    {
     "en": "Stay at the summit for sunrise over the clouds — the classic reward.",
     "zh": "住山顶看云海日出——最经典的回报。"
    }
   ],
   "note": {
    "en": "Trails are steep and weather is changeable — wear proper shoes and pack a raincoat.",
    "zh": "山路陡峭、天气多变，穿合适的鞋并带雨衣。"
   }
  },
  "business": {
   "lede": {
    "en": "Not a corporate city, but a strong choice for incentive travel, team retreats and mountain-side meetings.",
    "zh": "不是商务城市，却是奖励旅游、团队静修与山间会议的好选择。"
   },
   "items": [
    {
     "en": "Use summit or base hotels with meeting rooms for a small team offsite.",
     "zh": "用山顶或山脚带会议室的酒店，办小型团队静修。"
    },
    {
     "en": "Pair a morning strategy session with an afternoon hike to build a memorable team trip.",
     "zh": "上午做策略会议、下午徒步，构成有记忆点的团队行程。"
    },
    {
     "en": "Huangshan North station connects by high-speed rail to Hangzhou and Shanghai.",
     "zh": "黄山北站高铁可连接杭州与上海。"
    },
    {
     "en": "Incentive & team offsites: mountain hotels with meeting rooms combine strategy sessions with a team hike.",
     "zh": "奖励旅游与团队静修：山间带会议室的酒店，可把策略会与徒步结合。"
    }
   ],
   "note": {
    "en": "Summit hotels are limited and sell out — secure rooms and meeting space well in advance.",
    "zh": "山顶酒店有限且易满，房间与会议空间要很早锁定。"
   }
  },
  "special": {
   "lede": {
    "en": "Cloud seas, granite peaks and mountain hot springs make Huangshan a dramatic setting for photography, milestone trips and restorative mountain stays.",
    "zh": "云海、花岗岩群峰与山间温泉，让黄山成为旅拍、人生纪念与康养山居的戏剧性舞台。"
   },
   "items": [
    {
     "en": "Photo shoots: sunrise over the cloud sea from a summit hotel, Guest-Greeting Pine and the ridge viewpoint loops.",
     "zh": "旅拍：山顶酒店看云海日出、迎客松与山脊观景环线。"
    },
    {
     "en": "Anniversaries & weddings: a summit sunrise vow, or a hot-spring retreat at Tangkou after descending.",
     "zh": "纪念日与婚礼：山顶日出誓约，或下山后在汤口泡温泉静修。"
    },
    {
     "en": "Wellness & extended stays: a slow rest week at the mountain base, with cool summer air and Hui village walks.",
     "zh": "康养与长住：山脚慢住一周，夏季凉爽、可散步到徽派古村。"
    }
   ],
   "note": {
    "en": "Summit rooms are limited and costly — reserve months ahead for sunrise dates and check the weather before committing.",
    "zh": "山顶房间少且贵，看日出的日期要提前数月订，并先确认天气。"
   }
  }
 },
 "hongcun": {
  "travel": {
   "lede": {
    "en": "Three Hui villages: moon pond, bagua lanes, water streets and night fish lanterns.",
    "zh": "三座徽派古村：月沼、八卦巷、水街与夜间鱼灯。"
   },
   "items": [
    {
     "en": "Hongcun's Moon Pond, South Lake and the old stone lanes.",
     "zh": "宏村月沼、南湖与老石巷。"
    },
    {
     "en": "Chengkan's bagua lanes, Yongxing Lake and the nightly fish-lantern parade.",
     "zh": "呈坎八卦巷、永兴湖与每晚鱼灯巡游。"
    },
    {
     "en": "Tangmo's water street, Seven Wells and the giant flying fish lantern.",
     "zh": "唐模水街、七眼井与巨型鳌鱼灯。"
    },
    {
     "en": "Stay inside the village in a converted old house for quiet evenings and morning light.",
     "zh": "住村内改造老宅，享受安静傍晚与清晨光线。"
    }
   ],
   "note": {
    "en": "Look for horse-head walls, carved beams and the village water channels as you walk; Chengkan is the safest bet for fish lanterns.",
    "zh": "漫步时注意马头墙、雕花梁与村中水渠；想保证看到鱼灯，选每晚演出的呈坎最稳。"
   }
  },
  "business": {
   "lede": {
    "en": "A UNESCO Hui-style village — not a corporate base, but a characterful setting for small creative or team gatherings.",
    "zh": "世界遗产徽派古村——不是商务基地，却是小型创意或团队聚会的特色场地。"
   },
   "items": [
    {
     "en": "Convert an old house into a small meeting or workshop space for a team of a dozen.",
     "zh": "把老宅改成十几人的小型会议或工作坊场地。"
    },
    {
     "en": "Combine a village gathering with a Huangshan-side team activity.",
     "zh": "村中聚会可与黄山脚下的团队活动结合。"
    },
    {
     "en": "Access is via Huangshan North station, about an hour by road.",
     "zh": "经黄山北站抵达，车程约一小时。"
    },
    {
     "en": "Creative gatherings: an old-house workshop for a small team; check heritage rules before any organised event.",
     "zh": "创意聚会：老宅工作坊适合小团队；办活动前先确认遗产保护规定。"
    }
   ],
   "note": {
    "en": "The village is a protected heritage site — check rules before any organised event.",
    "zh": "古村为受保护遗产，办活动前请先确认规定。"
   }
  },
  "special": {
   "lede": {
    "en": "White walls, black tiles, the Moon Pond and night fish lanterns make Hongcun a quiet base for heritage photography, creative stays and slow village living.",
    "zh": "白墙黛瓦、月沼与夜间鱼灯，让宏村成为古村旅拍、创作驻留与慢住生活的安静基地。"
   },
   "items": [
    {
     "en": "Photo shoots: Moon Pond reflections at dawn, South Lake's stone arches and horse-head walls at dusk.",
     "zh": "旅拍：清晨月沼倒影、南湖石拱与黄昏马头墙。"
    },
    {
     "en": "Anniversaries: a candlelit dinner in a converted Hui old house and the Chengkan nightly fish-lantern parade.",
     "zh": "纪念日：改造徽派老宅里的烛光晚餐，加呈坎每晚鱼灯巡游。"
    },
    {
     "en": "Extended stays: village guesthouses for a week or more of painting, writing or slow living, with Huangshan North an hour away.",
     "zh": "长期停留：住村内客栈，画一周、写一段或纯粹慢住，距黄山北站约一小时。"
    }
   ],
   "note": {
    "en": "The village is a protected heritage site — respect residents' privacy when photographing interiors and narrow lanes.",
    "zh": "古村为受保护遗产，拍室内与窄巷时请尊重村民隐私。"
   }
  }
 }
};

  var root = 'city-root';
  var activeMode = 'travel';
  try {
    var savedMode = localStorage.getItem('jg-mode') || '';
    if (MODE_ORDER.indexOf(savedMode) >= 0) activeMode = savedMode;
  } catch (e) {}
  function rendered() {
    // Pre-rendered city pages already contain full static content; keep their absolute image paths
    if (document.body.getAttribute('data-city')) return;
    var fixed = document.body.getAttribute('data-city') || '';
    var hash = fixed || (location.hash || '').replace('#', '').trim();
    if (!hash) hash = 'shanghai';
    var city = CITIES.filter(function (c) { return c.id === hash; })[0] || CITIES[0];
    var zh = window.CG && window.CG.isZh();
    var el = document.getElementById(root);
    if (!el) return;

    document.title = pick(city.region) + ' — ' + (zh ? '华东旅行志' : 'East China Travel');

    var blocks = city.blocks.map(function (b) {
      return '<div class="block"><h3>' + esc(pick(b.t)) + '</h3><p>' + esc(pick(b.d)) + '</p></div>';
    }).join('');

    var highs = city.highlights.map(function (h) {
      var how = (h.how || []).map(function (step) {
        return '<li>' + esc(pick(step)) + '</li>';
      }).join('');
      return '<article class="spot-tile"><div class="tile-shot"><img src="' + h.img + '" loading="lazy" decoding="async" alt="' + esc(pick(h.t)) + ' in ' + esc(city.id.charAt(0).toUpperCase() + city.id.slice(1)) + '"></div>' +
        '<div class="tile-body"><h3>' + esc(pick(h.t)) + '</h3><p class="spot-brief">' + esc(pick(h.d)) + '</p>' +
        '<div class="spot-detail">' +
        '<p class="spot-intro">' + esc(pick(h.intro)) + '</p>' +
        '<div class="spot-sub">' + (zh ? '怎么玩' : 'HOW TO VISIT') + '</div>' +
        '<ul class="spot-how">' + how + '</ul>' +
        '<p class="spot-fee"><b>' + (zh ? '门票' : 'TICKET') + '</b> ' + esc(pick(h.fee)) + '</p>' +
        '<p class="spot-when">' + esc(pick(h.when)) + '</p>' +
        '</div></div></article>';
    }).join('');

    var plan = city.plan.map(function (d) {
      return '<div class="day-card"><div class="day-k">' + esc(pick(d.k)) + '</div><ul>' +
        d.items.map(function (i) { return '<li>' + esc(pick(i)) + '</li>'; }).join('') + '</ul></div>';
    }).join('');

    var tips = city.tips.map(function (t) { return '<li>' + esc(pick(t)) + '</li>'; }).join('');
    // four-dimension play modes
    var md = CITY_MODES[city.id] || {};
    var modeTabs = MODE_ORDER.map(function (k) {
      var m = MODE_META[k];
      return '<button type="button" class="mode-tab' + (k === activeMode ? ' active' : '') +
        '" data-mode="' + k + '">' + esc(zh ? m.zh : m.en) + '</button>';
    }).join('');
    var modePanels = MODE_ORDER.map(function (k) {
      var d = md[k];
      if (!d) return '';
      var items = d.items.map(function (it) {
        return '<li>' + esc(pick(it)) + '</li>';
      }).join('');
      return '<div class="mode-panel' + (k === activeMode ? ' active' : '') + '" data-panel="' + k + '">' +
        '<p class="mode-lede">' + esc(pick(d.lede)) + '</p>' +
        '<ul class="mode-list">' + items + '</ul>' +
        '<p class="mode-note"><b>' + (zh ? '提示：' : 'Tip: ') + '</b>' + esc(pick(d.note)) + '</p>' +
        '</div>';
    }).join('');


    el.innerHTML =
      '<section class="city-hero"><div class="container"><div class="city-hero-grid"><div>' +
      '<div class="eyebrow"><i></i>' + (zh ? '华东旅行志 · 城市攻略' : 'EAST CHINA TRAVEL · CITY GUIDE') + '</div>' +
      '<h1>' + esc(city.id.toUpperCase()) + '<em>' + esc(pick(city.region)) + '</em></h1>' +
      '<p class="lede">' + esc(pick(city.lede)) + '</p></div>' +
      '<div class="city-shot"><img src="' + city.img + '" alt="' + esc(city.id.charAt(0).toUpperCase() + city.id.slice(1)) + ' city view, East China"></div></div>' +
      '<div class="city-facts">' +
      '<div class="fact"><div class="k">' + (zh ? '建议天数' : 'STAY') + '</div><div class="v">' + esc(pick(city.days)) + '</div></div>' +
      '<div class="fact"><div class="k">' + (zh ? '每日预算' : 'BUDGET') + '</div><div class="v">' + esc(pick(city.budget)) + '</div></div>' +
      '<div class="fact"><div class="k">' + (zh ? '如何抵达' : 'ARRIVE') + '</div><div class="v" style="font-size:13px;line-height:1.5">' + esc(pick(city.arrive)) + '</div></div>' +
      '<div class="fact"><div class="k">' + (zh ? '住宿区域' : 'BASE') + '</div><div class="v" style="font-size:13px;line-height:1.5">' + esc(pick(city.stay)) + '</div></div>' +
      '</div></div></section>' +

      '<section class="section"><div class="container"><div class="section-head reveal"><div>' +
      '<span class="num">01 / ' + (zh ? '实用信息' : 'THE BASICS') + '</span>' +
      '<h2>' + (zh ? '出发前先懂这些' : 'Know before you go') + '</h2></div>' +
      '<p>' + (zh ? '几件事先弄清楚，落地更从容。' : 'A few practical notes that make the trip easier.') + '</p></div>' +
      '<div class="blocks reveal">' + blocks + '</div></div></section>' +

      '<section class="section"><div class="container"><div class="section-head reveal"><div>' +
      '<span class="num">02 / ' + (zh ? '推荐景点' : 'TOP SIGHTS') + '</span>' +
      '<h2>' + (zh ? '值得看的' : 'Worth your time') + '</h2></div>' +
      '<p>' + (zh ? '每处都有图片、介绍、玩法攻略、门票与开放时间，落地就能照着走。' : 'Each with a photo, background, a short how-to, ticket price and opening hours.') + '</p></div>' +
      '<div class="spot-grid reveal">' + highs + '</div></div></section>' +

      '<section class="section"><div class="container"><div class="section-head reveal"><div>' +
      '<span class="num">03 / ' + (zh ? '行程参考' : 'A SIMPLE PLAN') + '</span>' +
      '<h2>' + (zh ? '这样排就够' : 'A simple plan') + '</h2></div>' +
      '<p>' + (zh ? '按建议天数排好，不含城市间交通。' : 'Fits the suggested stay, excluding travel between cities.') + '</p></div>' +
      '<div class="city-plan reveal">' + plan + '</div></div></section>' +

      '<section class="section mode-section"><div class="container"><div class="section-head reveal"><div>' +
      '<span class="num">04 / ' + (zh ? '按出行目的' : 'WAYS TO TRAVEL') + '</span>' +
      '<h2>' + (zh ? '按出行目的，这样玩这座城' : 'Three ways to travel this city') + '</h2></div>' +
      '<p>' + (zh ? '同一座城，目的不同，重点也不同。选一个最贴合你此行的方向。' : 'Same city, different purpose, different priorities. Pick the purpose that fits your trip.') + '</p></div>' +
      '<div class="mode-tabs reveal">' + modeTabs + '</div>' +
      '<div class="mode-body reveal">' + modePanels + '</div></div></section>' +

      '<section class="section"><div class="container"><div class="callout reveal"><b>' +
      (zh ? '避坑提醒：' : 'Watch out: ') + '</b></div>' +
      '<ul class="tips-list reveal">' + tips + '</ul></div></section>' +
      (city.id === 'hangzhou'
        ? '<section class="film-cta"><div class="container"><div class="film-cta-grid">' +
          '<div class="film-shot"><img src="/assets/images/hangzhou-westlake.webp" loading="lazy" decoding="async" alt="West Lake in Hangzhou"><span class="film-badge">' +
          (zh ? '西湖短片' : 'WEST LAKE FILM') + '</span></div>' +
          '<div class="film-body"><div class="at-kicker">' + (zh ? '杭州 · 西湖' : 'HANGZHOU · WEST LAKE') + '</div>' +
          '<h2>' + (zh ? '先看西湖，再出发' : 'See West Lake before you go') + '</h2>' +
          '<p>' + (zh
            ? '西湖的清晨、茶山与湖畔步道，用两分钟看完；想要逐日路线、住宿与报价，直接通过 WhatsApp 联系我们。'
            : 'Two minutes of West Lake mornings, tea hills and lakeside walks — then message us on WhatsApp for a day-by-day itinerary, stays and a quote.') + '</p>' +
          '<a class="btn btn-primary" href="https://wa.me/8615572494967?text=Hi!%20I%27d%20like%20the%20West%20Lake%20film%20and%20a%202-day%20Hangzhou%20itinerary%20with%20a%20quote." target="_blank" rel="noopener">' +
          (zh ? '获取西湖短片与 2 日行程 →' : 'Get the film &amp; 2-day plan →') + '</a></div></div></div></section>'
        : '')

    // show dynamic content (no scroll animation on city template) + re-apply currency
    // wire mode tabs (delegated within this render)
    el.querySelectorAll('.mode-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeMode = btn.getAttribute('data-mode');
        try { localStorage.setItem('jg-mode', activeMode); } catch (e) {}
        el.querySelectorAll('.mode-tab').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        el.querySelectorAll('.mode-panel').forEach(function (p) {
          p.classList.toggle('active', p.getAttribute('data-panel') === activeMode);
        });
      });
    });
    el.querySelectorAll('.reveal').forEach(function (n) { n.classList.add('in'); });
    if (window.CG && window.CG.applyCurrency) window.CG.applyCurrency((function () { try { return localStorage.getItem('jg-cur') || 'CNY'; } catch (e) { return 'CNY'; } })());
  }

  window.CG = window.CG || {};
  window.CG.renderCity = rendered;
  window.CG.CITIES = CITIES;
  document.addEventListener('DOMContentLoaded', rendered);
  window.addEventListener('hashchange', rendered);
})();
