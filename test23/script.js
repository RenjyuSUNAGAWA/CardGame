// キャラクターデータの配列
const characters = [
    {cost:"2",name:"ザウルス",image:"img/IMG_0465.JPG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">毒撃</span></span></u><br>相手のHPに攻撃成功後、このカードが破壊されるまで、毎ターンの最後に50ダメージが入る。",power:"220"},
    {cost:"2",name:"呪文再利用グループ",image:"img/IMG_0561.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">再利用</span></span></u><br>出陣中、自身が唱えた呪文は手札に返す。",power:"50"},
    {cost:"3",name:"ディフェンスリーダー",image:"img/IMG_0468.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ネオガードマン</span></span></u><br>相手の攻撃を代わりに受けてもよい。<br>(攻撃できない。)",power:"500"},
    {cost:"3",name:"大工さん",image:"img/IMG_0656.jpg",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">腕の見せ所</span></span></u><br>出陣中、自陣にあるアイテムが破壊された際、手札に返す。",power:"100"},
    {cost:"3",name:"ガブリ",image:"img/IMG_0479.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">狂人</span></span></u><br>自身のHPを攻撃可能で、そうした場合、相手のHPを同じ数+50減らす。",power:"350"},
    {cost:"3",name:"ガスパー",image:"img/IMG_0677.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">最期の一撃</span></span></u><br>死亡時、相手のHPに攻撃する。",power:"400"},
    {cost:"4",name:"<span class=\"large-font2\">GAME</span>",image:"img/IMG_0572.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">時間操作</span></span></u><br>1度だけ、相手のターンをスキップできる。",power:"200"},
    {cost:"4",name:"メタル・ダーク",image:"img/IMG_0501.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">正義の制裁</span></span></u><br>1度だけ、相手のエナジーを3つ破壊する。",power:"550"},
    {cost:"4",name:"ワイド",image:"img/IMG_0607.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">リーフ</span></span></u><br>1度だけ自身のHPに装甲を3つ付け、敵陣にいるファイターを1体フリーズさせる。",power:"500"},
    {cost:"3",name:"サンド警察署の巡査",image:"img/IMG_0916.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">早撃ちのプロ</span></span></u><br>出陣時、敵陣にいる全てのフリーズしたファイターを破壊する。",power:"380"},
    {cost:"4",name:"へんてこ団",image:"img/IMG_0717 2.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">狂気の発明</span></span></u><br>1度だけ、手札を全て捨てて、山札から捨てた枚数ドローする。",power:"500"},
    {cost:"5",name:"ブラックロボット",image:"img/IMG_0475.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">2連攻撃</span></span></u><br>１ターンに最大２体攻撃できる。",power:"680"},,
    {cost:"1",name:"ゴムネコ",image:"img/IMG_0483.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ネオガードマン</span></span></u><br>相手の攻撃を代わりに受けてもよい。<br>(攻撃できない。)",power:"250"},
    {cost:"3",name:"ネコライオン",image:"img/IMG_0487.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ヘッドバンキング</span></span></u><br>ダッシュと2連攻撃の2つの能力を持つ。",power:"300"},
    {cost:"4",name:"ネコ島",image:"img/IMG_0504.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">バカンス</span></span></u><br>攻撃時ダイスを振り、「2」が出ればパワー×2。また、相手を撃破時、山札からカードを1枚引く。",power:"480"},
    {cost:"4",name:"ネコジャラミ",image:"img/IMG_0491.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">アンデッドキラー</span></span></u><br>アンデッドを1撃で破壊でき、蘇生を防ぐ。",power:"520"},
    {cost:"3",name:"ワニボン",image:"img/IMG_0720 2.jpg",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">三途の川へ</span></span></u><br>アンデッドであり、死亡時に敵陣にいるファイターを1体弱体化させる。",power:"300"},
    {cost:"4",name:"ゲコック",image:"img/IMG_0528.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ワープ攻撃改</span></span></u><br>毎ターン、敵陣にいるコスト4以上のファイターを全員ワープさせる。<br>(攻撃できない。)",power:"200"},
    {cost:"4",name:"ヒカル",image:"img/IMG_0535.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">フリーズ攻撃改</span></span></u><br>毎ターン、敵陣にいるコスト4以上のファイターを全員フリーズさせる。<br>(攻撃できない。)",power:"240"},
    {cost:"4",name:"超魚獣アンガブル",image:"img/IMG_1001.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">浪人生</span></span></u><br>アンデットとフリーズ攻撃の2つの能力を持つ。<br>(攻撃できない。)",power:"260"},
    {cost:"2",name:"ツバメンズ",image:"img/IMG_0897.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">超高速アタック</span></span></u><br>ダッシュとパワーアタッカー+200の2つの能力を持つ。",power:"200"},
    {cost:"3",name:"テバムラサキホネツバメ",image:"img/IMG_0903.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">帰省アタック</span></span></u><br>アンデッドであり、ダッシュと毒撃30の能力を持つ。",power:"200"},
    {cost:"4",name:"フグ太くん",image:"img/IMG_0539.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">トゲトゲダッシュ</span></span></u><br>ダッシュとステルスの2つの能力を持つ。",power:"500"},
    {cost:"4",name:"テッポー",image:"img/IMG_0929.jpg",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">怒りのダッシュ</span></span></u><br>ダッシュの能力を持ち、攻撃時にダイスを振り、「偶数」が出れば、敵陣にいるファイター2体を弱体化させる。",power:"500"},
    {cost:"5",name:"超新星テッサー",image:"img/IMG_0991.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">100年に1度</span></span></u><br>ダッシュの能力を持ち、攻撃時にダイスを振り、「偶数」が出れば、相手のエナジーを２つ破壊する。",power:"620"},
    {cost:"4",name:"天使スレイプニール",image:"img/IMG_0722 2.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">家庭菜園</span></span></u><br>3連攻撃であり、常に呪文の対象にならない。",power:"500"},
    {cost:"5",name:"超炎獣テオニール",image:"img/IMG_0724 2.jpg",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">焼き尽くし</span></span></u><br>全範囲攻撃であり、攻撃時ダイスを振り、「3、6」が出れば、生き残った敵陣のファイターをフリーズさせる。",power:"520"},
    {cost:"3",name:"スターペン",image:"img/IMG_0727 2.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ワープ攻撃</span></span></u><br>毎ターン、敵陣にいる相手のファイターを1体ワープさせる。（攻撃できない。）",power:"350"},
    {cost:"4",name:"ダチョウ同好会",image:"img/IMG_0759 2.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">全線突破</span></span></u><br>2連攻撃とコスト4キラーの2つの能力を持つ。",power:"500"},
    {cost:"4",name:"オールドリー",image:"img/IMG_0772 2.jpg",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">古代漫才</span></span></u><br>2連攻撃であり、1度だけ相手のデス効果を発動させない。",power:"500"},
    {cost:"5",name:"ダ・チョー老",image:"img/IMG_0776.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">不死のピン芸人</span></span></u><br>アンデッドであり、2連攻撃と毒撃100の能力を持つ。",power:"580"},
    {cost:"3",name:"よっちゃん",image:"img/IMG_0882.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">弱体化攻撃改</span></span></u><br>毎ターン、敵陣にいるファイターを全員弱体化させる。<br>(攻撃できない。)",power:"150"},
    {cost:"5",name:"ぶんぶん先生",image:"img/IMG_0621.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">体罰は愛情だ</span></span></u><br>2連攻撃と、装甲クラッシャーの2つの能力を持つ。",power:"650"},
    {cost:"5",name:"赤井ブン太郎",image:"img/IMG_0627.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">体罰と散髪</span></span></u><br>2連攻撃と、ラッキーの2つの能力を持つ。",power:"670"},
    {cost:"5",name:"ブラックブンブン",image:"img/IMG_0629.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">無敵の愛情</span></span></u><br>2連攻撃と、サバイバーの2つの能力を持つ。",power:"600"},
    {cost:"5",name:"パラサイトブンブン",image:"img/IMG_0636.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">寄生と愛情</span></span></u><br>2連攻撃であり、攻撃時ダイスを振り、「偶数」が出れば相手のHPにダメージを与える。",power:"660"},    
    {cost:"4",name:"ローマの戦士",image:"img/IMG_0755 2.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ガードマン</span></span></u><br>相手の攻撃を代わりに受けてもよい。",power:"500"},
    {cost:"3",name:"30キロ以下で走る極悪ライダー",image:"img/IMG_0752 2.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">あいつイラついてやがる</span></span></u><br>死亡時、相手の手札を1枚墓地へ送る。<br>（この1枚は相手が選ぶ）",power:"330"},
    {cost:"3",name:"呪術者",image:"img/IMG_1053.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">シャーマン</span></span></u><br>死亡時、自分の墓地にある同じコストのファイターを1体召喚する。",power:"420"},
    {cost:"2",name:"カーレッジくん",image:"img/IMG_0648.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">アイテムクラッシャー</span></span></u><br>敵陣にある、相手のアイテムを1撃で破壊できる。",power:"320"},
    {cost:"3",name:"シャギーとスクービー・ドゥー",image:"img/IMG_0537.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">生産者</span></span></u><br>出陣中に、自分のターンの終了時エナジーを1つ生産する。",power:"400"},
    {cost:"3",name:"母",image:"img/IMG_0588.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ドラー</span></span></u><br>攻撃時、自身の山札からカードを一枚引き、手札に加える。",power:"300"},
    {cost:"3",name:"父",image:"img/IMG_0590.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">無口の圧</span></span></u><br>出陣時と死亡時、敵陣にいるファイターを<br>1体フリーズさせる。",power:"300"},
    {cost:"3",name:"みかん",image:"img/IMG_0593.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ベア研</span></span></u><br>最初の手札に入っていた場合、ノーコストで出陣させる。",power:"300"},
    {cost:"3",name:"ユズヒコ",image:"img/IMG_0596.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">鬼ユズピ</span></span></u><br>相手を撃破時、相手のエナジーを1つ破壊する。",power:"300"},
    {cost:"4",name:"川島教授",image:"img/IMG_0779.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">鬼トレ</span></span></u><br>出陣時、自陣にある全てのカードのコストが偶数であった場合、自身のエナジーを3つ生産する。",power:"330"},
    {cost:"4",name:"新しい学校のリーダーズ",image:"img/IMG_0873.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">オトナブルー</span></span></u><br>出陣時、敵陣にいるファイターを1体弱体化させ、死亡時に敵陣にある相手のアイテムを1つ破壊する。",power:"400"},
    {cost:"3",name:"NS-5",image:"img/IMG_1084.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ガードマン</span></span></u><br>相手の攻撃を代わりに受けてもよい。",power:"400"},
    {cost:"5",name:"バーバリアン",image:"img/IMG_0682.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ターゲット</span></span></u><br>相手はこのカードを破壊しない限り、他のカードへのアクションを起こせない。",power:"650"},
    {cost:"3",name:"盾の戦士",image:"img/IMG_0700.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">鉄壁</span></span></u><br>ガードマンであり、出陣中自身のHPが1000以下であると、サバイバーを得る。",power:"350"},
    {cost:"3",name:"ロイヤルホグ",image:"img/IMG_0799.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">全力突撃</span></span></u><br>ファイターに対して攻撃できないが、ダッシュと装甲クラッシャーの２つの能力を持つ。",power:"300"},
    {cost:"5",name:"ボウラー",image:"img/IMG_0805.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">岩投げ</span></span></u><br>相手のHPに攻撃成功時、相手の手札を1枚破壊する。<br>(この1枚は相手が選ぶ)",power:"650"},
    {cost:"5",name:"ジャイアント",image:"img/IMG_0767 2.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">歩く重機</span></span></u><br>ファイターに対して攻撃できないが、アイテムクラッシャーと装甲クラッシャーの2つの能力を持つ。",power:"700"},
    {cost:"6",name:"メガナイト",image:"img/IMG_1079.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ジャンプ攻撃</span></span></u><br>2連攻撃であり、出陣時に敵陣のファイター1体にパワー×2のダメージを与える。",power:"700"},
    {cost:"4",name:"ナイトフューリー",image:"img/IMG_1006.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">伝説の種族</span></span></u><br>ダッシュとコスト5キラーの2つの能力を持つ。",power:"500"},
    {cost:"4",name:"デッドリーデンジャー",image:"img/IMG_1020.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">エナジー攻撃</span></span></u><br>毎ターン、相手のエナジーを１つ破壊できる。<br>(攻撃できない。)",power:"470"},
    {cost:"3",name:"グロンクル",image:"img/IMG_1026.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">呪文ストッパー</span></span></u><br>出陣中、相手が唱えた呪文は無効化できる。",power:"380"},
    {cost:"4",name:"ダブルジップ",image:"img/IMG_1056.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ガスと炎</span></span></u><br>2連攻撃とドラーの2つの能力を持つ。",power:"470"},
    {cost:"𖢳",name:"ウィスパーデス",image:"img/IMG_1059.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">全範囲攻撃</span></span></u><br>ファイターへの攻撃時、追加で敵陣のすべての敵にダメージを与える。<br>(𖢳:自陣にカードが無い時)",power:"450"},
    {cost:"2",name:"間欠泉トカゲ",image:"img/IMG_0886.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">装甲クラッシャー</span></span></u><br>相手の装甲を1撃で破壊できる。",power:"230"},
    {cost:"2",name:"ナイトゴブリン",image:"img/IMG_0892.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">ステルス</span></span></u><br>相手のHPを攻撃する際、邪魔されない。",power:"230"},
    {cost:"4",name:"埋葬された王",image:"img/IMG_0889.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">王の怨念</span></span></u><br>2連攻撃であり、死亡時に相手のプレイヤーに時の呪いをかける。",power:"410"},
    {cost:"5",name:"イエティ・ブルート",image:"img/IMG_0884.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">鬼の一振り</span></span></u><br>相手を撃破時、相手のエナジーを1つ破壊し、自身のHPに装甲を2つ付ける。",power:"650"},
    {cost:"5",name:"堀り師",image:"img/IMG_0918.PNG",description:"<span class=\"large-square\">&#x25A0;</span><u><span class=\"underline-text\"><span class=\"large-font\">穴掘り</span></span></u><br>出陣時、敵陣にある全てのアイテムを破壊する。また、出陣中相手は自身の陣地にアイテムを設置できない。",power:"550"},
    {cost:"1",name:"自然のエネルギー",image:"img/IMG_0931.PNG",description:"<span class=\"large-square\">&#9679;</span><u><span class=\"underline-text\"><span class=\"large-font\">呪文</span></span></u><br>自身のHPを300回復させる。",power:""},
    {cost:"4",name:"クリーンヒット",image:"img/IMG_0749 2.PNG",description:"<span class=\"large-square\">&#9679;</span><u><span class=\"underline-text\"><span class=\"large-font\">呪文</span></span></u><br>相手のHPを1000減らす。",power:""},
    {cost:"3",name:"バーベキューグリル",image:"img/IMG_0506.PNG",description:"<span class=\"large-square\">&#9830;</span><u><span class=\"underline-text\"><span class=\"large-font\">アイテム</span></span></u><br>設置中、自陣のすべてのファイターに+200を付与する。",power:""},
];

const cardListContainer = document.getElementById('card-list-container');
// ★追加: 選択されたカードを格納する配列
let selectedCards = [];



// フォントサイズを自動調整する関数
function adjustFontSizeToFit(element, maxWidth, minFontSizePx = 8) {
    let currentFontSize = parseFloat(window.getComputedStyle(element).fontSize); // 現在のフォントサイズを取得
    const originalText = element.textContent; // 元のテキスト

    // テキストを一時的に通常のフォントサイズで設定し、幅を計測
    element.style.whiteSpace = 'nowrap'; // 一時的に改行を禁止
    element.style.fontSize = currentFontSize + 'px'; // 一旦現在のフォントサイズに戻す

    // element.scrollWidth はテキストがはみ出している場合の実際の幅
    // element.offsetWidth は要素自体の表示幅
    while (element.scrollWidth > maxWidth && currentFontSize > minFontSizePx) {
        currentFontSize -= 0.5; // 0.5pxずつ小さくする
        element.style.fontSize = currentFontSize + 'px';
    }
    // もしmaxWidthを超える場合でも、最小フォントサイズで表示
    if (element.scrollWidth > maxWidth && currentFontSize <= minFontSizePx) {
        element.style.textOverflow = 'ellipsis'; // 最小サイズでも収まらない場合は省略
        element.style.overflow = 'hidden';
    } else {
        element.style.textOverflow = 'clip'; // 収まったら省略しない
        element.style.overflow = 'visible';
    }
}

function updateOrderMarks() {
    selectedCards.forEach((item, index) => {
        let mark = item.element.querySelector('.selection-order-mark');
        if (!mark) {
            mark = document.createElement('div');
            mark.classList.add('selection-order-mark');
            item.element.appendChild(mark);
        }
        mark.textContent = index + 1;
        mark.style.display = 'block'; // 常に表示
    });
}

function createCharacterCards() {
    characters.forEach(character => {
        const cardContainer = document.createElement('div');
        cardContainer.classList.add('card-container');

        const cost = document.createElement('div');
        cost.classList.add('character-cost');
        cost.innerHTML = character.cost;        

        const img = document.createElement('img');
        img.classList.add('card-image');
        img.src = character.image;
        img.alt = character.name;

        const nameDiv = document.createElement('div');
        nameDiv.classList.add('character-name');
        nameDiv.innerHTML = character.name;

        // "GAME"という名前のカード名に特定のクラスを追加
        if (character.name === '<span class="large-font2">GAME</span>') {
            nameDiv.classList.add('name-game-offset');
        }  
        // "シャギーとスクービー・ドゥー"という名前のカード名に特定のクラスを追加
        if (character.name === 'シャギーとスクービー・ドゥー') {
            nameDiv.classList.add('name-gjaggy-offset');
        }
        // "30キロ以下で走る極悪ライダー"という名前のカード名に特定のクラスを追加
        if (character.name === '30キロ以下で走る極悪ライダー') {
            nameDiv.classList.add('name-30-offset');
        }        

        const descDiv = document.createElement('div');
        descDiv.classList.add('card-description');
        descDiv.innerHTML = character.description;

        const power = document.createElement('div');
        power.classList.add('character-power');
        power.textContent = character.power;        

        descDiv.appendChild(power); 

        cardContainer.appendChild(cost);
        cardContainer.appendChild(img);
        cardContainer.appendChild(nameDiv);
        cardContainer.appendChild(descDiv);

        // カードのクリックイベントリスナー
        cardContainer.addEventListener('click', () => {
            const isSelected = cardContainer.classList.contains('selected');

            if (isSelected) {
                // カードの選択を解除する場合
                cardContainer.classList.remove('selected');
                cardContainer.classList.remove('no-hover'); // ホバー効果を戻す

                // selectedCards配列からこのカードを削除し、順序を再構築
                const indexToRemove = selectedCards.findIndex(item => item.element === cardContainer);
                if (indexToRemove > -1) {
                    selectedCards.splice(indexToRemove, 1);
                }
                
                // 丸印を削除
                const existingOrderMark = cardContainer.querySelector('.selection-order-mark');
                if (existingOrderMark) {
                    existingOrderMark.remove();
                }

                // 残りのカードの順序を更新
                updateOrderMarks();

            } else {
                // カードを選択する場合
                const newOrder = selectedCards.length + 1;
                cardContainer.classList.add('selected');
                cardContainer.classList.add('no-hover'); // ホバー効果を無効にする

                selectedCards.push({ element: cardContainer, data: character });


                // 丸印を作成して追加
                const orderMark = document.createElement('div');
                orderMark.classList.add('selection-order-mark');
                orderMark.textContent = newOrder;
                cardContainer.appendChild(orderMark);
            }
        }); 
        cardListContainer.appendChild(cardContainer);

        adjustFontSizeToFit(nameDiv, 160); // nameDivのCSSで設定されているwidthをmaxWidthとして渡す
        adjustFontSizeToFit(power, 70); // 例: powerの最大幅を70pxとする

    });
}

document.addEventListener('DOMContentLoaded', createCharacterCards);

// ★追加: 選択を確定するボタンの処理
// index.htmlに既にボタンがある場合は、以下のコードは不要です。
// script.jsで動的に追加する場合は、以下のコードを使用してください。
const confirmSelectionButton = document.getElementById('confirm-selection-button');

// ボタンが存在する場合のみイベントリスナーを追加
if (confirmSelectionButton) {
    confirmSelectionButton.addEventListener('click', () => {
        const cardDataOnly = selectedCards.map(item => item.data); // character だけを抽出
        sessionStorage.setItem('selectedCards', JSON.stringify(cardDataOnly));
        window.location.href = 'index2.html'; // battle.htmlに遷移
    });
}