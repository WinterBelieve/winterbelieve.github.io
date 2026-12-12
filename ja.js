function registerJapanese({ content, designCopy, themeCopy, sortCopy, datasetExamples }) {
  themeCopy.ja = {
    dark: "ダークモードに切り替える", light: "ライトモードに切り替える",
    darkShort: "ダークモード", lightShort: "ライトモード"
  };
  sortCopy.ja = { label: "表示順", group: "時系列の並べ替え", desc: "新しい順", asc: "古い順" };
  const en = content.en;
  const project = "スケーリング則を超えて：データ効率と信頼性を重視したモジュール型医用画像基盤モデルのアーキテクチャ";
  const lin = "林桂傑 講座教授";
  const joint = "AI学科修士課程・臨床医学研究所AI専攻博士課程";
  const aiPhD = "臨床医学研究所AI専攻博士課程";
  const thesisTitle = content.zh.publications.items.find(item => item.links.some(link => link.href === "viewer.html?doc=thesis"))?.title;
  // Share bibliographic metadata and links with the other editions.
  const translations = {
    "10.3389/fnins.2026.1930273": {
      kind: "代表論文｜学術誌", role: "筆頭著者 · 2026年12月10日受理",
      description: "膠芽腫患者106名の術前MRIから、腫瘍の中心部と脳室系のラジオミクス特徴量を抽出し、再発パターンを予測しました。内部5分割交差検証での正解率は、両方の特徴量を用いたモデルで96.55%、腫瘍の特徴量のみを用いたモデルで93.38%でした。",
      label: "抄録を読む", shortLabel: "抄録を読む ↗"
    },
    "IIAI AAI 2026 (SCAI 2026) | Japan": {
      kind: "国際会議論文｜口頭発表", venue: "IIAI AAI 2026 (SCAI 2026)｜日本", role: "筆頭著者・口頭発表",
      description: "複数の心エコー画像データセットを用いて、事前学習済みの画像認識バックボーンによるセグメンテーション性能を比較しました。"
    },
    "viewer.html?doc=acml2025": {
      kind: "ワークショップ｜口頭発表", role: "筆頭著者・口頭発表",
      description: "自己教師あり学習の手法であるマスク付きオートエンコーダを用いて、心エコー画像から左心室を抽出するモデルを開発しました。",
      label: "発表スライドを見る"
    },
    "viewer.html?doc=thesis": {
      kind: "修士論文", title: thesisTitle, venue: "長庚大学", role: "修士論文",
      description: "脳MRIの全脳セグメンテーション画像を利用し、神経膠腫の再発パターンの予測精度を高める方法を検討しました。",
      label: "修士論文を読む"
    },
    "viewer.html?doc=nst2024": {
      kind: "学会論文", role: "筆頭著者", description: "膠芽腫の医用画像セグメンテーションに対する増分学習の応用を検討しました。",
      label: "論文を読む"
    }
  };
  content.ja = {
    pageTitle: "袁聖博 Daniel Yuan | 研究者プロフィール",
    intro: { kicker: "Academic Portfolio", title: "袁聖博 Daniel Yuan", copy: "研究者プロフィールへようこそ。\n表示言語をお選びください。", enter: "サイトに入る" },
    nav: { about: "ホーム", education: "学歴", experience: "経歴", publications: "研究業績", teaching: "教育活動", activities: "課外活動", contact: "連絡先" },
    hero: {
      tag: "研究者プロフィール", namePrimary: "袁聖博", nameSecondary: "Daniel Yuan",
      title: "臨床医学（理学）博士候補生",
      affiliation: "長庚大学｜医学部 臨床医学研究所 / 知能情報学部 人工知能研究所",
      primary: "研究業績を見る", secondary: "連絡先",
      metrics: [
        { value: en.hero.metrics[0].value, label: "TA担当科目数（延べ）" },
        { value: en.hero.metrics[1].value, label: "研究助手の勤務先" }
      ]
    },
    about: {
      tag: "プロフィール", title: "研究背景とテーマ",
      paragraphs: [
        "袁聖博は長庚大学臨床医学研究所の人工知能専攻に在籍する博士候補生です。脳の医用画像と心エコー画像を対象に、人工知能を用いた画像解析に取り組んでいます。",
        "脳MRIでは膠芽腫の再発パターンの予測を研究し、心エコー画像では自己教師あり学習を用いた左心室セグメンテーションモデルを開発しています。胃内視鏡画像や眼底画像の解析にも携わり、複数の画像モダリティにわたるモデル開発の経験を積んできました。",
        "現在は、Taiwan AICoEの次世代先端人工知能研究プログラム（2025年度）の研究課題「" + project + "」にも参加し、データ効率、モデルのモジュール化、医療AIの信頼性について研究しています。"
      ]
    },
    education: {
      tag: "学歴", title: "電子工学から人工知能、臨床医学へ",
      items: [
        { title: "電子科", subtitle: "國立臺北科技大學附屬桃園農工高級中等學校", note: "2015/09 - 2018/06" },
        { title: "学士（電気工学）", subtitle: "明志科技大学 電気工学科", note: "2018/09 - 2022/06" },
        { title: "修士（人工知能）", subtitle: "長庚大学 人工知能学科 修士課程", note: "2022/09 - 2024/07" },
        { title: "臨床医学（理学）博士候補生", subtitle: "長庚大学 臨床医学研究所 人工知能専攻 博士課程3年", note: "2024/09 - 現在" }
      ]
    },
    experience: {
      tag: "経歴", title: "研究プロジェクトと実務経験",
      items: [
        { title: "Taiwan AICoE 研究プロジェクト", period: "次世代先端人工知能研究プログラム（2025年度）", points: ["研究課題：" + project] },
        { title: "研究助手（博士課程在籍中）", period: "2024/09 - 現在", points: ["長庚大学 研究助手", "長庚記念病院 循環器内科 非常勤研究助手"] },
        { title: "システム基盤の開発", period: "", points: ["人工知能研究センターの副センター長と共同で、Kubernetesを基盤とする教育用プラットフォームを開発しました。", "学生と教員が授業でコードを実行し、AIモデルを学習できる環境を整備しました。"] },
        { title: "工業技術研究院（ITRI）グリーンエネルギー・環境研究所 インターン", period: "2020/09 - 2021/09", points: ["現地での実験（10か月）：モーターの波形測定と信号解析、モータードライバーおよび関連電子部品の試験を行いました。", "在宅での研究支援（2か月）：海外特許の調査、英語の学術論文や日本語文献の翻訳、要点の整理と発表資料の作成を担当しました。"] }
      ]
    },
    publications: {
      tag: "研究業績", metricLabel: "研究業績", title: "学術誌論文・学会発表・学位論文",
      summary: "研究業績を時系列でご覧いただけます。学術誌の抄録は出版社のサイトで、公開中の論文や発表資料はこのサイトで閲覧できます。",
      items: en.publications.items.map(item => {
        const translation = translations[item.doi || item.links[0]?.href || item.venue];
        if (!translation) return item;
        const { label, shortLabel, ...fields } = translation;
        const links = item.links.map(link => ({ ...link, label: item.doi ? label + " · DOI: " + item.doi : label, shortLabel }));
        return { ...item, ...fields, links };
      })
    },
    teaching: {
      tag: "教育活動", title: "ティーチング・アシスタント（TA）としての経験",
      summary: "修士課程1年次の後期から博士課程にかけて、AI、臨床医学、健康データ科学、AIMDなどの授業でTAを担当しています。",
      instructorLabel: "担当教員",
      items: [
        ["修士1年・後期","データマイニング","AIプログラム 学部3年","蘇豐文 教授"],
        ["修士2年・前期","知能計算入門","人工知能学科 学部1年","林桂傑 講座教授（初代学部長）、許永真 特聘教授"],
        ["修士2年・前期","プログラミング言語と医学への応用","医学科・中医学科","白思芸 博士研究員"],
        ["修士2年・後期","深層学習（英語・修士博士合同）",joint,"王佑中 教授"],
        ["博士1年・前期","深層学習","AIプログラム 学部3年","王佑中 教授"],
        ["博士1年・後期","深層学習（英語・修士博士合同）",joint,lin],
        ["博士2年・前期","生成AI（英語・修士博士合同）",joint,"許永真 学部長"],
        ["博士2年・前期","知的手法概論",aiPhD + "・健康データ科学研究所",lin],
        ["博士2年・前期","知能計算技術入門（英語）","AI学科修士課程",lin],
        ["博士2年・前期","機械学習（授業支援）","人工知能学科 学部2年","楊智淵 助理教授"],
        ["博士2年・前期","医用画像処理（授業支援）","AI学科修士課程・健康データ科学研究所","許艾伶 助理教授"],
        ["博士2年・後期","知能計算技術入門","AIMD（医学科・中医学科）",lin],
        ["博士3年・前期","知的手法概論","AI学科修士課程・健康データ科学研究所",lin],
        ["博士3年・前期","知能計算技術入門（英語）","AI学科博士課程・" + aiPhD,lin]
      ].map(([term, course, audience, instructor]) => ({ term, course, audience, instructor }))
    },
    activities: {
      tag: "課外活動", title: "サークル・学生団体での活動",
      items: [
        { stage: "高校", clubs: ["地理部", "卓球部", "能力開発サークル"] },
        { stage: "学部", clubs: ["愛楽サークル", "中国伝統音楽部", "格闘技部"] },
        { stage: "修士課程", clubs: ["ピアノ部"] },
        { stage: "博士課程", groups: [
          { title: "学生自治", clubs: ["人工知能学科学生会"] },
          { title: "地域交流", clubs: ["桃園同窓会"] },
          { title: "音楽", clubs: ["ピアノ部"] },
          { title: "スポーツ", clubs: ["剣道部","卓球部","テニス部","バドミントン部","ダンス部","登山部","キックボクシング部","テコンドー部"] },
          { title: "学術・文化", clubs: ["中医学研究会","天文部","囲碁部","ボードゲーム部","漫画研究会","茶道部","情報研究会","写真部","製菓部","創創サークル"] },
          { title: "宗教・ボランティア", clubs: ["蒲公英ボランティアチーム"] }
        ] }
      ]
    },
    contact: { ...en.contact, tag: "連絡先", title: "お問い合わせ", copy: "メールまたはGitHubからお気軽にご連絡ください。", scholarLabel: "Google Scholar（準備中）" },
    footer: "© {year} 袁聖博 Daniel Yuan. All rights reserved."
  };

  designCopy.ja = {
    skip: "本文へスキップ", brandSubtitle: "医用画像・人工知能",
    aboutLink: "自己紹介", scrollHint: "下へスクロール", focusHint: "ドラッグまたは方向キーで視点を移動",
    meetOwl: "フクロウを拡大", exitOwl: "元に戻す", play: "アニメーションを再生", pause: "アニメーションを一時停止",
    heroProgram: "長庚大学 · 臨床医学研究所 人工知能専攻 · 博士課程3年",
    heroDeck: "脳MRIと心エコー画像を対象に、<br>画像セグメンテーション、自己教師あり学習、データセット間のモデル評価を研究しています。",
    heroContact: "連絡先 ↗", heroScroll: "下へスクロール ↓",
    currentWorkLabel: "研究機関・プロジェクト",
    affiliations: ["長庚記念病院 循環器内科", "Taiwan AICoE 研究プロジェクト"],
    researchTitle: "研究テーマ",
    datasetDisclaimer: "脳MRIと心エコー画像は、公開データセットからそれぞれ1症例を選んだものです。画像の種類を紹介するためのもので、本人が収集した画像やモデルの予測結果ではありません。",
    datasetSourcesTitle: "公開画像の出典・処理方法・ライセンス", sourceLinks: "データの出典", sourceCitation: "引用情報", provenanceLink: "出典と処理の詳細",
    selectedTitle: "主な研究業績", allPublications: "すべての研究業績 ↗", readWork: "資料を読む ↗", viewWork: "詳細を見る ↗",
    journeyTitle: "学びと課外活動", connectTitle: "研究・教育に関するご連絡", connectAction: "お問い合わせ ↗",
    footerNote: "人工知能による医用画像解析を通じて、研究と臨床をつなぎます。", footerExplore: "サイト案内", footerContact: "連絡先",
    backTop: "ページ上部へ ↑", pageEnd: "研究に関するお問い合わせ ↗",
    contactHeading: "研究について、<br>お話ししませんか。", contactLocation: "台湾・桃園", viewerReturn: "← 研究業績へ戻る",
    menuOpen: "メニューを開く", menuClose: "メニューを閉じる",
    research: [
      { dataset: "brain", title: "脳MRI", description: "膠芽腫の再発パターンを予測する研究に取り組みました。修士研究では全脳セグメンテーション画像を用い、NST 2024では脳腫瘍の領域抽出への増分学習の応用を検討しました。", href: "viewer.html?doc=thesis", linkLabel: "修士論文を読む ↗" },
      { dataset: "echo", title: "心エコー画像", description: "自己教師あり学習のマスク付きオートエンコーダ（MAE）で左心室の領域を抽出し、複数の心エコーデータセットで事前学習済みモデルの性能を比較しています。", href: "viewer.html?doc=acml2025", linkLabel: "発表スライドを見る ↗" },
      { title: "信頼できる医療AI", description: "研究課題「" + project + "」に参加しています。", href: "experience.html", linkLabel: "研究プロジェクトと経歴 ↗", figureTitle: "Beyond<br>Scaling Laws", figureTopics: ["データ効率","モジュール化","信頼性"], caption: "研究課題のテーマを示すもので、完成したモデルの構成図ではありません。" }
    ],
    journeys: [
      { key: "education", label: "ACADEMIC JOURNEY", description: "電子工学・電気工学から人工知能、臨床医学へ。" },
      { key: "teaching", label: "LEARNING TOGETHER", description: "データマイニングから医用画像処理までのTA経験。" },
      { key: "activities", label: "BEYOND THE LAB", description: "音楽、スポーツ、学生団体での交流。" }
    ]
  };
  datasetExamples.brain.ja = {
    alt: "公開症例UPENN-GBM-00002の脳MRI。領域の重ね表示はありません。", view: "FLAIR MRI 軸位断",
    processing: "FLAIR画像から軸位断を1枚選び、グレースケールの表示ウィンドウのみを調整してPNGに変換しました。再サンプリング、画像の生成や補完、腫瘍領域の重ね表示は行っていません。",
    terms: "CC BY 4.0に基づき、出典・ライセンスへのリンク・変更内容を明記し、被験者の再識別禁止などTCIAの規定に従います。この画像には当サイトの権利留保表示は適用されません。",
    termsLabel: "TCIAのデータ利用規定"
  };
  datasetExamples.echo.ja = {
    alt: "公開データセットEV9Vの心エコー画像（傍胸骨長軸像）。", view: "傍胸骨長軸像（PLHLA）",
    processing: "公開されているJPEGを加工せずに使用しています。トリミング、再サンプリング、画素の変更はありません。装置情報や計測線は元の画像に含まれており、本人のモデルの出力ではありません。",
    terms: "データセットの作成者がCC BY 4.0で公開しています。出典、著作者、ライセンスを明記の上で共有できます。画像の紹介のみを目的とし、臨床診断には用いません。この画像には当サイトの権利留保表示は適用されません。"
  };
}
