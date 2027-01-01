/* すべての掲載情報はこのファイルにあります。確認日を変えたら CHECKED も直してください。 */
const CHECKED = '2026年12月26日';
const U = {
  db:'https://int.bahn.de/en', dbmap:'https://karte.bahn.de', sev:'https://korridorsanierung.db-ersatzverkehr.de/ersatzverkehr-en/corridor-renovations/Rosenheim-Salzburg',
  oebb:'https://www.oebb.at/en/', brb:'https://www.brb.de/de/service/korridorsanierung-rosenheim-salzburg', rb68:'https://www.brb.de/en/fahrplaene/linienuebersicht-fahrplaene/line/rb-68',
  mvv:'https://www.mvv-muenchen.de/en/', mvvp:'https://www.mvv-muenchen.de/tickets-abos-preise/rund-um-tickets/ticket-und-preisuebersicht', airday:'https://www.mvv-muenchen.de/tickets-abos-preise/airport-city-day-ticket/', sbahn:'https://www.s-bahn-muenchen.de/de/fahren/flughafen', bayt:'https://www.bahn.de/angebot/regio/laender-tickets/bayern-ticket',
  zug:'https://zugspitze.de/en/Service-information/Tickets-rates/Winter-26-27', zugt:'https://zugspitze.de/de/Service-Informationen/Betriebszeiten-Fahrplaene', zugh:'https://zugspitze.de/',
  nsw:'https://www.neuschwanstein.de/', nswt:'https://www.hohenschwangau.de/en/tours-tickets/official-tickets-neuschwanstein-hohenschwangau', nsww:'https://www.hohenschwangau.de/en/visitor-information/how-to-reach-the-castles', hs:'https://www.hohenschwangau.de/en', nswp:'https://www.neuschwanstein.de/englisch/tourist/admiss.htm',
  fcb:'https://fcbayern.com/en', fcbs:'https://fcbayern.com/de/spielplan/profis?competition=bundesliga', fcbn:'https://fcbayern.com/de/news/2026/12/bundesliga-partien-des-fc-bayern-bis-spieltag-22-angesetzt', aa:'https://allianz-arena.com/en', aam:'https://allianz-arena.com/en/getting-here/matchday', aat:'https://allianz-arena.com/en/tours-museum', pay:'https://allianz-arena.com/en/arena/payment', mus:'https://fcbayern.com/museum/en/tickets/museum-tour',
  fest:'https://www.festung-hohensalzburg.at/de/ihr-besuch/oeffnungszeiten', moz:'https://mozarteum.at/mozart-museen/mozarts-geburtshaus', sinfo:'https://www.salzburg.info/en',
  glo:'https://www.muenchen.de/en/sights/munich-glockenspiel', dom:'https://www.muenchen.de/sehenswuerdigkeiten/top-sehenswuerdigkeiten/frauenkirche', nym:'https://www.schloss-nymphenburg.de/englisch/tourist/opening.htm', bmw:'https://www.bmw-welt.com/en.html', mtr:'https://www.munich.travel/en',
  con:'https://www.muenchen.de.emb-japan.go.jp/itpr_ja/kontakt.html', emb:'https://www.at.emb-japan.go.jp/itpr_ja/10_contact.html', etias:'https://travel-europe.europa.eu/en/etias/about-etias/what-is-etias', ees:'https://travel-europe.europa.eu/ja/ees', tabi:'https://www.ezairyu.mofa.go.jp/tabireg/',
  dwd:'https://www.dwd.de/EN/weather/weather_climate_local/bavaria/muenchen/_node.html', geo:'https://www.geosphere.at/en'
};
const HBF='München Hauptbahnhof';
/* 日ごとの予定。wk は平日・土日で変わる値 [平日, 土日祝] */
const PLANS = {
  arrive:{name:'到着日',title:'夜に着いて、ホテルへ',img:'sbahn',pos:'50% 60%',dur:'着陸からホテルまで約3時間',ride:'S-Bahn（近郊電車）S1 または S8',fare:'2人の片道は30.20€（1人15.10€）。夜に着いてそのままホテルへ行く日なので、片道券2枚で足ります。',
    items:[
      ['a0','韓国','仁川で乗り継ぐ','荷物を受け取り、別のターミナルへ移って、もう一度チェックインします。機内食の英語もここにあります。','目安 4時間',{fly:1}],
      ['a1','19:00','着陸して、入国審査を受ける','19時ごろ着く見込みです。航空券で確かめてください。EUの出入域システム（EES）で、顔写真と指紋を登録します。事前の申請は不要です。乗り継ぐ場合は、最初に着く欧州の空港で行います。混むことがあるため、時間に余裕を見てください。','目安 30〜90分',{url:[U.ees,'EES公式（日本語）']}],
      ['a2','20:30','緑の「S」の表示を追う','「S-Bahn」の案内に従い、ターミナルの間にある地下駅へ向かいます。','徒歩 約10分',{route:'airport'}],
      ['a3','20:40','券売機で切符を買う','画面右下などの旗のマークで英語に変更できます。紙の切符は、青い刻印機で日時を打ってから乗ります。','約10分'],
      ['a4','21:00','S1かS8で中央駅へ','München Hbf（tief）で降ります。tiefは「地下ホーム」という意味です。','乗車 約40分',{route:'airport'}],
      ['a5','21:45','ホテルへ歩く','着くのは22時ごろです。遅い到着になることを、前もってホテルに伝えておきましょう。中央駅は大規模工事中で、出口が変わることがあります。ホテルに一番近い出口の名前を、事前に聞いておくと安心です。','徒歩 数分',{route:'hotel'}],
      ['a6','22:15','駅のスーパーで軽い夕食','遅い時間なので、パンや飲み物を買って部屋で食べるのが楽です。Edeka Ernstは月〜金の23時まで開いています。機内食でおなかがいっぱいなら、そのまま休みましょう。','約20分',{map:'Edeka Ernst München Hauptbahnhof'}]
    ]},
  munich:{name:'ミュンヘン',title:'ミュンヘン旧市街を歩く',img:'rathaus',pos:'70% 40%',dur:'約9時間',ride:'徒歩、S-Bahn、U-Bahn（地下鉄）',fare:'市内（ゾーンM）の2〜5人用1日券は21.00€。1人用10.80€を2枚買うより安くなります。',
    items:[
      ['m1','9:30','ホテルを出る','マリエン広場まで歩いて約15〜20分。S-Bahnなら中央駅から2駅です。','移動 約15分',{map:'Marienplatz München',route:'hotel'}],
      ['m2','10:00','フラウエン教会','玉ねぎ形の2つの塔が目印の大聖堂です。礼拝中は見学できません。','30分',{map:'Frauenkirche München',url:[U.dom,'公式案内'],spot:'frauenkirche'}],
      ['m3','10:50','マリエン広場で仕掛け時計を待つ','新市庁舎の仕掛け時計は11時と12時に動きます。2月は17時の回はありません。','25分',{map:'Marienplatz München',url:[U.glo,'公式案内'],spot:'marienplatz'}],
      ['m4','11:20','新市庁舎の塔に上る','エレベーターで展望階へ。7€からで、20分ごとの時間指定です。階段306段の聖ペーター教会の塔（5€）なら、市庁舎そのものを正面から撮れます。','30分',{map:'Neues Rathaus München',spot:'rathaus'}],
      ['m5','12:15','ヴィクトアーリエン市場で昼食','スープの店Münchner Suppenkücheや、屋台の軽食を。食後は、はちみつの店Honighäus’lとチーズの店を見て回りましょう。','75分',{map:'Viktualienmarkt München',spot:'viktualienmarkt',food:1}],
      ['m6','14:00','英国庭園を散歩する','U3かU6でUniversität駅へ。寒い日は短めにして、カフェで温まりましょう。','60〜90分',{map:'Englischer Garten Monopteros München',spot:'englischer'}],
      ['m7','16:00','BMW Welt','U3でOlympiazentrum駅へ。展示館は入場無料です。','60〜90分',{map:'BMW Welt München',url:[U.bmw,'公式サイト'],spot:'bmw'}],
      ['m8','18:30','バイエルン料理の夕食','ホテルへ戻る途中で。人気店は予約をおすすめします。','90分',{map:'Augustiner Klosterwirt München',food:1}]
    ]},
  salzburg:{name:'ザルツブルク',title:'モーツァルトの街へ日帰り',img:'salzburg',pos:'78% 50%',dur:'約12時間',ride:'迂回列車 RE 45、または EC',fare:['行きの7:58発は9時前のため、平日はBayern-Ticketを使えません。行きは通常の切符をDB Navigatorで買い、帰りだけBayern-Ticket（2人47€）と通常の切符を比べます。','土日祝は0時から使えるBayern-Ticket（2人47€）で往復できます。ただし地域列車（RE、RB）だけです。ECには使えません。'],passport:1,
    items:[
      ['s1','7:15','中央駅で乗り場を確かめる','パスポートを持ちましたか。国境を越えます。発車標で「RE 45 Salzburg Hbf」のGleis（番線）を確認します。','移動 約15分',{route:'salzburg'}],
      ['s2','7:58','RE 45に乗る','ミュールドルフ経由の迂回列車です。印刷時刻表ではザルツブルク中央駅まで乗り換えなしです。','乗車 1時間52分',{route:'salzburg',url:[U.db,'DBで当日の便を確認']}],
      ['s3','9:50','ザルツブルク中央駅に着く','先に帰りの列車を駅の画面で確認し、写真に撮っておきましょう。直通は2時間に1本ほどです。','15分',{map:'Salzburg Hauptbahnhof'}],
      ['s4','10:20','ミラベル庭園','駅から歩いて約15分。冬は花がありませんが、庭園の奥に城塞が見えます。','30分',{map:'Mirabellgarten Salzburg',spot:'mirabell'}],
      ['s5','11:00','ゲトライデ通り','川を渡って旧市街へ。鉄細工の看板を見上げながら歩きます。','30分',{map:'Getreidegasse Salzburg',spot:'getreidegasse'}],
      ['s6','11:30','モーツァルトの生家','9時から17時30分まで開館。大人18€です。','60分',{map:'Mozarts Geburtshaus Salzburg',url:[U.moz,'公式サイト'],spot:'mozart'}],
      ['s7','12:45','旧市街で昼食','ヴィーナー・シュニッツェルやカフェのケーキを。','75分',{map:'Restaurant Altstadt Salzburg',food:1}],
      ['s8','14:15','大聖堂と旧市街','世界遺産の旧市街を、坂の入口へ向かって歩きます。','30分',{map:'Salzburger Dom',spot:'altstadt'}],
      ['s9','14:45','ホーエンザルツブルク城塞へ歩いて上る','ケーブルカーは3月14日まで運休です。急な坂を20〜30分上ります。凍った日は無理をしないでください。','120分（上り下りを含む）',{map:'Festung Hohensalzburg',url:[U.fest,'公式サイト'],spot:'festung'}],
      ['s10','17:00','駅へ戻り、列車でミュンヘンへ','旧市街から駅まで歩いて約25分。発車の20分前には着くようにします。','約2〜2時間半',{route:'salzburg',url:[U.db,'帰りの便を確認']}]
    ]},
  zugspitze:{name:'ツークシュピッツェ',title:'ドイツ最高峰、2,962mへ',img:'seilbahn',pos:'50% 45%',dur:'約11時間',ride:'地域列車、登山鉄道、ロープウェイ',fare:'山の往復券は大人70.50€（前日までのオンライン）、当日窓口は78€。ミュンヘンからの列車は別料金です。',cold:1,
    items:[
      ['z1','6:50','山頂カメラと天気を確認','ミュンヘンが晴れでも、山頂は吹雪のことがあります。視界がなければ、別の日と入れ替えましょう。','5分',{url:[U.zugh,'山頂の天気とカメラ']}],
      ['z2','7:32',['RB 6に乗る（30番線の予定）','RB 6に乗る（27番線の予定）'],'Garmisch-Partenkirchenで降ります。1本で乗り換えはありません。','乗車 1時間24分',{route:'zugspitze',url:[U.db,'DBで確認']}],
      ['z3','8:56','ガルミッシュ・パルテンキルヒェンに着く','駅の地下道を通り、隣のZugspitzbahn（登山鉄道）の駅へ。','徒歩 約5分',{map:'Zugspitzbahnhof Garmisch-Partenkirchen'}],
      ['z4','9:15','登山鉄道で氷河の高原へ','トンネルを抜けて、標高約2,600mのZugspitzplattに着きます。途中のEibsee駅で湖が見えます。','乗車 75分',{url:[U.zugt,'登山鉄道の時刻'],spot:'zahnradbahn'}],
      ['z5','10:45','氷河ロープウェイで山頂へ','急に高い所へ上がるため、ゆっくり歩き、水を飲みましょう。頭痛や吐き気が出たら、早めに下ります。','乗車 4分',{spot:'gipfel'}],
      ['z6','11:00','山頂の展望台','ドイツ側とオーストリア側を歩いて行き来できます。滑りにくい靴、手袋、サングラスが必要です。','60〜90分',{map:'Zugspitze Gipfel',spot:'gipfel'}],
      ['z7','12:30','山頂で昼食','山の上は選べる店が少なく、混みます。軽食を持っておくと安心です。','60分',{food:1}],
      ['z8','13:45','ロープウェイでアイプ湖へ下りる','所要10分。終了は16:45です。強風で止まったときは、登山鉄道で下ります。','乗車 10分',{url:[U.zugt,'運行状況'],spot:'seilbahn'}],
      ['z9','14:15','アイプ湖のほとりを歩く','冬は道が凍ります。湖の氷の上には乗らないでください。','60分',{map:'Eibsee Grainau'}],
      ['z10','15:15','登山鉄道でガルミッシュへ','Eibsee 15:15発、Garmisch 15:50着。次は16:15発です。','乗車 35分'],
      ['z11','16:00以降','ミュンヘンへ戻る','ミュンヘン行きは、おおむね1時間に1本です。','約1時間25分',{route:'zugspitze',url:[U.db,'帰りの便を確認']}]
    ]},
  neuschwanstein:{name:'ノイシュヴァンシュタイン城',title:'白鳥の城を訪ねる',img:'marienbruecke',pos:'30% 45%',dur:'約11時間',ride:'地域列車、路線バス、徒歩',fare:'城の入場は大人21€、オンラインは手数料2.50€が加わります。列車とバスは別料金です。',
    items:[
      ['n1','7:10','中央駅へ','予約確認の画面を用意します。城の中は、時間指定のガイドツアーでしか見られません。','移動 約15分',{url:[U.nswt,'公式チケット']}],
      ['n2',['7:39','8:06'],['RB 74に乗る（31番線の予定）','直通のNeuschwanstein-Expressに乗る'],['Buchloeに8:23着。8:31発のFüssen行きに乗り換えます。','RB 68の直通列車です。乗り換えはありません。'],['乗車 約2時間','乗車 2時間6分'],{route:'neuschwanstein',url:[U.db,'DBで確認']}],
      ['n3',['9:42','10:12'],'フュッセン駅からバスに乗る','1178番か1173番のバスです。前の番号の78、73と表示されることもあります。「Hohenschwangau」で降ります。','乗車 10〜15分',{map:'Füssen Bahnhof',route:'neuschwanstein'}],
      ['n4','10:30','チケットセンターの近くで昼食','坂を上る前に、食事とトイレを済ませます。','60分',{map:'Ticketcenter Hohenschwangau',food:1}],
      ['n5','11:30','城へ上る','徒歩30〜40分。雪の日は1時間見ておきます。シャトルバスは雪や氷があると運休します。','60分',{map:'Schloss Neuschwanstein',spot:'aufstieg'}],
      ['n6','13:00','ガイドツアー','13時ごろの回を予約する想定です。入場時刻に遅れると入れません。中は撮影禁止です。','約35分',{url:[U.nsw,'公式サイト'],spot:'neuschwanstein'}],
      ['n7','14:00','マリエン橋から眺める','凍結すると閉鎖されます。当日の公式サイトで確認し、閉まっていれば城の周りから眺めましょう。','40分',{map:'Marienbrücke Schwangau',url:[U.hs,'橋の開閉を確認'],spot:'marienbruecke'}],
      ['n8','14:45','ふもとへ下りる','日が沈むと一気に冷えます。明るいうちに下ります。','40分'],
      ['n10','15:25','アルプ湖のほとりへ','城のふもとの静かな湖です。岸から2つの城が見えます。凍っていても、氷の上には乗らないでください。','30分',{map:'Alpsee Hohenschwangau',spot:'alpsee'}],
      ['n11','16:00','バスでフュッセンへ戻る','来たときと同じ78番か73番です。停留所の時刻表を、着いたときに撮っておくと安心です。','乗車 10〜15分',{map:'Hohenschwangau Bushaltestelle'}],
      ['n12','16:25','フュッセンの旧市街を歩く','壁の絵がだまし絵になっている高城の中庭と、色とりどりの家が並ぶライヒェン通りへ。2月19日の日没は17時40分ごろです。','45分',{map:'Hohes Schloss Füssen',spot:'fuessen'}],
      ['n9','17:20','フュッセン発の列車で戻る','ミュンヘン方面は毎時20分ごろに出ます。疲れていたら、旧市街を飛ばして16:20発に乗れます。次は18:20です。','約2時間',{route:'neuschwanstein',url:[U.db,'帰りの便を確認']}]
    ]},
  fcb:{name:'ミュンヘンとサッカー',title:'宮殿とアリアンツ・アレーナ',img:'arena',pos:'50% 45%',dur:'約9時間',ride:'トラム、U-Bahn（地下鉄）',fare:'市内（ゾーンM）の2〜5人用1日券は21.00€。スタジアムのFröttmaning駅まで使えます。',
    items:[
      ['f1','10:00','ニンフェンブルク宮殿','トラム17番で「Schloss Nymphenburg」へ。冬は10時から16時まで、宮殿は大人10€です。','90分',{map:'Schloss Nymphenburg München',url:[U.nym,'公式サイト'],spot:'nymphenburg'}],
      ['f2','12:15','市内で昼食','スタジアム内より選べる店が多く、落ち着いて食べられます。','60分',{food:1}],
      ['f3','13:30','U6でスタジアムへ','Marienplatz駅からFröttmaning駅まで約16分、駅から徒歩15〜20分です。','約45分',{route:'arena'}],
      ['f4','14:15','アレーナツアーとFCバイエルン・ミュージアム','選手の更衣室やトンネルを見学します。2027年は大人29€。日本語はないため、英語の回を予約します。','約2時間半',{map:'Allianz Arena',url:[U.aat,'公式チケット'],page:'bayern'}],
      ['f5','18:30','最後の夕食','旅のしめくくりに。明日の空港行きを確認しておきます。','90分',{food:1}]
    ],
    match:[
      ['g1','10:00','ニンフェンブルク宮殿','トラム17番で「Schloss Nymphenburg」へ。試合の日は11時30分には出ましょう。','75分',{map:'Schloss Nymphenburg München',url:[U.nym,'公式サイト'],spot:'nymphenburg'}],
      ['g2','11:45','早めの昼食','A4より大きいかばんはホテルに置いていきます。スマートフォンも充電しておきます。','60分',{food:1}],
      ['g3','12:45','U6でスタジアムへ','とても混みます。Garching-Forschungszentrum方面に乗り、Fröttmaningで降ります。','約45分',{route:'arena'}],
      ['g4','13:15','開門','公式の開門は試合開始の2時間15分前です。試合の券があれば、ミュージアムにも入れます。','',{map:'Allianz Arena',page:'bayern'}],
      ['g5','15:30','FCバイエルン 対 FCアウクスブルク','ブンデスリーガ第22節。日時は公式発表済みですが、変更の可能性があります。','約2時間',{url:[U.fcbn,'公式発表'],page:'bayern'}],
      ['g6','17:20','ミュンヘン中心部へ戻る','駅が混むため、ミュージアムを見て時間をずらす方法もあります。試合後2時間開いています。','約1時間',{route:'arena'}],
      ['g7','19:30','最後の夕食','土曜の夜は混みます。予約が安心です。','90分',{food:1}]
    ]},
  depart:{name:'帰国日',title:'ホテルから空港へ',img:'frauenkirche',pos:'90% 40%',dur:'空港まで約1時間、出発3時間前に到着',ride:'S-Bahn S8 または S1',fare:'2人の片道は30.20€（1人15.10€）。',
    items:[
      ['d1','前夜','空港行きの列車を確認','DB Navigatorで「München Hbf (tief)」から「Flughafen München」を検索します。','10分',{url:[U.db,'DBで確認'],route:'airport'}],
      ['d2','朝','チェックアウト','パスポート、充電器、金庫の中を確認します。','30分'],
      ['d3','出発の約4時間半前','ホテルを出る','S8かS1で空港へ。S1は途中で前後の車両が分かれます。Flughafen行きの車両か、必ず確認してください。','約60分',{route:'airport'}],
      ['d4','出発の約3時間前','空港に着く','免税の手続きがある人は、荷物を預ける前に税関へ行きます。','60分'],
      ['d5','保安検査後','出国審査','EESで出国が記録されます。その後、搭乗口へ。','目安 30〜60分']
    ]}
};
const ORDER0=['munich','salzburg','zugspitze','neuschwanstein','fcb'];
/* 観光地 */
const REG={munich:'ミュンヘン',salzburg:'ザルツブルク',zugspitze:'ツークシュピッツェ',neuschwanstein:'ノイシュヴァンシュタイン'};
const SPOTS=[
['marienplatz','munich','マリエン広場','Marienplatz','marienplatz','街の中心の広場。仕掛け時計は11時と12時に動きます。','1158年の都市建設以来の中心で、中央にはマリア像の柱が立ちます。','ここに立つと、旧市街の主な見どころがすべて歩ける距離にあります。','30分','無料','S-Bahn全線、U3、U6のMarienplatz駅','時計が動く10分前には、広場の中央に。スリに気をつけ、かばんは体の前に。',U.glo],
['rathaus','munich','新市庁舎','Neues Rathaus','rathausturm','ゴシック様式の市庁舎。塔の上から旧市街を見渡せます。','1867年から1909年にかけて建てられました。仕掛け時計には43個の鐘があります。','フラウエン教会の塔を正面に見る、街で一番わかりやすい展望台です。','30〜45分','塔は7€から、毎日10〜20時（最終19時40分）','Marienplatz駅から徒歩1分','雪や強風の日は、展望階が閉まることがあります。',U.mtr],
['frauenkirche','munich','フラウエン教会','Frauenkirche','frauenkirche','2つの丸い塔をもつ大聖堂。街のどこからでも目印になります。','15世紀後半に建てられた後期ゴシックの教会です。入口には「悪魔の足跡」と呼ばれる跡があります。','外は素朴、中は白く高い天井。静かな時間を過ごせます。','30分','教会は無料、毎日8時〜20時','Marienplatz駅から徒歩5分','南塔は昇降機の故障で休止との情報もあり、公式の案内と食い違います。上る予定なら直前に確認してください。',U.dom],
['viktualienmarkt','munich','ヴィクトアーリエン市場','Viktualienmarkt','markt','チーズ、はちみつ、ソーセージの店が並ぶ食の市場です。','1807年に始まった、街の台所です。','少しずつ味見や買い物ができ、昼食にも向いています。','60分','無料','Marienplatz駅から徒歩3分','日曜と祝日は休み。冬は早く閉まる店もあります。',U.mtr],
['englischer','munich','英国庭園','Englischer Garten','garten','街の中に広がる大きな公園。丘の上のあずまやが目印です。','1789年に造られた、ドイツでも早い時期の市民公園です。','川のサーフィンや、丘からの塔の眺めを楽しめます。','60〜90分','無料','U3、U6のUniversität駅から徒歩10分','2月の日没は17時30分ごろ。暗くなる前に出ましょう。',U.mtr],
['nymphenburg','munich','ニンフェンブルク宮殿','Schloss Nymphenburg','nymphenburg','バイエルン王家の夏の宮殿。広い庭園は散歩だけでも楽しめます。','1664年に建設が始まりました。ノイシュヴァンシュタイン城を建てたルートヴィヒ2世は、ここで生まれました。','白鳥の城を見る前後に訪ねると、王の物語がつながります。','90分','宮殿は大人10€。冬は10時〜16時','中央駅からトラム17番「Schloss Nymphenburg」','トラムは工事で変わることがあるため、当日にMVVで確認を。庭園内の小さな館は冬の間閉まります。写真は2月に撮影されたものです。',U.nym],
['bmw','munich','BMW Welt','BMW Welt','bmw','最新の車とバイクを間近で見られる展示館。雨の日にも向いています。','2007年に開館。隣に歴史をたどるBMW Museum（有料）があります。','夜の照明が美しく、夕方に訪ねるのがおすすめです。','60〜90分','無料。Museumは有料で月曜休み','U3のOlympiazentrum駅から徒歩5分','Museumでは現金を使えません。BMW Weltの中の店は2027年3月27日ごろまで改装で休みです。買い物は博物館の売店（火〜日 10〜18時）へ。',U.bmw],
['mirabell','salzburg','ミラベル庭園','Mirabellgarten','mirabell','庭園の先に城塞を望む、街を代表する眺めです。','1606年に大司教が建てた宮殿の庭です。映画の撮影にも使われました。','駅から旧市街へ歩く途中にあり、寄り道せずに見られます。','30分','無料','ザルツブルク中央駅から徒歩約15分','写真は暖かい季節のものです。2月は花壇に花がなく、冬の間は閉じる区画もあります。',U.sinfo],
['getreidegasse','salzburg','ゲトライデ通り','Getreidegasse','getreidegasse','鉄細工の看板が頭上に並ぶ、旧市街の細い通りです。','中世からの商店街で、文字が読めない人にもわかるよう絵の看板が使われました。','建物の間の抜け道にも小さな店があります。','30〜60分','無料','ミラベル庭園から徒歩約10分','日曜と祝日は多くの店が休みです。',U.sinfo],
['mozart','salzburg','モーツァルトの生家','Mozarts Geburtshaus','mozart','黄色い建物の3階（日本式の4階）で、モーツァルトが生まれました。','1756年1月27日にここで誕生。直筆の手紙や楽器が展示されています。','家族がどんな部屋で暮らしたのかを、実際の広さで感じられます。','60分','大人18€、毎日9時〜17時30分','ゲトライデ通り9番','最後の入場は閉館の30分前です。携帯電話で読む解説があります。',U.moz],
['festung','salzburg','ホーエンザルツブルク城塞','Festung Hohensalzburg','festung','街を見下ろす、950年以上の歴史をもつ城塞です。','1077年に築かれ、大司教の居城として広げられました。','旧市街とアルプスを一度に見渡せます。','約2時間（坂道を含む）','歩いて上る券は大人12.00€。金色の「領主の間」も見るなら14.50€。1月〜4月は9時30分〜17時','旧市街から急な坂を20〜30分','ケーブルカーは2027年1月11日から3月14日まで点検で運休。この期間はオンライン券もありません。入口の窓口で買います。',U.fest],
['altstadt','salzburg','ザルツブルク旧市街','Altstadt Salzburg','salzburg','大聖堂、広場、教会の塔が重なる世界遺産の街並みです。','大司教が治めた都市として栄え、1996年に世界遺産に登録されました。','どの路地からも城塞が見え、地図がなくても方向がわかります。','60〜90分','無料','モーツァルトの生家から徒歩5分','石畳は雪で滑ります。',U.sinfo],
['gipfel','zugspitze','山頂と展望台','Gipfel & Aussichtsterrassen','gipfelkreuz','標高2,962m。晴れた日は4か国の山々が見えます。','1820年に初めて登頂されました。山頂には国境があり、両国の展望台がつながっています。','雪雲の上に出ると、足元に雲の海が広がります。','60〜90分','往復券に含まれます','氷河ロープウェイ、またはアイプ湖からのロープウェイ','金色の十字架への岩場は、冬に観光の靴で行く場所ではありません。展望台から眺めてください。',U.zugh],
['seilbahn','zugspitze','ロープウェイ','Seilbahn Zugspitze','seilbahn','アイプ湖から山頂まで、わずか10分で上がります。','2017年に新しくなりました。支柱は途中に1本だけです。','ガラス越しに、湖と岩壁を真下に見られます。','片道10分','往復券に含まれます。8時30分〜16時45分','Eibsee駅からすぐ','少なくとも30分に1本。最後の上りは終了の30分前です。強風で止まることがあります。',U.zugt],
['zahnradbahn','zugspitze','登山鉄道','Zahnradbahn','zahnradbahn','歯車で急な坂を上り、岩山の中のトンネルを抜けます。','1930年に開通しました。写真は旧型の車両です。','上りは登山鉄道、下りはロープウェイにすると、景色が変わります。','75分（Garmischから）','往復券に含まれます','Garmisch-Partenkirchen駅の隣','山頂方面の最後はGarmisch 14:15発。帰りの最後はZugspitzplatt 16:30発です。',U.zugt],
['platt','zugspitze','雪の高原','Zugspitzplatt','zugspitze','登山鉄道の終点に広がる、雪に囲まれた高原です。','ドイツで最も高い場所にあるスキー場で、今季は5月2日まで営業の予定です。','スキーをしなくても、雪原と山並みを楽しめます。','30〜60分','往復券に含まれます','登山鉄道の終点','雪の照り返しは強く、冬でも日焼け止めとサングラスが必要です。写真は遠くから見た山塊です。',U.zugh],
['neuschwanstein','neuschwanstein','城の歴史とガイドツアー','Schloss Neuschwanstein','hero','ルートヴィヒ2世が、中世の騎士物語への憧れを形にした城です。','1869年に着工。王は1886年に亡くなり、城は未完成のまま、その数週間後に公開されました。2025年に世界遺産に登録されました。','王座の間や歌人の広間は、写真では伝わらない密度です。','ツアー約35分','大人21€。冬は10時〜16時のツアー','チケットセンターから徒歩30〜40分','城内は撮影禁止。大きな荷物は持ち込めません。音声ガイドの言語は予約画面で確認してください。',U.nsw],
['marienbruecke','neuschwanstein','マリエン橋と展望ポイント','Marienbrücke','marienbruecke','城を横から見下ろす、有名な写真の撮影場所です。','王の父が、王妃マリーのために架けた橋です。','谷の上から、城と湖をまとめて見られます。','40分','無料','城から徒歩約15分（坂道）','冬は凍結でよく閉まります。閉鎖の柵は越えないでください。橋が閉まっていれば、手前の展望所Jugendか、ふもとの草原から眺めます。',U.hs],
['alpsee','neuschwanstein','アルプ湖','Alpsee','alpsee','2つの城のふもとにある、森に囲まれた湖です。','ルートヴィヒ2世が好んだ湖として知られます。','観光客の多い坂から少し離れるだけで、静かになります。','30分。1周は5.2kmで約1時間半','無料','チケットセンターから徒歩約5分','冬は森の道が凍ります。1周はせず、近くの岸までにしましょう。写真は2月、城の近くから見下ろしたものです。','https://www.hohenschwangau.de/natur-umgebung/alpsee-rundwanderweg'],
['fuessen','neuschwanstein','フュッセン旧市街と高城','Füssen & Hohes Schloss','fuessen','だまし絵の窓がある城と、絵の描かれた家が並ぶ小さな町です。','高城はアウクスブルクの司教が夏に使った城で、中庭の壁に中世末のだまし絵が残ります。','白鳥の城の帰りに、人の少ない旧市街を歩けます。','45〜90分','町歩きは無料。城の中の美術館は冬、金〜日の10〜12時30分','フュッセン駅から徒歩約10分','ライヒェン通りが中心です。滝（Lechfall）までは旧市街からさらに15〜20分。写真は2月9日に撮影されたものです。','https://www.fuessen.de/kultur/altstadt'],
['eibsee','zugspitze','アイプ湖','Eibsee','eibsee','ツークシュピッツェの真下、標高973mの湖です。','氷河の時代のくぼみに、大きな山崩れが重なってできました。','風のない日は、雪の山が水面に映ります。寒さが続くと凍ります。','60分。1周は7.5kmで約2時間','無料','ロープウェイの駅から約200m、登山鉄道の駅から約300m','氷の上には乗らないでください。道は凍ることがあるので、駅に近い岸だけでも十分です。写真は12月のものです。','https://www.eibsee.de/de/der-eibsee'],
['aufstieg','neuschwanstein','チケットセンターから城まで','Ticket-Center & Weg zum Schloss','','上り方は3つ。冬は歩く前提で計画すると安心です。','','','40〜60分','徒歩は無料','','ツアーの時刻に遅れると入れません。チケットセンターを、ツアーの1時間半前に出ると余裕があります。',U.nsww,1]
];
/* 移動ガイド */
const ROUTES={
airport:{name:'空港からミュンヘン中央駅',de:'Flughafen München → München Hbf',time:'約40分、乗り換えなし',o:'Flughafen München',d:HBF,
 warn:['2月21日（日）は、中心部の工事でS1に影響が出ます','6時30分から19時20分まで、S1、S2、S4、S6が対象と報じられています。空港へはS8を選び、当日の朝にも確認してください。'],
 line:[['München Flughafen','ターミナル1と2の間の地下',['S1 / S8','約40分。交互に、合わせて約10分ごと']],['München Hbf (tief)','中央駅の地下ホーム',['徒歩','地上へ上がり、ホテル側の出口へ'],1],['ホテル','中央駅のすぐ裏']],
 steps:[['緑の「S」の表示を追う','荷物を受け取ったら「S-Bahn」または「Bahn」の案内へ。地下駅は1か所だけです。'],['券売機で切符を買う','「MVV」を選び、行き先をMünchen Hbfに。着いた夜は、片道券2枚（30.20€）で足ります。同じ日に市内も回るときだけ、2〜5人用のAirport-City-Day-Ticket（33.90€）を選びます。'],['青い機械で刻印する','紙の切符に「hier entwerten（ここに刻印）」とあれば、ホームへ降りる前に差し込みます。日時が印字されていれば不要です。アプリの切符は刻印しません。'],['発車標を見る','S1かS8で、München Hbfを通る列車ならどちらでもかまいません。先に来る方に乗ります。'],['Hauptbahnhofで降りる','画面とアナウンスに注意します。地下深いホームなので、エスカレーターで上がります。']],
 back:'帰国日は、S8なら車両の行き先を気にせず乗れます。S1はNeufahrnで前後の車両が分かれるため、「Flughafen」と表示された車両に乗ります。',
 ticket:'片道15.10€（1人、ゾーンM–5）。2〜5人用1日券33.90€。2027年1月からの料金です。',links:[[U.sbahn,'S-Bahn 空港線（公式）'],[U.airday,'空港1日券（公式）']]},
hotel:{name:'ホテルから中央駅',de:'Hotel → München Hbf',time:'徒歩 数分',o:'__hotel__',d:HBF,mode:'walking',
 line:[['ホテル','中央駅のすぐ裏',['徒歩','数分'],1],['中央駅の入口','工事で位置が変わることがあります',['徒歩','頭上の大きな発車標を見る'],1],['乗り場','長距離・地域列車は地上、S-Bahnは地下2階、U-Bahnは地下']],
 steps:[['ホテルの名前と住所を登録する','「準備」のページに入力すると、地図ボタンがホテルから始まります。'],['1日目のうちに、入口を見ておく','着く日は夜なので、駅の様子はわかりにくいです。2日目の朝に迷わないよう、1日目の明るい時間に入口まで歩いておきましょう。'],['Gleis（番線）の場所を覚える','番線で駅の中の位置が違います。5〜10番台と27〜36番は離れた場所にあり、中央の改札前から歩いて5〜10分かかります。'],['乗る20分前に駅へ','改札機はありません。切符を持ったまま、直接ホームへ進みます。検札は車内で行われます。']],
 ticket:'切符は不要です。',links:[['https://www.bahnhof.de/en/muenchen-hbf','中央駅の案内（公式）']]},
salzburg:{name:'ミュンヘンからザルツブルク',de:'München → Salzburg',time:'迂回列車で約1時間50分〜2時間',o:HBF,d:'Salzburg Hauptbahnhof',
 warn:['通常の線路は閉鎖中です','2027年2月7日の夜から7月9日まで、ローゼンハイムとフライラッシングの間は列車が走りません。普段の直通列車は使えません。ミュールドルフを通る列車に乗ります。'],
 line:[['München Hbf','番線は当日の発車標で確認',['RE 45','7:58発。2027年2月8日からの迂回列車']],['Mühldorf (Oberbay)','8:55着。降りません',['RE 45','そのまま乗車']],['Freilassing','9:36着。ここで終点の便もあります',['RE 45','直通しない便は、Salzburg行きに乗り換え']],['Salzburg Hbf','9:50着']],
 table:{cap:'München Hbf発（印刷時刻表、2月8日から）',h:['発','列車','Salzburg着'],r:[['7:58','RE 45','9:50 直通'],['8:48','RE 45（土日のみ）','11:17 直通'],['10:00','EC 1211（12番線）','11:50 直通、長距離用の切符が必要'],['12:00','RE（Freilassing止まり）','Freilassing 13:39、乗り換え'],['14:00','RE 45','15:50 直通']]},
 steps:[['パスポートを持つ','国境で確認されることがあります。コピーや写真では代わりになりません。'],['DB Navigatorで日付を入れて検索','必ず実際の旅行日で検索します。「über Mühldorf」と表示される便を選びます。普段の時刻を載せた古い案内は使えません。'],['切符の種類を確かめる','RE（地域列車）とEC（特急）は切符が違います。3本に1本はECで、Bayern-Ticketでは乗れません。'],['発車標でRE 45を探す','行き先は「Salzburg Hbf」または「Freilassing」。番線は印刷時刻表に載っていないため、当日の表示に従います。'],['Freilassingで乗り換える便なら','向かいや隣のホームから、Salzburg Hbf行きの列車に乗ります。1駅です。'],['着いたら帰りの便を撮影','直通はおよそ2時間に1本です。1本逃すと長く待つため、早めに駅へ戻ります。']],
 back:'帰りもミュールドルフ経由です。時刻はÖBBかDBで当日に確認してください。別の方法として、Freilassingから代行バスX5でRosenheimへ行けますが、バスだけで約1時間55分かかります。',
 ticket:'Bayern-Ticket 2人47€（地域列車のみ、平日は9時から、土日祝は0時から）。Salzburg Hbfまで有効ですが、ザルツブルク市内のバスには使えません。7:58発の平日と、EC利用時は、別の切符が必要です。',links:[[U.db,'DBで時刻と切符を確認'],[U.oebb,'ÖBB（オーストリア国鉄）'],[U.sev,'閉鎖と代行輸送（DB公式）'],[U.bayt,'Bayern-Ticket（公式）']]},
zugspitze:{name:'ミュンヘンからツークシュピッツェ',de:'München → Garmisch → Zugspitze',time:'約3時間、乗り換え2回',o:HBF,d:'Zugspitze',
 line:[['München Hbf','平日は30番線、土日は27番線の予定',['RB 6','7:32発、1時間24分']],['Garmisch-Partenkirchen','8:56着。隣の登山鉄道の駅へ',['登山鉄道','9:15発、75分']],['Zugspitzplatt','10:30着。標高約2,600m',['氷河ロープウェイ','約10分ごと、4分']],['Zugspitze 山頂','標高2,962m']],
 table:{cap:'München Hbf発、Garmisch着（印刷時刻表）',h:['発','列車','着'],r:[['7:32','RB 6（毎日）','8:56'],['8:13','RE 61（土日）','9:24'],['8:32','RB 6（毎日）','9:55'],['9:32','RB 6（毎日）','10:55']]},
 steps:[['山頂の天気を先に見る','公式サイトのカメラで視界を確認してから、山の券を買います。オンライン価格は前日までです。'],['RB 6に乗る','行き先はSeefeld、Mittenwaldなどと表示されます。Garmisch-Partenkirchenに停まることを確認します。途中で分かれる車両もあるため、車体の行き先も見ます。'],['隣の駅へ歩く','Garmischで「Zugspitzbahn」の案内に従います。約5分です。'],['登山鉄道に乗る','毎時15分発です。上りは登山鉄道、下りはロープウェイという周遊ができます。どちらも往復券に含まれます。'],['帰りはアイプ湖から','Eibseeから登山鉄道で、毎時15分発。最終はEibsee 17:15発です。']],
 back:'Garmischからミュンヘンへは、おおむね1時間に1本です。夕方の便を2本調べておきましょう。',
 ticket:'列車：MVVの2〜5人用1日券は、最も広いM–12ゾーンでも43.90€で、平日の朝から使えます。ゾーンはMVVアプリが計算します。Bayern-Ticket（2人47€）は平日9時からです。山：大人70.50€（オンライン）、78€（窓口）。',links:[[U.zug,'山の往復券（公式）'],[U.zugt,'山の時刻と運行（公式）'],[U.mvvp,'MVVの料金（公式）'],[U.db,'DBで時刻を確認']]},
neuschwanstein:{name:'ミュンヘンからノイシュヴァンシュタイン城',de:'München → Füssen → Hohenschwangau',time:'約3時間半（城まで歩く時間を含む）',o:HBF,d:'Ticketcenter Hohenschwangau',
 line:[['München Hbf','平日は31番線の予定',['RB 74','平日 7:39発、44分']],['Buchloe','8:23着。8分で乗り換え',['RB 68 / RB 77','8:31発 Füssen行き']],['Füssen','9:42着。駅前のバス乗り場へ',['バス 1178 / 1173','10〜15分']],['Hohenschwangau','チケットセンターまで徒歩数分',['徒歩','上り坂 30〜40分、雪の日は60分'],1],['Schloss Neuschwanstein','ツアー時刻の10分前までに']],
 table:{cap:'München Hbf発、Füssen着（印刷時刻表）',h:['発','経路','着'],r:[['7:39','Buchloe乗り換え','9:42'],['8:06','土日祝のみ直通','10:12'],['8:39','Buchloe乗り換え','10:42'],['9:39','直通','11:42']]},
 steps:[['城のツアーを先に予約','時間指定です。13時ごろの回にすると、朝の列車が遅れても間に合いやすくなります。偽の販売サイトがあるため、必ず公式から入ります。'],['フュッセン行きに乗る','平日はBuchloeで乗り換えます。土日祝は8:06発の直通があります。'],['Buchloeでの乗り換え','車内の画面で次の番線を見ます。Füssen行きは前後で行き先が違うことがあるため、車体の「Füssen」を確認します。'],['駅前でバスに乗る','1178番か1173番です。2026年12月に番号が変わり、78、73と表示されることもあります。バス乗り場は2027年5月まで工事中です。'],['Hohenschwangauで降りる','ほとんどの観光客が降ります。運転手に「Schloss Neuschwanstein?」と聞いても大丈夫です。'],['坂を上る','舗装された急な坂です。滑りにくい靴で。馬車もありますが、最後は歩きます。']],
 back:'Füssen発は15:20、16:20、17:20、18:20など、毎時20分ごろです。ミュンヘンまで約2時間かかります。',
 ticket:'列車とバス：フュッセンは2027年1月からMVVの範囲です。MVVの2〜5人用1日券（M–12ゾーンで43.90€）と、Bayern-Ticket（2人47€、平日は9時から）をアプリで比べます。城：大人21€と予約手数料2.50€。',links:[[U.nswt,'城の公式チケット'],[U.nsww,'城への上り方（公式）'],[U.rb68,'RB 68の時刻表（公式）'],[U.mvvp,'MVVの料金（公式）']]},
arena:{name:'中央駅からアリアンツ・アレーナ',de:'München Hbf → Allianz Arena',time:'約45分、乗り換え1回',o:HBF,d:'Allianz Arena',
 line:[['München Hbf (tief)','地下のS-Bahnホーム',['S-Bahn','どの線でも、東へ2駅']],['Marienplatz','U6の表示に従って乗り換え',['U6','約16分。Garching-Forschungszentrum方面']],['Fröttmaning','人の流れに沿って出口へ',['徒歩','広い遊歩道を15〜20分'],1],['Allianz Arena','南側の入口「Eingang Süd」']],
 steps:[['1日券を買う','Fröttmaningは市内のゾーンMです。2〜5人用の1日券は21.00€です。'],['S-BahnでMarienplatzへ','「Ostbahnhof」方面なら、どの線でもかまいません。'],['U6に乗り換える','青いUの表示を追います。試合の日は、列車が次々に来ます。1本待つと空くことがあります。'],['Fröttmaningで降りる','駅からスタジアムが見えます。遊歩道は風が強く、体感温度が下がります。']],
 back:'試合後は駅の入口で待つことがあります。Fröttmaningから市内方面のU6に乗り、Marienplatzで乗り換えます。2月19日夜から20日朝にかけてS-Bahnの夜間工事があるため、遅い時間はU-Bahnの利用も調べましょう。',
 ticket:'2〜5人用1日券（ゾーンM）21.00€、1人用10.80€。2027年1月からの料金です。',links:[[U.aam,'試合日のアクセス（公式）'],[U.mvv,'MVVの経路検索']]}
};
const BOARD=[['7:32','RB 6','Garmisch-Partenkirchen','Tutzing, Murnau','30',''],['7:39','RB 74','Buchloe','Pasing, Geltendorf','31',''],['7:58','RE 45','Salzburg Hbf','München Ost, Mühldorf','–','+5'],['10:00','EC 1211','Schwarzach-St. Veit','Mühldorf, Salzburg','12','']];
const BEXP=[['時刻','Zeit / Abfahrt','発車する時刻です。24時間表示です。右に「+5」とあれば、5分の遅れです。'],['列車','Zug','切符と照らし合わせる番号です。RBとREは地域列車、ECとICEは特急です。'],['行き先','Ziel / Richtung','終点の名前です。自分の降りる駅が終点とは限りません。小さく書かれた経由駅も見ます。'],['番線','Gleis','乗るホームです。直前に変わることがあります。発車の5分前に、もう一度見てください。']];
const VOC=[['Abfahrt','アプファールト','発車'],['Ankunft','アンクンフト','到着'],['Gleis','グライス','番線、ホーム'],['Verspätung','フェアシュペートゥング','遅れ'],['Ausfall / fällt aus','アウスファル','運休'],['Ersatzverkehr','エアザッツフェアケーア','代行輸送（バスなど）'],['Umleitung','ウムライトゥング','迂回運転'],['Umsteigen','ウムシュタイゲン','乗り換え'],['Ausgang','アウスガング','出口'],['Entwerten','エントヴェーアテン','切符に刻印する'],['Zug endet hier','ツーク エンデット ヒア','この列車はここが終点です'],['Bitte nicht einsteigen','ビッテ ニヒト アインシュタイゲン','乗らないでください']];
/* 食 */
/* 料理：写真, 名前, ドイツ語, 説明, 主な材料, 値段, 街, 食べる店 */
const DISHES=[
['weisswurst','白ソーセージ','Weißwurst','昼の12時までの朝ごはん。皮をむき、甘いマスタードで。','子牛肉、豚の脂、パセリ','1本 3.90€（注文は2本から）','munich','tal'],
['spaetzle','ケーゼシュペッツレ','Käsespätzle','もちもちの卵パスタにチーズと揚げ玉ねぎ。お城の地方の家庭料理です。','小麦粉、卵、チーズ、玉ねぎ','14.90〜15.90€','neuschwanstein','hechten'],
['nockerl','ザルツブルガー・ノッケルン','Salzburger Nockerl','山の形に焼いた、ふわふわの卵の菓子。1皿を2人で。焼くのに25分かかります。','卵、砂糖、小麦粉、牛乳','22.90€','salzburg','zwettler'],
['haxe','豚すね肉のロースト','Schweinshaxe','皮はかりかり、中は柔らか。大きいので2人で1皿で十分です。','豚肉、キャラウェイ、ビール','18〜28€（目安）','munich','keller'],
['schnitzel','ヴィーナー・シュニッツェル','Wiener Schnitzel','薄い子牛のカツ。レモンをしぼって食べます。','子牛肉、小麦粉、卵','27.60€','salzburg','zwettler'],
['bosna','ボスナ','Bosna','カレー粉をかけた2本のソーセージと玉ねぎのホットドッグ。街の名物の立ち食いです。','豚肉、小麦粉、玉ねぎ','店の札で確認','salzburg','balkan'],
['rostbratwurst','炭火の小さなソーセージ','Nürnberger Rostbratwurst','指ほどの大きさ。ブナの火で焼き、酢キャベツと。','豚肉、マジョラム','6本 14.50€','munich','gloeckl'],
['schmarrn','カイザーシュマーレン','Kaiserschmarrn','ちぎったパンケーキ。1皿が食事1回分あります。','卵、小麦粉、牛乳','11.90€','salzburg','zwettler'],
['auszogne','アウスゲツォーゲネ','Auszogne / Schmalznudel','真ん中が紙のように薄い揚げパン。揚げたてをその場で。','小麦粉、卵、牛乳、バター','店の札で確認','munich','frischhut'],
['backhendl','若鶏のから揚げ','Backhendl','骨つきの鶏に衣をつけて揚げます。日本のから揚げが好きなら、これです。','鶏肉、小麦粉、卵','半羽 24.00€','salzburg','baeren'],
['strudel','アップルシュトゥルーデル','Apfelstrudel','紙のように薄い生地で巻いたりんごの菓子。','りんご、レーズン、小麦粉','7.50€','salzburg','zwettler'],
['obatzda','オバツダ','Obatzda','練ったチーズを、プレッツェルにつけて食べます。','カマンベール、バター、玉ねぎ','12.90€','munich','kloster'],
['brezel','プレッツェル','Brezn / Brezel','朝のパン屋で焼きたてを。席のかごのパンは、食べた分を払う店もあります。','小麦粉、粗塩','2.70€','munich','franz'],
['torte','プリンツレゲンテントルテ','Prinzregententorte','薄い生地とチョコのクリームを重ねた、ミュンヘン生まれのケーキ。','小麦粉、卵、バター、チョコ','店の札で確認','munich','']
];
/* 店：名前, 読み, 住所, 場所, 説明, 公式, 値段, 街, 種類, 時間, 休みの曜日(0が日曜), id, 頼むもの[日本語, ドイツ語, 値段] */
const RESTS=[
['Weisses Bräuhaus im Tal','ヴァイセス・ブロイハウス','Tal 7, München','マリエン広場から徒歩3分','白ソーセージの朝食で知られる店。日曜の朝は楽団が入ります。','https://www.weisses-brauhaus-tal.de/','','munich','asa','毎日 9時〜23時30分。白ソーセージは9〜12時',[],'tal',[['白ソーセージ2本','Zwei Weißwürste','7.80€'],['プレッツェル','Eine Brezn','']]],
['Nürnberger Bratwurst Glöckl am Dom','グレックル・アム・ドーム','Frauenplatz 9, München','フラウエン教会の前','ブナの火で焼く小さなソーセージの店。昼に寄りやすい場所です。','https://www.bratwurst-gloeckl.de/','','munich','meal','10時〜翌1時、日曜は23時まで',[],'gloeckl',[['ソーセージ6本','Sechs Rostbratwürste','14.50€'],['ソーセージ8本','Acht Rostbratwürste','17.30€']]],
['Augustiner Klosterwirt','アウグスティーナー・クロスターヴィルト','Augustinerstraße 1, München','フラウエン教会の隣','旧市街の真ん中。軽い料理も選べます。','https://www.augustiner-klosterwirt.de/index.php/speisen-getraenke/speisekarte','','munich','meal','毎日 9時30分〜24時。料理は11時30分〜21時45分',[],'kloster',[['オバツダ','Einen Obatzdn','12.90€'],['ソーセージ6本','Sechs Rostbratwürste','12.90€'],['白ソーセージ2本（12時まで）','Zwei Weißwürste','8.00€']]],
['Zum Franziskaner','ツム・フランツィスカーナー','Residenzstraße 9, München','国立歌劇場の近く','名物はレバーケーゼ（焼いた肉の生地）。夜遅くまで料理が出ます。','https://zum-franziskaner.de/','','munich','meal','毎日 10〜24時。料理は23時30分まで',[],'franz',[['レバーケーゼ','Einmal Leberkäs',''],['プレッツェル','Eine Brezn','2.70€'],['白ソーセージ2本','Zwei Weißwürste','8.40€']]],
['Augustiner-Keller','アウグスティーナー・ケラー','Arnulfstraße 52, München','中央駅から徒歩10分','1812年の地図にも載るビールの食堂。2月19日の17時から強いビールの季節です。','https://www.augustinerkeller.de/','','munich','meal','',[],'keller',[['豚すね肉','Eine Schweinshaxe','']]],
['Hofbräuhaus','ホフブロイハウス','Platzl 9, München','マリエン広場から徒歩5分','楽団の演奏つき。にぎやかで、相席が普通です。','https://www.hofbraeuhaus.de/','','munich','meal','',[],'hof',[]],
['Café Frischhut','カフェ・フリッシュフート','Prälat-Zistl-Straße 8, München','ヴィクトアーリエン市場の横','1973年からの揚げパンの店。目の前で揚げます。現金だけです。','','','munich','cafe','月〜土 9〜18時（土曜は17時30分までの案内もあります）',[0],'frischhut',[['揚げパン2つ','Zwei Auszogne','']]],
['Café Luitpold','カフェ・ルイトポルト','Brienner Straße 11, München','オデオン広場から徒歩5分','1888年からのカフェ。マジパンとワインクリームのケーキが名物。カードだけです。','https://www.cafe-luitpold.de/','','munich','cafe','月 8〜20時、火〜土 8〜22時、日 9〜20時',[],'luitpold',[['ルイトポルトのケーキ','Ein Stück Luitpoldtorte','']]],
['Café Rischart','カフェ・リシャルト','Marienplatz 18, München','マリエン広場に面した上の階','窓側の席から市庁舎が見えます。予約はできません。','https://www.rischart.de/filialen/cafes/','','munich','cafe','',[],'rischart',[]],
['Balkan Grill','バルカン・グリル','Getreidegasse 33, Salzburg','ゲトライデ通り33番の抜け道の中','1950年ごろから続く、ボスナの小さな店です。','https://www.salzburg.info/de/kulinarik-shopping/traditionsbetriebe/balkan-grill','','salzburg','snack','毎日 11時〜18時30分',[],'balkan',[['ボスナ2つ','Zwei Bosna','']]],
['Zwettler’s','ツヴェットラース','Kaigasse 3, Salzburg','モーツァルト広場の近く','郷土料理がひと通りそろいます。昼の予約が安心です。','https://www.zwettlers.com/menu','','salzburg','meal','毎日 11〜24時。料理は11時30分〜22時',[],'zwettler',[['ノッケルン（2人で1皿）','Einmal Salzburger Nockerl','22.90€'],['子牛のシュニッツェル','Ein Wiener Schnitzel vom Kalb','27.60€'],['チーズの団子','Kasnocken','16.90€から'],['カイザーシュマーレン','Einen Kaiserschmarrn','11.90€']]],
['Bärenwirt','ベーレンヴィルト','Müllner Hauptstraße 8, Salzburg','旧市街から川沿いに徒歩15分','1663年から続く食堂。要予約です。','https://felleis-knittelfelder.at/baerenwirt','','salzburg','meal','毎日 11〜23時。温かい料理は11時30分〜14時、17時30分〜21時30分',[],'baeren',[['若鶏のから揚げ（半羽）','Ein halbes Backhendl','24.00€']]],
['Café Tomaselli','カフェ・トマセリ','Alter Markt 9, Salzburg','モーツァルトの生家から徒歩3分','ケーキをお盆で席まで見せに来ます。指さしで選べます。','https://www.tomaselli.at/','','salzburg','cafe','',[],'tomaselli',[['このケーキ','Dieses Stück','']]],
['Stiftsbäckerei St. Peter','聖ペーター修道院のパン屋','Kapitelplatz 8, Salzburg','城塞への坂の手前','1160年から続く、薪の窯のパン屋。帰りの列車用に。','http://www.stiftsbaeckerei.at/','','salzburg','snack','日曜と月曜は休み',[0,1],'stift',[]],
['Dorfwirt','ドルフヴィルト','Alpseestraße 15, Hohenschwangau','チケットセンターのそば','城へ上る前の昼食に。裏に持ち帰りの窓口もあります。','https://www.hohenschwangau.de/gastronomie/dorfwirt','','neuschwanstein','meal','',[],'dorf',[]],
['Zum Hechten','ツム・ヘヒテン','Ritterstraße 6, Füssen','フュッセンの高城の下','ケーゼシュペッツレが評判。デザートは焦がし砂糖のカイザーシュマーレン。','https://www.hotel-hechten.com/','','neuschwanstein','meal','金〜日 12〜21時ごろ、月〜水 14〜21時',[4],'hechten',[['ケーゼシュペッツレ','Einmal Käsespätzle','']]],
['Gasthof Krone','ガストホーフ・クローネ','Schrannengasse 17, Füssen','フュッセンの屋内市場の近く','チーズのシュペッツレを小鍋で出します。','https://krone-fuessen.de/','','neuschwanstein','meal','',[],'krone',[['小鍋のシュペッツレ','Einen Kässpatzentopf','14.90€'],['焼いた豚すね肉','Eine gegrillte Haxe','19.90€']]],
['Beim Olivenbauer','バイム・オリーヴェンバウアー','Ottostraße 7, Füssen','フュッセン駅の近く','昼も夕方も休まず料理が出ます。列車の前に。','','','neuschwanstein','meal','毎日 11〜22時',[],'olive',[['ケーゼシュペッツレ','Einmal Kässpatzen','15.90€']]],
['Panorama 2962','パノラマ 2962','Gipfel Zugspitze','山頂の駅の中','標高2,962mの食堂。温かい料理は11時から。','https://zugspitze.de/','','zugspitze','meal','9〜16時。温かい料理は11〜15時',[],'panorama',[]],
['Gasthof Fraundorfer','ガストホーフ・フラウンドルファー','Ludwigstraße 24, Garmisch-Partenkirchen','壁の絵の通り、ルートヴィヒ通り','山の帰りの夕食に。壁画の通りにある昔ながらの宿の食堂です。','https://www.gasthof-fraundorfer.de/','','zugspitze','meal','火曜と水曜は休み。時間は公式で確認',[2,3],'fraun',[]]
];
/* 日ごとのおすすめ。[いつ, 店のid, ひとこと] */
const EATKIND={all:'すべて',asa:'朝',meal:'食事',cafe:'カフェ',snack:'立ち食い、パン'};
const MEALS={
munich:[['朝','tal','白ソーセージは12時まで'],['おやつ','frischhut','市場の横で揚げたてを'],['夜','kloster','旧市街の真ん中'],],
salzburg:[['昼','zwettler','ノッケルンを2人で1皿'],['早く済ませるなら','balkan','ボスナを立ち食い'],['カフェ','tomaselli','ケーキはお盆から選ぶ']],
zugspitze:[['昼','panorama','温かい料理は11〜15時'],['夕','fraun','列車を1本遅らせて']],
neuschwanstein:[['昼','dorf','城へ上る前に'],['夕','hechten','ケーゼシュペッツレを。18:20の列車で戻る'],['急ぐとき','olive','駅の近く']],
fcb:[['昼','gloeckl','炭火のソーセージ'],['カフェ','luitpold','1888年からの老舗'],['夜','franz','遅くても料理が出る。予約を']]
};
/* 隠れスポット：id, 街, 名前, ドイツ語, 写真, 説明, 時間と料金, 地図, 公式, 注意 */
const HID=[
['alterhof','munich','アルター・ホーフ','Alter Hof','alterhof','マリエン広場の裏にある、皇帝の最初の城の中庭。人が少なく、猿の伝説が残る出窓の塔があります。','無料。15分','Alter Hof 1 München','https://www.muenchen.travel/pois/stadt-viertel/alter-hof',''],
['dreifalt','munich','三位一体教会','Dreifaltigkeitskirche','dreifalt','アザム教会と同じ一族の天井画。戦争で壊れずに残り、観光客はほとんどいません。','無料。15分','Dreifaltigkeitskirche Pacellistraße 6 München','https://www.muenchen.de/sehenswuerdigkeiten/11-muenchen-geheimtipps-versteckte-orte-entdecken','礼拝中は入りません。'],
['muenzhof','munich','旧造幣局の中庭','Alte Münze, Münzhof','','1560年代の、三段に重なるアーチの回廊。アルター・ホーフから2分です。','無料。5分','Alte Münze Hofgraben 4 München','https://www.muenchen.de/sehenswuerdigkeiten/besondere-und-sehenswerte-innenhoefe-muenchen-unsere-tipps','役所の建物なので、平日の昼に。'],
['kabinett','munich','カビネッツガルテン','Kabinettsgarten','','王宮の奥の小さな水の庭。Marstallplatz側から入ります。','無料。10分','Kabinettsgarten München','https://www.muenchen.de/sehenswuerdigkeiten/11-muenchen-geheimtipps-versteckte-orte-entdecken',''],
['peter','salzburg','聖ペーターの墓地','Petersfriedhof','petersfriedhof','岩壁の下の、鉄細工と花の墓地。崖をくりぬいたカタコンベにも上れます。','墓地は無料、6時30分〜18時。カタコンベは10時〜12時30分、13〜17時','Petersfriedhof Salzburg','','静かに歩きましょう。'],
['kapuziner','salzburg','カプツィーナー山の見晴らし台','Hettwerbastei, Kapuzinerberg','kapuziner','旧市街を対岸から見下ろす無料の展望台。中世の細道シュタイン小路から階段で15分です。','無料。往復40分','Hettwerbastei Salzburg','','凍った日は上らないでください。'],
['nonnberg','salzburg','ノンベルク修道院の教会','Stift Nonnberg','','城塞の帰りに寄れる、修道女の教会。50セントを入れると祭壇に灯りがつきます。','無料。閉まるのは16〜18時ごろ','Stift Nonnberg Salzburg','','話し声は出さないように。'],
['ludwig','zugspitze','壁の絵の通り','Ludwigstraße, Partenkirchen','ludwigstr','家々の壁に聖人や村の暮らしが描かれた古い通り。山の帰りに夕食と一緒に。','無料。30分','Ludwigstraße Garmisch-Partenkirchen','','写真は夏のものです。'],
['mitter','neuschwanstein','ミッター湖','Mittersee, Bad Faulenbach','','フュッセンの町はずれの小さな静かな湖。平らな1.2kmの道を20分で一周します。','無料。町から歩ける','Mittersee Füssen','','凍った道と氷の上に気をつけて。'],
['mang','neuschwanstein','聖マング教会の地下','Krypta St. Mang','','高城の下の教会にある、中世の地下の礼拝堂。開いているかは現地で確かめます。','教会は無料','Basilika St. Mang Füssen','','']
];
/* 会話 */
const PH={
'レストラン':[['2人です。席はありますか。','Haben Sie einen Tisch für zwei Personen?','Do you have a table for two?','ハーベン ズィー アイネン ティッシュ フュア ツヴァイ ペルゾーネン'],['英語のメニューはありますか。','Haben Sie eine Speisekarte auf Englisch?','Do you have an English menu?','ハーベン ズィー アイネ シュパイゼカルテ アウフ エングリッシュ'],['これをお願いします。（指さして）','Das hier, bitte.','This one, please.','ダス ヒーア、ビッテ'],['水道水をもらえますか。','Könnten wir Leitungswasser bekommen?','Could we have some tap water?','ケンテン ヴィア ライトゥングスヴァッサー ベコメン'],['お会計を一緒にお願いします。','Zusammen, bitte. Die Rechnung.','The bill, please. Together.','ツザメン、ビッテ。ディ レヒヌング'],['カードで払えますか。','Kann ich mit Karte zahlen?','Can I pay by card?','カン イヒ ミット カルテ ツァーレン'],['＿＿にアレルギーがあります。','Ich habe eine Allergie gegen …','I am allergic to …','イヒ ハーベ アイネ アレルギー ゲーゲン …']],
'駅':[['この列車はザルツブルクへ行きますか。','Fährt dieser Zug nach Salzburg?','Does this train go to Salzburg?','フェアート ディーザー ツーク ナッハ ザルツブルク'],['何番線ですか。','Von welchem Gleis fährt der Zug?','Which platform does it leave from?','フォン ヴェルヒェム グライス フェアート デア ツーク'],['どこで乗り換えますか。','Wo muss ich umsteigen?','Where do I have to change?','ヴォー ムス イヒ ウムシュタイゲン'],['代行バスはどこから出ますか。','Wo fährt der Ersatzbus ab?','Where does the replacement bus leave?','ヴォー フェアート デア エアザッツブス アップ'],['この切符で乗れますか。','Gilt diese Fahrkarte für diesen Zug?','Is this ticket valid for this train?','ギルト ディーゼ ファールカルテ フュア ディーゼン ツーク'],['ここは空いていますか。','Ist hier noch frei?','Is this seat free?','イスト ヒーア ノッホ フライ']],
'ホテル':[['予約しています。名前は＿＿です。','Ich habe eine Reservierung auf den Namen …','I have a reservation under …','イヒ ハーベ アイネ レゼルヴィールング アウフ デン ナーメン …'],['荷物を預かってもらえますか。','Können Sie unser Gepäck aufbewahren?','Could you store our luggage?','ケネン ズィー ウンザー ゲペック アウフベヴァーレン'],['朝食は何時からですか。','Ab wann gibt es Frühstück?','What time does breakfast start?','アップ ヴァン ギプト エス フリューシュテュック'],['暖房がつきません。','Die Heizung funktioniert nicht.','The heating does not work.','ディ ハイツング フンクツィオニールト ニヒト'],['タクシーを呼んでください。','Könnten Sie uns bitte ein Taxi rufen?','Could you call us a taxi?','ケンテン ズィー ウンス ビッテ アイン タクシー ルーフェン']],
'買い物':[['いくらですか。','Wie viel kostet das?','How much is this?','ヴィー フィール コステット ダス'],['見ているだけです。','Ich schaue mich nur um.','I am just looking.','イヒ シャウエ ミッヒ ヌア ウム'],['免税の書類をお願いします。','Einen Tax-Free-Beleg, bitte.','A tax-free form, please.','アイネン タックスフリー ベレーク、ビッテ'],['袋をください。','Eine Tüte, bitte.','A bag, please.','アイネ テューテ、ビッテ']],
'道を聞く':[['すみません、駅はどこですか。','Entschuldigung, wo ist der Bahnhof?','Excuse me, where is the station?','エントシュルディグング、ヴォー イスト デア バーンホーフ'],['ここへ行きたいです。（地図を見せて）','Ich möchte hierhin.','I would like to go here.','イヒ メヒテ ヒーアヒン'],['歩いて行けますか。','Kann man zu Fuß gehen?','Can I walk there?','カン マン ツー フース ゲーエン'],['トイレはどこですか。','Wo ist die Toilette?','Where is the toilet?','ヴォー イスト ディ トアレッテ'],['ゆっくり話してください。','Sprechen Sie bitte langsam.','Please speak slowly.','シュプレッヒェン ズィー ビッテ ラングザーム'],['ありがとうございます。','Vielen Dank!','Thank you very much!','フィーレン ダンク']],
'緊急':[['助けてください。','Hilfe! Bitte helfen Sie mir.','Help! Please help me.','ヒルフェ！ ビッテ ヘルフェン ズィー ミア'],['救急車を呼んでください。','Rufen Sie bitte einen Krankenwagen.','Please call an ambulance.','ルーフェン ズィー ビッテ アイネン クランケンヴァーゲン'],['警察を呼んでください。','Rufen Sie bitte die Polizei.','Please call the police.','ルーフェン ズィー ビッテ ディ ポリツァイ'],['財布を盗まれました。','Mein Portemonnaie wurde gestohlen.','My wallet was stolen.','マイン ポルトモネー ヴルデ ゲシュトーレン'],['パスポートをなくしました。','Ich habe meinen Reisepass verloren.','I have lost my passport.','イヒ ハーベ マイネン ライゼパス フェアローレン'],['気分が悪いです。','Mir geht es nicht gut.','I do not feel well.','ミア ゲート エス ニヒト グート'],['道に迷いました。','Ich habe mich verlaufen.','I am lost.','イヒ ハーベ ミッヒ フェアラウフェン']]
};
const EM=[
['passport','パスポートをなくした',['最後に使った場所、ホテルの金庫、かばんの内側をもう一度確認します。','最寄りの警察（Polizei）で、紛失・盗難の証明書をもらいます。','在ミュンヘン日本国総領事館に電話します。窓口は予約制ですが、急ぎの場合は電話で相談できます。','帰国が近いときは「帰国のための渡航書」を相談します。この書類は日本へ帰るためのもので、他の国の観光には使えません。','写真、戸籍謄本などの提出を求められます。必要な書類は電話で確認します。'],'consulate'],
['wallet','財布をなくした、盗まれた',['カード会社の紛失窓口に電話し、カードを止めます。番号は出発前に控えておきます。','スマートフォンの決済に登録したカードも止めます。','盗難なら警察で証明書をもらいます。保険の請求に必要です。','列車内での忘れ物はDBの遺失物窓口、地下鉄やトラムはMVGの窓口に届けます。'],''],
['missed','列車に乗り遅れた',['あわてず、発車標かDB Navigatorで次の便を探します。','Bayern-TicketとMVVの1日券は、同じ日の次の地域列車にそのまま乗れます。','便を指定した長距離の割引切符（Sparpreis）は使えなくなります。駅のDB Reisezentrumで相談します。','城のツアーに間に合わないときは、チケットセンターに電話します。+49 8362 93083-0'],''],
['cancelled','列車が運休、大きく遅れた',['「fällt aus」は運休、「Verspätung」は遅れです。','DB Navigatorで検索し直します。代わりの便が表示されます。','「Ersatzverkehr」とあれば代行バスです。バスは紫色で、乗り場は駅の外に表示されています。切符は車内で買えません。','遅れの原因が鉄道会社にあるときは、別の便に乗れる場合があります。駅員に切符を見せて確認します。'],''],
['medical','けがや病気',['命に関わるときは112に電話します。ドイツでもオーストリアでも通じ、英語も伝わることが多いです。','「どこで、何が起きたか、何人か」を伝えます。住所がわからなければ、近くの人に電話を代わってもらいます。','急ぎでないが受診したいときは、ドイツの夜間・休日の医療案内116117に電話します。','薬局は「Apotheke」。赤いAの看板が目印です。','旅行保険の会社にも、できるだけ早く連絡します。'],'112'],
['phone','スマートフォンをなくした',['同行者の電話から、自分の番号にかけます。','「iPhoneを探す」などで場所を確認し、紛失モードにします。','携帯会社に連絡し、回線を止めます。','電子チケットは、同行者の端末や印刷した控えを使います。大切な予約は2人とも保存しておきます。'],''],
['lost','道に迷った、はぐれた',['その場で止まり、駅、店、教会など、目立つ場所を探します。','地図アプリで現在地を確認し、ホテルか駅までの道を出します。','電池がなければ、店やホテルの受付で「ここへ行きたい」の画面か、ホテルの住所を見せます。','はぐれたときの集合場所を、毎朝決めておきます。おすすめは、その日に使う駅の大きな発車標の下です。'],'']
];
/* 準備 */
const PACK={
'必ず持つ書類':['パスポート（残りの有効期間を確認）','パスポートの写しと顔写真2枚','航空券の控え（2枚目の便も）','韓国の e-Arrival Card（到着前3日以内に提出）','ホテルの予約確認書','海外旅行保険の証書と連絡先','城、山、試合の予約画面','クレジットカード2枚（別々に保管）','カードを止めるための電話番号のメモ'],
'冬の服':['防水で、裏に溝がある靴','厚い上着（風を通さないもの）','保温性のある肌着 3〜4枚','フリースかセーター','毛糸の帽子、マフラー','手袋（山では厚いもの）','厚手の靴下','サングラス（雪の照り返し用）'],
'電気と通信':['スマートフォンと充電器','変換プラグ（CタイプかFタイプ）','モバイルバッテリー（1人2個まで、手荷物に。試合の日は小型だけ）','eSIMかSIM、または海外ローミング','DB Navigator、MVVのアプリを入れる','このしおりをホーム画面に追加し、機内モードで試す'],
'体と日用品':['いつもの薬と処方の説明','日焼け止めとリップクリーム','保湿クリーム','ポケットティッシュ','折りたたみ傘','靴用の滑り止め','スリッパと歯ブラシ（ホテルにないことが多い）','小銭入れ（トイレ用の50セントと1ユーロ）']
};
const CLIM={munich:['ミュンヘン','標高 約520m',5.6,-1.4,48.137,11.575,520],salzburg:['ザルツブルク','標高 約430m',5.2,-4.4,47.8,13.045,430],zugspitze:['ツークシュピッツェ山頂','標高 2,962m',-8.0,-13.5,47.421,10.985,2962]};
const MATCHES=[['2027-02-07','2月7日（日）15:30','SVエルファースベルク','Bundesliga 第20節'],['2027-02-20','2月20日（土）15:30','FCアウクスブルク','Bundesliga 第22節']];
const CREDITS=[["spaetzle", "Dktue", "CC0", "Käsespätzle Wurstküche Tübingen.jpg"], ["nockerl", "Tourismus Salzburg", "CC BY-SA 3.0", "Salzburger Nockerln 04 gastronomie 001.jpg"], ["bosna", "Christian Michelides", "CC BY-SA 4.0", "Bosna mit 2 Bratwürsten.jpg"], ["auszogne", "Benreis", "CC BY-SA 4.0", "Auszogne Kemnath.jpg"], ["backhendl", "Simon Legner", "CC BY-SA 4.0", "Steirisches Backhendl mit Kartoffel-Vogerlsalat (IMG 20250324 131240).jpg"], ["rostbratwurst", "Schlurcher", "CC BY 4.0", "Nürnberger Rostbratwürste.JPG"], ["torte", "D. Fuchsberger", "CC BY-SA 3.0", "Originale Prinzregententorte.jpg"], ["alterhof", "GFreihalter", "CC BY-SA 3.0", "München Alter Hof 289.jpg"], ["dreifalt", "Digital cat", "CC BY-SA 3.0 de", "Dreifaltigkeitskirche - Blick zur Kuppel - München.jpg"], ["petersfriedhof", "Isiwal", "CC BY-SA 4.0", "Salzburg Petersfriedhof mit Katakomben-4295.jpg"], ["kapuziner", "Isiwal", "CC BY-SA 4.0", "Salzburg Kapuzinerberg Hettwerbastei-2687.jpg"], ["ludwigstr", "Flocci Nivis", "CC BY 4.0", "20230608 Ludwigstraße Garmisch-Partenkirchen 01.jpg"], ["alpsee", "Diego Delso", "CC BY-SA 4.0", "Alpsee y Hohenschwangau, Schwangau, Alemania, 2015-02-15, DD 18.JPG"], ["coloman", "Diego Delso", "CC BY-SA 4.0", "Iglesia de San Colmano, Schwangau, Alemania, 2015-02-15, DD 15.JPG"], ["fuessen", "GFreihalter", "CC BY-SA 4.0", "Füssen Hohes Schloss Hoffassaden 022.jpg"], ["lechfall", "kaʁstn, Any1s", "CC BY-SA 3.0 de", "Füssen, Lechfall, stitch-01-09.jpg"], ["eibsee", "mendhak", "CC BY-SA 2.0", "Eibsee (49241129673).jpg"], ["makartsteg", "Michielverbeek", "CC BY-SA 4.0", "Salzburg, stadszicht vanaf der Makartsteg met der Festung Hohensalzburg Dm60894 panorama1 foto2 2017-08-13 16.21.jpg"], ["moenchsberg", "Leonhard Lenz", "CC0", "Salzburger Altstadt (links) seen from Mönchsberg Museum der Moderne 2023-09-27 03.jpg"], ["hero", "Diego Delso", "CC BY-SA 4.0", "Neuschwanstein, Schwangau, Alemania, 2015-02-15, DD 45.JPG"], ["marienbruecke", "Wilfredo Rodríguez", "CC0", "Neuschwanstein Castle 2024-02.jpg"], ["rathaus", "Thomas Wolf, www.foto-tw.de", "CC BY-SA 3.0 de", "Stadtbild München.jpg"], ["salzburg", "Max Dawncat", "CC BY 2.0", "2018 - May - Salzach River at night in Salzburg.jpg"], ["festung", "Florian Fuchs", "CC BY 3.0", "Festung Hohensalzburg bei Dämmerung-2.jpg"], ["marienplatz", "Christoph Braun", "CC0", "2019-11-16, Glockenspiel, Neues Münchner Rathaus, IMG 7463 edit Christoph Braun.jpg"], ["frauenkirche", "Martin Falbisoner", "CC BY-SA 4.0", "Frauenkirche Munich, March 2018.jpg"], ["garten", "Martin Falbisoner", "CC BY-SA 3.0", "Monopteros in February 2013.JPG"], ["bmw", "Martin Falbisoner", "CC BY-SA 3.0", "BMW-Welt at night.JPG"], ["nymphenburg", "Flocci Nivis", "CC BY 4.0", "20230209 Nymphenburg Palace 11.jpg"], ["arena", "Flocci Nivis", "CC BY 4.0", "20201229 Allianz Arena 03.jpg"], ["mirabell", "Clemens Stockner", "CC BY-SA 4.0", "Salzburg Mirabell 01.jpg"], ["getreidegasse", "Diego Delso", "CC BY-SA 4.0", "Calle Getreide, Salzburgo, Austria, 2019-05-19, DD 57.jpg"], ["mozart", "Diego Delso", "CC BY-SA 4.0", "Fachada de la casa natal de Mozart, Salzburgo, Austria, 2019-05-19, DD 56.jpg"], ["markt", "Kritzolina", "CC BY-SA 4.0", "Käse auf dem Viktualienmarkt München 03.jpg"], ["seife", "Kritzolina", "CC BY-SA 4.0", "Waren am Honighäusle am Viktualienmarkt München 03.jpg"], ["mozartkugel", "Roberta F.", "CC BY-SA 3.0", "Original Salzburger Mozartkugel Fürst 2009.jpg"], ["gipfelkreuz", "Rémih", "CC BY-SA 4.0", "Tyrolean summit cross Zugspitze.jpg"], ["zugspitze", "Kauk0r", "CC BY-SA 3.0", "Zugspitzmassiv Winter Wolken.JPG"], ["seilbahn", "Niclas Weber", "CC BY-SA 4.0", "Kabine auf Stütze.jpg"], ["zahnradbahn", "Frank Nowotny", "CC BY-SA 4.0", "Bayerische Zugspitzbahn Zug.jpg"], ["sbahn", "GeenaMarweg", "CC BY-SA 4.0", "S-Bahn München Flughafen.jpg"], ["schnitzel", "Dr. Bernd Gross", "CC BY-SA 3.0 de", "Wiener Schnitzel in Wachwitz (1).JPG"], ["weisswurst", "Burkhard Mücke", "CC BY-SA 4.0", "Weisswurst of Bavaria with Prezels.jpg"], ["haxe", "N509FZ", "CC BY-SA 4.0", "Schweinshaxe at Der Landgraf, Fangzhuang (20211001174341).jpg"], ["brezel", "Tim Reckmann", "CC BY 2.0", "2014 Laugenbrezel.jpg"], ["schmarrn", "Superchilum", "CC BY 4.0", "Kaiserschmarrn with fruits 02.jpg"], ["strudel", "Geolina163", "CC BY-SA 4.0", "Café Sperl Apfelstrudel.jpg"], ["obatzda", "MOs810", "CC BY-SA 4.0", "Wyszak Szczecin (1) Obatzda.jpg"]];

/* お土産と買い物。営業時間は、店の公式サイトか駅の公式ページで確かめたものだけを載せています */
const CITY={munich:'ミュンヘン',salzburg:'ザルツブルク',castle:'城とフュッセン',airport:'空港'};
/* 飛行機と仁川の乗り継ぎ。[見出し, 説明, リンク, 韓国語] */
const ICN={
go:{n:'行き（第2→第1）',s:[
['日本でチェックイン','行き先はソウル（仁川）まで。荷物も仁川で受け取ります。2枚目の航空券の控えも、手元に出しておきます。'],
['韓国に入国する','K-ETAは2027年末まで不要です。代わりに、到着前3日以内に「e-Arrival Card」を無料で出しておきます。審査では「乗り継ぎです」と答えます。',['https://www.e-arrivalcard.go.kr/','e-Arrival Card（公式）']],
['荷物を受け取り、到着ロビーへ','ここで受け取り忘れると、荷物だけ残ります。'],
['3階から無料バスで第1ターミナルへ','6番と7番の出口の間が乗り場です。7〜20分ごと、4:30〜23:35。乗車は約18分で、3階の出発階に着きます。',['https://airport.kr/ap_en/6604/subview.do','バスの案内（空港公式）'],['제1여객터미널로 가는 무료 셔틀버스는 어디에서 타나요?','第1ターミナル行きの無料バスは、どこで乗れますか。']],
['もう一度チェックイン','ミュンヘン行きの航空会社のカウンターを案内板で探し、荷物を預けます。締切の時刻は航空券で確かめます。'],
['保安検査、出国審査、搭乗口へ','101〜132番の搭乗口は別の建物です。地下の電車で移動し、乗ると戻れません。']]},
back:{n:'帰り（第1→第2）',s:[
['ミュンヘンでチェックイン','行き先はソウル（仁川）まで。荷物は仁川で受け取ります。'],
['韓国に入国する','帰りも「e-Arrival Card」が必要です。到着前3日以内に出します。',['https://www.e-arrivalcard.go.kr/','e-Arrival Card（公式）']],
['荷物を受け取り、到着ロビーへ','2人分の個数を数えます。'],
['3階から無料バスで第2ターミナルへ','8番出口の前が乗り場です。10〜20分ごと、4:30〜23:20。乗車は約15分で、3階の出発階に着きます。',['https://airport.kr/ap_en/6604/subview.do','バスの案内（空港公式）'],['제2여객터미널로 가는 무료 셔틀버스는 어디에서 타나요?','第2ターミナル行きの無料バスは、どこで乗れますか。']],
['もう一度チェックイン','日本行きの航空会社のカウンターで、荷物を預けます。'],
['保安検査、出国審査、搭乗口へ','水やクリームなど、100mlを超える液体は預ける荷物へ。']]}
};
/* 英語：[相手の言葉, 意味, [[返事, 読み, 意味]…]]。相手の言葉が空なら、自分から言う言葉 */
const FLY={
'機内食':[
['Chicken or pasta?','鶏肉とパスタ、どちらにしますか。',[['Chicken, please.','チキン、プリーズ','鶏肉をお願いします。'],['Pasta, please.','パスタ、プリーズ','パスタをお願いします。'],['What is the other one?','ワット イズ ジ アザー ワン','もう1つは何ですか。']]],
['Would you like something to drink?','飲み物はいかがですか。',[['Water, no gas, please.','ウォーター、ノー ガス、プリーズ','炭酸なしの水をください。'],['Orange juice, please.','オレンジ ジュース、プリーズ','オレンジジュースをください。'],['Green tea, please.','グリーン ティー、プリーズ','緑茶をください。'],['Beer, please.','ビア、プリーズ','ビールをください。'],['Nothing, thank you.','ナッシング、サンキュー','何もいりません。']]],
['Coffee or tea?','コーヒーと紅茶、どちらにしますか。',[['Coffee with milk, please.','コーヒー ウィズ ミルク、プリーズ','コーヒーにミルクをつけてください。'],['Tea, please.','ティー、プリーズ','紅茶をお願いします。']]],
['Are you finished?','お済みですか。',[['Yes, thank you.','イエス、サンキュー','はい、下げてください。'],['Not yet.','ノット イェット','まだ食べています。']]],
['','自分から言う',[['No meal for me, thank you.','ノー ミール フォー ミー、サンキュー','食事はいりません。'],['Please wake me up for the meal.','プリーズ ウェイク ミー アップ フォー ザ ミール','食事のときに起こしてください。'],['I am allergic to …','アイ アム アラージック トゥ …','＿＿にアレルギーがあります。'],['Can I have some more water?','キャン アイ ハヴ サム モア ウォーター','水をもう少しください。']]]],
'チェックイン':[
['Where are you flying to?','どちらへ行きますか。',[['To Munich.','トゥ ミュニック','ミュンヘンです。'],['To Seoul.','トゥ ソウル','ソウルです。']]],
['How many bags are you checking in?','預ける荷物はいくつですか。',[['Two bags, please.','トゥー バッグズ、プリーズ','2つです。'],['One bag, please.','ワン バッグ、プリーズ','1つです。']]],
['Any power banks or batteries in your bag?','荷物にモバイルバッテリーはありますか。',[['No.','ノー','入っていません。'],['They are in my hand luggage.','ゼイ アー イン マイ ハンド ラゲッジ','手荷物に入れています。']]],
['Window or aisle?','窓側と通路側、どちらにしますか。',[['Aisle, please.','アイル、プリーズ','通路側をお願いします。'],['Window, please.','ウィンドウ、プリーズ','窓側をお願いします。']]],
['','自分から言う',[['We would like to sit together.','ウィー ウッド ライク トゥ シット トゥゲザー','隣どうしの席にしてください。'],['Can you check my bags through to Munich?','キャン ユー チェック マイ バッグズ スルー トゥ ミュニック','荷物をミュンヘンまで送れますか。'],['Which gate, and what time is boarding?','ウィッチ ゲート、アンド ワット タイム イズ ボーディング','搭乗口と搭乗の時刻を教えてください。']]]],
'入国審査':[
['What is the purpose of your visit?','旅の目的は何ですか。',[['Transfer. I fly to Munich today.','トランスファー。アイ フライ トゥ ミュニック トゥデイ','乗り継ぎです。今日ミュンヘンへ飛びます。（韓国で）'],['Sightseeing.','サイトシーイング','観光です。（ドイツで）']]],
['How long are you staying?','何日いますか。',[['Only a few hours.','オンリー ア フュー アワーズ','数時間だけです。（韓国で）'],['Six days.','シックス デイズ','6日間です。（ドイツで）']]],
['Where are you staying?','どこに泊まりますか。',[['At a hotel in Munich. Here is the booking.','アット ア ホテル イン ミュニック。ヒア イズ ザ ブッキング','ミュンヘンのホテルです。これが予約です。']]],
['Do you have a return ticket?','帰りの航空券はありますか。',[['Yes, here it is.','イエス、ヒア イット イズ','はい、これです。']]]],
'機内で':[
['','自分から言う',[['Excuse me, may I get through?','エクスキューズ ミー、メイ アイ ゲット スルー','すみません、通してください。'],['Can I have a blanket, please?','キャン アイ ハヴ ア ブランケット、プリーズ','毛布をください。'],['My screen does not work.','マイ スクリーン ダズ ノット ワーク','画面が動きません。'],['I feel sick.','アイ フィール シック','気分が悪いです。'],['Could you speak slowly, please?','クッド ユー スピーク スロウリー、プリーズ','ゆっくり話してください。'],['Is there anyone who speaks Japanese?','イズ ゼア エニワン フー スピークス ジャパニーズ','日本語を話せる方はいますか。']]],
['Please put your seat upright.','座席の背もたれを戻してください。',[['OK.','オーケー','わかりました。']]]],
'困ったとき':[
['','自分から言う',[['My first flight is late. I may miss my flight to Munich.','マイ ファースト フライト イズ レイト。アイ メイ ミス マイ フライト トゥ ミュニック','1便目が遅れました。ミュンヘン行きに間に合わないかもしれません。'],['I missed my flight. What can I do?','アイ ミスト マイ フライト。ワット キャン アイ ドゥ','乗り遅れました。どうすればいいですか。'],['My bag did not arrive.','マイ バッグ ディド ノット アライヴ','荷物が出てきません。'],['How do I get to Terminal 1?','ハウ ドゥ アイ ゲット トゥ ターミナル ワン','第1ターミナルへはどう行きますか。'],['Where is the Lufthansa check-in counter?','ウェア イズ ザ ルフトハンザ チェックイン カウンター','ルフトハンザのカウンターはどこですか。']]]]
};
const SHOPS=[
['beck','Ludwig Beck','ルートヴィヒ・ベック','munich','Marienplatz 11, München','マリエン広場に面した百貨店','文具、香水、生地、レコード。5階（ドイツ式の4階）には宮廷窯ニンフェンブルクの磁器もあります。1か所で選ぶならここです。','月〜土 10〜20時','https://kaufhaus.ludwigbeck.de/service/unsere-oeffnungszeiten'],
['dallmayr','Dallmayr','ダルマイヤー','munich','Dienerstraße 14-15, München','マリエン広場から徒歩2分','コーヒー、紅茶、チョコレートがそろう高級食料品店。店内を見るだけでも楽しめます。','月〜木・土 9時30分〜19時、金 19時30分まで','https://dallmayr.com/de/delikatessenhaus'],
['kustermann','Kustermann','クスターマン','munich','Viktualienmarkt 8, München','ヴィクトアーリエン市場のすぐ横','200年以上続く台所用品の店。鍋、包丁、焼き型、布巾がずらりと並びます。','月〜土 10〜19時','https://www.kustermann.de/Das-Haus/Anfahrt-OEffnungszeiten'],
['manufactum','Manufactum','マヌファクトゥム','munich','Dienerstraße 12, München','ダルマイヤーの隣','長く使える道具だけを集めた店。ブラシ、文具、石けんが人気です。パン屋も併設しています。','月〜土 9時30分〜20時','https://www.manufactum.ch/manufactum-muenchen-c199359'],
['seidl','Elly Seidl','エリー・ザイドル','munich','Am Kosttor 2, München','ホフブロイハウスから徒歩1分','100年以上続く手作りチョコレートの店。箱に好きな味を詰めてもらえます。','月〜金 9時〜18時30分、土 9時30分〜14時','https://ellyseidl.de/alle-filialen/elly-seidl-muenchen-kosttor'],
['servus','servus.heimat','セルブス・ハイマート','munich','Sendlinger Straße 1, München','マリエン広場から徒歩2分','首を振るダックスフントなど、バイエルンの定番を今風にした雑貨の店です。','月〜土 10〜19時','https://servusheimat.com/'],
['krug','Max Krug','マックス・クルーク','munich','Neuhauser Straße 2, München','マリエン広場に近い歩行者通り','鳩時計、くるみ割り人形、ビールジョッキ。昔ながらの土産がそろいます。','','https://www.munich.travel/en/topics/shopping-design/munich-souvenir-shops'],
['fcbshop','FC Bayern Store','FCバイエルンの公式ショップ','munich','Orlandostraße 1, München','ホフブロイハウスの隣','ユニフォーム、マフラー、小物。試合の前に買っておくと、当日が身軽です。','月〜土 10〜19時','https://fcbayern.com/store/de-de/i/stores'],
['loden','Lodenfrey','ローデンフライ','munich','Maffeistraße 7, München','フラウエン教会の裏','民族衣装とローデン（圧縮した羊毛）の老舗。見るだけでも歓迎される百貨店です。','月〜土 10〜19時','https://www.lodenfrey.com/Oeffnungszeiten'],
['viktu','Viktualienmarkt','ヴィクトアーリエン市場','munich','Viktualienmarkt, München','マリエン広場から徒歩3分','はちみつ、はちみつ石けん、香辛料、チーズ。屋台ごとに休みが違い、日曜は休みです。','','https://www.munich.travel/en'],
['edeka','Edeka Ernst','中央駅のスーパー','munich','München Hauptbahnhof','地下、S-Bahnの改札階（Arnulfstraße側）','マスタード、チョコ、お茶、グミをまとめ買い。日曜と祝日も開いています。','月〜金 7〜23時、土日祝 8〜23時','https://www.bahnhof.de/muenchen-hbf/einkaufen-und-essen/edeka-ernst'],
['honig','Honighäus’l','ホーニヒホイスル','munich','Viktualienmarkt, Abteilung I, Stand 1/2, München','市場のビアガーデンの向かい','1995年からのはちみつの店。小瓶、石けん、リップ、ハンドクリームまでそろい、お土産を一度に選べます。','月〜金 9〜18時、土 9〜17時','https://honighaeusel.de/'],
['dm','dm-drogerie markt','dm（ドラッグストア）','munich','Karlsplatz 25, München','中央駅とマリエン広場の間、シュタッフス','入浴剤、ハンドクリーム、ハーブティーが安くそろいます。職場に配る品はここが一番楽です。風邪薬や痛み止めは、薬局（Apotheke）で買います。','月〜金 9〜20時、土 9時30分〜20時','https://www.dm.de/store/d1dl/muenchen/karlsplatz-25'],
['bmwshop','BMW Museum Shop','BMW博物館の売店','munich','Am Olympiapark 2, München','BMW Weltの向かい、博物館の中','BMW Weltの中の店は、2027年1月7日から3月27日ごろまで改装で休みです。この期間は博物館の売店を使います。','火〜日 10〜18時','https://www.bmw-welt.com/de/shops/uebersicht.html'],
['obacht','OBACHT’','オーバハト','munich','Ledererstraße 17, München','ホフブロイハウスの近く','バイエルンの方言や鹿を、くすっと笑える形にした雑貨。若い人へのお土産に。','月〜土 11〜18時','https://www.obacht-shop.de/'],
['holz','Holz-Leute','ホルツ・ロイテ','munich','Viktualienmarkt 2, München','ヴィクトアーリエン市場のそば','木の台所道具と飾りの店。薄い木の朝食板は軽くて割れません。','月〜金 10〜19時、土 10〜20時','https://www.holz-leute.de/'],
['wesely','Seb. Wesely','ヴェーゼリ','munich','Rindermarkt 1, München','聖ペーター教会の向かい','木彫りの天使や鳥、飾りろうそく。手仕事の一点物を探すなら。','月〜金 9時〜18時30分、土 9〜18時','https://www.wesely-schnitzereien.de/'],
['roeckl','Roeckl','レックル','munich','Theatinerstraße 44, München','オデオン広場の手前の角','1839年からの手袋の店。シシィやルートヴィヒ2世も使いました。冬の旅なら、その場で使えます。','','https://roeckl.com/de'],
['radspieler','Radspieler','ラートシュピーラー','munich','Hackenstraße 7, München','アザム教会から徒歩5分','1841年創業。古い館の中に、布、グラス、食器、紙の小物が並びます。','月曜と日曜は休み','https://www.in-muenchen.de/shopping/kaufhaeuser/radspieler'],
['spiel','Kunst und Spiel','クンスト・ウント・シュピール','munich','Leopoldstraße 48, München','地下鉄Giselastraße駅の近く','木のおもちゃと絵はがきの店。孫や小さい子へ。','',''],
['fuerst','Konditorei Fürst','フュルスト','salzburg','Getreidegasse 47, Salzburg','ゲトライデ通りの西の端。本店はBrodgasse 13','モーツァルトクーゲルを生んだ菓子店。青と銀の包みが元祖で、買えるのは自社の店だけです。','月〜土 10〜18時。日曜は時期による','https://www.original-mozartkugel.com/de/standorte/getreidegasse'],
['sporer','Sporer','シュポーラー','salzburg','Getreidegasse 39, Salzburg','ゲトライデ通り','1903年からの酒店。小瓶のリキュールやオレンジのパンチが選べます。','月〜金 10〜19時、土 9〜17時','https://sporer.at/kontakt'],
['xmas','Christmas in Salzburg','クリスマス・イン・ザルツブルク','salzburg','Judengasse 11, Salzburg','旧市街、モーツァルト広場の近く','一年中、ガラスの飾りと、絵付けした卵が天井まで並びます。','','https://www.salzburg.info/en/travel-info/infos/christmas-in-salzburg_az_14586'],
['schatz','Schatz Konditorei','シャッツ','salzburg','Getreidegasse 3, Salzburg','ゲトライデ通りの家をくぐる通路の中','1877年からの小さな菓子店。7卓だけの喫茶もあり、もう一つの手作りモーツァルトクーゲルが買えます。','火〜金 9〜18時、土 8〜17時。月曜は案内が分かれるため確認を','https://www.salzburg.info/de/kulinarik-shopping/traditionsbetriebe/konditorei-schatz'],
['salz','Salzburg Salz','ザルツブルク・ザルツ','salzburg','Wiener-Philharmoniker-Gasse 3, Salzburg','大学広場の市場のすぐ横','塩の専門店。アルプスの岩塩、香りつきの塩、塩入りチョコレート、塩の入浴剤があります。','','https://www.salzburg-salz.at/'],
['kirchtag','Kirchtag','キルヒターク','salzburg','Getreidegasse 22, Salzburg','モーツァルトの生家から徒歩1分','1903年からの傘の工房。1本の木から柄と軸を作る、手作りの長い傘が有名です。革の手袋もあります。','月〜金 9時30分〜18時、土 9時30分〜17時','https://www.salzburg.info/de/kulinarik-shopping/traditionsbetriebe/schirmmanufaktur-kirchtag'],
['gruen','Grünmarkt','グリューンマルクト','salzburg','Universitätsplatz, Salzburg','モーツァルトの生家の裏','1857年からの青空市場。パン、菓子、蒸留酒、木のおもちゃなどが並びます。昼の軽食にも。','月〜金 7〜19時、土 6〜15時。冬は早く閉める屋台もあります','https://www.salzburg.info/de/kulinarik-shopping/maerkte/gruenmarkt'],
['heimat','Salzburger Heimatwerk','ザルツブルガー・ハイマートヴェルク','salzburg','Residenzplatz 9, Salzburg','大聖堂の前の広場','1946年から続く、オーストリアの手仕事だけを集めた店。布、クッション、アクセサリー。','','https://www.salzburg.info/de/kulinarik-shopping/traditionsbetriebe/salzburger-heimatwerk_az_16759'],
['jahn','Jahn-Markl','ヤーン・マルクル','salzburg','Residenzplatz, Salzburg','大聖堂の前の広場','1408年創業の革の工房。鹿革の手袋や室内ばきがあります。','','https://www.handwerksblatt.de/panorama/zum-oktoberfest-salzburgs-aelteste-gerberei'],
['castle','KulturGut Shop','城の中の公式ショップ','castle','Schloss Neuschwanstein','ガイドツアーの出口','城の絵の磁器、布、絵はがき。ツアーの後、台所を見る手前で通ります。後から戻れないので、ここで選びます。','毎日 10時〜16時30分','https://kulturgut.de/shops/schloss-neuschwanstein'],
['galeria','Galeria Bavaria','ガレリア・バヴァリア','castle','Reichenstraße 37, Füssen','フュッセン駅から徒歩数分の旧市街','鳩時計、オルゴール、灯りのともる家の置物。帰りの列車を待つ間に寄れます。','','https://www.galeria-bavaria.com/'],
['fmarkt','Markthalle Füssen','フュッセンの屋内市場','castle','Schrannengasse 12, Füssen','旧市街、1483年の穀物倉の中','アルゴイ地方のチーズ、パン、総菜。屋根があるので、列車を待つ間に温まれます。','月〜木 9時30分〜19時、金 22時まで、土 16時まで','https://markthalle-fuessen.de/'],
['crafts','CRAFTS','クラフツ','castle','Reichenstraße 22, Füssen','通りから奥へ入った中庭','作り手から直接届く革小物と手仕事の品。小さな店で、開く日は週ごとに変わります。','開く日は公式サイトで確認','https://www.craftsfuessen.de/'],
['rewe','REWE München Airport Center','空港のスーパー（REWE）','airport','Flughafen München, MAC Ebene 3','2つのターミナルの間。誰でも入れます','約1万5千点の大きなスーパー。甘いマスタードやお菓子の買い忘れは、荷物を預ける前にここで。','毎日 5時30分〜23時','https://www.inyourpocket.com/germany/munich/articles/shopping-at-munich-airport-what-to-buy-and-where'],
['edekat2','Edeka Terminal 2','空港のスーパー（Edeka）','airport','Flughafen München, Terminal 2 Ebene 3','第2ターミナルの到着階','少し小さめのスーパー。日曜も開いています。','毎日 6〜22時','https://www.munich-airport.de/edeka-478043'],
['ilm','I Love München','I Love München（空港）','airport','Flughafen München, Terminal 2','到着階と、保安検査の後（シェンゲン圏外の搭乗口の近く）','2026年12月に開いた、ミュンヘンの土産専門店。最後の1つを探すときに。','','https://www.munich-airport.com/press-munich-airport-expands-retail-offering-with-new-souvenir-and...-45666793']
];
const WHO=['家族','友人','職場','自分'];
const GIFTS=[
['kugel','元祖モーツァルトクーゲル','Original Salzburger Mozartkugel','mozartkugel','家族 友人 職場','fuerst','1個ずつ包まれています。赤と金の包みは別の会社の品です。','手荷物でも預け荷物でも'],
['seife','はちみつの石けん','Honigseife','seife','友人 職場 自分','viktu','市場のはちみつ屋台で見つかります。小さく、軽く、日もちします。','手荷物でも預け荷物でも'],
['kaffee','ダルマイヤーのコーヒー','Dallmayr Kaffee','','家族 友人 職場','dallmayr','本店なら缶や量り売りも選べます。スーパーにも袋入りがあります。','手荷物でも預け荷物でも'],
['praline','手作りのチョコレート','Pralinen','','家族 自分','seidl','日もちが短い種類もあります。帰国の前日に買うと安心です。','手荷物でも預け荷物でも'],
['senf','甘いマスタード','Süßer Senf','','友人 職場','edeka','白ソーセージにつける、バイエルンの味です。チューブが軽くて便利です。','液体の扱い。預け荷物へ'],
['honig','はちみつ','Honig','','家族 友人','viktu','瓶は割れないように、服で包みます。','液体の扱い。預け荷物へ'],
['kaese','チーズ','Käse','markt','家族 自分','viktu','「真空パックで」は「Vakuumiert, bitte」と言います。個人で食べる分なら持ち帰れます。','預け荷物へ'],
['porzellan','ニンフェンブルクの磁器','Nymphenburger Porzellan','','家族 自分','beck','宮廷窯の小さな動物や皿。高価なので、免税の書類を頼みましょう。','割れ物。手荷物へ'],
['kueche','台所の道具','Küchenhelfer','','家族 友人 自分','kustermann','クッキー型、麺棒、木のブラシ。刃物は手荷物に入れられません。','刃物は預け荷物へ'],
['glas','ガラスの飾り','Glaskugeln','','家族 友人 自分','xmas','本物の卵に絵を描いた品は、日本で検疫の対象になります。迷ったらガラス製を選びましょう。','割れ物。手荷物へ'],
['likoer','小瓶のリキュール','Likör','','友人 家族','sporer','日本の免税は1人3本（760ml換算）までです。','液体。預け荷物へ'],
['uhr','鳩時計、木の人形','Kuckucksuhr & Holzfiguren','','家族 自分','krug','もとは黒い森地方の品ですが、ミュンヘンでも選べます。','手荷物が安心'],
['schal','FCバイエルンのマフラー','FC Bayern Schal','','家族 友人 自分','fcbshop','観戦の日にそのまま使えます。','手荷物でも預け荷物でも'],
['schloss','城の絵の小物','Neuschwanstein-Souvenirs','','職場 友人 自分','castle','絵はがき、しおり、布巾は薄くて、たくさん買っても軽い品です。','手荷物でも預け荷物でも']
];
/* 日本へ持ち帰れるか：ok / care / ng */
const CARRY=[
['ソーセージ、ハム、サラミ','ng','持ち込めません','真空パックでも、空港の免税店の品でも禁止です。違反すると罰則があります。現地で食べましょう。'],
['肉入りのスープやパテ','ng','持ち込めません','少しでも肉が入った食品は対象です。原材料の「Fleisch」「Schwein」「Rind」は肉のことです。'],
['果物、野菜','ng','原則できません','植物の検疫があり、多くの種類が禁止されています。'],
['卵の殻の飾り','care','検疫の対象です','卵の殻も動物検疫の対象に含まれます。買う前に動物検疫所の案内を確認してください。'],
['チーズ、バター','ok','持ち帰れます','自分や家族が食べる分なら大丈夫です。10kgを超えると証明書が必要になることがあります。'],
['チョコレート、焼き菓子','ok','持ち帰れます','肉を使っていない菓子なら問題ありません。'],
['はちみつ、ジャム、マスタード','ok','持ち帰れます','液体の扱いなので、預け荷物に入れます。'],
['お酒','care','3本まで免税','20歳以上1人につき、760ml換算で3本まで。超えた分には税金がかかります。'],
['革のかばん、羊毛の服','ok','持ち帰れます','完成品は動物検疫の対象外です。'],
['高価な買い物','care','合計20万円まで免税','1人あたりの現地価格の合計です。1品目の合計が1万円以下のものは、ふつう計算に入れません。']
];
/* トイレ。料金は情報の日付を添える */
const WC=[
['hbf','ミュンヘン中央駅',[['11番線のそば','工事中もここは使えます。'],['Arnulfstraße側の仮設トイレ','駅の北側の外にあります。2026年7月の報道では1.50€。']],'地下の中間階にあった大きなトイレは閉鎖されました。古い案内に注意してください。','München Hauptbahnhof WC'],
['marienplatz','マリエン広場',[['駅の改札階','階段を下りた地下1階。2025年9月の報道では0.60€。'],['新市庁舎の中庭','Prunkhof（中庭）に入った所。同じく0.60€。']],'小銭を用意しておくと安心です。','Marienplatz öffentliche Toilette'],
['altstadt','ミュンヘン旧市街',[['ヴィクトアーリエン市場','市場の中にあります。'],['Odeonsplatz、Isartor、Stachusの各駅','改札階にあります。'],['Sendlinger-Tor-Platz','広場にあります。']],'市が直接管理するトイレは無料です。駅のトイレは有料の場合があります。','Viktualienmarkt öffentliche Toilette'],
['salzburg','ザルツブルク',[['ミラベル庭園','鳥小屋（Vogelhaus）の右下。駅から来て最初に寄れます。'],['Hanuschplatz','川沿い、旧市街の入口。'],['Wiener-Philharmoniker-Gasse','大学広場の市場の端。'],['大聖堂の横（Dombögen）','大聖堂広場とカピテル広場の間。階段があります。']],'中心部の7か所は、2027年から1回1€になる予定と報じられています。硬貨かカードで払います。','Hanuschplatz WC Salzburg'],
['castle','ノイシュヴァンシュタイン城',[['フュッセン駅','Bahnhofstraße 12。バスに乗る前に。'],['チケットセンターの周り','Hohenschwangauの村にあります。'],['城の中','ツアー後半、2階のカフェのそば。']],'城までの坂は30〜40分かかります。上る前に村で済ませましょう。','Hohenschwangau WC'],
['zugspitze','ツークシュピッツェ',[['列車の中','RB 6の車内にあります。'],['山頂とZugspitzplatt','駅とレストランの建物にあります。']],'登山鉄道は75分かかります。Garmischで乗る前に済ませると安心です。','Zugspitzbahnhof Garmisch-Partenkirchen WC'],
['airport','空港とS-Bahn',[['空港のターミナル','到着階にあります。列車に乗る前に。'],['S-Bahnの車内','トイレはありません。空港から中央駅まで約40分です。']],'遠くへ行く列車（RE、RB、EC）には、車内にトイレがあります。','Flughafen München Toiletten']
];
const SIGNS=[['Damen','女性用','D だけの表示もあります'],['Herren','男性用','H だけの表示もあります'],['Frei','空いています','鍵の色は緑や白'],['Besetzt','使用中','鍵の色は赤'],['Außer Betrieb','故障中','使えません'],['Drücken','押す','ドアに書いてあります'],['Ziehen','引く','ドアに書いてあります'],['Geschlossen','閉店','Geöffnet は営業中'],['Kasse','レジ','支払う場所'],['Ausgang','出口','Eingang は入口']];
const TIPS=[
['日曜は店が閉まる','ドイツでは、スーパーも百貨店も日曜と祝日は休みです。平日も20時までに閉まります。駅のスーパー、パン屋、レストラン、博物館は開いているところがあります。'],
['瓶と缶には預かり金がつく','「Pfand」という預かり金です。使い捨ての容器は25セントで、スーパーの回収機に入れると戻ります。つぶさずに持っていきましょう。'],
['荷物は中央駅のロッカーへ','24時間で、小さいもの4€、大きいもの6€。硬貨だけです。工事で使える数が減ることがあります。'],
['薬は薬局、日用品はドラッグストア','赤い「A」の印がApotheke（薬局）で、風邪薬や痛み止めはここで買います。dmやRossmannは、洗剤、ハンドクリーム、生理用品などを売る店です。'],
['コンセントは丸い2本足','日本の変圧器は、充電器に「100-240V」とあれば不要です。C型の変換プラグだけを持っていきます。'],
['エスカレーターは右に立つ','左側は歩く人のために空けます。'],
['水道の水は飲める','店で水を頼むと有料のボトルが出ます。空のボトルを持ち歩くと便利です。']
];
/* 予定に添える、近くの買い物とトイレ */
const NEAR={m4:{shot:'rathaus'},m6:{shot:'garten'},s6:{shot:'getreidegasse'},n7:{shot:'marienbruecke'},z6:{shot:'gipfelkreuz'},z9:{shot:'eibsee'},a2:{wc:'airport'},a6:{shop:'edeka',wc:'hbf'},m3:{shot:'marienplatz',shop:'beck',wc:'marienplatz'},m5:{walk:'market',shop:'kustermann',wc:'altstadt'},s1:{wc:'hbf'},s4:{shot:'mirabell',wc:'salzburg'},s5:{shot:'makartsteg',shop:'fuerst'},s8:{shop:'xmas',wc:'salzburg'},z2:{wc:'zugspitze'},n4:{wc:'castle'},n6:{shop:'castle'},n10:{walk:'castle'},n12:{shop:'galeria',shot:'fuessen'},f2:{shop:'seidl'},g2:{shop:'fcbshop'},d2:{shop:'edeka'}};
Object.assign(U,{wcm:'https://geoportal.muenchen.de/portal/wc_finder/',wcs:'https://www.stadt-salzburg.at/wc-anlagen',zoll:'https://www.zoll.de/DE/Privatpersonen/Reisen/Reisen-nach-Deutschland-aus-einem-nicht-eu-Staat/Zoll-und-Steuern/Tax-free-einkaufen/tax-free-einkaufen_node.html',bmf:'https://www.wko.at/steuern/tax-free-shopping-austria-guidelines-tourists',gblue:'https://www.munich-airport.com/global-blue-532384',aqs:'https://www.maff.go.jp/aqs/tetuzuki/product/aq2.html',jcus:'https://www.customs.go.jp/kaigairyoko/menzei.htm',lock:'https://www.bahnhof.de/muenchen-hbf/schliessfaecher'});
/* 街歩きの地図。k は 見る see / 撮る shot / 買う shop / 食べる eat。位置は緯度と経度で、店の位置はおおよそ */
const AREAS={
munich:{n:'ミュンヘン',day:'munich',lead:'マリエン広場から歩いて5分の輪の中に、ほとんどの見どころと店があります。',f:[],p:[
 ['shot','rathaus',48.13645,11.57593],['shot','marienplatz',48.1371,11.5754],
 ['see','フラウエン教会','Frauenkirche',48.13861,11.57389,'入口の床にある「悪魔の足跡」に自分の足を合わせてみましょう。そこに立つと、柱に隠れて窓が見えなくなるのが伝説の由来です。'],
 ['shop','beck',48.1375,11.5769],['shop','dallmayr',48.13827,11.57725],['shop','servus',48.1365,11.5730],['shop','seidl',48.1381,11.5803],['shop','fcbshop',48.1373,11.5796],
 ['eat','Café Rischart',48.1370,11.5748,'市庁舎を正面に見る上の階の窓側が狙い目です。予約はできないので、11時の仕掛け時計の後は混みます。'],
 ['eat','Hofbräuhaus',48.13777,11.58016,'にぎやかな1階は相席が普通です。空いた席に「Ist hier noch frei?」と聞いて座ります。'],
 ['see','オデオン広場','Odeonsplatz',48.1417,11.5772,'黄色いテアティーナ教会と、ライオン像のある将軍堂が並びます。教会の中は真っ白です。'],
 ['shot','garten',48.1505,11.5905]]},
market:{n:'市場',day:'munich',lead:'ヴィクトアーリエン市場は肉、チーズ、はちみつ、花の店が並ぶ食の市場です。冬の平日は、10〜17時ならほとんどの店が開いています。日曜は休みです。',f:[],p:[
 ['shot','markt',48.13528,11.5762],
 ['shop2','Honighäus’l','はちみつの専門店',48.1351,11.5767,'市場のビアガーデンの向かい。はちみつ酒の味見もできます。ミュンヘン産の小瓶はお土産向きです。','月〜金 9〜18時、土 9〜17時','https://www.honighaeusel.de/'],
 ['shop2','Caseus','チーズとハムの店',48.1354,11.5764,'メイポール（青と白の柱）の近く。山のチーズを少しずつ切ってもらえます。日本へは個人で食べる分だけ持ち帰れます。','火〜土。火水 9時〜17時30分、木 8時〜、金 8時〜18時30分、土 7時〜','https://www.caseusfeinkost.de/kontakt'],
 ['shop2','Gewürzerei','香辛料と岩塩の店',48.1349,11.5760,'区画VI、5番の店。ハーブ入りの塩や、肉料理用の香辛料があります。軽くて配りやすい品です。','','https://stadt.muenchen.de/service/info/gewurzerei-auf-dem-viktualienmarkt/10306485'],
 ['shop2','Confiserie Obermeier','お菓子の店',48.1348,11.5764,'市場の区画図に載る菓子店です。量り売りの店では、指さしで「Das hier, bitte」と伝えれば買えます。','','https://maerkte-muenchen.de/'],
 ['eat2','Münchner Suppenküche','スープの店',48.13477,11.57627,'温かいスープと煮込みを、その場で食べられます。寒い日の昼食に向いています。','月〜土 10〜18時','https://muenchner-suppenkueche.de/restaurant-viktualienmarkt/'],
 ['eat2','Karnoll’s Back- und Kaffeestand','パンとコーヒーの屋台',48.1356,11.5760,'市場で一番早く開く店として知られます。プレッツェルとコーヒーの朝食に。','朝5時30分から','https://www.viktualienmarkt-muenchen.de/faq'],
 ['shop','kustermann',48.1354,11.5751],
 ['see','聖ペーター教会の塔','Alter Peter',48.13645,11.57593,'市場から見える塔です。306段を上ると、市庁舎とフラウエン教会が正面に並びます。大人5€、平日は18時30分まで。']]},
castle:{n:'お城と湖',day:'neuschwanstein',lead:'ホーエンシュヴァンガウの村から、坂の上の城、橋、湖を歩いて回ります。',f:[['lake',[[47.5533,10.7345],[47.5527,10.7290],[47.5500,10.7225],[47.5468,10.7185],[47.5447,10.7215],[47.5465,10.7300],[47.5500,10.7365]],'アルプ湖',47.5492,10.7270]],p:[
 ['see','チケットセンター','Ticketcenter',47.5569,10.7402,'坂を上る前の拠点です。トイレ、食堂、バス停が近くにあります。'],
 ['see','ノイシュヴァンシュタイン城','Schloss Neuschwanstein',47.55758,10.74970,'中は撮影禁止です。ツアーの出口近くの窓から、アルプ湖と黄色い城を見下ろせます。'],
 ['shot','marienbruecke',47.55493,10.7496],['shot','alpsee',47.5566,10.7478],
 ['see','ホーエンシュヴァンガウ城','Schloss Hohenschwangau',47.55565,10.73670,'王が子ども時代を過ごした黄色い城です。湖の岸から見上げると、水面に近く見えます。'],
 ['see','アルプ湖の岸','Alpsee',47.5528,10.7352,'岸を時計回りに10分ほど歩くと、左に黄色い城、右に白い城が一緒に見えます。凍った日は道だけを歩きます。'],
 ['see','バイエルン王家博物館','Museum der bayerischen Könige',47.55355,10.73623,'湖のすぐ前にある暖かい休憩場所です。毎日9〜17時、入場は16時30分まで。'],
 ['shop','castle',47.5578,10.7492],['eat','Dorfwirt',47.5560,10.7388,'城へ上る前の昼食に。裏手に、画面で注文できる持ち帰りの窓口もあります。'],
 ['shot','coloman',47.5804,10.75089]]},
fuessen:{n:'フュッセン',day:'neuschwanstein',lead:'駅から10分で回れる小さな旧市街です。2月19日は日没が17時40分ごろなので、城から16時台に戻ると明るいうちに歩けます。',f:[['river',[[47.5596,10.6925],[47.5618,10.6948],[47.5640,10.6985],[47.5653,10.7010],[47.5665,10.7045],[47.5700,10.7080]],'レヒ川',47.5652,10.7035]],p:[
 ['see','フュッセン駅','Bahnhof',47.57026,10.69782,'バスも列車もここから。旧市街へは南へ歩きます。'],
 ['shop2','Reichenstraße','ライヒェン通り',47.5683,10.7000,'絵が描かれた家と、小さな店やカフェが並ぶ歩行者通りです。通りの先に高城が見えます。','','https://www.fuessen.de/kultur/altstadt'],
 ['shop','galeria',47.5677,10.6998],['shop','crafts',47.5685,10.7001],
 ['eat2','Markthalle','市場の建物',47.5681,10.7009,'シュランネン広場にある屋内の市場です。食品の店と小さなバーがあります。','月〜木 9時30分〜19時、金 22時まで、土 16時まで。店ごとに違います','https://markthalle-fuessen.de/'],
 ['shot','fuessen',47.5669,10.6985],
 ['see','聖マング修道院','Kloster St. Mang',47.56635,10.69893,'高城のすぐ下にある、バロック様式の大きな修道院です。教会の前から川へ下りられます。'],
 ['shot','lechfall',47.56202,10.69486]]},
mountain:{n:'山とアイプ湖',day:'zugspitze',lead:'上りは登山鉄道、下りはロープウェイ。山頂、雪の高原、湖の3か所で景色がまったく変わります。',f:[['lake',[[47.4562,10.9880],[47.4592,10.9862],[47.4612,10.9790],[47.4600,10.9690],[47.4560,10.9620],[47.4538,10.9660],[47.4542,10.9780]],'アイプ湖',47.4578,10.9740],['line',[[47.4562,10.9905],[47.4212,10.9863]],'ロープウェイ',47.4390,10.9885]],p:[
 ['shot','gipfelkreuz',47.4211,10.9848],
 ['see','金色の頂上の十字架','Gipfelkreuz',47.4213,10.9880,'展望台から数十m先の岩の上に立ちます。冬に近づくのは危険なので、展望台から望遠で撮りましょう。'],
 ['see','雪の高原','Zugspitzplatt',47.4125,10.9800,'登山鉄道の終点です。スキーをしない人も雪の上に出られます。雪が明るすぎるときは、画面を押して明るさを上げると白く写ります。'],
 ['see','登山鉄道のアイプ湖駅','Bahnhof Eibsee',47.4555,10.9935,'湖まで約300mです。ガルミッシュへ戻る列車もここから出ます。'],
 ['shot','eibsee',47.4558,10.9880],
 ['see','ウンター湖の橋','Untersee-Brücke',47.4597,10.9868,'アイプ湖と小さな湖をつなぐ橋です。湖の向こうにツークシュピッツェが立ちます。道が凍っていなければ、岸を反時計回りに歩いて行けます。'],
 ['eat2','Eibsee Pavillon','湖のほとりの食堂',47.4566,10.9875,'ガラス張りの食堂です。冬の営業時間は公式に出ていないため、行く前に確認してください。','','https://www.eibsee.de/de/eibsee-pavillon']]},
salzburg:{n:'ザルツブルク',day:'salzburg',lead:'駅からミラベル庭園、歩行者用の橋、旧市街、城塞の順に歩くと、戻らずに回れます。',f:[['river',[[47.8085,13.0345],[47.8060,13.0372],[47.8035,13.0402],[47.8019,13.0426],[47.8004,13.0455],[47.7988,13.0495],[47.7965,13.0540]],'ザルツァッハ川',47.8068,13.0350]],p:[
 ['shot','mirabell',47.8050,13.0418],['shot','makartsteg',47.80194,13.04222],['shot','getreidegasse',47.8001,13.0428],
 ['see','モーツァルトの生家','Mozarts Geburtshaus',47.8000,13.04355,'黄色い壁に金の文字が目印です。撮るなら、通りの反対側の壁に背中をつけると全体が入ります。'],
 ['shop','fuerst',47.8002,13.0408],['shop','sporer',47.8003,13.0414],['shop','kirchtag',47.8002,13.0424],['shop','schatz',47.8000,13.0444],['shop','salz',47.7991,13.0428],['shop','gruen',47.7994,13.0434],['shop','xmas',47.7995,13.0467],
 ['eat','Café Tomaselli',47.7993,13.0459,'ケーキはお盆で運ばれてくるので、見て選べます。メニューが読めなくても困りません。'],
 ['see','カピテル広場','Kapitelplatz',47.79722,13.04694,'金色の大きな球の上に男の人が立つ作品と、その後ろの城塞を一緒に撮れます。'],
 ['eat','Stiftsbäckerei St. Peter',47.7971,13.0458,'城塞の坂の手前です。焼きたての丸いパンを、帰りの列車用に。日曜と月曜は休みです。'],
 ['see','ホーエンザルツブルク城塞','Festung Hohensalzburg',47.79497,13.04726,'3月14日まではケーブルカーが休みです。坂を20〜30分歩きます。'],
 ['shot','moenchsberg',47.8006,13.0388]]}
};
/* 撮影場所。to は狙う方向（緯度、経度）、c は構図の目印 */
const SHOTS={
rathaus:{n:'塔の上から市庁舎',at:'聖ペーター教会の塔',a:'munich',to:[48.1379,11.5757],how:'306段を上り、北側の網のすき間から撮ります。右に市庁舎の塔、左にフラウエン教会の2つの塔を入れます。人の少ない朝9時台が楽です。',tip:'大人5€。11〜3月の平日は18時30分まで（最終入場18時）',c:[[65,30,'市庁舎の塔を右の線に'],[13,24,'丸い塔2つを左端に']],u:'https://alterpeter.de/turmbesteigung-alter-peter'},
marienplatz:{n:'仕掛け時計の人形',at:'マリエン広場の南側',a:'munich',to:[48.1376,11.5757],how:'11時と12時に動きます。10分前に、時計から離れた広場の南側へ。真下では人形が見えません。望遠を3倍以上にし、動画も一緒に撮ります。',tip:'動くのは約12分。前半は馬上試合、後半は踊る職人です',c:[[50,38,'上の段の馬と騎士'],[50,92,'下の段の踊り手']],u:'https://www.muenchen.de/en/sights/munich-glockenspiel'},
garten:{n:'雪の丘のあずまや',at:'英国庭園、モノプテロスの下の草原',a:'munich',to:null,how:'丘から離れ、雪の草原を画面の下半分に入れます。歩く人を小さく入れると、広さが伝わります。その後、丘に上ると旧市街の塔が並んで見えます。',tip:'雪がない年もあります。日没は17時30分ごろです',c:[[67,28,'あずまやを右上に'],[55,78,'人は小さく']],u:'https://www.munich.travel/en'},
markt:{n:'チーズ屋の手書きの札',at:'ヴィクトアーリエン市場',a:'market',to:null,how:'並んだ品に近づき、斜め上から撮ります。青と白のひし形の布を少し入れると、バイエルンらしくなります。人や店を撮るときは「Darf ich ein Foto machen?」と聞きましょう。',tip:'朝の10時ごろは品がそろい、人も少なめです',c:[[50,42,'手書きの札を中央に'],[45,93,'青と白の布']],u:'https://www.muenchen.de/sehenswuerdigkeiten/top-sehenswuerdigkeiten/viktualienmarkt'},
marienbruecke:{n:'橋から見る白鳥の城',at:'マリエン橋の中ほど',a:'castle',to:[47.55758,10.7497],how:'橋は城の南にあるので、昼は城に正面から日が当たります。城を中央より少し左に置き、右に平野を残します。手すりの外へスマートフォンを出さないでください。',tip:'冬は凍結でよく閉まります。閉まっていたら、次の「湖と黄色い城」へ',c:[[25,18,'一番高い塔を左の線に'],[72,40,'四角い塔']],u:'https://www.hohenschwangau.de/en'},
alpsee:{n:'湖と黄色い城',at:'白鳥の城の手前にある展望所',a:'castle',to:[47.5530,10.7330],how:'城へ上る道の終わりから、西の谷を見下ろします。左に湖、中央に黄色い城、奥に雪山が入ります。橋が閉まっている日も撮れます。',tip:'この写真は2月の正午ごろ。湖は凍っていました',c:[[10,50,'湖は左に'],[52,54,'黄色い城を中央に']],u:'https://www.hohenschwangau.de/en'},
coloman:{n:'雪原の白い教会',at:'シュヴァンガウの聖コロマン教会、東側の雪原',a:'castle',to:[47.5789,10.7488],how:'教会の全体と、右奥の雪山を一緒に入れます。空を広く残すと静かな写真になります。',tip:'城のふもとから直線で約2.7km、歩くと40分前後。時間に余裕がある日だけにしましょう',c:[[41,24,'塔の先'],[85,68,'雪山は右奥に']],u:'https://www.schwangau.de/'},
fuessen:{n:'だまし絵の中庭',at:'高城（Hohes Schloss）の中庭',a:'fuessen',to:null,how:'出窓や飾りは、多くが壁に描かれた絵です。まず中庭の全体を撮り、次に近づいて「絵の窓」と「本物の窓」を1枚に入れます。',tip:'中庭を見るだけなら無料。城の中は冬、金〜日の10〜12時30分だけです',c:[[28,64,'描かれた窓の列'],[78,55,'本物の窓と並べる']],u:'https://www.fuessen.de/kultur/altstadt'},
lechfall:{n:'5段の滝',at:'レヒ川にかかるMaxstegの上',a:'fuessen',to:[47.5612,10.6943],how:'橋の中央から上流に向けて撮ります。両岸の雪を左右に入れると、水の青緑が引き立ちます。',tip:'旧市街から歩いて15〜20分。階段や道が凍ることがあります',c:[[50,60,'滝の段を水平に'],[10,36,'岸の小屋']],u:'https://www.fuessen.de/winter/aktiver-winter/winterwandern/lechfall-runde.html'},
gipfelkreuz:{n:'雲の海と国境の十字',at:'山頂、オーストリア側の展望台',a:'mountain',to:null,how:'手すりの前の飾りの十字を手前に、雲と青空を奥に入れます。山頂には国境があり、ドイツ側とチロル側を歩いて渡れます。',tip:'スマートフォンは寒さで急に電池が減ります。使わないときは内ポケットへ',c:[[52,18,'ワシの紋章'],[20,86,'雲の海を下に']],u:'https://zugspitze.de/'},
eibsee:{n:'湖に映る雪山',at:'アイプ湖の南東の岸',a:'mountain',to:[47.4680,10.9850],how:'水面に近い低い位置で構え、山と水面の境目を真ん中に置きます。午後の低い日が、北側の山を金色に照らします。',tip:'風のない日だけ映ります。凍っていたら、氷の模様を手前に入れます',c:[[75,38,'日の当たる山'],[75,62,'水に映る山']],u:'https://www.eibsee.de/de/der-eibsee'},
mirabell:{n:'庭園の石像',at:'ミラベル庭園',a:'salzburg',to:[47.79497,13.04726],how:'石像を手前に大きく、宮殿を奥に入れます。反対を向くと、庭の軸の先に城塞が立ちます。北の端の階段の上からが定番です。',tip:'2月は花がありません。空と城塞を広く入れましょう',c:[[78,45,'石像を右の線に'],[35,48,'宮殿は水平に']],u:'https://www.salzburg.info/en'},
makartsteg:{n:'川と城塞の全景',at:'歩行者用の橋 Marko-Feingold-Steg（旧Makartsteg）',a:'salzburg',to:[47.79497,13.04726],how:'橋の中央から上流を見ます。川、旧市街、城塞が3段に重なります。晴れた昼は逆光なので、午後遅くか、日没後20分の青い空の時間が向いています。',tip:'無料で、いつでも渡れます',c:[[54,20,'城塞を上に'],[45,82,'川を下3分の1に']],u:'https://www.salzburg.info/en'},
moenchsberg:{n:'屋根の海を見下ろす',at:'メンヒスベルクの展望台、現代美術館の前',a:'salzburg',to:[47.7985,13.0470],how:'岩山の中のエレベーターで上がります。右に城塞、左に川、手前に旧市街の屋根が入ります。',tip:'エレベーターは月 8〜19時、火〜日 8〜21時。城塞へ歩いて上るのが不安な日の代わりにもなります',c:[[88,38,'城塞を右端に'],[28,62,'川は左から']],u:'https://www.salzburg.info/de/reiseinfos/anreise-verkehr/moenchsberg-aufzug'},
getreidegasse:{n:'鉄の看板が並ぶ通り',at:'ゲトライデ通り、西側から',a:'salzburg',to:null,how:'スマートフォンを縦にし、下から見上げて撮ります。看板を手前に大きく、通りを奥へ。',tip:'店が開く10時より前は、人が少なめです',c:[[62,38,'看板を右の線に'],[45,88,'通りの奥へ人の列']],u:'https://www.salzburg.info/en'}
};
/* 現地ガイド。p は [見るもの, 説明, 分]、h は写真の目印 [横%, 縦%, 名前, 説明]、q は [問い, 選択肢, 正解, 答え] */
const GUIDE={
marienplatz:{n:'マリエン広場',de:'Marienplatz',day:'munich',la:48.13722,lo:11.57528,img:'rathaus',wc:'marienplatz',shot:'marienplatz',next:'frauenkirche',
 p:[['金色のマリア像の柱','1638年に、街が戦争を生きのびた感謝として建てられました。バイエルンの道のりは、今もこの柱を起点に測ります。',3],['柱の足元で戦う4人の子ども','相手の動物に意味があります。ライオンは戦争、ドラゴンは空腹、バジリスクはペスト、ヘビは異端です。4つとも見つけてください。',4],['市庁舎の角をはう竜','広場に向かって左の角、Weinstraße側です。ペストを運んだとされる竜が、壁をよじ登っています。',4],['仕掛け時計','11時と12時に、約12分動きます。上の段は1568年の結婚式の騎馬試合、下の段は樽職人の踊りです。最後に金の鶏が鳴きます。',15],['魚の噴水','昔ここにあった魚市場の名残です。灰の水曜日に空の財布を洗うと、1年お金に困らないという習わしがあります。',3]],
 h:[[13,24,'フラウエン教会','丸い屋根の2つの塔。街のどこからでも目印になります。'],[65,9,'塔の先のミュンヒナー・キンドル','街の紋章の子どもの像です。彫刻家の9歳の息子がモデルでした。'],[83,36,'テアティーナ教会','黄色い教会。中は真っ白です。'],[50,90,'マリエン広場','今いる場所です。写真は聖ペーター教会の塔から撮られました。']],
 q:['柱の足元のライオンは、何を表しているでしょう。',['王様','戦争','冬'],1,'戦争です。子どもの姿の像が、4つの災いと戦っています。'],care:'人が集まる時計の前は、スリに注意。かばんは体の前に。',alt:'寒いときは、広場に面したカフェ・リシャルトの上の階から時計と市庁舎を眺められます。'},
frauenkirche:{n:'フラウエン教会',de:'Frauenkirche',day:'munich',la:48.13861,lo:11.57389,img:'frauenkirche',wc:'marienplatz',next:'market',
 p:[['入口の床の「悪魔の足跡」','入ってすぐの床に、黒い足跡があります。自分の足を合わせて立ってみてください。',3],['その場から正面を見る','並んだ白い柱に隠れて、横の窓がひとつも見えません。1歩進むと、窓が現れます。',3],['光る柱','窓は見えないのに、柱は色のついた光を受けて明るく見えます。晴れた日によくわかります。',4]],
 q:['伝説の悪魔は、何が見えなくて喜んだのでしょう。',['十字架','窓','出口'],1,'窓です。「窓のない教会だ」と笑って床を踏んだ後、だまされたと気づいて怒ったと伝わります。'],care:'礼拝中は見学できません。帽子をとり、小さな声で。',alt:'礼拝中なら、外で2つの塔を見上げてから、10分ほど後に戻りましょう。'},
market:{n:'ヴィクトアーリエン市場',de:'Viktualienmarkt',day:'munich',la:48.13528,lo:11.57611,img:'markt',wc:'altstadt',shot:'markt',next:'garten',
 p:[['青と白の柱（Maibaum）','市場の真ん中に立つ高い柱です。待ち合わせの目印にしましょう。',2],['はちみつの店 Honighäus’l','ビアガーデンの向かい。味見をして選べます。小瓶はお土産に。',10],['チーズの店 Caseus','青と白の柱の近く。「100グラム、bitte」と指させば、その分だけ切ってもらえます。月曜は休みです。',8],['スープの店で温まる','Münchner Suppenkücheは10〜18時。立ったまま、または相席で食べます。',25]],
 h:[[50,42,'手書きの札','チーズの名前と、100グラムの値段です。'],[45,93,'青と白のひし形','バイエルンの旗の模様です。'],[85,72,'切り分けた塊','指さしで「Das hier, bitte」と言えば伝わります。']],
 q:['市場で一番早い店は、朝の何時に開くでしょう。',['5時30分','8時','10時'],0,'5時30分です。Karnollというパンとコーヒーの屋台が、市場で最初に開きます。'],care:'店ごとに休みが違います。冬の平日は、10〜17時が確実です。日曜は休み。',alt:'雨や雪が強いときは、すぐ横の台所用品の店クスターマンが暖かい避難場所になります。'},
garten:{n:'英国庭園',de:'Englischer Garten',day:'munich',la:48.1499,lo:11.5911,img:'garten',wc:'altstadt',shot:'garten',next:'marienplatz',
 p:[['丘の上のあずまや','坂を上ると、旧市街の塔が並んで見えます。夕方は塔が影絵になります。',15],['川で波に乗る人','公園の南の端、Prinzregentenstraßeの橋です。真冬でも、町の中の川でサーフィンをする人がいます。橋の上から無料で見られます。',15],['雪の草原','雪の日は、そりで遊ぶ家族が集まります。広さは歩くとわかります。',10]],
 h:[[67,28,'モノプテロス','ギリシャの神殿をまねた、丸いあずまやです。'],[55,78,'そりで遊ぶ人','雪が積もると、この斜面がそり遊びの場所になります。']],
 q:['この公園で、冬も見られる意外なスポーツは。',['サーフィン','カヌー','相撲'],0,'サーフィンです。事故の後しばらく禁止でしたが、2026年5月から、慣れた人だけが再び乗れるようになりました。'],care:'2月の日没は17時30分ごろ。暗くなると足元が見えにくいので、その前に出ます。',alt:'寒すぎるときは、丘だけ見て、U3でBMW Weltへ。室内で無料です。'},
nymphenburg:{n:'ニンフェンブルク宮殿',de:'Schloss Nymphenburg',day:'fcb',la:48.1583,lo:11.5036,img:'nymphenburg',wc:'marienplatz',next:'marienplatz',
 p:[['石の広間（Steinerner Saal）','最初に入る、3階分の高さの大広間です。1758年に完成した姿がそのまま残ります。天井の神々と、花の女神をたたえる妖精を探してください。',10],['美人画の部屋','王が描かせた36枚の肖像画です。貴族だけでなく、靴屋の娘も並んでいます。',10],['ルートヴィヒ2世が生まれた部屋','緑の絹の部屋です。白鳥の城を建てた王は、1845年8月25日にここで生まれました。机の上に、子どものころの兄弟の像があります。',5],['正面の池と長い宮殿','端から端まで600m以上あります。写真は、池の手前まで下がると全体が入ります。',10]],
 q:['美人画に選ばれたのは、どんな人でしょう。',['王女だけ','身分を問わず美しい人','女優だけ'],1,'身分を問いませんでした。靴職人の娘ヘレーネ・ゼードルマイアの絵が特に有名です。'],care:'冬は10時〜16時。庭園の小さな館は、冬は閉まっています。',alt:'試合の日で時間がないときは、石の広間と生まれた部屋だけ見て、11時30分に出ましょう。'},
mirabell:{n:'ミラベル庭園',de:'Mirabellgarten',day:'salzburg',la:47.8052,lo:13.0418,img:'mirabell',wc:'salzburg',shot:'mirabell',next:'mozart',
 p:[['翼のある馬の噴水','1661年に作られたペガサスの像です。宮殿のすぐ横にあります。',3],['「ドレミの歌」の階段','噴水の横から上がる階段です。映画「サウンド・オブ・ミュージック」で、家族が歌いながら上った場所です。',5],['階段の上から城塞を見る','庭の軸の先に、大聖堂と城塞が重なって見えます。ここが一番の写真の場所です。',5],['温室（Orangerie）','毎日9〜16時に開いています。凍えたら、ここで少し休めます。',10]],
 h:[[78,45,'石像','ギリシャ神話の人物の像が、庭のあちこちに立っています。'],[35,48,'ミラベル宮殿','今は市の役所と、結婚式の会場に使われています。'],[25,72,'花壇','2月は花がなく、土と芝生だけの日もあります。']],
 q:['翼のある馬は、もともと何のために作られたでしょう。',['馬の水飲み場','王の墓','時計台'],0,'馬の水場の飾りでした。大聖堂の近くの広場から、何度か移されてここに来ました。'],care:'こびとの庭と生け垣の劇場は、冬の間は閉まっています。',alt:'雨や雪なら、温室に寄ってから旧市街へ。歩いて10分ほどです。'},
mozart:{n:'モーツァルトの生家とゲトライデ通り',de:'Mozarts Geburtshaus & Getreidegasse',day:'salzburg',la:47.8,lo:13.04355,img:'getreidegasse',wc:'salzburg',shot:'getreidegasse',next:'dom',
 p:[['子ども用の小さなバイオリン','モーツァルトが幼いころに弾いた本物です。大きさを自分の腕と比べてみてください。',10],['妻の手書きの札がついた鍵盤楽器','中に、妻コンスタンツェの字で「この上で『魔笛』を作った」と書いた紙が残っています。',10],['一家が26年暮らした部屋','1747年から1773年まで、家族はこの階で暮らしました。床や窓の大きさから、暮らしがわかります。',15],['鉄の看板','外に出たら上を見ましょう。絵だけで何の店かわかるように作られています。何の店か当てながら歩いてみてください。',10],['建物をくぐる抜け道','通りの家の中を抜ける通路（Durchhaus）があります。奥に静かな中庭と店が隠れています。',10]],
 h:[[62,38,'鉄の看板','金の輪や鍵の形で、店の種類を伝えます。'],[45,60,'通りの奥','丘の岩壁が見えます。その上が現代美術館の展望台です。']],
 q:['モーツァルト一家は、この家に何年住んだでしょう。',['6年','26年','60年'],1,'26年です。モーツァルトは17歳までここで暮らしました。'],care:'最後の入場は17時。階段が狭いので、大きな荷物は駅のロッカーへ。',alt:'混んでいたら、先に通りと抜け道を歩き、昼食の後に入ると落ち着いて見られます。'},
dom:{n:'大聖堂と旧市街',de:'Salzburger Dom',day:'salzburg',la:47.79787,lo:13.04664,img:'moenchsberg',wc:'salzburg',shot:'makartsteg',next:'festung',
 p:[['モーツァルトが洗礼を受けた器','入って左の、ライオンが支える青銅の洗礼盤です。器は1311年、ライオンは1200年ごろのものです。',5],['3つの扉','正面の扉は、左から信仰、愛、希望を表します。真ん中の「愛」だけ、少し大きく作られています。',3],['丸天井を見上げる','1944年の爆撃で壊れ、1959年に直されました。日曜と祝日以外は、12時から約30分のオルガン演奏もあるとの案内です。当日の予定は入口で見てください。',5],['カピテル広場の金の球','大きな球の上に男の人が立つ作品です。後ろの城塞と一緒に撮れます。',5]],
 h:[[91,38,'城塞','これから歩いて上る場所です。'],[70,47,'大聖堂のあたり','緑の丸い屋根が集まっています。'],[26,60,'ザルツァッハ川','「塩の川」という意味。昔はこの川で塩を運びました。'],[30,40,'カプツィーナーの丘','反対側から旧市街を見下ろせる丘です。']],
 q:['ここで洗礼を受けたのは、モーツァルトと、もう1人は。',['ベートーヴェン','「きよしこの夜」の作詞者','シーシー皇后'],1,'ヨーゼフ・モールです。「きよしこの夜」の詞を書いた人です。'],care:'見学は大人7€。1〜2月は月〜土が9〜17時、日曜と祝日は13〜17時です。',alt:'城塞の坂が凍っていたら、ここからメンヒスベルクのエレベーターへ変えましょう。眺めは同じくらい良いです。'},
festung:{n:'ホーエンザルツブルク城塞',de:'Festung Hohensalzburg',day:'salzburg',la:47.79497,lo:13.04726,img:'makartsteg',wc:'salzburg',shot:'makartsteg',next:'mozart',
 p:[['見張りの塔の屋上','「Panorama-Tour」の途中で上がれます。街、川、アルプスが360度見えます。先にここへ。',20],['金色の「領主の間」','4階（ドイツ式の3階）です。1501年ごろの内装がそのまま残ります。青い天井に金の玉が並びます。',20],['陶器の大きな暖炉','同じ部屋の隅にあります。小さな人や花の飾りを、近くで見てください。',5],['ザルツブルクの牡牛','500年前の自動オルガンです。牛がほえるような音で、街に時を知らせました。',5]],
 h:[[54,20,'城塞','1077年に築かれました。今日いる場所を、川の対岸から見たところです。'],[34,33,'大聖堂の塔','緑の丸い屋根が2つ並びます。'],[83,26,'フランチスカーナー教会','とがった塔が目印です。'],[13,34,'市庁舎の時計塔','ゲトライデ通りの入口にあります。']],
 q:['「領主の間」の青い天井と金の玉は、何を表すでしょう。',['海と魚','夜空と星','雪と太陽'],1,'夜空です。1つ1つの玉が星になっています。'],care:'12€の券では「領主の間」に入れません。見たいときは14.50€の全部入りの券を。ケーブルカーは3月14日まで運休です。',alt:'坂が凍っていたら無理をせず、メンヒスベルクのエレベーターで展望台へ。月曜は19時、ほかの日は21時まで動きます。'},
castle:{n:'ノイシュヴァンシュタイン城',de:'Schloss Neuschwanstein',day:'neuschwanstein',la:47.55758,lo:10.7497,img:'marienbruecke',wc:'castle',shot:'marienbruecke',next:'fuessen',
 p:[['王座の間','ツアーの最初の大きな部屋です。床の動物と植物のモザイクは「地」、丸天井の星は「天」。高さ4mの金の冠の形の灯りも見てください。',6],['王の寝室','木の彫刻だらけの寝台です。上の部分は、教会の塔が並んでいるように見えます。',4],['部屋と部屋の間の洞窟','居間の隣に、作り物の鍾乳洞があります。昔は色つきの電灯と滝がありました。',3],['歌人の広間','最上階の一番大きな部屋です。王のお気に入りでしたが、生きている間に歌の会は開かれませんでした。天井の星座の絵を探しましょう。',6],['台所','ツアーの後に、1階で自由に見られます。当時の新しい設備が残っています。出口へ急ぐと見落とします。',8]],
 h:[[25,18,'一番高い塔','階段の塔です。中には入れません。'],[28,48,'王の部屋がある建物','上の2つの階が、ツアーで歩く部屋です。'],[94,62,'赤い門の建物','入口です。王は工事の間、ここに泊まりました。']],
 q:['「王座の間」に、ないものは何でしょう。',['灯り','王座','柱'],1,'王座です。作る前に王が亡くなり、置かれないままになりました。'],care:'中は撮影禁止です。ツアーの時刻に遅れると入れません。30分前には中庭へ。',alt:'橋が閉まっていたら、城の手前の展望所から湖と黄色い城を撮りましょう。城の正面は、門の前からも撮れます。'},
fuessen:{n:'フュッセン旧市街',de:'Füssen Altstadt',day:'neuschwanstein',la:47.56716,lo:10.69815,img:'fuessen',wc:'castle',shot:'fuessen',next:'castle',
 p:[['中庭のだまし絵','出窓、角の石、窓の飾り。どれが本物でどれが絵か、近づいて確かめてください。',10],['ライヒェン通りの絵の家','家の壁に絵が描かれた、町の中心の通りです。通りの先に城が見えます。',15],['レヒ川の橋','青緑の川です。聖マング修道院の下から、橋を渡って振り返ると旧市街の全体が見えます。',15]],
 h:[[16,50,'角の石積み','立体に見えますが、壁に描かれた絵です。'],[28,64,'出窓の列','ここもほとんどが絵です。影まで描かれています。'],[78,55,'本物の窓','ガラスが光っているのが本物です。']],
 q:['この城の飾りは、何でできているでしょう。',['大理石','木の彫刻','壁に描いた絵'],2,'絵です。本物の石や木を使うより安く、立派に見せられました。'],care:'帰りの列車は毎時20分ごろ。駅まで10分みておきましょう。',alt:'日が暮れていたら、中庭はやめて、灯りのついたライヒェン通りだけ歩きましょう。'},
gipfel:{n:'ツークシュピッツェ山頂',de:'Zugspitze Gipfel',day:'zugspitze',la:47.4212,lo:10.9855,img:'gipfelkreuz',wc:'zugspitze',shot:'gipfelkreuz',next:'eibsee',
 p:[['4つの国の山を見る','晴れた日は、ドイツ、オーストリア、イタリア、スイスの山が400ほど見えます。',15],['金色の十字架','展望台のすぐ先、岩の上です。高さ4.88m。冬は近づかず、展望台から撮ります。',5],['国境を歩いて渡る','展望台がそのままオーストリア側へ続きます。案内板の前で、片足ずつ別の国に立てます。',10],['雪の高原の教会とそり','1つ下の高原に、ドイツで一番高い所にある教会と、そりの斜面があります。今季から、上りの動く歩道が無料で使えます。',40],['下りのロープウェイの柱','アイプ湖へ下る途中、柱は1本だけです。高さ127mで、この種類では世界一です。通りすぎると、揺れます。',10]],
 h:[[52,18,'ワシの紋章','チロルの紋章です。ここはもうオーストリア側です。'],[20,86,'雲の海','雲が低い日は、足元が一面の雲になります。'],[80,66,'手すり','金属は凍っていることがあります。手袋をしたままで。']],
 q:['山頂から見える国は、いくつでしょう。',['2つ','4つ','7つ'],1,'4つです。ドイツ、オーストリア、イタリア、スイスです。'],care:'頭痛や吐き気は高山病のしるしです。水を飲み、よくならなければ早めに下ります。走らないこと。',alt:'真っ白で何も見えなければ、山頂の展示室か食堂で30分待つと、急に晴れることがあります。'},
eibsee:{n:'アイプ湖',de:'Eibsee',day:'zugspitze',la:47.4558,lo:10.988,img:'eibsee',wc:'zugspitze',shot:'eibsee',next:'gipfel',
 p:[['水に映る山','風のない日だけ見られます。しゃがんで水面に近づくと、大きく映ります。',10],['振り返ってツークシュピッツェ','さっきまでいた山頂が、真上に見えます。ロープウェイの線と、1本だけの柱を目で追ってみてください。',5],['湖の小さな島','8つの島があります。岸を少し歩くごとに、見える数が変わります。',20]],
 h:[[75,38,'日の当たる山','午後の低い日が、北側の山を金色にします。'],[75,62,'水に映る山','本物より少し暗く映ります。'],[45,90,'浅い水','水が澄んでいるので、底の石まで見えます。']],
 q:['この湖の形は、何でできたでしょう。',['大きな山崩れ','火山','人が掘った'],0,'山崩れです。ツークシュピッツェから落ちた大量の岩が、くぼみの形を変えました。'],care:'凍っていても、氷の上には乗らないでください。人が乗っていても安全とは限りません。',alt:'道が凍っていたら、ロープウェイの駅の窓からも湖が見えます。'}
};
Object.entries({m2:'frauenkirche',m3:'marienplatz',m5:'market',m6:'garten',f1:'nymphenburg',g1:'nymphenburg',s4:'mirabell',s6:'mozart',s8:'dom',s9:'festung',n6:'castle',n12:'fuessen',z6:'gipfel',z9:'eibsee'}).forEach(([k,v])=>{(NEAR[k]=NEAR[k]||{}).guide=v});

/* 店ごとに買えるもの。[店, 品名, ドイツ語, 値段の下限, 値段の書き方, 種類, ひとこと]
   値段は2026年12月に、その店かメーカーの公式オンラインショップで確かめたもの。null は未確認 */
const BKIND={eat:'食べもの',care:'石けん、入浴剤',cute:'雑貨',table:'食器、台所',wear:'身につける'};
const BUY=[
['holz','ミュンヘンの街並みの朝食板','Frühstücksbrett',9.9,'9.90€','table','薄い木の板。パンをのせて使います。'],
['holz','桜の木の板','Kirschholz-Brett',14.9,'14.90€から','table','木目が1枚ずつ違います。'],
['holz','ダックスフントの形の板','Dackel-Brett',49.9,'49.90€','table','オークの一枚板。犬好きの人に。'],
['obacht','ヨーデルが鳴る箱','Jodelautomat',16.9,'16.90€','cute','ボタンを押すとヨーデルが鳴ります。'],
['roeckl','フェルトの羊毛の手袋','Walkhandschuhe',59.9,'59.90€','wear','軽くて暖かく、山の日にも使えます。'],
['roeckl','革の手袋','Lederhandschuhe',179,'179€ごろから','wear','店で手に合わせてもらえます。'],
['honig','はちみつの小瓶3本セット','3 Mini-Honige',11.9,'11.90€','eat','味の違う3種類。箱入りでそのまま渡せます。'],
['honig','森のはちみつ','Waldhonig',3.2,'3.20€から','eat','濃い色で、こくのある味。小瓶なら配れます。'],
['honig','はちみつのあめ','Honig-Guatl',2.7,'2.70€','eat','軽くて割れません。人数が多いときに。'],
['honig','はちみつのクリーム石けん','Honig Crem-Seife',12,'12.00€','care','家族への贈り物に向く、やさしい香りの石けんです。'],
['honig','みつろうのリップとハンドクリーム','Lippenbalsam & Handcreme',10.6,'10.60€（2点セット）','care','石けんも入った3点セットは14.30€。'],
['dm','ハンドクリーム（カミツレ）','Kamill Hand & Nagelcreme',1.65,'1.65€','care','ドイツの家庭の定番。缶入りもあります。'],
['dm','1回分の入浴剤','Balea Badesalz',.55,'0.55€','care','薄い袋で、10人分でも軽い品です。'],
['dm','クナイプの入浴剤 600g','Kneipp Badesalz',5.95,'5.95€','care','日本で見かけない香りを探しましょう。重いので1つだけに。'],
['dm','クナイプの泡の入浴剤 400ml','Kneipp Schaumbad',3.95,'3.95€','care','液体なので預け荷物へ。'],
['dallmayr','手作りチョコレートの箱','Pralinen „Bayerische Selektion“',27.5,'27.50€（200gの例）','eat','お酒の入っていない組み合わせも選べます。'],
['dallmayr','コーヒー「プロドモ」','Prodomo',null,'','eat','量り売りの売り場では、磁器のつぼから豆を出してくれます。'],
['seidl','フラウエン教会の塔のチョコ 9個','Münchner Kuppeln',26,'26.00€','eat','2つの丸い塔をまねた形。中はマシュマロとナッツのクリームです。お酒なし。'],
['seidl','青と白の箱のチョコ','Bayerische Pralinenmischung',25.8,'25.80€から（10個）','eat','ひし形模様の箱。「alkoholfrei」と書かれた箱はお酒なしです。'],
['servus','首を振るダックスフント（小）','Wackeldackel klein',19.9,'19.90€','cute','ミュンヘンで愛される犬の置物。大きいものは29.90€。'],
['servus','豆ジョッキ','Schnaps-Mini-Bierkrug',5.9,'5.90€','table','手のひらに乗る、取っ手つきの小さな器です。'],
['servus','ダックスフントのマグカップ','Henkeltasse Dackel',12.9,'12.90€','table','民族衣装を着た犬の絵。夫婦で2つそろえられます。'],
['servus','プレッツェル柄のビールジョッキ','Bierkrug Breze 0,5 l',29.9,'29.90€','table','塩釉の陶器で500ml。250mlの小さい型は24.90€です。'],
['servus','赤い格子のテーブルクロス（小）','Biergarten-Tischdecke',16.9,'16.90€','table','布なので割れません。'],
['kustermann','きのこ用の小さなブラシ','Champignonbürste',5.95,'5.95€','table','ぶなの木の柄。レデッカーという専門工房の品です。'],
['kustermann','プレッツェルなどの抜き型','Ausstechformen',null,'','table','軽くて場所をとりません。品ぞろえは売り場で見てください。'],
['manufactum','野菜のブラシ','Gemüsebürste',7.9,'7.90€','table','毎日使える道具。長く使えます。'],
['manufactum','木の石けん皿','Seifenschale',9.9,'9.90€','care','はちみつの石けんと組み合わせると、よい贈り物になります。'],
['beck','ニンフェンブルクの磁器','Nymphenburg Porzellan',60,'60€から','table','宮廷窯の手作り。小さな飾りの値段で、動物の置物は240€以上です。免税の書類を頼みましょう。'],
['fcbshop','FCバイエルンのマフラー','FC Bayern Schal',25,'25€','wear','試合の日に巻いて行けます。'],
['bmwshop','BMWのミニカー 1:43','BMW Miniatur',89,'89€（アートカーの例）','cute','車が好きな人へ。種類で値段が大きく変わります。'],
['edeka','甘いマスタードのチューブ 100ml','Süßer Hausmachersenf',1.35,'1.35€（メーカー価格）','eat','白ソーセージの味を家で。預け荷物へ。'],
['fuerst','元祖モーツァルトクーゲル 9個入り','Original Salzburger Mozartkugeln',24.2,'24.20€','eat','箱なしなら10個で23.00€。もちは10〜12週間です。'],
['fuerst','巨大な玉の入れ物、13個入り','Riesenmozartkugel',33.7,'33.70€','eat','大きな玉の形の箱に、本物が13個入っています。'],
['fuerst','バッハのサイコロ 10個','Bach Würfel',27,'27.00€','eat','コーヒー、ナッツ、アーモンドの3層。お酒が入っています。'],
['schatz','シャッツのモーツァルトクーゲル','Schatz-Mozartkugeln',null,'','eat','ナッツの層が2色。フュルストと食べ比べてみてください。'],
['schatz','卵や木の実の焼き菓子','Busserl',null,'','eat','持ち帰り用の小さなクッキー。割れやすいので手荷物に。'],
['salz','アルプスの岩塩','Altausseer Bergkern',null,'','eat','オーストリアの山で掘った塩。「塩の城」という街の名にぴったりです。'],
['salz','塩入りのチョコレート','Salzschokolade',null,'','eat','甘くてしょっぱい板チョコです。'],
['kirchtag','手作りの長い傘','Stockschirm',null,'','wear','高価なので、値段と免税をレジで確認してから。'],
['kirchtag','革の手袋','Handschuhe',null,'','wear','旅の間もすぐ使えます。'],
['gruen','木のおもちゃ','Holzspielzeug',null,'','cute','孫や友人の子どもへ。'],
['castle','絹のスカーフ','Seidentuch',null,'','wear','軽くて割れず、かばんのすき間に入ります。'],
['castle','城の絵の磁器と傘','Porzellan & Stockschirm',null,'','table','磁器は手荷物へ、傘は預け荷物へ。'],
['fmarkt','アルゴイの山のチーズ','Allgäuer Bergkäse',null,'','eat','真空パックは「Vakuumiert, bitte」。預け荷物へ。']
];
/* 日ごとの買い物。k は旅程の日 */
const BUYDAY=[
['munich','軽くて日もちする物から',['honig','servus','kustermann'],'市場の店は夕方に閉まります。昼食の前後に回りましょう。'],
['salzburg','ここでしか買えない菓子と塩',['fuerst','schatz','salz'],'駅へ戻る前に買うと、重い荷物を持って歩かずに済みます。'],
['zugspitze','買い物は休む日',[],'店は少ない日です。山では両手を空けておきます。'],
['neuschwanstein','城の売店とフュッセンの旧市街',['castle','fmarkt','galeria'],'城の売店は、ツアーの途中で1回だけ通ります。'],
['fcb','チョコレートとまとめ買い',['seidl','dallmayr','dm'],'日もちの短いものは最後に。エリー・ザイドルは土曜の14時に閉まるので、昼までに寄ります。'],
['depart','買い忘れは駅と空港で',['edeka','rewe','ilm'],'日曜は街の店が閉まります。中央駅のEdekaと空港の店は開いています。']
];
/* 店の札で見るドイツ語 */
const SHOPW=[['Angebot','お買い得','Sonderangebot も同じ'],['pro 100 g','100グラムの値段','量り売りの札'],['Stück','1個','Stk. と略します'],['alkoholfrei','お酒なし','チョコの箱で確認'],['enthält Alkohol','お酒入り','子どもには注意'],['mindestens haltbar bis','この日まで','日もちの印'],['reduziert','値下げ','冬の売り場に多い札'],['Handgemacht','手作り','von Hand も同じ'],['Nüsse','木の実','アレルギーに注意'],['Ausverkauft','売り切れ','今日はありません']];
/* 旅の間に閉まっているもの、開くもの。[印, 名前, 期間, 代わり, 公式] */
const NOW=[
['ng','城塞のケーブルカー（ザルツブルク）','1月11日〜3月14日','坂を20〜30分歩いて上ります。博物館と部屋は開いています。','https://www.festung-hohensalzburg.at/de/ihr-besuch/oeffnungszeiten'],
['ng','BMW Weltの中の店','1月7日〜3月27日ごろ','車の展示は見られます。買い物は向かいの博物館の売店へ。','https://www.bmw-welt.com/en.html'],
['ng','ヘルブルン宮殿と水の仕掛け','3月24日まで冬休み','庭の散歩より、旧市街の大聖堂と博物館に時間を使いましょう。','https://www.salzburg.info/de/sehenswertes/top10/schloss-hellbrunn'],
['care','ザルツブルクの大聖堂の博物館（DomQuartier）','火曜は休み。絵画館は秋まで閉鎖','そのぶん料金が下がり、大人12€です。','https://www.domquartier.at/en/visit/ticket-prices-hours'],
['care','マリエン橋（白鳥の城）','雪や氷の日は閉鎖','当日の朝に公式サイトで確認します。城のツアーには影響しません。','https://www.hohenschwangau.de/en'],
['care','ミュンヘンの美術館','月曜は休み','宮殿のレジデンツは月曜も開いています。','https://www.pinakothek.de/de/besuch'],
['ok','山の上のそり遊び（ツークシュピッツェ）','雪があれば営業','この冬から、坂の上へ戻る動く歩道が無料で使えます。','https://zugspitze.de/de/Unsere-Bergwelten/Winter/Rodeln'],
['ok','強いビールの季節','2月12日〜3月20日','レーヴェンブロイケラーで木〜土の18時から。アウグスティーナー・ケラーは19日の17時から始まります。','https://www.munich.travel/en/topics/markets-festivals/munich-strong-beer-season'],
['care','宝石の見本市 INHORGENTA','2月19〜22日','ミュンヘンのホテルやレストランが混みやすい4日間です。夕食は早めに予約しましょう。','https://messe-muenchen.de/de/veranstaltungen/inhorgenta-munich/']
];
/* 予定が変わったとき、時間があいたとき。w は合う場面、x は休みの曜日（0が日曜） */
const PLB={cold:'寒い、雪が強い',two:'2時間あいた',eve:'夕方から',rest:'足を休めたい',free:'お金をかけずに'};
const ALT=[
{n:'レジデンツ（王の宮殿）',de:'Residenz München',c:'munich',w:['cold','two'],h:'毎日 10〜17時（最終入場16時）',p:'10€。宝物館も見るなら15€',t:'日本語の音声ガイドが無料です。バイエルンの王が暮らした部屋と、王冠や宝石の宝物館。雪の日に2時間を使うなら、ここが一番です。',s:['長さ66mの丸天井の広間','宝物館の王冠','金色の小さな劇場は月〜土の14時から（5€）'],u:'https://www.schloesser.bayern.de/deutsch/schloss/objekte/mu_res.htm'},
{n:'アザム教会',de:'Asamkirche',c:'munich',w:['cold','free','eve'],h:'毎日 9〜18時。金曜だけ13時から',p:'無料',t:'幅8mの小さな教会の中が、金と大理石の彫刻で埋まっています。15分で見られます。',s:['ねじれた柱と天井の絵','朝は入口の上の窓から光が入ります'],u:'https://www.muenchen.de/sehenswuerdigkeiten/kirchen-und-kloester/asamkirche'},
{n:'アルテ・ピナコテーク',de:'Alte Pinakothek',c:'munich',w:['cold','two','eve'],x:[1],h:'10〜18時。火曜と水曜は20時まで',p:'12€、日曜は4€（4月4日まで特別展の料金）',t:'デューラーの自画像や、ルーベンスの大きな絵がある美術館。火曜と水曜は夕方からでも間に合います。',s:['デューラーの自画像（1500年）','フランス絵画の特別展も同じ券で見られます'],u:'https://www.pinakothek.de/de/besuch'},
{n:'ドイツ博物館',de:'Deutsches Museum',c:'munich',w:['cold','two'],h:'毎日 9〜17時（最終入場16時30分）',p:'18€',t:'飛行機、船、楽器、時計など、技術の歴史を見る大きな博物館。全部は回れないので、2つか3つに絞ります。',s:['昔の飛行機の展示','楽器の部屋'],u:'https://www.deutsches-museum.de/en/museum-island/visit/opening-hours'},
{n:'強いビールの宴（レーヴェンブロイケラー）',de:'Starkbierfest im Löwenbräukeller',c:'munich',w:['eve'],x:[0,1,2,3],h:'木 18〜23時、金土 18時〜23時30分',p:'席の予約が必要。料金は公式で確認',t:'冬の終わりだけの濃いビールと、オクトーバーフェストの楽団。アルコールは7%を超えるので、小さいグラスから。',s:['ビールの名前は「Triumphator」','中央駅から地下鉄U1で1駅、Stiglmaierplatz'],u:'https://loewenbraeukeller.com/de/starkbierfest.html'},
{n:'ダルマイヤーの喫茶',de:'Café-Bistro Dallmayr',c:'munich',w:['rest','cold'],x:[0],h:'店は月〜土 9時30分から。喫茶の時間は公式で確認',p:'メニューで確認',t:'高級食料品店の上の階。買い物の途中で座って、コーヒーとケーキで休めます。',s:['1階の量り売りのコーヒー売り場'],u:'https://www.dallmayr.com/de/delikatessenhaus/cafe-bistro/'},
{n:'モーツァルトの住居',de:'Mozart-Wohnhaus',c:'salzburg',w:['cold','two'],h:'毎日 9時〜17時30分（最終入場17時）',p:'18€。生家との共通券は25€',t:'17歳から暮らした広い家。生家より部屋が大きく、混みにくい場所です。ミラベル庭園のすぐ南にあります。',s:['モーツァルト自身のピアノ','家族を描いた大きな絵'],u:'https://mozarteum.at/mozart-museen/mozart-wohnhaus'},
{n:'大司教の宮殿（DomQuartier）',de:'DomQuartier Salzburg',c:'salzburg',w:['cold','two'],x:[2],h:'10〜17時（最終入場16時）。火曜は休み',p:'12€。音声ガイド2€',t:'宮殿の大広間から、大聖堂のパイプオルガンの横まで、建物の中を歩いて回れます。雪の日に城塞の代わりにするならここです。',s:['豪華な大広間','オルガンの階から見下ろす大聖堂'],u:'https://www.domquartier.at/en/visit/ticket-prices-hours'},
{n:'シャッツの喫茶',de:'Schatz Konditorei',c:'salzburg',w:['rest'],x:[0,1],h:'火〜金 9〜18時、土 8〜17時',p:'メニューで確認',t:'通路の奥の小さな喫茶。丸い大理石の机で、ケーキを見て選べます。',s:['ラズベリーのスフレ','シャッツのクリームケーキ'],u:'https://www.salzburg.info/de/kulinarik-shopping/traditionsbetriebe/konditorei-schatz'},
{n:'ホーエンシュヴァンガウ城',de:'Schloss Hohenschwangau',c:'neuschwanstein',w:['cold','two'],h:'毎日 10〜16時。ガイドつきのみ',p:'公式の料金表で確認',t:'王が子ども時代を過ごした黄色い城です。日本語の音声ガイドがあり、白鳥の城より落ち着いて見られます。坂も20〜30分と短めです。',s:['白鳥の飾り','王の寝室の星の天井'],u:'https://www.hohenschwangau.de/schloss-hohenschwangau/fuehrungen-1'},
{n:'バイエルン王家の博物館',de:'Museum der bayerischen Könige',c:'neuschwanstein',w:['cold','rest'],h:'毎日 9〜17時（最終入場16時30分）',p:'公式の料金表で確認',t:'アルプ湖の目の前の暖かい博物館。ツアーの時刻を待つ間に使えます。',s:['湖と2つの城が見える大きな窓'],u:'https://www.hohenschwangau.de/en'},
{n:'雪の上のそり遊び',de:'Rodeln am Zugspitzplatt',c:'zugspitze',w:['two','free'],h:'貸し出しは食堂Sonnalpinの前の小屋',p:'場所は無料。そりとヘルメットは有料',t:'短くてゆるい家族向けの坂があります。大人も楽しめます。上へは動く歩道で戻れます。',s:['おしりで乗る小さなそり「Zipfelbob」','坂の近くに、ドイツで一番高い所の礼拝堂'],u:'https://zugspitze.de/de/Unsere-Bergwelten/Winter/Rodeln'},
{n:'山頂の食堂',de:'Panorama 2962',c:'zugspitze',w:['rest','cold'],h:'9〜16時。温かい料理は11〜15時',p:'メニューで確認',t:'窓から4つの国の山が見えます。昼は混むので、11時すぐか13時30分以降が座りやすい時間です。',s:['登山鉄道90年の展示が、同じ建物で無料'],u:'https://zugspitze.de/de/Unsere-Bergwelten/Gastronomie/Panorama-2962'}
];
/* ザルツブルク・カードの損得。料金は2026年の冬のもの */
const SCARD={p:35,items:[['fest','城塞（全部入り、歩いて上る）',14.5],['geb','モーツァルトの生家',18],['woh','モーツァルトの住居',18],['dom','DomQuartier（大司教の宮殿）',12],['bus','市内のバス、1日',5.2]]};
