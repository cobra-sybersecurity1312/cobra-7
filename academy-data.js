/* =====================================================================
   الأكاديمية — بيانات الأكاديمية (ملف واحد يتحكم فيها كلها)

   الهيكل:  SECTIONS (أقسام رئيسية)  ←  GROUPS (أقسام فرعية)  ←  TRACKS (كورسات أو مسارات)

   كورس فيديو (kind:"course"):
   - stages[0].playlists[0] فيه رابط بلاي ليست يوتيوب (ytList). الفيديوهات بتتشغّل جوه الموقع.
   - videos = عدد فيديوهات البلاي ليست.
   - gates = بوابات: بعد كل مجموعة فيديوهات (upto = رقم آخر فيديو في المجموعة) فيه تطبيق عملي + كويز.
     لو الطالب معداش البوابة، باقي الفيديوهات بتفضل مقفولة.
       G(upto, "عنوان", "موضوع1;موضوع2", "مقدمة اللاب",
         [ "خطوة تنفّذها على جهازك", ... ],
         [ ["سؤال عملي","إجابة1|إجابة2"], ... ],           // إجابات بتتقارن بعد إزالة المسافات وحروف كبيرة/صغيرة
         [ ["سؤال",["اختيار1","اختيار2",...], رقم_الاختيار_الصح_من_0], ... ])
   - لو غيّرت البلاي ليست أو ترتيب الفيديوهات عدّل أرقام upto والموضوعات تطابق الفيديوهات الفعلية.

   مسار تعلم (kind:"path"): بدون فيديوهات، رودماب مراحل. كل مرحلة فيها items = I("العنوان","الوصف","id كورس متاح (اختياري)").
   ===================================================================== */

const SECTIONS = [
  {id:"courses", icon:"🎬", eyebrow:"COURSES",        title:"الكورسات",       sub:"كورسات فيديو بتتشغّل جوه الموقع، وبعد كل مجموعة فيديوهات فيه تطبيق عملي وكويز لازم تعدّيه عشان تكمّل.", color:"green"},
  {id:"paths",   icon:"🗺️", eyebrow:"LEARNING PATHS", title:"مسارات التعلم",  sub:"خرائط طريق كاملة من الصفر: إيه تتعلم، بأي ترتيب، وإيه اللي هتقدر تعمله في الآخر.", color:"blue"}
];

const GROUPS = [
  {id:"basics",    section:"courses", eyebrow:"BASICS",         title:"أساسيات",                 sub:"ابدأ من هنا: شبكات ولينكس وأساسيات الأمن، كل كورس بقفل بعد كل جزء لحد ما تثبّت المعلومة.", color:"green"},
  {id:"path-cyber",section:"paths",   eyebrow:"CYBERSECURITY",  title:"مسار الأمن السيبراني",    sub:"كل أقسام الأمن السيبراني ورودماب واضح من أول يوم لحد التخصص.", color:"red"},
  {id:"path-dev",  section:"paths",   eyebrow:"PROGRAMMING",    title:"مسارات البرمجة",          sub:"تعلّم البرمجة وتطوير المواقع من الصفر بترتيب صح ومشاريع في كل مرحلة.", color:"amber"}
];

const L = (title, description) => ({title, description, videoType:"none", video:"", resources:[]});
const V = (title, url, description) => ({title, description: description||"", videoType: /\.(mp4|webm)$/i.test(url||"") ? "file" : "youtube", video: url||"", resources:[]});
const PL = (title, description, ytList, videos) => ({title, description, ytList: ytList||"", videos: videos||[]});
function stagePlaylists(s){ return s.playlists || [{title:s.title, description:s.desc, ytList:"", videos:s.lessons||[]}]; }
function ytListEmbed(v){ const m=String(v||"").match(/[?&]list=([\w-]+)/); const id=m?m[1]:String(v||"").trim(); return id?"https://www.youtube-nocookie.com/embed/videoseries?list="+encodeURIComponent(id):""; }
/* الكورس المسجّل فيه محتوى؟ المسارات دايمًا متاحة (رودماب). */
function hasContent(t){ if(t.kind==="path") return true; return t.stages.some(s=>(s.playlists||[]).some(p=>p.ytList||(p.videos&&p.videos.length)) || (s.lessons||[]).some(l=>l.video)); }
function lessonCount(t){ return t.kind==="path" ? t.stages.reduce((n,s)=>n+(s.items?s.items.length:0),0) : (t.videos||0); }

const LV = {1:"مبتدئ",2:"متوسط",3:"متقدم",4:"احترافي"};
/* بوابة: تطبيق عملي + كويز */
const G = (upto, title, topics, intro, steps, tasks, quiz) => ({
  upto, title, topics: topics.split(";"),
  lab:{intro, steps, tasks: tasks.map(t=>({q:t[0], a:t[1].split("|"), hint:t[2]||""}))},
  quiz: quiz.map(x=>({q:x[0], o:x[1], c:x[2]}))
});
const I = (t, d, course) => ({t, d: d||"", course: course||""});

const TRACKS = [

/* ============================== أساسيات ============================== */
 {id:"net-basics", kind:"course", group:"basics", icon:"🌐", title:"أساسيات الشبكات",
  desc:"سلسلة عربي مبسّطة بتشرح مفاهيم الشبكات من الأول: الأجهزة، نموذج OSI، عناوين IP، والبروتوكولات اللي بتشغّل الإنترنت.",
  level:"مبتدئ", hours:"10 ساعات", requires:[], videos:23,
  tools:["CMD / Terminal","Packet Tracer","Wireshark"], project:"ارسم شبكة شركة صغيرة (3 أجهزة + Switch + Router) واكتب عناوين IP لكل جهاز وشرح لمسار الداتا بين جهازين",
  learn:[
    "تفرّق بين أنواع الشبكات وأجهزتها وتعرف كل جهاز بيعمل إيه",
    "تشرح طبقات OSI وTCP/IP وإزاي الداتا بتتغلّف وهي ماشية",
    "تقرا وتكتب عناوين IPv4 وتحوّل بين Binary والعشري",
    "تفهم DNS وDHCP وARP وTCP/UDP والبورتات وتستخدم أوامر زي ipconfig وping وnslookup"],
  after:[
    "تقرا أي شبكة بيتك أو شغلك وتفهم مكوناتها",
    "تفهم أي رسالة خطأ في الاتصال وتبدأ تشخّص المشكلة بنفسك",
    "جاهز تبدأ CCNA أو أي مسار أمن سيبراني من غير ما تتوه في المصطلحات"],
  next:["ccna","cyber-basics"],
  stages:[{title:"المرحلة الأولى — شرح أساسيات ومفاهيم الشبكات", desc:"23 فيديو بتغطي الأساسيات خطوة بخطوة.", difficulty:1, label:"مبتدئ", playlists:[
    PL("شرح أساسيات ومفاهيم الشبكات","سلسلة أساسيات الشبكات كاملة.","https://www.youtube.com/playlist?list=PL8s4OGp0649_e_Wbz5MlBgW5rBW-9hD0c",[])]}],
  gates:[
   G(6,"مفاهيم الشبكات والأجهزة","أنواع الشبكات LAN/WAN;الـSwitch والـRouter والـHub;الـTopologies;الوسائط والكابلات",
     "اربط اللي شفته بجهازك الحقيقي.",
     ["افتح CMD (ويندوز) أو Terminal واكتب ipconfig (في لينكس: ip a) وشوف الـIPv4 والـDefault Gateway بتوعك.","اكتب ping 8.8.8.8 وشوف إن الرد بيوصل."],
     [["Switch فيه 24 بورت، ومتوصل منهم بورت واحد بالراوتر. أقصى عدد كمبيوترات تقدر توصلها بيه؟","23"],
      ["اكتب اسم الجهاز (بالإنجليزي) اللي بيربط شبكتين مختلفتين ويوجّه الحزم بينهم","router|راوتر|الراوتر"]],
     [["أي نوع شبكة بيغطي أكبر منطقة جغرافية؟",["LAN","MAN","WAN","PAN"],2],
      ["الـSwitch بيقرر يبعت الفريم لأنهي بورت على أساس إيه؟",["عنوان الـIP","عنوان الـMAC","رقم بورت TCP","اسم الجهاز"],1],
      ["في الـStar topology كل الأجهزة بتتوصل بـ:",["بعضها بكابل واحد","نقطة مركزية زي Switch","على شكل حلقة","بالواي فاي بس"],1],
      ["الـHub بيختلف عن الـSwitch إنه:",["بيبعت الداتا لكل البورتات","بيبعت لجهاز واحد بس","بيشتغل على الـIP","بيفلتر بالـMAC"],0]]),
   G(12,"نموذج OSI وTCP/IP","طبقات OSI السبعة;نموذج TCP/IP;التغليف Encapsulation;الـPDU لكل طبقة",
     "النموذج ده أساس أي شرح في الشبكات والأمن.",
     ["اكتب طبقات OSI من 7 لـ1 على ورقة واحفظها: Application, Presentation, Session, Transport, Network, Data Link, Physical."],
     [["الطبقة رقم كام في OSI اللي بتتعامل مع عناوين الـIP؟","3|٣"],
      ["اسم الـPDU في طبقة Transport لما تستخدم TCP؟ (بالإنجليزي)","segment|segments"]],
     [["الـSwitch بيشتغل على أي طبقة؟",["1","2","3","4"],1],
      ["بروتوكول HTTP موجود في أي طبقة من OSI؟",["Application","Transport","Network","Data Link"],0],
      ["عملية إضافة الـHeaders وهي نازلة من طبقة لطبقة اسمها:",["Encapsulation","Fragmentation","Routing","Switching"],0],
      ["الـPDU في طبقة Network اسمه:",["Frame","Packet","Segment","Bit"],1]]),
   G(18,"عناوين IP والنظام الثنائي","النظام الثنائي Binary;عناوين IPv4;العناوين الخاصة والعامة;الـSubnet Mask",
     "الحساب ده هيتكرر معاك في كل مكان، اتمرّن عليه بإيدك.",
     ["حوّل الـIP بتاع جهازك لـBinary بالإيد (كل Octet لوحده) من غير آلة حاسبة."],
     [["حوّل 11000000 من Binary لعشري","192"],
      ["حوّل 172 لـBinary (8 خانات)","10101100"],
      ["أي IP ده Private؟ اكتب رقمه: 1) 8.8.8.8   2) 192.168.1.10   3) 172.40.5.1","2|٢"]],
     [["عدد الـbits في عنوان IPv4:",["32","48","64","128"],0],
      ["الـSubnet Mask ‏255.255.255.0 بتتكتب:",["/16","/24","/8","/30"],1],
      ["أي Range ده Private من Class A؟",["10.0.0.0/8","172.16.0.0/12","192.168.0.0/16","127.0.0.0/8"],0],
      ["العنوان 127.0.0.1 اسمه:",["Default gateway","Loopback","Broadcast","DNS"],1]]),
   G(23,"البروتوكولات والخدمات (الاختبار النهائي)","TCP وUDP;DNS;DHCP;ARP;البورتات",
     "آخر بوابة: لو عدّيتها يبقى خلّصت الكورس.",
     ["نفّذ nslookup google.com وشوف الـIP اللي رجع.","نفّذ arp -a وشوف جدول الـARP في جهازك."],
     [["رقم البورت الافتراضي لـHTTPS؟","443"],
      ["اختصار البروتوكول اللي بيدّي الأجهزة IP تلقائيًا؟ (بالإنجليزي)","dhcp"]],
     [["الـDNS بيحوّل:",["اسم موقع لعنوان IP","IP لـMAC","MAC لـIP","IP خاص لعام"],0],
      ["الميزة الأساسية في TCP عن UDP:",["مفيش Headers","اتصال موثوق بتأكيد استلام","بيشتغل Layer 2","بيشفّر الداتا"],1],
      ["الـARP بيحوّل:",["IP إلى MAC","MAC إلى IP","اسم إلى IP","Port إلى IP"],0],
      ["الـThree-way handshake ترتيبه:",["SYN, SYN-ACK, ACK","ACK, SYN, FIN","SYN, ACK, FIN","HELLO, OK, GO"],0]])
  ]},

 {id:"ccna", kind:"course", group:"basics", icon:"📡", title:"أساسيات الشبكات الشاملة — CCNA 200-301",
  desc:"كورس CCNA بالعربي للمهندس وليد سعد الدين: أشمل من الأساسيات، من الـSubnetting والـVLAN لحد الـRouting والـNAT والأمان والواي فاي.",
  level:"متوسط", hours:"40 ساعة", requires:["net-basics"], videos:51,
  tools:["Cisco Packet Tracer","Cisco IOS CLI","Subnet Calculator"], project:"ابني في Packet Tracer شبكة شركة بفرعين: VLANs، Routing، NAT، وACL، وسجّل فيديو بيشرحها",
  learn:[
    "عناوين IPv4 وSubnetting بسرعة وإتقان",
    "ضبط السويتشات: VLANs وTrunking وSTP",
    "الـRouting: Static وOSPF والـDefault Route",
    "الـNAT والـACL وأمان الأجهزة وSSH والـIPv6 والواي فاي"],
  after:[
    "تضبط شبكة شركة صغيرة ومتوسطة بنفسك في المحاكي وعلى أجهزة Cisco",
    "تكون جاهز لامتحان CCNA 200-301",
    "تفهم الشبكات بعمق يخليك تتفوق في أمن الشبكات والـSOC واختبار الاختراق"],
  next:["cyber-basics","linux"],
  stages:[{title:"المرحلة الأولى — CCNA 200-301 كاملة", desc:"51 فيديو من الأساسيات للمستوى الاحترافي.", difficulty:2, label:"متوسط", playlists:[
    PL("CCNA 200-301 شرح بالعربي","الكورس كامل.","https://www.youtube.com/playlist?list=PLLlr6jKKdyK2cNjQnBcSfGab2k9KNsUmg",[])]}],
  gates:[
   G(8,"أساسيات الشبكات ومكوناتها","مكونات الشبكة;الـTopologies;الكابلات والفايبر;Ethernet",
     "جهّز المحاكي من النهاردة: هتستخدمه في كل بوابة.",
     ["نزّل Cisco Packet Tracer (مجاني من Cisco Networking Academy) وابني شبكة: جهازين PC متوصلين بـSwitch بكابل Straight-Through."],
     [["نوع الكابل بين Switch وPC؟ (Straight-Through ولا Crossover)","straight-through|straightthrough|straight"],
      ["أقصى طول لكابل UTP بين جهازين بالمتر؟","100"]],
     [["أنهي كابل بيوصّل مسافات أطول؟",["UTP","Coaxial","Single-mode fiber","STP"],2],
      ["الـCSMA/CD بيُستخدم مع:",["Half-duplex Ethernet","Full-duplex","Wireless","Serial"],0],
      ["كل بورت في الـSwitch هو:",["Collision domain منفصل","Broadcast domain منفصل","VLAN","Subnet"],0],
      ["كابل Crossover بيوصّل كلاسيكيًا بين:",["PC وSwitch","Switch وSwitch","Router وSwitch","Router وServer"],1]]),
   G(16,"عناوين IPv4 والـSubnetting","الـSubnet Mask وCIDR;حساب الشبكات والـHosts;الـVLSM",
     "الـSubnetting أهم مهارة في الكورس. حلّ على ورقة.",
     ["حل 5 تمارين Subnetting على ورقة قبل الكويز."],
     [["شبكة 192.168.10.0/26 — عدد الأجهزة الصالحة (Usable Hosts)؟","62"],
      ["الـBroadcast address لشبكة 192.168.10.64/26؟","192.168.10.127"],
      ["الـSubnet Mask بصيغة النقاط لـ/27؟","255.255.255.224"]],
     [["كام Usable host في شبكة /30؟",["2","6","14","30"],0],
      ["كام bit لازم تستعيره من الـhost عشان تقسّم /24 لـ4 شبكات؟",["1","2","3","4"],1],
      ["أي IP ده Class C؟",["10.1.1.1","172.16.1.1","192.168.5.5","224.0.0.5"],2],
      ["العنوان 169.254.x.x بيظهر لما:",["DHCP يفشل (APIPA)","الراوتر شغال","فيه VLAN","فيه NAT"],0]]),
   G(25,"أساسيات Cisco IOS والـSwitching","أوضاع الـCLI;الإعداد الأول;جدول MAC;تأمين الـConsole",
     "أول تعامل حقيقي مع أوامر Cisco.",
     ["في Packet Tracer افتح CLI لسويتش وجرّب: enable ← configure terminal ← hostname SW1 ← end ← show running-config."],
     [["أمر الدخول لـPrivileged EXEC من User EXEC؟","enable|en"],
      ["أمر حفظ الإعدادات في startup-config؟ (اكتب الأمر كامل)","copy running-config startup-config|copy run start|write memory|wr|write"]],
     [["أمر عرض جدول الـMAC في السويتش:",["show mac address-table","show arp","show ip route","show vlan"],0],
      ["الـPrompt ‏Switch(config)# معناه إنك في:",["User EXEC","Privileged EXEC","Global config mode","Interface mode"],2],
      ["لو الفريم عنوان وجهته مش في جدول الـMAC، السويتش:",["بيتجاهله","بيعمل Flooding لكل البورتات ما عدا اللي جه منها","بيرجعه للمرسل","بيقفل"],1],
      ["تأمين الـConsole الأساسي بيتم من:",["line console 0 + password + login","interface vlan 1","ip route","ntp server"],0]]),
   G(34,"الـVLANs والـTrunking والـSTP","إنشاء VLANs;Trunk وNative VLAN;الـSTP;الـEtherChannel",
     "قسّم الشبكة لقطاعات منطقية.",
     ["في Packet Tracer اعمل VLAN 10 (Sales) وVLAN 20 (IT) وحط PC في كل واحدة وجرّب ping بينهم (المفروض مايوصلش من غير Router)."],
     [["أمر إنشاء VLAN رقم 10 في global config؟","vlan 10"],
      ["اسم بروتوكول الـTrunking القياسي (IEEE 802.1…)؟","802.1q|dot1q|8021q|ieee802.1q"]],
     [["الأجهزة في VLANs مختلفة بتتواصل عن طريق:",["Layer 2 switch بس","Router أو Layer 3 switch","Hub","Repeater"],1],
      ["الـNative VLAN الافتراضي هو:",["1","10","99","1005"],0],
      ["الـSTP بيمنع:",["Loops في Layer 2","DDoS","Spoofing","DNS poisoning"],0],
      ["اختيار الـRoot Bridge بيتم على أساس:",["أقل Bridge ID","أعلى MAC","أكبر عدد بورتات","الأحدث"],0]]),
   G(43,"الـRouting والـOSPF","الـStatic Routes;الـDefault Route;الـOSPF;الـAdministrative Distance",
     "هنا الشبكات بتتكلم مع بعض.",
     ["في Packet Tracer اربط راوترين وشبكتين وظبط Static Route، وبعدين جرّب OSPF."],
     [["الـAdministrative Distance الافتراضي للـStatic route؟","1"],
      ["الـAdministrative Distance الافتراضي لـOSPF؟","110"]],
     [["الراوتر بيختار المسار على أساس:",["Longest prefix match","اسم الشبكة","MAC","أقدم route"],0],
      ["الـOSPF بروتوكول:",["Distance vector","Link-state","Path vector","Static"],1],
      ["الـDefault gateway بيُستخدم عشان:",["الجهاز يخرج لشبكة تانية","يحوّل DNS","يوزع IP","يحل ARP"],0],
      ["الـRouter ID في OSPF بيتحدد من:",["أعلى IP لـLoopback أو Interface","اسم الراوتر","الـMAC","الـVLAN"],0]]),
   G(51,"الخدمات والأمان والـIPv6 والواي فاي (الاختبار النهائي)","NAT وPAT;الـACL;أمان الأجهزة وSSH;الـIPv6;الواي فاي والأتمتة",
     "آخر بوابة: لو عدّيتها يبقى خلّصت الكورس.",
     ["اعمل Standard ACL تمنع جهاز واحد في Packet Tracer وجرّب ping.","فعّل NAT Overload (PAT) على راوتر الحدود."],
     [["كام bit في عنوان IPv6؟","128"],
      ["النوع من NAT اللي بيخلي عناوين Private كتير تطلع بعنوان Public واحد (الاختصار)؟","pat|natoverload|overload"]],
     [["الـStandard ACL بتفلتر على أساس:",["Source IP بس","Source وDestination وPort","MAC","VLAN"],0],
      ["أقوى معيار أمان للواي فاي:",["WEP","WPA","WPA2","WPA3"],3],
      ["بديل Telnet الآمن للإدارة عن بعد:",["SSH","FTP","HTTP","SNMPv1"],0],
      ["بديل ARP في IPv6:",["NDP","DHCP","ICMP echo","RIP"],0]])
  ]},

 {id:"linux", kind:"course", group:"basics", icon:"🐧", title:"لينكس من الصفر",
  desc:"تعلّم لينكس من أول أمر لحد الصلاحيات والعمليات والشبكات وكتابة سكريبتات Bash. الأساس اللي أي مسار أمن سيبراني بيبدأ منه.",
  level:"مبتدئ", hours:"15 ساعة", requires:[], videos:1,
  tools:["Ubuntu / Kali","VirtualBox أو WSL","Bash"], project:"اكتب Bash script بتعمل نسخة احتياطية لمجلد وبتسجّل اللوج وتتشغّل تلقائيًا",
  learn:[
    "التنقل في النظام وإدارة الملفات والمجلدات بالأوامر",
    "الصلاحيات والمستخدمين والمجموعات",
    "العمليات والحزم والخدمات",
    "الشبكات في لينكس وكتابة Bash scripts"],
  after:[
    "تشتغل على سيرفرات لينكس بثقة من غير واجهة رسومية",
    "تستخدم Kali Linux وأدوات الأمن بشكل صحيح",
    "تكتب سكريبتات تأتمت بيها شغلك"],
  next:["cyber-basics"],
  stages:[{title:"المرحلة الأولى — لينكس من الصفر", desc:"فيديو الكورس بيتشغّل جوه الموقع.", difficulty:1, label:"مبتدئ", playlists:[
    PL("لينكس من الصفر","فيديو الكورس.","",[
      V("لينكس من الصفر","https://youtu.be/JBGnzEtimmg")])]}],
  /* بوابات لينكس الجاهزة (تطبيق عملي + كويز) محفوظة هنا ومش شغالة دلوقتي، لأن الكورس فيديو واحد.
     النظام بيقفل بترتيب الفيديوهات جوه بلاي ليست يوتيوب، والأرقام upto (6 و12 و18 و24) مبنية على 24 فيديو.
     لما تجيب بلاي ليست لينكس فيها 24 فيديو: حط رابطها مكان "" في PL(...) فوق وشيل الفيديو V، وغيّر videos لـ24،
     وبعدين غيّر الكلمة gatesPlanned لـ gates عشان البوابات تشتغل. */
  gatesPlanned:[
   G(6,"الأساسيات والأوامر الأولى","تثبيت لينكس;التنقل بين المجلدات;الأوامر الأساسية",
     "جهّز بيئة لينكس على جهازك.",
     ["ثبّت Ubuntu على VirtualBox أو فعّل WSL على ويندوز وافتح Terminal."],
     [["أمر عرض المسار الحالي؟","pwd"],["أمر عرض محتويات المجلد؟","ls"]],
     [["أمر الدخول لمجلد:",["cd","mkdir","rm","cat"],0],["أمر إنشاء مجلد:",["touch","mkdir","cp","mv"],1],["الرمز ~ بيشير إلى:",["الـRoot","Home directory للمستخدم","/tmp","المجلد السابق"],1]]),
   G(12,"الملفات والصلاحيات","نسخ ونقل وحذف;الصلاحيات rwx;chmod وchown",
     "الصلاحيات أهم نقطة في أمان لينكس.",
     ["أنشئ ملف باسم test.txt وغيّر صلاحياته بـchmod 600 وشوف النتيجة بـls -l."],
     [["صلاحية الـowner في chmod 755 بالأرقام؟","7"],["أمر تغيير مالك ملف؟","chown"]],
     [["الرقم 4 في الصلاحيات معناه:",["Read","Write","Execute","Delete"],0],["أمر حذف ملف:",["rm","rmdir","mv","del"],0],["أمر عرض محتوى ملف:",["cat","ls","cd","pwd"],0]]),
   G(18,"العمليات والحزم والمستخدمين","إدارة العمليات;تثبيت الحزم apt;المستخدمين والـsudo",
     "اتحكم في النظام زي أدمن.",
     ["نفّذ ps aux وtop وشوف العمليات الشغالة، وثبّت حزمة tree بـapt."],
     [["أمر تثبيت حزمة في Ubuntu: sudo apt ____ اسم_الحزمة؟","install"],["أمر عرض العمليات الشغالة (ps إيه؟) اكتب الأمر كامل","ps aux|ps -ef|ps"]],
     [["أمر إنهاء عملية:",["kill","stop","end","halt"],0],["sudo بيستخدم لـ:",["تنفيذ أمر بصلاحيات root","تحديث النظام","فتح ملف","إعادة تشغيل"],0],["أين بتتخزن معلومات المستخدمين؟",["/etc/passwd","/bin","/var/log","/boot"],0]]),
   G(24,"الشبكات وBash scripting (الاختبار النهائي)","أوامر الشبكة;الـSSH;كتابة Bash scripts",
     "آخر بوابة في الكورس.",
     ["اكتب script بسيط يطبع التاريخ واسم المستخدم، وشغّله بـchmod +x ثم ./script.sh"],
     [["أول سطر في Bash script (الـShebang)؟","#!/bin/bash|#!/usr/bin/bash|#!/bin/sh"],["أمر عرض عنوان IP في لينكس (ip …)؟","ip a|ip addr|ip address|ifconfig"]],
     [["أمر الاتصال بسيرفر عن بعد بأمان:",["ssh","telnet","ftp","ping"],0],["لتشغيل script لازم تديله صلاحية:",["Execute","Read فقط","Delete","Sudo"],0],["أين بتتخزن اللوجات عادة؟",["/var/log","/bin","/home","/dev"],0]])
  ]},

 {id:"cyber-basics", kind:"course", group:"basics", icon:"🛡️", title:"أساسيات الأمن السيبراني",
  desc:"دورة أساسيات الأمن السيبراني من الصفر وشرح لشهادة معتمد الأمن السيبراني: المفاهيم، التهديدات، الحماية، وإدارة المخاطر.",
  level:"مبتدئ", hours:"12 ساعة", requires:[], videos:25,
  tools:["Bitwarden","Windows Defender Firewall / ufw","Have I Been Pwned"], project:"اعمل تقييم أمان لجهازك وحساباتك (باسوردات، 2FA، تحديثات، نسخ احتياطي) واكتب تقرير من صفحة",
  learn:[
    "ثلاثية CIA ومفاهيم الأمن الأساسية",
    "أنواع التهديدات والمهاجمين والهندسة الاجتماعية",
    "الباسوردات والمصادقة والتشفير",
    "حماية الشبكات والأنظمة وإدارة المخاطر والاستجابة للحوادث"],
  after:[
    "تفهم لغة الأمن السيبراني وتتكلم بيها في أي مقابلة أو مجتمع",
    "تحمي حساباتك وأجهزتك وشغلك بشكل صحيح",
    "تختار تخصصك: Red Team أو Blue Team أو GRC وأنت فاهم الفرق"],
  next:["path-cyber"],
  stages:[{title:"المرحلة الأولى — أساسيات الأمن السيبراني", desc:"25 فيديو بتغطي المفاهيم الأساسية للمجال.", difficulty:1, label:"مبتدئ", playlists:[
    PL("دورة أساسيات الأمن السيبراني","الدورة كاملة.","https://www.youtube.com/playlist?list=PLh2Jy0nKL_j1WZMzITHgUuzaadpSULlMm",[])]}],
  gates:[
   G(5,"مفاهيم الأمن السيبراني","ثلاثية CIA;الأصول والتهديدات والثغرات;أنواع الهجمات",
     "ابدأ تربط المفاهيم بحياتك اليومية.",
     ["اكتب 3 أمثلة من حياتك لكل عنصر من CIA (سرية، سلامة، إتاحة)."],
     [["حرف الـC في CIA اختصار لإيه؟ (بالإنجليزي)","confidentiality"],["هجوم بيمنع المستخدمين من الخدمة بإغراقها بطلبات اسمه (الاختصار)؟","dos|ddos"]],
     [["تشفير ملف حساس بيحقق:",["Confidentiality","Availability","Non-repudiation","Accountability"],0],["النسخ الاحتياطي وخطة التعافي بتحمي:",["Availability","Confidentiality","Authentication","Privacy"],0],["تعديل بيانات بدون إذن بيضرب:",["Integrity","Availability","Anonymity","Privacy"],0],["الـThreat معناه:",["ثغرة","أي حاجة ممكن تسبب ضرر للأصل","أداة حماية","تقرير"],1]]),
   G(10,"التهديدات والمهاجمين","البرمجيات الخبيثة;التصيّد والهندسة الاجتماعية;أنواع المهاجمين",
     "اعرف عدوك.",
     ["افتح haveibeenpwned.com وافحص إيميلك، وفعّل التحقق بخطوتين على حساب مهم."],
     [["هجوم الخداع بالرسائل لسرقة بيانات اسمه؟ (كلمة إنجليزي)","phishing"],["المهاجم المصرّح له يختبر الأمان لون قبعته إيه؟ (white/black/grey)","white|whitehat"]],
     [["الـRansomware بيعمل إيه؟",["يشفّر الملفات ويطلب فدية","يسرق الباسورد بس","يسرّع الجهاز","يمسح الكاش"],0],["الـSocial Engineering بيستهدف:",["العنصر البشري","الراوتر","الكابلات","الـBIOS"],0],["الـZero-day هي:",["ثغرة لسه محدش صلّحها وغير معروفة للمصنّع","فيروس قديم","نظام حماية","نوع تشفير"],0],["الـAPT معناها:",["تهديد مستمر متقدم","برنامج مضاد","بروتوكول","نظام تشغيل"],0]]),
   G(15,"الباسوردات والمصادقة والتشفير","كلمات السر;MFA;الـHashing;التشفير المتماثل وغير المتماثل",
     "أسهل طرق الحماية وأكتر طرق الاختراق.",
     ["ثبّت Bitwarden وولّد باسورد 16 حرف لحساب مهم وفعّل MFA عليه."],
     [["اختصار المصادقة متعددة العوامل؟","mfa"],["هل الـHash ممكن يتفك ويرجّع النص الأصلي؟ (نعم/لا)","لا|no"]],
     [["أقوى باسورد:",["P@ssw0rd","123456","عبارة طويلة عشوائية 16 حرف أو أكتر","اسمك + سنة ميلادك"],2],["الـHashing هو:",["تشفير باتجاهين","دالة باتجاه واحد","ضغط","ترميز Base64"],1],["الـAES نوع تشفير:",["Symmetric","Asymmetric","Hash","Protocol"],0],["باسورد + بصمة إصبع يُعتبر:",["مصادقة متعددة العوامل","عامل واحد","Zero Trust","SSO"],0]]),
   G(20,"أمن الشبكات والأنظمة","Firewall;IDS وIPS;VPN;التحديثات والصلاحيات",
     "طبقات الحماية الأساسية.",
     ["افتح Windows Defender Firewall (أو ufw في لينكس) وراجع القواعد الموجودة."],
     [["رقم بورت SSH الافتراضي؟","22"],["اختصار النظام اللي بيكتشف التسلل؟","ids"]],
     [["الـIPS عن الـIDS إنه:",["بيمنع كمان مش بس بينبّه","أبطأ","بيشتغل على MAC","مجاني دايمًا"],0],["الـPatch management هي:",["تحديث الأنظمة لقفل الثغرات","حذف اللوجات","تشفير","نسخ احتياطي"],0],["الـVPN بيوفر:",["نفق مشفّر","سرعة أعلى","Antivirus","DNS"],0],["الـLeast privilege:",["أقل صلاحيات لازمة للمهمة","كل الصلاحيات","أدمن للجميع","بدون صلاحيات"],0]]),
   G(25,"إدارة المخاطر والاستجابة للحوادث (الاختبار النهائي)","تقييم المخاطر;الاستجابة للحوادث;أطر العمل والمعايير",
     "آخر بوابة: لو عدّيتها يبقى خلّصت الكورس.",
     ["اكتب خطة استجابة مبسطة لحادثة اختراق: اكتشاف، احتواء، استئصال، تعافي."],
     [["مراحل IR: Preparation, Detection, Containment, Eradication, ... ؟ (المرحلة الأخيرة)","recovery"],["Risk = Likelihood × ؟ (كلمة إنجليزي)","impact"]],
     [["معيار ISO 27001 هو:",["معيار لنظام إدارة أمن المعلومات","نظام تشغيل","Firewall","لغة برمجة"],0],["أول إجراء بعد اكتشاف الاختراق:",["احتواء الحادث","مسح كل شيء","تجاهله","نشر الخبر"],0],["تقييم المخاطر بيحسب:",["الاحتمال × التأثير","السرعة","السعر","عدد المستخدمين"],0],["الـDefense in Depth:",["طبقات حماية متعددة","طبقة واحدة قوية","حماية بدون مراقبة","إخفاء الشبكة"],0]])
  ]},

/* ============================== مسارات التعلم ============================== */
 {id:"path-cyber", kind:"path", group:"path-cyber", icon:"🛡️", title:"مسار الأمن السيبراني من الصفر",
  desc:"الرودماب الكامل: من أول جهاز كمبيوتر لحد التخصص في Red Team أو Blue Team أو الثغرات أو التحقيق الرقمي أو الحوكمة، مع الشهادات والتدريب العملي.",
  level:"مبتدئ → احترافي", hours:"600+ ساعة", requires:[],
  tools:["Linux / Kali","Wireshark","Nmap","Burp Suite","Splunk / Wazuh","TryHackMe","Hack The Box"], project:"Portfolio على GitHub فيه 5 مشاريع وكتابات (Write-ups) من تدريبك، وCV جاهز للتقديم",
  after:[
    "تعرف كل تخصصات الأمن السيبراني وتختار اللي يناسبك عن وعي",
    "تبني أساس قوي: شبكات ولينكس وبرمجة وأمن",
    "تتدرب عمليًا وتجمع Portfolio وشهادات تفتحلك فرص شغل"],
  next:["net-basics","cyber-basics"],
  stages:[
   {title:"المرحلة الأولى — الأساسيات التقنية", desc:"لازم تفهم الجهاز والشبكة والنظام قبل ما تحمي أو تهاجم أي حاجة.", difficulty:1, label:"مبتدئ", items:[
     I("أساسيات الكمبيوتر وأنظمة التشغيل","المكونات، ويندوز، الملفات، الصلاحيات."),
     I("أساسيات الشبكات","OSI وIP وDNS وDHCP والبروتوكولات.","net-basics"),
     I("الشبكات بعمق (CCNA)","Subnetting وVLAN وRouting وNAT.","ccna"),
     I("لينكس من الصفر","سطر الأوامر والصلاحيات والـBash.","linux"),
     I("أساسيات البرمجة (بايثون)","هتحتاجها في الأتمتة وكتابة الأدوات.","")]},
   {title:"المرحلة الثانية — أساسيات الأمن السيبراني", desc:"المفاهيم والتهديدات والحماية الأساسية والتفكير الأمني.", difficulty:2, label:"مبتدئ-متوسط", items:[
     I("مفاهيم الأمن (CIA)","السرية والسلامة والإتاحة والمخاطر.","cyber-basics"),
     I("التشفير","Hash وAES وRSA وTLS وPKI."),
     I("أمن الويب الأساسي","كيف يعمل الويب وأشهر الثغرات (OWASP Top 10)."),
     I("أدوات التحليل","Wireshark وNmap وCyberChef.")]},
   {title:"المرحلة الثالثة — اختار تخصصك (أقسام الأمن السيبراني)", desc:"بعد الأساس ده، كل تخصص ليه مسار مختلف. جرّب شوية وبعدها اتعمّق في واحد.", difficulty:3, label:"متقدم", items:[
     I("🔴 Red Team — اختبار الاختراق","Recon، استغلال الثغرات، Privilege Escalation، Active Directory، محاكاة هجمات. أدوات: Nmap, Metasploit, Burp."),
     I("🔵 Blue Team — الدفاع والـSOC","مراقبة، SIEM، Threat Hunting، Incident Response. أدوات: Splunk, Wazuh, ELK."),
     I("🐞 اكتشاف الثغرات والـBug Bounty","ثغرات الويب والـAPI والموبايل، كتابة تقارير مقبولة."),
     I("🌐 أمن الشبكات والبنية التحتية","Firewalls وIDS/IPS وVPN وتأمين الأنظمة وHardening."),
     I("☁️ أمن السحابة والـDevSecOps","AWS/Azure/GCP وأمن الحاويات وCI/CD."),
     I("🔍 التحقيق الرقمي (Forensics)","أقراص وذاكرة وشبكات وOSINT."),
     I("🦠 تحليل البرمجيات الخبيثة","Static وDynamic Analysis والهندسة العكسية."),
     I("📜 الحوكمة والمخاطر والامتثال (GRC)","ISO 27001, NIST, تقييم المخاطر، السياسات."),
     I("🔑 أمن التطبيقات والكود الآمن","Secure SDLC ومراجعة الكود.")]},
   {title:"المرحلة الرابعة — التدريب العملي والشهادات", desc:"الخبرة العملية والشهادات هما اللي بيفتحوا لك أول شغلانة.", difficulty:3, label:"متقدم", items:[
     I("منصات التدريب","TryHackMe وHack The Box وCTFs وLetsDefend."),
     I("الشهادات المقترحة","Security+ ثم CCNA ثم eJPT أو BTL1 ثم OSCP/CISSP حسب التخصص."),
     I("بناء Portfolio","مشاريع وWrite-ups وLinkedIn وGitHub."),
     I("التقديم والمقابلات","CV وتحضير المقابلات التقنية.")]}
  ]},

 {id:"path-programming", kind:"path", group:"path-dev", icon:"💻", title:"مسار البرمجة من الصفر",
  desc:"الخريطة الكاملة لتعلّم البرمجة: التفكير المنطقي، أول لغة، هياكل البيانات، Git، قواعد البيانات، واختيار تخصصك ومشاريعك.",
  level:"مبتدئ → متوسط", hours:"300+ ساعة", requires:[],
  tools:["VS Code","Python","Git & GitHub","SQLite / PostgreSQL","Terminal"], project:"3 مشاريع حقيقية على GitHub (أداة سطر أوامر، تطبيق بقاعدة بيانات، ومشروع بتحبه) مع README محترم",
  after:[
    "تفكّر زي المبرمج وتحل المشاكل بخطوات منطقية",
    "تتقن لغة واحدة كويس وتتعلم أي لغة تانية بسهولة",
    "تبني مشاريع كاملة وتشتغل بـGit وتعرض شغلك في Portfolio"],
  next:["path-web"],
  stages:[
   {title:"المرحلة الأولى — التفكير البرمجي", desc:"قبل أي لغة: إزاي تحوّل مشكلة لخطوات.", difficulty:1, label:"مبتدئ", items:[
     I("الخوارزميات وحل المشكلات","Flowcharts وPseudocode وتقسيم المشكلة."),
     I("إزاي الكمبيوتر بينفّذ الكود","Memory وCPU والـCompiler والـInterpreter."),
     I("تجهيز البيئة","VS Code وTerminal وتثبيت اللغة.")]},
   {title:"المرحلة الثانية — أول لغة (بايثون)", desc:"بايثون أنسب لغة للبداية وبتشتغل في الويب والأمن والذكاء الاصطناعي.", difficulty:1, label:"مبتدئ", items:[
     I("المتغيرات والأنواع والعمليات"),I("الشروط والحلقات"),I("الدوال والـScope"),I("القوائم والـDictionaries"),I("الملفات والأخطاء (Exceptions)"),I("المكتبات وبيئات pip وvenv")]},
   {title:"المرحلة الثالثة — مفاهيم متقدمة وأدوات", desc:"اللي بيفرّق المبتدئ عن المحترف.", difficulty:2, label:"متوسط", items:[
     I("البرمجة الكائنية OOP","Classes وInheritance وEncapsulation."),
     I("هياكل البيانات والخوارزميات","Stack, Queue, Tree, Sorting, Searching, Big-O."),
     I("Git وGitHub","Commit وBranch وPull Request."),
     I("قواعد البيانات وSQL","SELECT وJOIN وتصميم الجداول."),
     I("الـAPIs وJSON")]},
   {title:"المرحلة الرابعة — اختار اتجاهك", desc:"اللغات والتخصصات حسب هدفك.", difficulty:3, label:"متقدم", items:[
     I("🌐 تطوير الويب","HTML/CSS/JS ثم React وNode.","path-web"),
     I("🛡️ أمن سيبراني وأتمتة","Python وBash وأدوات الأمن.","path-cyber"),
     I("⚙️ لغات الأنظمة","C وC++ وRust وGo: الأداء والذاكرة."),
     I("☕ تطبيقات المؤسسات","Java وC# وSpring/.NET."),
     I("📱 الموبايل","Kotlin للأندرويد وSwift للـiOS أو Flutter."),
     I("🤖 البيانات والذكاء الاصطناعي","NumPy وPandas وScikit-learn.")]},
   {title:"المرحلة الخامسة — مشاريع واحتراف", desc:"الشغل بيتعلّم بالمشاريع.", difficulty:4, label:"احترافي", items:[
     I("مشاريع Portfolio","3 مشاريع كاملة بتوثيق."),
     I("Clean Code والاختبارات","Unit tests وقراءة كود غيرك."),
     I("المساهمة في Open Source"),
     I("التقديم للشغل أو العمل الحر","CV وLinkedIn والمقابلات.")]}
  ]},

 {id:"path-web", kind:"path", group:"path-dev", icon:"🌍", title:"مسار تطوير المواقع (Web Development)",
  desc:"رودماب تطوير المواقع كامل: Frontend وBackend وقواعد البيانات والأمان والنشر، من أول صفحة HTML لحد موقع شغال على الإنترنت.",
  level:"مبتدئ → متقدم", hours:"250+ ساعة", requires:[],
  tools:["VS Code","Chrome DevTools","Git & GitHub","Node.js","React","PostgreSQL / MongoDB","Vercel / Netlify"], project:"موقع/تطبيق كامل (تسجيل دخول + قاعدة بيانات + لوحة تحكم) منشور على دومين حقيقي",
  after:[
    "تبني مواقع كاملة من الفرونت لحد الباك إند والداتا بيز",
    "تنشر شغلك أونلاين وتأمّنه من أشهر الثغرات",
    "تشتغل كـFrontend أو Backend أو Full-Stack أو Freelancer"],
  next:["path-cyber"],
  stages:[
   {title:"المرحلة الأولى — إزاي الويب بيشتغل", desc:"فهم الأساس قبل الكود.", difficulty:1, label:"مبتدئ", items:[
     I("المتصفح والسيرفر وHTTP","Request وResponse وStatus Codes.","net-basics"),
     I("الـDNS والدومينات والاستضافة"),
     I("أدوات المطوّر","VS Code وChrome DevTools.")]},
   {title:"المرحلة الثانية — HTML وCSS", desc:"هيكل الصفحة وشكلها.", difficulty:1, label:"مبتدئ", items:[
     I("HTML5 والـSemantic tags والفورمات"),I("CSS: الـBox model والـSelectors والألوان والخطوط"),I("Flexbox وGrid"),I("Responsive Design والـMedia Queries"),I("مشروع: صفحة هبوط (Landing Page)")]},
   {title:"المرحلة الثالثة — JavaScript", desc:"بتخلّي الصفحة تتحرك وتتفاعل.", difficulty:2, label:"متوسط", items:[
     I("أساسيات JS: متغيرات وشروط ودوال وحلقات"),I("الـDOM والأحداث"),I("ES6+: Arrow functions وModules وDestructuring"),I("Async: Promises وasync/await وfetch"),I("مشروع: To-Do أو لعبة بسيطة")]},
   {title:"المرحلة الرابعة — Git وأدوات الشغل", desc:"أدوات أي مطوّر محترف.", difficulty:2, label:"متوسط", items:[
     I("Git وGitHub والـBranches"),I("npm وإدارة الحزم"),I("Tailwind أو Bootstrap")]},
   {title:"المرحلة الخامسة — Frontend Framework", desc:"بناء تطبيقات كبيرة منظمة.", difficulty:3, label:"متقدم", items:[
     I("React: Components وProps وState"),I("Hooks وRouting"),I("التعامل مع الـAPIs"),I("مشروع: تطبيق React كامل")]},
   {title:"المرحلة السادسة — Backend وقواعد البيانات", desc:"الجزء اللي بيشتغل على السيرفر.", difficulty:3, label:"متقدم", items:[
     I("Node.js وExpress (أو Python Flask/Django)"),I("بناء REST APIs"),I("SQL وPostgreSQL","","path-programming"),I("MongoDB كبديل NoSQL"),I("المصادقة: Sessions وJWT وتشفير الباسوردات")]},
   {title:"المرحلة السابعة — الأمان والنشر", desc:"موقع شغال وآمن.", difficulty:4, label:"احترافي", items:[
     I("أمان الويب: XSS وSQL Injection وCSRF","أشهر ثغرات OWASP وإزاي تتجنبها.","path-cyber"),I("HTTPS وCORS وإعدادات الأمان"),I("النشر: Vercel/Netlify/VPS وDocker"),I("CI/CD بـGitHub Actions")]},
   {title:"المرحلة الثامنة — مشروع التخرج والشغل", desc:"اعرض شغلك.", difficulty:4, label:"احترافي", items:[
     I("مشروع Full-Stack كامل منشور"),I("Portfolio وCV"),I("Freelancing والتقديم للشغل")]}
  ]}
];
