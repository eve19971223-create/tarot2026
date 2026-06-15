const CARDS = [
  // ── 大阿爾卡納 Major Arcana ──
  {
    id:0, name:'愚者', en:'The Fool', suit:'major', symbol:'🌟', color:'#f59e0b',
    upright:'新的開始、冒險、自由、純真',
    reversed:'魯莽、輕率、混亂、缺乏計劃',
    today:'今天適合放下顧慮，勇敢踏出新的一步。相信直覺，未知的旅程正等著你。',
    today_r:'今天要小心衝動行事。先停下來思考，避免因魯莽造成不必要的損失。',
    advice:'保持開放的心，不要因恐懼而裹足不前。',
    advice_r:'謹慎評估風險，不要忽視重要細節。'
  },
  {
    id:1, name:'魔術師', en:'The Magician', suit:'major', symbol:'✨', color:'#ef4444',
    upright:'意志力、技能、主動、創造力',
    reversed:'操控、技能未發揮、自我欺騙',
    today:'你擁有實現目標所需的一切能力。今天是採取行動、展現才華的好時機。',
    today_r:'今天要留意是否在欺騙自己或他人。用你的能力做正確的事，而非投機取巧。',
    advice:'專注你的意圖，善用手中的資源。',
    advice_r:'誠實面對自己，才能真正發揮潛力。'
  },
  {
    id:2, name:'女祭司', en:'The High Priestess', suit:'major', symbol:'🌙', color:'#8b5cf6',
    upright:'直覺、潛意識、神秘、智慧',
    reversed:'壓抑直覺、隱藏秘密、表面化',
    today:'傾聽內心深處的聲音。今天不適合衝動行事，靜下心來感受真相。',
    today_r:'你壓抑了太多內心的聲音。今天試著找個安靜的地方，和自己的感受重新連結。',
    advice:'相信你的直覺，答案就在你心中。',
    advice_r:'停止忽略你的內在聲音，它比你想的更準確。'
  },
  {
    id:3, name:'女皇', en:'The Empress', suit:'major', symbol:'🌸', color:'#10b981',
    upright:'豐盛、母性、自然、創造',
    reversed:'依賴、創造力受阻、忽略自我',
    today:'今天充滿豐盛的能量。感情、創意或財富方面都有好的跡象。享受生命的美好。',
    today_r:'今天要留意是否過度依賴他人，或忽略了滋養自己。先照顧好自己。',
    advice:'滋養自己與周圍的人，付出的愛會加倍回報。',
    advice_r:'先愛自己，才能真正給予他人。'
  },
  {
    id:4, name:'皇帝', en:'The Emperor', suit:'major', symbol:'👑', color:'#f97316',
    upright:'權威、結構、穩定、領導',
    reversed:'獨裁、控制、缺乏彈性',
    today:'今天需要你展現領導力。用理性和規律來處理事務，建立穩固的基礎。',
    today_r:'今天留意是否過於強硬或控制欲過強。彈性有時比規則更重要。',
    advice:'設定清晰的界限與目標，果斷行動。',
    advice_r:'放鬆控制，給自己和他人多一點空間。'
  },
  {
    id:5, name:'教皇', en:'The Hierophant', suit:'major', symbol:'⛪', color:'#6366f1',
    upright:'傳統、信仰、指導、群體',
    reversed:'打破傳統、叛逆、個人信仰',
    today:'今天可以從智者或前輩的建議中獲益。尊重傳統，尋求指引。',
    today_r:'也許是時候質疑一些你一直遵循的規則了。跟隨自己內心的聲音。',
    advice:'不要孤軍奮戰，向有經驗的人請教。',
    advice_r:'傳統不一定是對的，勇敢走出自己的路。'
  },
  {
    id:6, name:'戀人', en:'The Lovers', suit:'major', symbol:'💕', color:'#ec4899',
    upright:'愛情、選擇、關係、和諧',
    reversed:'失衡、錯誤選擇、關係問題',
    today:'今天感情運佳，或面臨重要選擇。用心感受，做出符合內心價值的決定。',
    today_r:'關係或選擇上可能存在不和諧。今天誠實面對問題，而非逃避。',
    advice:'選擇時跟隨你的心，而非只看表面利益。',
    advice_r:'重新審視你的關係或決定，找出失衡之處。'
  },
  {
    id:7, name:'戰車', en:'The Chariot', suit:'major', symbol:'⚡', color:'#3b82f6',
    upright:'勝利、意志、自律、前進',
    reversed:'缺乏控制、失敗、方向迷失',
    today:'今天充滿衝勁！只要保持專注和決心，沒有什麼能阻擋你前進的腳步。',
    today_r:'今天感到方向不明或失控。先讓自己冷靜下來，再重新找到前進的軌道。',
    advice:'掌控情緒，朝目標全速前進，勝利在望。',
    advice_r:'先找到方向再前進，速度不是最重要的。'
  },
  {
    id:8, name:'力量', en:'Strength', suit:'major', symbol:'🦁', color:'#f59e0b',
    upright:'勇氣、耐心、慈悲、內在力量',
    reversed:'自我懷疑、軟弱、恐懼',
    today:'真正的力量來自內心的平靜。今天用溫柔而堅定的方式面對挑戰。',
    today_r:'今天你可能感到力不從心。承認自己的脆弱，這本身就是一種勇氣。',
    advice:'不要以強硬對抗，以愛和耐心化解困難。',
    advice_r:'照顧你的內在，力量需要先從自己身上補充。'
  },
  {
    id:9, name:'隱者', en:'The Hermit', suit:'major', symbol:'🕯️', color:'#6b7280',
    upright:'內省、獨處、尋找、智慧',
    reversed:'孤立、拒絕幫助、過度退縮',
    today:'今天需要一些獨處的時間。退後一步，反思自己的處境，智慧在靜默中浮現。',
    today_r:'過度的孤立對你沒有好處。今天試著向外連結，接受他人的幫助和陪伴。',
    advice:'不要急於外求答案，向內探索。',
    advice_r:'走出你的孤殼，與世界重新建立聯繫。'
  },
  {
    id:10, name:'命運之輪', en:'Wheel of Fortune', suit:'major', symbol:'☯️', color:'#a78bfa',
    upright:'命運、轉機、循環、機遇',
    reversed:'壞運氣、抗拒改變、命運受阻',
    today:'命運的齒輪正在轉動！今天可能出現意想不到的轉機或變化，保持彈性。',
    today_r:'今天可能遇到不如意的事。記住，輪子會繼續轉，低潮不會永遠持續。',
    advice:'接受改變，順勢而為，好運即將降臨。',
    advice_r:'不要與命運的安排對抗，找到其中的教訓。'
  },
  {
    id:11, name:'正義', en:'Justice', suit:'major', symbol:'⚖️', color:'#06b6d4',
    upright:'公平、真相、因果、均衡',
    reversed:'不公正、不誠實、迴避責任',
    today:'今天做任何決定都要公正客觀。誠實面對自己，因果循環，善因得善果。',
    today_r:'今天要留意是否在迴避責任或逃避真相。誠實才能真正解決問題。',
    advice:'做正確的事，即使沒人看見，宇宙都在記錄。',
    advice_r:'面對你一直逃避的責任，越早越好。'
  },
  {
    id:12, name:'倒吊人', en:'The Hanged Man', suit:'major', symbol:'🔮', color:'#14b8a6',
    upright:'暫停、犧牲、新視角、等待',
    reversed:'拖延、無謂犧牲、固執',
    today:'今天不是強行推進的時候。換個角度看問題，有時候放手才能看見更大的圖景。',
    today_r:'你的等待已經變成了拖延。今天問問自己，是在等待時機還是只是在逃避？',
    advice:'暫停一下，接受當下的狀態，頓悟即將到來。',
    advice_r:'停止無謂的等待，是時候採取行動了。'
  },
  {
    id:13, name:'死神', en:'Death', suit:'major', symbol:'🦋', color:'#334155',
    upright:'結束、轉化、過渡、新生',
    reversed:'抗拒改變、停滯不前、恐懼結束',
    today:'某件事正走向結束，但這是為了更好的開始。放下舊有的，迎接轉化與新生。',
    today_r:'你緊緊抓著不肯放手的東西，正是阻礙你前進的原因。今天練習放手。',
    advice:'不要恐懼改變，結束是另一個開始的序曲。',
    advice_r:'鬆開你的手，讓該結束的事自然結束。'
  },
  {
    id:14, name:'節制', en:'Temperance', suit:'major', symbol:'🌊', color:'#0ea5e9',
    upright:'平衡、耐心、適度、融合',
    reversed:'失衡、過度、缺乏耐心',
    today:'今天適合尋求平衡。不要走極端，耐心地將不同的元素融合，找到最佳中庸之道。',
    today_r:'今天感到失衡或過度。停下來評估哪裡超出了界限，慢慢調整回來。',
    advice:'慢下來，讓事情自然流動，急不得。',
    advice_r:'找出生活中的極端，試著回到中道。'
  },
  {
    id:15, name:'惡魔', en:'The Devil', suit:'major', symbol:'🔗', color:'#7c3aed',
    upright:'束縛、執著、物質、陰暗面',
    reversed:'解脫、打破枷鎖、覺醒',
    today:'今天要留意是否有讓你感到束縛的事物。認清那些控制你的恐懼或執著，才能獲得自由。',
    today_r:'你正在打破那些束縛你的鎖鏈！今天繼續走向自由，不要回頭。',
    advice:'誠實面對自己的弱點，意識到枷鎖才能打破它。',
    advice_r:'你已經看到了枷鎖，現在是解開它的時候。'
  },
  {
    id:16, name:'高塔', en:'The Tower', suit:'major', symbol:'🌩️', color:'#dc2626',
    upright:'突變、破壞、啟示、解放',
    reversed:'抗拒災難、避免崩潰、恐懼改變',
    today:'今天可能有突如其來的變化或衝擊。雖然令人不安，但這是打破舊格局的必要過程。',
    today_r:'你一直在試圖阻止某個不可避免的崩潰。有時讓它倒塌，才能在廢墟上重建更好的。',
    advice:'保持冷靜，這場震盪過後將迎來重建與清醒。',
    advice_r:'放下對崩潰的恐懼，有些事倒了才能重來。'
  },
  {
    id:17, name:'星星', en:'The Star', suit:'major', symbol:'⭐', color:'#38bdf8',
    upright:'希望、信念、靈感、平靜',
    reversed:'絕望、失去信念、缺乏靈感',
    today:'今天充滿希望與療癒的光芒。相信美好的未來，讓內心的星光照亮你的道路。',
    today_r:'今天感到希望渺茫？記住，黑暗不會永遠持續，星星總在烏雲背後。',
    advice:'保持信念，宇宙在支持你，一切都會好起來。',
    advice_r:'找回你心中那顆不滅的星，它從未真正消失。'
  },
  {
    id:18, name:'月亮', en:'The Moon', suit:'major', symbol:'🌕', color:'#a78bfa',
    upright:'幻象、直覺、恐懼、潛意識',
    reversed:'真相揭露、恐懼消散、清醒',
    today:'今天事情可能不如表面所見。留意你的夢境與直覺，不要被幻象或恐懼迷惑。',
    today_r:'迷霧正在散去，真相越來越清晰。今天你能看穿那些讓你不安的幻象。',
    advice:'保持清醒，不要做重大決定，等待迷霧散去。',
    advice_r:'用你新獲得的清醒做出明智的決定。'
  },
  {
    id:19, name:'太陽', en:'The Sun', suit:'major', symbol:'☀️', color:'#fbbf24',
    upright:'喜悅、成功、活力、光明',
    reversed:'悲觀、短暫挫折、缺乏活力',
    today:'今天是充滿正能量的一天！喜悅、成功與活力圍繞著你，盡情享受美好時光。',
    today_r:'今天可能感到些許陰鬱。太陽依然在雲後，試著找一件小事讓自己微笑。',
    advice:'散發你的光芒，今天你就是最閃亮的那顆星。',
    advice_r:'挫折只是暫時的，陽光很快就會回來。'
  },
  {
    id:20, name:'審判', en:'Judgement', suit:'major', symbol:'🕊️', color:'#e2e8f0',
    upright:'覺醒、更新、召喚、重生',
    reversed:'自我懷疑、拒絕覺醒、逃避召喚',
    today:'今天是自我覺醒的時刻。回顧過去，原諒自己，然後帶著新的理解重新出發。',
    today_r:'你一直在逃避某個重要的召喚。今天問問自己，是什麼讓你不敢回應它？',
    advice:'聆聽內心的召喚，是時候做出改變了。',
    advice_r:'停止逃避那個你知道必須面對的事。'
  },
  {
    id:21, name:'世界', en:'The World', suit:'major', symbol:'🌍', color:'#4ade80',
    upright:'完成、整合、成就、旅程終點',
    reversed:'未完成、延誤、缺乏完結',
    today:'今天是慶祝的時刻！一個重要的階段即將完成，感謝一路走來的學習與成長。',
    today_r:'感覺還有什麼事沒做完？今天找出那個未竟之事，給它一個真正的完結。',
    advice:'享受這份圓滿，同時準備好迎接下一個循環的開始。',
    advice_r:'完成你未竟的事，拖著它只會讓你無法開始新的旅程。'
  },

  // ── 小阿爾卡納：權杖 Wands ──
  {
    id:22, name:'權杖一', en:'Ace of Wands', suit:'wands', symbol:'🔥', color:'#f97316',
    upright:'靈感、新開始、潛力、創造力',
    reversed:'延誤、缺乏動力、創意阻塞',
    today:'一股新鮮的創意能量正在燃起！今天適合啟動新計劃或嘗試全新的事物，你的熱情是最好的燃料。',
    today_r:'今天可能感到動力不足或創意枯竭。不要強迫自己，先休息充電，靈感自然會回來。',
    advice:'趁熱打鐵，立刻行動！',
    advice_r:'找出阻礙你前進的內在障礙，並逐一清除。'
  },
  {
    id:23, name:'權杖二', en:'Two of Wands', suit:'wands', symbol:'🌍', color:'#f97316',
    upright:'計劃、視野、大膽、展望未來',
    reversed:'缺乏計劃、恐懼未知、拖延',
    today:'你已有了初步的成就，現在是放眼未來的時候。今天思考你的長遠目標，大膽規劃下一步。',
    today_r:'今天可能感到對未來迷茫。先聚焦在眼前可以控制的事，一步一步前進。',
    advice:'帶著膽識和計劃走向更廣闊的世界。',
    advice_r:'克服對未知的恐懼，做出決定勝過無休止地等待。'
  },
  {
    id:24, name:'權杖三', en:'Three of Wands', suit:'wands', symbol:'⛵', color:'#f97316',
    upright:'進展、擴展、遠見、合作',
    reversed:'計劃受阻、缺乏遠見、挫折',
    today:'你播下的種子正在發芽！今天是見證努力開花結果的時刻，擴大你的視野與影響力。',
    today_r:'計劃可能遇到意外的阻礙。今天需要調整策略，靈活應對變化。',
    advice:'與志同道合的人合作，你們能走得更遠。',
    advice_r:'重新評估計劃，找出問題根源並調整方向。'
  },
  {
    id:25, name:'權杖四', en:'Four of Wands', suit:'wands', symbol:'🎊', color:'#f97316',
    upright:'慶祝、穩定、和諧、里程碑',
    reversed:'家庭矛盾、不穩定、延誤慶祝',
    today:'今天是值得慶祝的日子！一個重要的里程碑已達成，好好享受這份成就與和諧。',
    today_r:'家庭或工作環境可能有些緊張。今天試著建立更多和諧，化解潛在的矛盾。',
    advice:'感謝身邊支持你的人，共享喜悅。',
    advice_r:'放下完美主義，接受事情目前的狀態。'
  },
  {
    id:26, name:'權杖五', en:'Five of Wands', suit:'wands', symbol:'⚔️', color:'#f97316',
    upright:'競爭、衝突、挑戰、磨練',
    reversed:'避免衝突、內部矛盾、壓抑',
    today:'今天可能面對競爭或意見不合的情況。把這些挑戰看成磨練自己的機會，愈挫愈勇。',
    today_r:'你可能一直在迴避衝突。今天適合正視問題，找到真正的解決之道。',
    advice:'競爭讓你更強大，用最佳狀態迎接挑戰。',
    advice_r:'不要讓壓抑的情緒變成更大的問題，勇敢說出你的想法。'
  },
  {
    id:27, name:'權杖六', en:'Six of Wands', suit:'wands', symbol:'🏆', color:'#f97316',
    upright:'勝利、認可、領導、自信',
    reversed:'驕傲、缺乏認可、自我懷疑',
    today:'你的努力獲得了應有的認可！今天是展現領導力和自信的好時機，讓你的光芒閃耀。',
    today_r:'可能感到努力沒有被看見。不要因此氣餒，繼續做好自己，認可終將到來。',
    advice:'享受成功，同時保持謙遜，帶領他人一同進步。',
    advice_r:'尋求內在認可，而非完全依賴外界的掌聲。'
  },
  {
    id:28, name:'權杖七', en:'Seven of Wands', suit:'wands', symbol:'🛡️', color:'#f97316',
    upright:'堅守、防守、韌性、挑戰',
    reversed:'退讓、精疲力竭、自我懷疑',
    today:'今天可能面對來自四方的壓力或質疑。堅守你的立場，你有足夠的能力應對挑戰。',
    today_r:'你是否已經精疲力竭了？今天允許自己休息，不必獨自扛下所有事。',
    advice:'即使形勢不利，也要相信自己的價值和立場。',
    advice_r:'學會選擇哪些戰役值得打，放棄不必要的爭奪。'
  },
  {
    id:29, name:'權杖八', en:'Eight of Wands', suit:'wands', symbol:'💨', color:'#f97316',
    upright:'速度、行動、消息、進展快速',
    reversed:'延誤、混亂、倉促行事',
    today:'事情正以驚人的速度推進！今天好消息接二連三，保持靈活，抓住每一個機會。',
    today_r:'今天可能遭遇延誤或意外情況。先放慢節奏，確認方向是否正確再行動。',
    advice:'快速行動，但保持目標清晰，不要被速度沖昏頭。',
    advice_r:'在混亂中找到秩序，先理清思路再前進。'
  },
  {
    id:30, name:'權杖九', en:'Nine of Wands', suit:'wands', symbol:'🏹', color:'#f97316',
    upright:'韌性、堅持、警戒、接近終點',
    reversed:'偏執、疲憊、不敢放手',
    today:'你已走了很長的路，終點近在眼前。今天需要最後一股衝勁，不要在黎明前放棄。',
    today_r:'過度警戒可能讓你錯失機會。今天試著放下防備，讓信任進入你的生活。',
    advice:'你比你想像的更堅強，撐過這最後一關。',
    advice_r:'適時放手，不必死守每一個陣地。'
  },
  {
    id:31, name:'權杖十', en:'Ten of Wands', suit:'wands', symbol:'🪵', color:'#f97316',
    upright:'責任、負擔、努力、即將完成',
    reversed:'壓力過大、無法委派、精力耗盡',
    today:'你肩上扛著太多責任。今天試著檢視哪些事可以放下或交給他人，減輕自己的負擔。',
    today_r:'你已經累到快撐不住了。今天必須學會說「不」，並尋求幫助。',
    advice:'完成這段旅程後，記得讓自己好好休息。',
    advice_r:'不必一個人扛所有事，分擔責任是智慧不是懦弱。'
  },
  {
    id:32, name:'權杖侍者', en:'Page of Wands', suit:'wands', symbol:'🌱', color:'#f97316',
    upright:'熱情、探索、創意、好奇',
    reversed:'缺乏方向、拖延、輕率',
    today:'今天充滿活力和好奇心！適合學習新事物、探索未知，讓熱情帶你走向意想不到的地方。',
    today_r:'熱情可能燃起又熄滅得很快。今天找出一件事並專注完成它。',
    advice:'跟隨你的熱情，大膽嘗試！',
    advice_r:'先完成已開始的事，再追求下一個新鮮感。'
  },
  {
    id:33, name:'權杖騎士', en:'Knight of Wands', suit:'wands', symbol:'🏇', color:'#f97316',
    upright:'衝勁、冒險、熱情、魅力',
    reversed:'衝動、魯莽、散漫',
    today:'今天充滿行動力！快速採取行動，你的熱情和魅力將感染周圍的人。',
    today_r:'衝動可能讓你犯下錯誤。今天在行動前先深呼吸，想清楚再做決定。',
    advice:'用你的熱情點燃行動，但記得保留一分理性。',
    advice_r:'先把已有的事做好，不要同時開始太多新計劃。'
  },
  {
    id:34, name:'權杖王后', en:'Queen of Wands', suit:'wands', symbol:'🌻', color:'#f97316',
    upright:'自信、活力、決心、吸引力',
    reversed:'自私、嫉妒、失去自信',
    today:'今天你散發著強大的魅力和自信！用你的熱情和決心去影響身邊的人，勇敢展現自己。',
    today_r:'你可能在懷疑自己的價值。今天提醒自己你有多麼出色，重建內在的自信。',
    advice:'相信自己的力量，你天生就是領導者。',
    advice_r:'放下與他人的比較，你的光芒獨一無二。'
  },
  {
    id:35, name:'權杖國王', en:'King of Wands', suit:'wands', symbol:'🦁', color:'#f97316',
    upright:'願景、領導、企業家精神、魅力',
    reversed:'獨裁、衝動、高估自己',
    today:'今天是發揮領導才能的時刻！你的願景和魅力能夠激勵他人，帶領大家走向共同的目標。',
    today_r:'今天留意是否變得過於獨斷獨行。傾聽他人的意見，共同決策比獨自決定更明智。',
    advice:'以身作則，用行動展現你的價值觀。',
    advice_r:'授權給信任的人，你不必控制所有事情。'
  },

  // ── 小阿爾卡納：聖杯 Cups ──
  {
    id:36, name:'聖杯一', en:'Ace of Cups', suit:'cups', symbol:'💧', color:'#3b82f6',
    upright:'新愛情、情感新開始、直覺、喜悅',
    reversed:'情感阻塞、壓抑感情、空虛',
    today:'今天心扉大開，新的情感連結即將到來。無論是愛情、友情還是新的靈感，敞開心接受這份禮物。',
    today_r:'你可能在壓抑內心的情感。今天試著讓情緒流動，不要封閉自己的心。',
    advice:'以開放的心接受愛與喜悅。',
    advice_r:'允許自己感受，情緒沒有對錯之分。'
  },
  {
    id:37, name:'聖杯二', en:'Two of Cups', suit:'cups', symbol:'💑', color:'#3b82f6',
    upright:'夥伴關係、相互吸引、和諧、結合',
    reversed:'失和、失衡、溝通障礙',
    today:'今天感情運極佳！一段美好的關係正在加深，相互理解和尊重是今天的主旋律。',
    today_r:'關係中可能出現誤解或失衡。今天多花時間溝通，找回彼此的連結。',
    advice:'珍惜這份互相理解的緣分。',
    advice_r:'坦誠說出你的需求和感受，溝通才能解決問題。'
  },
  {
    id:38, name:'聖杯三', en:'Three of Cups', suit:'cups', symbol:'🥂', color:'#3b82f6',
    upright:'慶祝、友誼、歡聚、社群',
    reversed:'過度放縱、八卦、孤立',
    today:'今天適合與朋友歡聚！分享喜悅、建立連結，你的社交圈將帶給你溫暖和力量。',
    today_r:'今天要小心流言蜚語或過度社交帶來的疲憊。給自己一些安靜的時間充電。',
    advice:'和你愛的人分享生命中美好的時光。',
    advice_r:'選擇真正滋養你的人際關係，放下消耗你的社交。'
  },
  {
    id:39, name:'聖杯四', en:'Four of Cups', suit:'cups', symbol:'🧘', color:'#3b82f6',
    upright:'冥想、不滿足、內省、錯過機會',
    reversed:'重新投入、覺醒、抓住機會',
    today:'今天你可能感到有些無聊或不滿足。仔細觀察周圍，你或許錯過了一個正在等待你的機會。',
    today_r:'你從沉思中醒來了！今天是重新投入生活、抓住機會的好時機。',
    advice:'暫時退後一步反思，但不要讓機會從眼前溜走。',
    advice_r:'行動起來，太多思考反而是阻礙。'
  },
  {
    id:40, name:'聖杯五', en:'Five of Cups', suit:'cups', symbol:'😢', color:'#3b82f6',
    upright:'失落、後悔、悲傷、專注於損失',
    reversed:'接受、走出悲傷、寬恕',
    today:'今天可能有些失落的心情。允許自己哀傷，但也試著看看那些依然完好的事物，前方仍有希望。',
    today_r:'你正在走出悲傷，學會放手。今天接受過去，帶著新的理解繼續前行。',
    advice:'哀悼已失去的，然後轉身去珍惜仍擁有的。',
    advice_r:'原諒自己和他人，讓過去的傷痛成為智慧。'
  },
  {
    id:41, name:'聖杯六', en:'Six of Cups', suit:'cups', symbol:'🌼', color:'#3b82f6',
    upright:'懷舊、童年、美好回憶、純真',
    reversed:'活在過去、天真、無法放下',
    today:'今天舊日的美好回憶可能浮現。讓它帶給你溫暖，也許還能重拾失去的純真與快樂。',
    today_r:'你是否一直活在過去？今天把注意力放在當下，未來比過去更值得期待。',
    advice:'帶著童心看待生活，讓美好記憶成為前進的力量。',
    advice_r:'感謝過去，但不要讓它成為前進的枷鎖。'
  },
  {
    id:42, name:'聖杯七', en:'Seven of Cups', suit:'cups', symbol:'🌈', color:'#3b82f6',
    upright:'幻象、選擇、白日夢、迷惑',
    reversed:'清醒、做出選擇、現實',
    today:'今天面對許多誘人的選項，但並非全都是真實的。保持清醒，仔細辨別哪些是真正的機會。',
    today_r:'你終於從迷霧中清醒！今天做出那個一直拖延的決定，現實比幻象更有力量。',
    advice:'不要被太多選擇搞得頭暈，聚焦最重要的一件事。',
    advice_r:'面對現實，腳踏實地比空想更能帶來改變。'
  },
  {
    id:43, name:'聖杯八', en:'Eight of Cups', suit:'cups', symbol:'🚶', color:'#3b82f6',
    upright:'放棄、離開、尋求更多意義',
    reversed:'恐懼改變、停滯、不知所措',
    today:'今天你意識到某些東西已經無法再滿足你。鼓起勇氣離開舒適區，去尋找更有意義的事物。',
    today_r:'你知道需要改變，卻遲遲沒有行動。今天問問自己，是什麼讓你害怕離開現狀。',
    advice:'放下已完成使命的事物，勇敢走向更深刻的意義。',
    advice_r:'一個小小的改變就能打破停滯，從最容易的一步開始。'
  },
  {
    id:44, name:'聖杯九', en:'Nine of Cups', suit:'cups', symbol:'🌟', color:'#3b82f6',
    upright:'心想事成、滿足、感恩、享樂',
    reversed:'物質主義、自我放縱、不知足',
    today:'今天是幸運的一天！你的願望即將實現，享受這份豐盛與滿足，心存感恩。',
    today_r:'今天留意是否過度追求物質上的滿足。真正的幸福來自內心，而非外在的獲得。',
    advice:'好好享受你所擁有的，這正是你努力換來的。',
    advice_r:'數數你的祝福，而非你缺少的東西。'
  },
  {
    id:45, name:'聖杯十', en:'Ten of Cups', suit:'cups', symbol:'🏠', color:'#3b82f6',
    upright:'幸福、家庭、情感圓滿、和諧',
    reversed:'家庭矛盾、破碎、表面和諧',
    today:'今天感受到深刻的情感圓滿與家庭幸福。珍惜你生命中最重要的人際連結。',
    today_r:'家庭或關係中可能有些隱藏的問題需要面對。今天是誠實溝通的好時機。',
    advice:'真正的幸福在於真誠的連結，而非完美的外表。',
    advice_r:'面對問題比假裝沒問題需要更大的勇氣。'
  },
  {
    id:46, name:'聖杯侍者', en:'Page of Cups', suit:'cups', symbol:'🐟', color:'#3b82f6',
    upright:'創意訊息、直覺、情感探索、驚喜',
    reversed:'情感不成熟、逃避、失去創意',
    today:'今天可能收到一個令人驚喜的消息或邀請！保持開放和好奇，讓創意和直覺帶你走。',
    today_r:'今天要小心情緒化的反應。在做決定前讓情緒穩定下來。',
    advice:'相信你的直覺，它比你想像的更準確。',
    advice_r:'讓情緒成熟一些，用心加上理智做決定。'
  },
  {
    id:47, name:'聖杯騎士', en:'Knight of Cups', suit:'cups', symbol:'🏄', color:'#3b82f6',
    upright:'浪漫、追求、夢想、魅力',
    reversed:'不切實際、情緒化、欺騙',
    today:'今天充滿浪漫的氣息！讓你的心帶領你，追求那些讓你怦然心動的事物。',
    today_r:'今天要區分浪漫與不切實際。美夢固然好，但也要踩在現實的地上。',
    advice:'帶著真誠的心去追求你所愛的，感情需要勇氣。',
    advice_r:'用清醒的眼睛看清楚對方的真實面貌，不要被表象迷惑。'
  },
  {
    id:48, name:'聖杯王后', en:'Queen of Cups', suit:'cups', symbol:'🧜', color:'#3b82f6',
    upright:'情感智慧、直覺、慈悲、療癒',
    reversed:'情緒化、依賴、失去界限',
    today:'今天你的同理心和直覺特別敏銳。用你的溫柔和理解去療癒自己和他人。',
    today_r:'今天注意是否過度投入別人的情緒而忘了照顧自己。先為自己設立健康的界限。',
    advice:'你的情感是你的超能力，善加運用。',
    advice_r:'關愛他人是美德，但愛自己是責任。'
  },
  {
    id:49, name:'聖杯國王', en:'King of Cups', suit:'cups', symbol:'🌊', color:'#3b82f6',
    upright:'情感成熟、智慧、慈悲、外交',
    reversed:'情緒不穩、操控、壓抑感情',
    today:'今天以沉穩和智慧應對情緒挑戰。你有能力在感性和理性之間找到完美的平衡。',
    today_r:'今天情緒可能波動較大。找一個能信任的人傾訴，或花時間獨處整理思緒。',
    advice:'情感的成熟讓你成為他人的安全港灣。',
    advice_r:'誠實面對自己的情緒，壓抑只會讓問題更大。'
  },

  // ── 小阿爾卡納：寶劍 Swords ──
  {
    id:50, name:'寶劍一', en:'Ace of Swords', suit:'swords', symbol:'⚡', color:'#64748b',
    upright:'突破、清晰、真相、智識勝利',
    reversed:'混亂、謊言、失去焦點',
    today:'今天真相大白，思路異常清晰！用這份銳利的洞察力切除混亂，做出明智的決定。',
    today_r:'今天思路可能混亂，資訊令人困惑。先暫停，等待清晰度回來再做決定。',
    advice:'用真相和清晰的判斷力解決問題。',
    advice_r:'不要在資訊不完整時做重大決定。'
  },
  {
    id:51, name:'寶劍二', en:'Two of Swords', suit:'swords', symbol:'🙈', color:'#64748b',
    upright:'僵局、兩難、迴避、暫時休戰',
    reversed:'決斷、資訊解封、走出困境',
    today:'今天面對一個兩難的選擇，無論哪條路都有代價。先承認困境的存在，慢慢尋找出路。',
    today_r:'你終於準備好面對那個一直迴避的問題！今天收集資訊，做出你一直拖延的決定。',
    advice:'暫時的僵局需要時間化解，但不能永遠逃避。',
    advice_r:'摘下眼罩，勇敢看清真相，決定就在眼前。'
  },
  {
    id:52, name:'寶劍三', en:'Three of Swords', suit:'swords', symbol:'💔', color:'#64748b',
    upright:'心碎、悲傷、背叛、分離',
    reversed:'走出傷痛、寬恕、復原',
    today:'今天可能面對情感上的傷痛或失望。允許自己感受悲傷，這是療癒的必要過程。',
    today_r:'你正在走出傷痛，重新找回生活的力量。今天好好照顧自己，療癒需要時間。',
    advice:'悲傷是愛的一部分，讓自己完整地感受它。',
    advice_r:'原諒不代表遺忘，而是放下傷害你的重量。'
  },
  {
    id:53, name:'寶劍四', en:'Four of Swords', suit:'swords', symbol:'🛌', color:'#64748b',
    upright:'休息、恢復、沉思、暫時撤退',
    reversed:'精疲力竭、強撐、需要休息',
    today:'今天最好的行動就是不行動。讓自己好好休息和恢復，為下一步的行動積蓄力量。',
    today_r:'你已經累得撐不住了，卻還在硬撐。今天請強制自己休息，這是命令。',
    advice:'休息不是懦弱，而是為了更長遠的戰鬥。',
    advice_r:'你的身體在向你發出警告，請認真傾聽。'
  },
  {
    id:54, name:'寶劍五', en:'Five of Swords', suit:'swords', symbol:'😤', color:'#64748b',
    upright:'衝突、失敗、空洞的勝利、背叛',
    reversed:'和解、道歉、放下過去',
    today:'今天可能面對一場你未必能全身而退的衝突。思考勝利的代價是否值得，有時放手更有智慧。',
    today_r:'是時候放下那場爭鬥了。今天邁出和解的第一步，對雙方都是解脫。',
    advice:'選擇你的戰役要明智，不是每場仗都值得打。',
    advice_r:'道歉或讓步不是失敗，而是走向平和的勇氣。'
  },
  {
    id:55, name:'寶劍六', en:'Six of Swords', suit:'swords', symbol:'⛵', color:'#64748b',
    upright:'過渡、離開、前往更好的地方',
    reversed:'抗拒改變、無法離開、被困住',
    today:'今天正在向更平靜的水域前進。雖然過程不輕鬆，但你正往更好的地方移動，堅持下去。',
    today_r:'你知道需要離開卻走不掉。今天找出是什麼在綁住你，才能開始移動。',
    advice:'放下傷痛的過去，未來的海岸已在前方等著你。',
    advice_r:'找出你的枷鎖，一點一點地鬆開它。'
  },
  {
    id:56, name:'寶劍七', en:'Seven of Swords', suit:'swords', symbol:'🦊', color:'#64748b',
    upright:'欺騙、策略、謹慎、秘密行事',
    reversed:'真相揭露、良心不安、暴露',
    today:'今天要保持警覺，事情可能不如表面所示。留意身邊是否有不誠實的情況。',
    today_r:'過去的秘密或不誠實即將曝光。今天是主動坦承真相的好時機，主動比被動好。',
    advice:'謹慎行事，保護好自己的重要資訊。',
    advice_r:'誠實是最好的策略，謊言終究會被識破。'
  },
  {
    id:57, name:'寶劍八', en:'Eight of Swords', suit:'swords', symbol:'🙇', color:'#64748b',
    upright:'限制、束縛、困境、自我設限',
    reversed:'自我解放、打破束縛、新視角',
    today:'今天你可能感到被困住動彈不得。很多時候枷鎖是自己套上的，改變思維就能改變現況。',
    today_r:'你意識到那些束縛其實是自己創造的！今天移除一個讓你受限的舊信念。',
    advice:'你比你以為的更自由，先從心態開始改變。',
    advice_r:'你已經有能力解放自己，相信這一點並採取行動。'
  },
  {
    id:58, name:'寶劍九', en:'Nine of Swords', suit:'swords', symbol:'😰', color:'#64748b',
    upright:'焦慮、惡夢、恐懼、過度擔憂',
    reversed:'走出黑暗、希望、尋求幫助',
    today:'今天的焦慮可能比現實更嚴重。你的恐懼是真實的，但未必都會成真，試著區分事實與想像。',
    today_r:'你正從焦慮和恐懼的黑暗中走出來。今天向你信任的人傾訴，光明就在隧道盡頭。',
    advice:'把你的擔憂寫下來，往往這樣能讓它們縮小。',
    advice_r:'尋求幫助不是軟弱，是走出黑暗最快的路。'
  },
  {
    id:59, name:'寶劍十', en:'Ten of Swords', suit:'swords', symbol:'🌅', color:'#64748b',
    upright:'痛苦結局、背叛、觸底、終結',
    reversed:'復原、再生、拒絕悲劇',
    today:'今天面對一個非常痛苦的結局。但黑夜最深的地方，就是黎明的前一刻。這是結束，也是新生的開始。',
    today_r:'最壞的時候已經過去！今天帶著新的覺悟重新出發，你比任何災難都更強大。',
    advice:'接受結束，因為每一個結束都是下一個開始的種子。',
    advice_r:'你撐過了最艱難的時刻，現在只剩向前。'
  },
  {
    id:60, name:'寶劍侍者', en:'Page of Swords', suit:'swords', symbol:'🔍', color:'#64748b',
    upright:'好奇、警覺、快速思考、消息',
    reversed:'八卦、衝動言語、缺乏計劃',
    today:'今天思維特別敏銳！保持好奇心，廣泛搜集資訊，有價值的消息可能從意想不到的地方出現。',
    today_r:'今天要留意說話方式，言語可能在不知情下傷到別人。三思而後言。',
    advice:'用你的銳利觀察力，但記得說話前先過濾一下。',
    advice_r:'廣播前先核實資訊，別讓衝動的言語造成誤解。'
  },
  {
    id:61, name:'寶劍騎士', en:'Knight of Swords', suit:'swords', symbol:'🚀', color:'#64748b',
    upright:'果斷、直接、速度、野心',
    reversed:'衝動、蠻橫、方向錯誤',
    today:'今天全速前進！你的直接和果斷將帶來快速的進展，但記得偶爾確認方向是否正確。',
    today_r:'今天的速度和衝動可能讓你做出魯莽的決定。先暫停，確認你衝刺的方向是對的。',
    advice:'用你的果斷和速度達成目標，但帶上一分策略。',
    advice_r:'先對準目標再全速前進，否則跑得再快也是白費。'
  },
  {
    id:62, name:'寶劍王后', en:'Queen of Swords', suit:'swords', symbol:'🦅', color:'#64748b',
    upright:'獨立、清晰、誠實、直接、公正',
    reversed:'冷酷、嚴苛、喜好批判',
    today:'今天用清醒的頭腦和公正的眼光看待一切。你的直接和誠實是最大的力量。',
    today_r:'今天要留意是否過於嚴苛或批判，無論對自己還是他人。適當的溫柔不會削弱你的力量。',
    advice:'直話直說，但用慈悲包裹你的真相。',
    advice_r:'批評時加上理解和善意，真相可以溫柔地說出來。'
  },
  {
    id:63, name:'寶劍國王', en:'King of Swords', suit:'swords', symbol:'⚖️', color:'#64748b',
    upright:'權威、清晰、智識、倫理、公正',
    reversed:'濫用權力、操控、殘酷',
    today:'今天以清晰的邏輯和公正的原則做決定。你的智識和道德標準將帶來他人的尊重。',
    today_r:'今天留意是否用權威或智識來操控或傷害他人。真正的強大是公正而非強迫。',
    advice:'以智慧和公正領導，你的判斷力是最大的資產。',
    advice_r:'反思你的動機，確保你的決策是基於公正而非自我利益。'
  },

  // ── 小阿爾卡納：錢幣 Pentacles ──
  {
    id:64, name:'錢幣一', en:'Ace of Pentacles', suit:'pentacles', symbol:'🌿', color:'#10b981',
    upright:'財務新機會、繁榮、踏實開始',
    reversed:'錯失機會、財務計劃不穩',
    today:'今天一個新的財務或事業機會正在向你招手。踏實地評估並抓住它，財富的種子即將種下。',
    today_r:'一個財務機會可能因為猶豫而流逝。今天重新審視你的財務計劃，找出可以改善的地方。',
    advice:'踏實地行動，把握具體的機會而非空想。',
    advice_r:'不要錯失好機會，但也要做好風險評估。'
  },
  {
    id:65, name:'錢幣二', en:'Two of Pentacles', suit:'pentacles', symbol:'⚖️', color:'#10b981',
    upright:'平衡、靈活、多工、適應',
    reversed:'失衡、管理不善、財務壓力',
    today:'今天你需要同時應對多件事。保持靈活和幽默感，像雜耍一樣優雅地平衡各種需求。',
    today_r:'今天感到分身乏術？重新排列優先順序，有些事可以暫時放下。',
    advice:'靈活適應是今天的關鍵，不要追求完美平衡。',
    advice_r:'量力而為，不要把自己壓垮，學會說不。'
  },
  {
    id:66, name:'錢幣三', en:'Three of Pentacles', suit:'pentacles', symbol:'🏗️', color:'#10b981',
    upright:'團隊合作、技能展現、進步、認可',
    reversed:'缺乏合作、品質低落、獨斷',
    today:'今天的成就來自於合作！展現你的專業技能，同時虛心聆聽他人的意見，共同創造出色的作品。',
    today_r:'今天團隊合作可能出現問題。找出溝通的障礙，重新建立共識。',
    advice:'與他人合作能讓你的才能發揮到最大。',
    advice_r:'放下自我，謙虛地接受他人的建議和幫助。'
  },
  {
    id:67, name:'錢幣四', en:'Four of Pentacles', suit:'pentacles', symbol:'💰', color:'#10b981',
    upright:'安全感、穩定、保守、守財',
    reversed:'揮霍、鬆綁、過度消費',
    today:'今天財務穩健，但留意是否過於緊守而錯失成長機會。適度的安全感和適度的冒險都是必要的。',
    today_r:'今天可能過於慷慨或衝動消費。在花錢前想想這是否真的必要。',
    advice:'建立穩固的財務基礎，同時也允許自己適度享受。',
    advice_r:'重建財務紀律，設定合理的預算並堅守它。'
  },
  {
    id:68, name:'錢幣五', en:'Five of Pentacles', suit:'pentacles', symbol:'❄️', color:'#10b981',
    upright:'財務困難、貧困、孤立、擔憂',
    reversed:'走出困境、尋求幫助、復甦',
    today:'今天可能感到物質或精神上的匱乏。記住，你並不孤單，尋求外部的支援和資源是明智的。',
    today_r:'最艱難的時期正在過去！今天接受別人伸出的援手，情況正在好轉。',
    advice:'在困難中尋求幫助不是軟弱，而是智慧。',
    advice_r:'接受幫助，然後等待時機重新站起來。'
  },
  {
    id:69, name:'錢幣六', en:'Six of Pentacles', suit:'pentacles', symbol:'🎁', color:'#10b981',
    upright:'慷慨、給予、平衡、施與受',
    reversed:'不平等、剝削、有條件的給予',
    today:'今天的財富能量在流動！今天適合施予和接受，記住給予和感恩都是吸引豐盛的方式。',
    today_r:'今天留意金錢或資源上的不平衡。確保你的給予不是被利用，同時也不要吝嗇。',
    advice:'慷慨分享你的豐盛，財富在流動中增長。',
    advice_r:'確保施與受之間的平衡，慷慨但要有智慧。'
  },
  {
    id:70, name:'錢幣七', en:'Seven of Pentacles', suit:'pentacles', symbol:'🌱', color:'#10b981',
    upright:'耐心、等待收穫、評估投資',
    reversed:'缺乏耐心、回報不如預期、重新評估',
    today:'你播下的種子需要時間成長。今天評估你的努力是否在正確的方向，然後耐心等待收穫。',
    today_r:'投入的努力可能沒有預期的回報。今天重新評估策略，是繼續等待還是調整方向。',
    advice:'有些投資需要時間，耐心是最好的策略。',
    advice_r:'如果努力長期沒有回報，是時候重新思考方向了。'
  },
  {
    id:71, name:'錢幣八', en:'Eight of Pentacles', suit:'pentacles', symbol:'🔨', color:'#10b981',
    upright:'勤奮、精通、工匠精神、技能提升',
    reversed:'完美主義、缺乏動力、品質問題',
    today:'今天是精進技能的絕佳時機！專注於你的工作，每一個細節都值得用心對待，卓越來自日積月累。',
    today_r:'今天要小心完美主義拖慢你的進度。做好就夠了，不需要每件事都追求完美。',
    advice:'把今天的每一項工作都當成磨練技藝的機會。',
    advice_r:'完成比完美更重要，先完成再優化。'
  },
  {
    id:72, name:'錢幣九', en:'Nine of Pentacles', suit:'pentacles', symbol:'🌺', color:'#10b981',
    upright:'豐盛、獨立、自給自足、優雅享受',
    reversed:'過度依賴、財務問題、缺乏自律',
    today:'今天是享受你努力成果的時刻！你憑著自己的力量創造了豐盛，盡情享受這份優雅的滿足感。',
    today_r:'今天檢視是否過度依賴外部支援。建立自己的財務獨立性是長期幸福的關鍵。',
    advice:'你的獨立和自律是最大的財富，好好享受你應得的豐盛。',
    advice_r:'一步一步建立你的財務獨立，你比你以為的更有能力。'
  },
  {
    id:73, name:'錢幣十', en:'Ten of Pentacles', suit:'pentacles', symbol:'🏡', color:'#10b981',
    upright:'財富、傳承、家族、長久成功',
    reversed:'家族矛盾、財務損失、遺產問題',
    today:'今天感受到深厚的穩定與豐盛。家庭、財富與傳承的主題在今天特別重要，珍惜你所建立的一切。',
    today_r:'家族或長期財務計劃可能出現問題。今天面對這些議題，找到解決方案而非逃避。',
    advice:'你所建立的不只是財富，而是留給後代的遺產，這值得驕傲。',
    advice_r:'家族或財務問題需要直接面對，溝通和誠實是解決之道。'
  },
  {
    id:74, name:'錢幣侍者', en:'Page of Pentacles', suit:'pentacles', symbol:'📚', color:'#10b981',
    upright:'努力學習、踏實、財務新機會、野心',
    reversed:'缺乏進展、財務計劃不實際、懶散',
    today:'今天充滿學習和進步的能量！投資在自己的成長，無論是學習新技能還是財務計劃，腳踏實地最重要。',
    today_r:'今天可能感到學習或工作上缺乏動力。找回你的初心，小目標也能帶來大改變。',
    advice:'認真學習，每一步紮實的努力都是未來成功的基石。',
    advice_r:'制定切實可行的計劃，而非空想。第一步從今天開始。'
  },
  {
    id:75, name:'錢幣騎士', en:'Knight of Pentacles', suit:'pentacles', symbol:'🐂', color:'#10b981',
    upright:'效率、可靠、穩定進步、責任感',
    reversed:'固執、停滯、過度謹慎',
    today:'今天以穩定和可靠為主調。慢而穩地前進，你的一步一腳印將帶來長遠的成果。',
    today_r:'今天是否因過於謹慎而裹足不前？適度的冒險有時是必要的，不要讓安全感成為你的枷鎖。',
    advice:'可靠和勤奮是你最大的優勢，繼續保持。',
    advice_r:'打破一成不變的例行公事，嘗試新的方法。'
  },
  {
    id:76, name:'錢幣王后', en:'Queen of Pentacles', suit:'pentacles', symbol:'🌾', color:'#10b981',
    upright:'務實、豐盛、照顧、舒適的家',
    reversed:'自我忽略、財務失序、過度保護',
    today:'今天的你兼具務實和溫暖。照顧好自己和你愛的人，同時也關注財務和家庭的穩定。',
    today_r:'今天是否只顧著照顧別人，卻忘了自己？今天給自己一些愛和照顧。',
    advice:'照顧好你的家、你的人和你自己，豐盛從這裡流淌出來。',
    advice_r:'記得把自己也放在照顧清單上，照顧好自己才能更好地照顧他人。'
  },
  {
    id:77, name:'錢幣國王', en:'King of Pentacles', suit:'pentacles', symbol:'🏦', color:'#10b981',
    upright:'財富、商業成功、穩定、務實領導',
    reversed:'過度物質化、頑固、財務失控',
    today:'今天以務實的眼光和穩健的策略處理財務與事業。你的判斷力和經驗是最寶貴的資產。',
    today_r:'今天留意是否過度專注於物質和金錢。生活中有些東西比財富更珍貴，花時間在它們上面。',
    advice:'用你的財務智慧建立長久的穩定，並與他人分享你的豐盛。',
    advice_r:'反思真正的成功是什麼，財富只是手段，不是目的。'
  }
];

const SUIT_NAMES = { major:'大阿爾卡納', wands:'權杖', cups:'聖杯', swords:'寶劍', pentacles:'錢幣' };

function dateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function getDailyReading() {
  const key = dateKey();
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('tarot_readings') || '{}'); } catch(e) {}
  if (saved[key]) return { ...CARDS[saved[key].cardId], isReversed: saved[key].reversed };
  const seed = parseInt(key.replace(/-/g,''));
  const cardId = seed % 78;
  const isReversed = (seed * 7 + 13) % 2 === 1;
  saved[key] = { cardId, reversed: isReversed };
  const keys = Object.keys(saved).sort();
  if (keys.length > 90) delete saved[keys[0]];
  try { localStorage.setItem('tarot_readings', JSON.stringify(saved)); } catch(e) {}
  return { ...CARDS[cardId], isReversed };
}

function getHistory() {
  const saved = JSON.parse(localStorage.getItem('tarot_readings') || '{}');
  return Object.entries(saved)
    .sort((a,b) => b[0].localeCompare(a[0]))
    .map(([date, { cardId, reversed }]) => ({ date, card: CARDS[cardId], reversed }));
}

function formatDate(str) {
  const [y,m,d] = str.split('-');
  return `${y} 年 ${parseInt(m)} 月 ${parseInt(d)} 日`;
}

function formatDateShort(str) {
  const [,m,d] = str.split('-');
  return `${parseInt(m)}/${parseInt(d)}`;
}

let revealed = false;

function populateCard(reading) {
  const resultEl = document.getElementById('result');
  document.getElementById('card-symbol').textContent = reading.symbol;
  document.getElementById('card-name').textContent = reading.name;
  document.getElementById('card-en').textContent = reading.en;
  document.getElementById('card-suit').textContent = SUIT_NAMES[reading.suit];

  if (reading.isReversed) {
    document.getElementById('reversed-badge').style.display = 'inline-block';
    document.getElementById('card-symbol').style.transform = 'rotate(180deg)';
  }

  document.getElementById('today-msg').textContent = reading.isReversed ? reading.today_r : reading.today;
  document.getElementById('advice-msg').textContent = reading.isReversed ? reading.advice_r : reading.advice;
  document.getElementById('keywords').textContent = reading.isReversed
    ? `逆位：${reading.reversed}` : `正位：${reading.upright}`;

  document.querySelector('.card-front').style.background =
    `radial-gradient(ellipse at center, ${reading.color}44 0%, #1a0533 70%)`;

  resultEl.style.display = 'block';
  document.getElementById('draw-btn').style.display = 'none';
  document.querySelector('.hint').style.display = 'none';
  setTimeout(() => resultEl.classList.add('visible'), 50);
}

function revealCard(instant) {
  if (revealed) return;
  revealed = true;
  const reading = getDailyReading();
  const cardEl = document.getElementById('card');
  cardEl.classList.add('flipped');
  if (instant === true) {
    populateCard(reading);
  } else {
    setTimeout(() => populateCard(reading), 400);
  }
}

function renderHistory() {
  const list = getHistory();
  const el = document.getElementById('history-list');

  if (list.length <= 1) {
    el.innerHTML = '<p class="history-empty">占卜記錄會在這裡累積，<br>每天來抽一張牌吧！</p>';
    return;
  }

  el.innerHTML = list.slice(1).map(({ date, card, reversed }) => `
    <div class="history-item">
      <div class="history-date">${formatDateShort(date)}</div>
      <div class="history-symbol">${card.symbol}</div>
      <div class="history-info">
        <div class="history-name">${card.name} ${reversed ? '<span class="rev-tag">逆</span>' : ''}</div>
        <div class="history-en">${card.en}</div>
        <div class="history-kw">${reversed ? card.reversed : card.upright}</div>
      </div>
    </div>
  `).join('');
}

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
  document.getElementById(`panel-${tab}`).classList.add('active');
  if (tab === 'history') renderHistory();
}

function shareResult() {
  const reading = getDailyReading();
  const pos = reading.isReversed ? '逆位' : '正位';
  const text = `🔮 ${formatDate(dateKey())} 每日塔羅\n\n今日牌陣：${reading.name}（${pos}）\n${reading.en}\n\n${reading.isReversed ? reading.today_r : reading.today}\n\n建議：${reading.isReversed ? reading.advice_r : reading.advice}`;
  if (navigator.share) {
    navigator.share({ title: '每日塔羅占卜', text });
  } else {
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById('share-btn');
      btn.textContent = '已複製！';
      setTimeout(() => btn.textContent = '分享今日運勢', 2000);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('date-display').textContent = formatDate(dateKey());
  document.getElementById('card').addEventListener('click', revealCard);
  document.getElementById('draw-btn').addEventListener('click', revealCard);
  document.getElementById('share-btn').addEventListener('click', shareResult);
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // 如果今天已經抽過，立即顯示（不需要再次點擊）
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('tarot_readings') || '{}'); } catch(e) {}
  if (saved[dateKey()]) {
    revealCard(true);
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
});
