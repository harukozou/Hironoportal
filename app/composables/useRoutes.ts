export type Transport = "car" | "public";
export type Area = "hachinohe" | "kuji";

export interface Route {
  id: string;
  title: string;
  area: Area;
  transport: Transport;
  duration: string;
  tags: string[];
  description: string;
  imageUrl: string;
  details?: string;
  mapEmbedUrl?: string;
  timeline?: Waypoint[];
}

export interface Waypoint {
  time?: string;
  title: string;
  description?: string;
}

export const useRoutes = () => {
  const routes: Route[] = [
    {
      id: "1",
      title: "八戸から車で巡る！北三陸絶景ドライブ",
      area: "hachinohe",
      transport: "car",
      duration: "約4時間",
      tags: ["絶景", "ドライブ", "海"],
      description:
        "種差海岸から洋野町の海岸線を走り抜ける爽快ドライブコース。途中のカフェで一休み。",
      imageUrl: "/images/葦毛崎展望台_-_panoramio_(1).jpg",
      details:
        "八戸市の種差海岸を出発し、県道1号線を南下。洋野町の種市海浜公園で休憩し、名物のウニ丼を堪能。その後、さらに南下して久慈市へ向かうルートです。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Hachinohe+Station&daddr=Tanesashi+Coast+to:Taneichi+Seaside+Park+to:Kuji+Station&output=embed",
      timeline: [
        {
          time: "10:00",
          title: "八戸駅",
          description: "レンタカーを借りて出発",
        },
        {
          time: "10:45",
          title: "種差海岸",
          description: "天然芝生と太平洋の絶景を散策",
        },
        {
          time: "11:30",
          title: "県道1号線（うみねこライン）",
          description: "海沿いの快適なドライブコース",
        },
        {
          time: "12:30",
          title: "種市海浜公園",
          description: "ウニ丼のランチと海浜公園での休憩",
        },
        {
          time: "14:00",
          title: "久慈駅",
          description: "ゴール！道の駅くじで買い物も",
        },
      ],
    },
    {
      id: "2",
      title: "電車でのんびり、八戸線・食の旅",
      area: "hachinohe",
      transport: "public",
      duration: "約5時間",
      tags: ["グルメ", "鉄道", "ウニ"],
      description:
        "JR八戸線に揺られながら洋野町へ。種市駅で下車し、名物のウニ料理を堪能するプラン。",
      imageUrl: "/images/62275babd7363f43fdb3d1747442c905.jpg",
      details:
        "八戸駅からJR八戸線に乗車。車窓から見える太平洋の絶景を楽しみながら、種市駅へ。駅周辺の飲食店で新鮮なウニ料理を楽しみ、周辺を散策します。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Hachinohe+Station&daddr=Taneichi+Station&dirflg=r&output=embed",
      timeline: [
        {
          time: "09:29",
          title: "八戸駅",
          description: "JR八戸線 久慈行きに乗車",
        },
        {
          time: "10:19",
          title: "種市駅",
          description: "種市駅に到着。駅周辺を散策",
        },
        {
          time: "11:30",
          title: "ひろのテラス",
          description: "新鮮なウニ料理や海産物ランチ",
        },
        {
          time: "13:00",
          title: "ユニバース種市店",
          description: "地元のスーパーでお土産探し",
        },
        { time: "14:02", title: "種市駅", description: "八戸行き列車に乗車" },
      ],
    },
    {
      id: "3",
      title: "久慈発！大野木工と牧場体験コース",
      area: "kuji",
      transport: "car",
      duration: "約3時間",
      tags: ["体験", "木工", "動物"],
      description:
        "久慈市から車で大野キャンパスへ。木工制作体験と牧場での動物との触れ合いを楽しめます。",
      imageUrl: "/images/ohno-woodcraft-real.jpg",
      details:
        "久慈市内から車で約30分。大野キャンパスでは、世界に一つだけの木工クラフト作り体験ができます。その後、おおの牧場で動物と触れ合い、ソフトクリームを味わいます。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Kuji+Station&daddr=Ohno+Campus+Iwate&output=embed",
      timeline: [
        { time: "09:00", title: "久慈駅", description: "車で出発" },
        {
          time: "09:40",
          title: "大野キャンパス",
          description: "道の駅おおので木工クラフト体験",
        },
        {
          time: "11:00",
          title: "おおの牧場",
          description: "動物とのふれあいやソフトクリーム",
        },
        { time: "12:00", title: "久慈駅", description: "久慈市内に戻る" },
      ],
    },
    {
      id: "4",
      title: "バスで巡る、久慈・洋野の歴史探訪",
      area: "kuji",
      transport: "public",
      duration: "約4.5時間",
      tags: ["歴史", "文化", "散策"],
      description:
        "地域の路線バスを使って、歴史ある神社や文化施設を巡る落ち着いた大人旅。",
      imageUrl: "/images/IMG_7972.jpg",
      details:
        "久慈駅から路線バスを利用。洋野町の歴史民俗資料館や、古い歴史を持つ神社を巡ります。静かな町並みを歩きながら、土地の歴史に思いを馳せるプランです。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Kuji+Station&daddr=Hirono+Town+History+Folklore+Museum&dirflg=r&output=embed",
      timeline: [
        {
          time: "09:30",
          title: "久慈駅",
          description: "洋野町営バス 大野方面行きに乗車",
        },
        {
          time: "10:05",
          title: "歴史民俗資料館前",
          description: "資料館で洋野の歴史を学ぶ",
        },
        {
          time: "12:00",
          title: "周辺散策",
          description: "古い神社や町並みを歩く",
        },
        {
          time: "13:35",
          title: "資料館前バス停",
          description: "久慈駅行きバスに乗車",
        },
      ],
    },
    {
      id: "5",
      title: "【車】八戸〜久慈・海岸線完全制覇",
      area: "hachinohe",
      transport: "car",
      duration: "約6時間",
      tags: ["長時間", "撮影スポット", "海鮮"],
      description:
        "八戸から久慈まで、北三陸の海岸線を走り尽くす！全てのビューポイントを網羅した欲張りプラン。",
      imageUrl: "/images/uge_03.jpg",
      details:
        "八戸から久慈までの海岸線を完全走破！種差海岸、階上灯台、種市海浜公園、有家浜など、主要なビュースポットに立ち寄りながら、北三陸の海を満喫します。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Hachinohe+Station&daddr=Hashikami+Lighthouse+to:Taneichi+Seaside+Park+to:Uge+Station+to:Kuji+Station&output=embed",
      timeline: [
        { time: "09:00", title: "八戸駅", description: "レンタカーで出発" },
        {
          time: "09:40",
          title: "種差海岸・階上灯台",
          description: "最初のビュースポット",
        },
        {
          time: "11:00",
          title: "種市海浜公園",
          description: "海沿いの公園で小休憩",
        },
        {
          time: "12:30",
          title: "有家浜",
          description: "美しい砂浜と鳥居を撮影",
        },
        { time: "14:00", title: "北侍浜", description: "岩場の絶景ポイント" },
        { time: "15:00", title: "久慈駅", description: "ゴール" },
      ],
    },
    {
      id: "6",
      title: "【公共交通】久慈発・ローカル線の旅",
      area: "kuji",
      transport: "public",
      duration: "約3時間",
      tags: ["ローカル線", "車窓", "駅弁"],
      description:
        "久慈駅から北上し、有家駅などの絶景駅を巡る鉄道ファン向けのルート。",
      imageUrl: "/images/rikuchu-yagi_06.jpg",
      details:
        "久慈駅から八戸線に乗車。目の前に海が広がる有家駅で途中下車し、写真撮影。次の列車を待つ間、波の音を聞きながらのんびり過ごす贅沢な時間です。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Kuji+Station&daddr=Uge+Station&dirflg=r&output=embed",
      timeline: [
        {
          time: "12:07",
          title: "久慈駅",
          description: "JR八戸線 八戸行きに乗車",
        },
        {
          time: "12:20",
          title: "陸中八木駅",
          description: "趣のある駅舎と太平洋を撮影",
        },
        {
          time: "12:27",
          title: "有家駅",
          description: "「波打ち際の駅」として有名な有家駅で下車",
        },
        {
          time: "13:30",
          title: "有家浜散策",
          description: "波の音を聞きながらのんびり",
        },
        { time: "14:14", title: "有家駅", description: "久慈行き列車に乗車" },
      ],
    },
    {
      id: "7",
      title: "【車】久慈発！種市の海と食満喫コース",
      area: "kuji",
      transport: "car",
      duration: "約4時間",
      tags: ["海", "グルメ", "南部ダイバー"],
      description:
        "久慈市から北上し、洋野町種市エリアへ。ウニや海産物を楽しみ、南部ダイバーの歴史に触れる旅。",
      imageUrl: "/images/1003638_1_l.jpg",
      details:
        "久慈市内を出発し、海岸線を北上。種市海浜公園で海を眺め、ウニの栽培漁業センターや歴史民俗資料館で南部ダイバーの文化を見学。昼食は種市周辺で新鮮な魚介類を堪能します。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Kuji+Station&daddr=Taneichi+Seaside+Park+to:Hirono+Town+History+Folklore+Museum&output=embed",
      timeline: [
        { time: "10:00", title: "久慈駅", description: "車で北上開始" },
        {
          time: "10:30",
          title: "ウニ栽培漁業センター",
          description: "ウニの生態や養殖について学ぶ",
        },
        {
          time: "11:30",
          title: "歴史民俗資料館",
          description: "南部ダイバーの展示を見学",
        },
        {
          time: "12:30",
          title: "種市海浜公園周辺",
          description: "海鮮丼や磯ラーメンのランチ",
        },
        { time: "14:00", title: "久慈駅", description: "戻り" },
      ],
    },
    {
      id: "8",
      title: "【車】八戸発・洋野の産直めぐり",
      area: "hachinohe",
      transport: "car",
      duration: "約3時間",
      tags: ["買い物", "野菜", "特産品"],
      description:
        "八戸から洋野町の産直施設を巡り、新鮮な野菜や海産物をお土産に購入するショッピングドライブ。",
      imageUrl: "/images/たねいち産直ふれあい広場.jpg",
      details:
        "八戸市内から国道45号線を南下。洋野町内の産直施設「おおのキャンパス」や海沿いの直売所に立ち寄り、季節の野菜や加工品、新鮮な魚介類をお買い物。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Hachinohe+Station&daddr=Ohno+Campus+Iwate+to:Taneichi+Seaside+Park&output=embed",
      timeline: [
        { time: "09:30", title: "八戸駅", description: "車で出発" },
        {
          time: "10:30",
          title: "大野キャンパス",
          description: "産直おおので新鮮野菜を購入",
        },
        {
          time: "11:30",
          title: "おおのミルク工房",
          description: "ゆめ牛乳やヨーグルトをお土産に",
        },
        {
          time: "13:00",
          title: "たねいち産直ふれあい広場",
          description: "海産物を購入",
        },
        { time: "14:30", title: "八戸駅", description: "帰着" },
      ],
    },
    {
      id: "9",
      title: "【公共交通】八戸発・海岸散歩とカフェ",
      area: "hachinohe",
      transport: "public",
      duration: "約4時間",
      tags: ["散歩", "カフェ", "海"],
      description:
        "八戸線で海沿いの駅へ。駅から海岸線を散歩し、地元のカフェでのんびり過ごす休日プラン。",
      imageUrl: "/images/2696.jpeg",
      details:
        "八戸駅から列車で移動。種市駅で下車し、海沿いの遊歩道を散策. 潮風を感じながら歩いた後は、近くのカフェで温かいコーヒーとスイーツを楽しみます。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Hachinohe+Station&daddr=Taneichi+Station&dirflg=r&output=embed",
      timeline: [
        {
          time: "12:24",
          title: "八戸駅",
          description: "JR八戸線 久慈行きに乗車",
        },
        {
          time: "13:17",
          title: "種市駅",
          description: "下車後、海沿いの遊歩道へ",
        },
        {
          time: "13:40",
          title: "海岸遊歩道",
          description: "潮騒を聞きながらのウォーキング",
        },
        {
          time: "14:30",
          title: "海沿いカフェ",
          description: "地元のカフェでコーヒータイム",
        },
        { time: "16:11", title: "種市駅", description: "八戸行き列車に乗車" },
      ],
    },
    {
      id: "10",
      title: "【車】久慈発・大野の自然と星空",
      area: "kuji",
      transport: "car",
      duration: "約5時間",
      tags: ["自然", "星空", "癒やし"],
      description:
        "お昼過ぎに久慈を出発し、大野の自然を満喫。夕暮れ後は天文台で満天の星空を眺めるロマンチックコース。",
      imageUrl: "/images/926883c28ecdd-ac26-4bbd-902f-c3bab98d2007_l.jpg",
      details:
        "久慈市内から大野エリアへ。グリーンヒルおおのでパークゴルフや自然散策を楽しんだ後、ひろのまきば天文台へ。日本一美しいと言われる星空を鑑賞します。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Kuji+Station&daddr=Green+Hill+Ohno+to:Hirono+Makiba+Observatory&output=embed",
      timeline: [
        { time: "14:00", title: "久慈駅", description: "車で出発" },
        {
          time: "14:40",
          title: "グリーンヒルおおの",
          description: "自然の中でのんびり",
        },
        { time: "16:00", title: "大野キャンパス", description: "早めの夕食" },
        {
          time: "18:30",
          title: "ひろのまきば天文台",
          description: "星空観察会に参加",
        },
        { time: "20:30", title: "久慈駅", description: "夜道を気をつけて戻る" },
      ],
    },
    {
      id: "11",
      title: "【公共交通】久慈発・八戸線で絶景写真旅",
      area: "kuji",
      transport: "public",
      duration: "約3.5時間",
      tags: ["写真", "絶景", "鉄道"],
      description:
        "カメラを片手に久慈駅を出発。有家駅や宿戸駅など、海が近い絶景駅で途中下車して撮影を楽しむ旅。",
      imageUrl: "/images/476267303_9998049503543428_1376053735915203601_n.jpg",
      details:
        "久慈駅から八戸線を利用。海が目の前に広がる有家駅や、断崖絶壁の上にある宿戸駅などで下車し、北三陸ならではの鉄道風景を撮影します。",
      mapEmbedUrl:
        "https://maps.google.com/maps?saddr=Kuji+Station&daddr=Uge+Station+to:Shukunohe+Station&dirflg=r&output=embed",
      timeline: [
        {
          time: "10:48",
          title: "久慈駅",
          description: "JR八戸線 八戸行きに乗車",
        },
        {
          time: "11:01",
          title: "陸中八木駅",
          description: "レトロな駅舎を撮影",
        },
        {
          time: "11:08",
          title: "有家駅",
          description: "砂浜と列車の絶好の撮影スポット",
        },
        {
          time: "12:38",
          title: "宿戸駅",
          description: "高台から見下ろす太平洋の絶景",
        },
        { time: "13:41", title: "宿戸駅", description: "久慈行き列車で戻る" },
      ],
    },
  ];

  const getRouteById = (id: string) => {
    return routes.find((route) => route.id === id);
  };

  return {
    routes,
    getRouteById,
  };
};
