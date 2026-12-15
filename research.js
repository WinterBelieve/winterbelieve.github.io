const renderResearchJourney = (() => {
  const copy = {
    zh: {
      heading: "研究旅程", eyebrow: "Research Journey", filter: "依研究任務篩選",
      tasks: { all: "全部", segmentation: "影像分割", classification: "影像分類", prediction: "預測建模" },
      roots: "電子 → 電機 → 人工智慧", hint: "點選樹上的研究領域，閱讀相關內容",
      related: "相關成果與計畫", compare: "同一任務的其他領域", all: "全部學術成果",
      echo: {
        name: "心臟超音波", status: "目前研究", title: "左心室分割",
        detail: "目前以心臟超音波影像為主，透過自監督遮罩自編碼器（MAE）開發左心室分割模型，並比較不同預訓練視覺骨幹在多個資料集上的分割表現。",
        project: "在 Taiwan AICoE 計畫中，可信賴醫療 AI 的研究也聚焦於心臟超音波分割，關注資料效率與模型的可信賴性。"
      },
      brain: {
        name: "腦部 MRI", status: "腦部醫學影像", title: "腦腫瘤分割與復發預測",
        segmentation: "曾以增量學習探討膠質母細胞瘤的醫學影像分割，並在碩士研究中使用全腦分割影像。",
        prediction: "從全腦分割影像出發，進一步結合術前 MRI 中腫瘤核心與腦室系統的影像組學特徵，預測膠質母細胞瘤的復發樣態。",
        segmentTitle: "腦腫瘤影像分割", predictTitle: "膠質母細胞瘤復發樣態預測"
      },
      stomach: {
        name: "胃鏡影像", status: "腸胃科研究經驗", title: "胃鏡影像分類",
        detail: "在腦部 MRI 與心臟超音波研究之間，曾參與腸胃科的胃鏡影像分類研究。這段經驗把研究範圍從磁振造影延伸到內視鏡影像。"
      },
      retina: {
        name: "眼底影像", status: "博士班課程期末專案", title: "糖尿病視網膜病變分類",
        detail: "博士班修課期間，以眼底影像的糖尿病視網膜病變（DR）分類作為期末專案。這是主線研究之外，在眼科影像分析上的延伸經驗。"
      },
      works: {
        iiai2026: "IIAI AAI 2026 · 跨資料集分割評估", acml2025: "ACML 2025 Workshop · 自監督左心室分割",
        aicoe: "Taiwan AICoE · 可信賴醫療 AI 計畫", frontiers2026: "Frontiers in Neuroscience · 復發樣態預測",
        thesis: "碩士論文 · 全腦分割影像與復發樣態", nst2024: "NST 2024 · 增量學習與腦腫瘤分割"
      }
    },
    en: {
      heading: "Research Journey", eyebrow: "Medical Imaging & AI", filter: "Filter by research task",
      tasks: { all: "All", segmentation: "Segmentation", classification: "Classification", prediction: "Prediction" },
      roots: "Electronics → Electrical Engineering → AI", hint: "Select a branch to explore the research.",
      related: "Related work & projects", compare: "The same task in another field", all: "All publications",
      echo: {
        name: "Echocardiography", status: "Current research", title: "Left ventricular segmentation",
        detail: "My current work focuses on segmenting the left ventricle in echocardiograms. I use self-supervised masked autoencoders (MAE) and compare pretrained vision backbones across datasets.",
        project: "My work on trustworthy medical AI in the Taiwan AICoE project also focuses on echocardiography segmentation, with an emphasis on data efficiency and model reliability."
      },
      brain: {
        name: "Brain MRI", status: "Neuroimaging", title: "Brain tumor segmentation and recurrence prediction",
        segmentation: "I explored incremental learning for glioblastoma segmentation and used whole-brain segmentation images in my master's research.",
        prediction: "Building on whole-brain segmentation, I combined radiomic features from the tumor core and ventricular system on preoperative MRI to predict glioblastoma recurrence patterns.",
        segmentTitle: "Brain tumor segmentation", predictTitle: "Predicting glioblastoma recurrence patterns"
      },
      stomach: {
        name: "Gastroscopy", status: "Gastroenterology research", title: "Gastroscopy image classification",
        detail: "Between my work on brain MRI and echocardiography, I took part in a gastroenterology study on gastroscopy image classification. This extended my experience from MR to endoscopic imaging."
      },
      retina: {
        name: "Retinal imaging", status: "Doctoral coursework · Final project", title: "Diabetic retinopathy classification",
        detail: "For the final project in a doctoral course, I worked on classifying diabetic retinopathy (DR) from fundus images. This was a separate exploration of ophthalmic imaging alongside my main research."
      },
      works: {
        iiai2026: "IIAI AAI 2026 · Cross-dataset evaluation", acml2025: "ACML 2025 Workshop · Self-supervised segmentation",
        aicoe: "Taiwan AICoE · Trustworthy medical AI", frontiers2026: "Frontiers in Neuroscience · Recurrence patterns",
        thesis: "Master’s thesis · Whole-brain segmentation", nst2024: "NST 2024 · Incremental learning for segmentation"
      }
    },
    ja: {
      heading: "研究の歩み", eyebrow: "Research Journey", filter: "研究課題で絞り込む",
      tasks: { all: "すべて", segmentation: "領域分割", classification: "画像分類", prediction: "予測" },
      roots: "電子工学 → 電気工学 → 人工知能", hint: "木の枝にある研究分野を選んでください。",
      related: "関連する研究業績・プロジェクト", compare: "同じ課題に取り組んだ分野", all: "すべての研究業績",
      echo: {
        name: "心エコー", status: "現在の研究", title: "左心室のセグメンテーション",
        detail: "現在は心エコー画像から左心室の領域を抽出する研究に取り組んでいます。自己教師あり学習のマスク付きオートエンコーダ（MAE）を用いてモデルを開発し、複数のデータセットで事前学習済みバックボーンの性能を比較しています。",
        project: "Taiwan AICoE の研究プロジェクトでも心エコー画像の領域分割を対象に、データ効率とモデルの信頼性に着目しています。"
      },
      brain: {
        name: "脳MRI", status: "脳画像研究", title: "脳腫瘍の領域分割と再発予測",
        segmentation: "膠芽腫の領域分割に増分学習を適用する手法を検討し、修士研究では全脳のセグメンテーション画像を用いました。",
        prediction: "全脳のセグメンテーション画像を用いた研究を発展させ、術前MRIから抽出した腫瘍中心部と脳室系のラジオミクス特徴量を組み合わせ、膠芽腫の再発パターンを予測しました。",
        segmentTitle: "脳腫瘍の領域分割", predictTitle: "膠芽腫の再発パターン予測"
      },
      stomach: {
        name: "胃内視鏡", status: "消化器内科での研究", title: "胃内視鏡画像の分類",
        detail: "脳MRIの研究から心エコー画像の研究に移る間に、消化器内科で胃内視鏡画像の分類研究に参加しました。MRIに加え、内視鏡画像の解析も経験しました。"
      },
      retina: {
        name: "眼底画像", status: "博士課程の授業・期末プロジェクト", title: "糖尿病網膜症の分類",
        detail: "博士課程の授業の期末プロジェクトで、眼底画像を用いた糖尿病網膜症（DR）の分類に取り組みました。主な研究テーマとは別に、眼科画像の解析を経験しました。"
      },
      works: {
        iiai2026: "IIAI AAI 2026 · データセット間の性能評価", acml2025: "ACML 2025 Workshop · 自己教師あり学習による左心室抽出",
        aicoe: "Taiwan AICoE · 信頼できる医療AI", frontiers2026: "Frontiers in Neuroscience · 再発パターン予測",
        thesis: "修士論文 · 全脳の領域分割と再発パターン", nst2024: "NST 2024 · 増分学習による脳腫瘍の領域分割"
      }
    }
  };

  const matches = {
    all: ["echo", "brain", "stomach", "retina"],
    segmentation: ["echo", "brain"],
    classification: ["stomach", "retina"],
    prediction: ["brain"]
  };
  const tasks = document.querySelector(".task-filter");
  const buttons = document.querySelectorAll(".tree-node");
  const notes = document.getElementById("field-notes");
  const caption = document.getElementById("tree-caption");
  const query = new URLSearchParams(location.search);
  let task = Object.hasOwn(matches, query.get("task")) ? query.get("task") : "all";
  let topic = matches[task].includes(query.get("topic")) ? query.get("topic") : matches[task][0];
  let labels, publications;

  function workLink(id) {
    const paper = publications.find(item => item.id === id);
    // Entries without a public file link to their catalog entry, never to a guessed PDF.
    const href = id === "aicoe" ? "experience.html#aicoe"
      : paper.links[0]?.href || "publications.html#" + id;
    const title = paper ? ` title="${escapeHtml(paper.title)}"` : "";
    return `<li><a href="${escapeHtml(href)}"${title}>
      <svg viewBox="-33 -51 58 58" aria-hidden="true"><use href="#fan"/></svg>
      <span>${escapeHtml(labels.works[id])}</span><span aria-hidden="true">${href.startsWith("https:") ? "↗" : "→"}</span>
    </a></li>`;
  }

  function describe() {
    const field = labels[topic];
    let title = field.title;
    let paragraphs = [field.detail];
    let works = [];
    if (topic === "echo") {
      paragraphs.push(field.project);
      works = ["iiai2026", "acml2025", "aicoe"];
    } else if (topic === "brain") {
      const segmentation = task === "segmentation";
      const prediction = task === "prediction";
      if (segmentation) title = field.segmentTitle;
      if (prediction) title = field.predictTitle;
      paragraphs = [!prediction && field.segmentation, !segmentation && field.prediction].filter(Boolean);
      works = [!segmentation && "frontiers2026", "thesis", !prediction && "nst2024"].filter(Boolean);
    }
    const sibling = topic === "stomach" ? "retina" : "stomach";
    document.querySelector(".read-branch").textContent = title;
    notes.innerHTML = `
      <p class="field-status">${escapeHtml(field.status)}</p>
      <h2>${escapeHtml(title)}</h2>
      ${paragraphs.map(text => `<p class="field-text">${escapeHtml(text)}</p>`).join("")}
      <h3>${works.length ? labels.related : labels.compare}</h3>
      ${works.length ? `<ul class="field-works">${works.map(workLink).join("")}</ul>`
        : `<button class="sibling-topic" type="button" data-sibling="${sibling}">${labels[sibling].title} →</button>`}
      <a class="text-link field-catalog" href="publications.html">${labels.all} →</a>`;
  }

  function draw() {
    tasks.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.task === task));
    });
    buttons.forEach(button => {
      const key = button.dataset.topic;
      const branch = document.querySelector(`[data-branch="${key}"]`);
      button.disabled = !matches[task].includes(key);
      button.setAttribute("aria-pressed", String(key === topic));
      branch.classList.toggle("dim", button.disabled);
      branch.classList.toggle("lit", key === topic);
    });
    caption.textContent = labels.hint;
    describe();
  }

  function select(nextTask, nextTopic) {
    task = nextTask;
    topic = nextTopic;
    draw();
    const url = new URL(location.href);
    url.hash = "";
    url.searchParams.set("topic", topic);
    if (task === "all") url.searchParams.delete("task");
    else url.searchParams.set("task", task);
    if (location.protocol !== "file:") history.replaceState(null, "", url);
  }

  tasks.addEventListener("click", event => {
    const button = event.target.closest("[data-task]");
    if (!button) return;
    const next = button.dataset.task;
    select(next, matches[next].includes(topic) ? topic : matches[next][0]);
  });

  buttons.forEach(button => {
    const key = button.dataset.topic;
    button.addEventListener("click", () => select(task, key));
    function hint() {
      if (!button.disabled) caption.textContent = labels[key].title;
    }
    button.addEventListener("mouseenter", hint);
    button.addEventListener("focus", hint);
    button.addEventListener("mouseleave", () => { caption.textContent = labels.hint; });
    button.addEventListener("blur", () => { caption.textContent = labels.hint; });
  });
  notes.addEventListener("click", event => {
    const button = event.target.closest("[data-sibling]");
    if (!button) return;
    select(task, button.dataset.sibling);
    notes.querySelector("[data-sibling]").focus({ preventScroll: true });
  });

  return function renderResearchJourney(lang, ui) {
    labels = copy[lang];
    publications = ui.publications.items;
    document.getElementById("journey-title").textContent = labels.heading;
    document.querySelector(".journey-heading .eyebrow").textContent = labels.eyebrow;
    document.querySelector(".roots").textContent = labels.roots;
    tasks.setAttribute("aria-label", labels.filter);
    tasks.querySelectorAll("button").forEach(button => {
      button.textContent = labels.tasks[button.dataset.task];
    });
    buttons.forEach(button => {
      const field = labels[button.dataset.topic];
      button.querySelector(".node-name").textContent = field.name;
      button.setAttribute("aria-label", field.name + " · " + field.status);
    });
    draw();
  };
})();
