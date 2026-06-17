import { DialogueEvent } from './types';

export const DIALOGU_EVENTS: DialogueEvent[] = [
  {
    id: 1,
    prompt: "「ねえ、私のこと好き…？どれくらい好き？言葉より、確実な愛の言葉で証明して…？」",
    options: [
      {
        text: "「私の命、全部君にあげるよ。それくらい愛してる。」",
        isSuccess: true,
        affectionChange: 10,
        feedbackDialogue: "「えへ、命をくれるんだ…？嬉しい！じゃあ、ずっと私の隣で死ぬまで一緒にいようね…♥」",
        feedbackExpression: "love"
      },
      {
        text: "「普通に好きだよ。友達としても、すごく大切だし。」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「『普通に』…？『友達』…？そんな言葉、聞きたくない！私はあなたの特別な存在になりたいの！」",
        feedbackExpression: "rage"
      },
      {
        text: "「ちょっと距離を置かせてくれないか？」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「距離を置く…？私から離れてどこに行くつもり？許さない、絶対に行かせないから…！」",
        feedbackExpression: "yandere"
      }
    ]
  },
  {
    id: 2,
    prompt: "「さっき、他の女の子と目が合ってたよね…？ねえ、あのドブ狐誰？今すぐ視界から消してあげるよ？」",
    options: [
      {
        text: "「君の美しさしか見えないから、他の子なんて記憶にも残ってないよ。」",
        isSuccess: true,
        affectionChange: 10,
        feedbackDialogue: "「そっか…！私しか見えてないんだね！そうだよね…？私の姿だけ焼き付けて、他は全部ゴミだもんね♥」",
        feedbackExpression: "blush"
      },
      {
        text: "「ただの通りすがりの人だよ。気にしすぎだよ！」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「気にしすぎ…？私が心配してるのに、そんな風に冷たくあしらうなんて…浮気、浮気だよねこれ…！？」",
        feedbackExpression: "rage"
      },
      {
        text: "「えっ…やめてよ、そんな物騒なこと言わないで。」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「物騒？私はあなたのために言ってるの。あなたが他の虫に汚されないように綺麗にしてあげたいだけなのに…！」",
        feedbackExpression: "yandere"
      }
    ]
  },
  {
    id: 3,
    prompt: "「ねえ…スマホ、見せてもらってもいいよね？だって、私に隠しているメッセージなんて１つも無いよね…？」",
    options: [
      {
        text: "「いいよ。パスコードは君の誕生日だし、いつでも自由に見なよ。」",
        isSuccess: true,
        affectionChange: 10,
        feedbackDialogue: "「パスコード、私の誕生日なの…！？うふふ、やっぱり私たち、運命の絆で繋がってたんだね。嬉しい…！」",
        feedbackExpression: "love"
      },
      {
        text: "「個人情報とかプライバシーっていうものがあるんだけど…」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「プライバシー…？私とあなたの間に、隠すべき他人の境界線が必要なの！？信じられない…誰とコソコソしてるの！？」",
        feedbackExpression: "rage"
      },
      {
        text: "「どうしても嫌だ、勝手に見るのはやめてくれ！」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「拒むの…？やっぱり後ろめたいことがあるんだ。嘘つき！そんなスマホ、この世から粉々にしてあげる！！」",
        feedbackExpression: "yandere"
      }
    ]
  },
  {
    id: 4,
    prompt: "「もし私が明日、事故とかで死んじゃったら…あなたはどうする…？教えて？」",
    options: [
      {
        text: "「君が死ぬなら、僕もその場で即座に心臓を止めて、地獄の底まで付いていくよ。」",
        isSuccess: true,
        affectionChange: 10,
        feedbackDialogue: "「ほんとに…？地獄でもずっとずっと一緒だね。あぁ、こんなに深く愛されるなんて私、世界一幸せ者だわ…♥」",
        feedbackExpression: "love"
      },
      {
        text: "「ものすごく悲しんで、君の分まで一生懸命強く生きるよ。」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「私がいなくなっても、あなたは生き続けるの…？そんなの嫌！私が死んだらあなたを連れて行くから心配しないで！」",
        feedbackExpression: "yandere"
      },
      {
        text: "「不吉なこと言わないでよ、元気でいてくれ。」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「はぐらかさないで！真剣に聞いてるの！あなたは私の死に興味がないってことよね…？酷いよ…！」",
        feedbackExpression: "rage"
      }
    ]
  },
  {
    id: 5,
    prompt: "「ふふ…あなたのお部屋、クローゼットの奥のスキマに、こっそり隠れてたの…気づいてた？」",
    options: [
      {
        text: "「気づいてたよ。いつでも君用のお布団や部屋着を用意してあるから、次からはベッドで寝なよ。」",
        isSuccess: true,
        affectionChange: 10,
        feedbackDialogue: "「ベッドに一緒に入っていいの…！？クローゼット、埃っぽかったから助かるぅ！あなたの匂い、最高に香ばしいね…♥」",
        feedbackExpression: "blush"
      },
      {
        text: "「うわっ…不法侵入じゃん。鍵はどうやって開けたの？」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「『不法侵入』なんて法律の言葉で私たちを縛らないで！鍵なんて、あなたの寝顔を見ながら粘土で型をとっただけだよ？」",
        feedbackExpression: "yandere"
      },
      {
        text: "「警察を呼ぶぞ！本当に気持ち悪くて怖すぎる！」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「警察…？私をその奴らに売り渡すの！？裏切り者…！私の愛を『気持ち悪い』って言ったこと、一生消えない血文字で刻んでやる！」",
        feedbackExpression: "rage"
      }
    ]
  },
  {
    id: 6,
    prompt: "「毎日、私のお手製お弁当、食べてくれるよね…？他の食べ物は一切口にしないで。私だけの栄養で作られて…？」",
    options: [
      {
        text: "「喜んで。君の手料理だけで僕の体が満たされるなら、それ以上に幸せで贅沢な生活はないよ。」",
        isSuccess: true,
        affectionChange: 10,
        feedbackDialogue: "「うん！毎食、私の血液や髪の毛を入れたスペシャルレシピを作ってあげる…！あなたを内側から支配して、一体化しちゃおうね♥」",
        feedbackExpression: "love"
      },
      {
        text: "「えっ、外食もしたいし、たまにはコンビニ弁当もいいよ。」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「コンビニの工場で作られた得体の知れないものが良くて、私の真心は要らないって言うの！？どうしてそんな酷いことを…」",
        feedbackExpression: "rage"
      },
      {
        text: "「変な毒とか、怪しい薬品が入ってないなら食べるよ…？不安だけど。」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「毒だなんて人聞きの悪い！私特製の惚れ薬と、私たちの縁を深くするおまじないパウダー（爪）しか入れてないよ！失礼ね！」",
        feedbackExpression: "yandere"
      }
    ]
  },
  {
    id: 7,
    prompt: "「私たちの赤ちゃん、男の子と女の子、どっちがいいかなぁ？名前もゼクシィの付録見ながらもう２人分考えてあるんだぁ！」",
    options: [
      {
        text: "「愛華が産んでくれる子なら何だって最高だよ。僕たちの愛の結晶の名前、今すぐ教えて！」",
        isSuccess: true,
        affectionChange: 10,
        feedbackDialogue: "「あふぅ…！『僕たちの愛の結晶』、なんて素敵な響きなの…！男の子は『愛人』、女の子は『華恋』だよ！婚姻届出しにいこうね♥」",
        feedbackExpression: "love"
      },
      {
        text: "「まだお互い若すぎるし、そういうの早すぎるんじゃないかな…？」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「早い？愛し合うのに年齢もタイミングも関係ないでしょ！もしかして、私と将来を育むのを拒んでいるの…？ありえない、嘘だよね？」",
        feedbackExpression: "yandere"
      },
      {
        text: "「誰が君と結婚するって言ったんだ？付き合ってもいないだろ…」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「付き合ってない…？毎晩あなたの枕元で愛を囁いているのに、まだ形式が必要なの？そんな生意気な口、縫い合わせてあげるね！」",
        feedbackExpression: "rage"
      }
    ]
  },
  {
    id: 8,
    prompt: "「ね、スマホに常時位置GPS共有アプリを入れてくれる？あなたがどこにいるか、一分一秒逃さず把握して安心したいの。」",
    options: [
      {
        text: "「もちろん！僕も四六時中君の位置情報を見張って、いつでも駆けつけられるようにしておくからね。」",
        isSuccess: true,
        affectionChange: 10,
        feedbackDialogue: "「お互いを見張り合うの…それって最高！これなら永遠に隠れんぼしなくて済むね。繋がってるんだ…私たちだけの電子監獄で♥」",
        feedbackExpression: "love"
      },
      {
        text: "「流石に監視されすぎるのは息が詰まるよ。お互い信じ合おうよ。」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「言葉だけの『信頼』なんていくらでも裏切れる！私は形が欲しいの！私を安心させるよりも、自分のプライドが大事なのね…」",
        feedbackExpression: "yandere"
      },
      {
        text: "「絶対に入れないよ。ストーカー行為そのものじゃん。」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「ストーカーじゃなくて、愛の防犯活動だよ！拒絶するなんて、どこかで女と密会する準備をしてるに決まってる…！狂いそう！！」",
        feedbackExpression: "rage"
      }
    ]
  },
  {
    id: 9,
    prompt: "「あれぇ…？何であなた、私の投げたハサミや包丁を一生懸命逃げ回ってるの？素直に当たって、私の一部に宿ってよぉ！」",
    options: [
      {
        text: "「逃げてるんじゃないよ！君の愛の視線に心臓がバックバク鳴って、激しくて勝手に跳び跳ねちゃうだけだよ！」",
        isSuccess: true,
        affectionChange: 10,
        feedbackDialogue: "「あぁ…愛の興奮で心臓が跳ね回っているんだね！そっかぁ、私のせいでそんなにドキドキしてるんだ…愛おしすぎるよぉぉ♥」",
        feedbackExpression: "blush"
      },
      {
        text: "「刃物をいきなり投げるからだろ、死んじゃうから、本当に危ないよ！」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「死んじゃっても、死体になれば２度と私の隣から動かなくなるし、誰にも盗られないよ？死ぬのは究極のハッピーエンドだよ？」",
        feedbackExpression: "yandere"
      },
      {
        text: "「狂ってる！本当にやめてくれ、殺される！」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「狂ってるのは私に向けてそんな無慈悲な拒否を投げるあなたよ！私を狂わせた張本人が被害者の顔をしないで！」",
        feedbackExpression: "rage"
      }
    ]
  },
  {
    id: 10,
    prompt: "「ね、もう私の物になってくれるよね…？死が２人を分かつまで。誓って、永遠の愛のキスの儀式をしよう？」",
    options: [
      {
        text: "「誓う。たとえこの肉体が朽ちて死に分かれても、僕の魂は君にくっついて永遠に吸血するよ。」",
        isSuccess: true,
        affectionChange: 10,
        feedbackDialogue: "「ひゃん…！魂まで私に吸血しにきてくれるんだ…！完璧なプロポーズ、おめでとう。私たちはひとつになれたんだね♥」",
        feedbackExpression: "love"
      },
      {
        text: "「ちょっと、いったん時間を置いて落ち着いて話し合おう…」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「これだけ尽くしたのに『時間をおく』…？私にこれ以上、何日間の地獄を味わせる気？もう限界、今すぐ犯し尽くしてあげる！！」",
        feedbackExpression: "rage"
      },
      {
        text: "「絶対に嫌だ！付き合うメリットが全く見出せない！」",
        isSuccess: false,
        affectionChange: -5,
        feedbackDialogue: "「メリット…！？愛情を天秤にかけるなんて、あなたは真っ黒な豚よ！その汚い損得勘定の皮、剥いであげるから覚悟して！」",
        feedbackExpression: "rage"
      }
    ]
  }
];
