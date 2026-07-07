const storageKey = "road-quiz-progress-v1";

const rawQuestions = [
  { number: 1, chapterId: "c1", text: "无中央分隔带的公路缓和段上的超高，绕内边轴旋转时，是指（ ）的路面内侧边缘线保留在原来的位置不动。", options: { A: "路基未加宽时", B: "路面未加宽时", C: "路面加宽后" }, answer: "B" },
  { number: 2, chapterId: "c1", text: "公路弯道加宽一般在（ ）进行。", options: { A: "外侧", B: "内侧", C: "中侧" }, answer: "B" },
  { number: 3, chapterId: "c1", text: "高速、一级公路一般情况下应保证（ ）。", options: { A: "停车视距", B: "会车视距", C: "超车视距" }, answer: "A" },
  { number: 4, chapterId: "c1", text: "新建双车道公路的超高方式一般采用（ ）。", options: { A: "内边轴旋转", B: "中轴旋转", C: "外边轴旋转" }, answer: "A" },
  { number: 5, chapterId: "c1", text: "一般公路在旧公路改建时的超高构成可采用（ ）。", options: { A: "内边轴旋转", B: "外边轴旋转", C: "中轴旋转" }, answer: "C" },
  { number: 6, chapterId: "c1", text: "公路直线部分的路拱横坡度为 2%，则公路圆曲线部分最小超高横坡度应是（ ）。", options: { A: "3%", B: "2%", C: "5%", D: "非定值" }, answer: "B" },
  { number: 7, chapterId: "c1", text: "反映汽车在圆曲线上行驶横向安全、稳定程度的指标是（ ）。", options: { A: "离心力", B: "横向力", C: "垂向力", D: "横向力系数" }, answer: "D" },
  { number: 8, chapterId: "c1", text: "基本型平曲线，其回旋线、圆曲线、回旋线的长度之比宜为（ ）。", options: { A: "1∶1∶1", B: "1∶2∶1", C: "1∶2∶3", D: "3∶2∶1" }, answer: "A" },
  { number: 9, chapterId: "c1", text: "汽车转弯行驶时的理论轨迹为（ ）。", options: { A: "二次抛物线", B: "高次抛物线", C: "双柳线", D: "回旋曲线" }, answer: "D" },
  { number: 10, chapterId: "c1", text: "技术标准规定各级公路最大容许合成坡度的目的是（ ）。", options: { A: "控制急弯和陡坡的组合", B: "控制最大超高横坡度", C: "保证冰雪路面行车安全", D: "比纵坡指标更科学合理" }, answer: "A" },
  { number: 11, chapterId: "c1", text: "不使驾驶员操作方向盘感到困难的平曲线最小长度为设计车速的（ ）行程。", options: { A: "3s", B: "5s", C: "6s", D: "9s" }, answer: "D" },
  { number: 12, chapterId: "c1", text: "横净距是指视距线至（ ）的法向距离。", options: { A: "路中线", B: "路面内边缘线", C: "行车轨迹线", D: "路基内边缘线" }, answer: "C" },
  { number: 13, chapterId: "c1", text: "各级公路超高横坡度的最小值是（ ）。", options: { A: "1.5%", B: "2%", C: "3%", D: "路拱横坡度" }, answer: "B" },
  { number: 14, chapterId: "c2", text: "关于规范对纵坡及坡长的规定，正确的有（ ）。", options: { A: "规范中只有最小坡长规定", B: "规范中只有最大坡长规定", C: "规范中既有最小坡长规定，又有最大坡长规定", D: "各级公路的长路堑路段，以及其他横向排水不畅的路段，应采用不小于 0.1% 的纵坡" }, answer: "C" },
  { number: 15, chapterId: "c2", text: "公路工程两阶段设计是指（ ）。", options: { A: "初步设计和技术设计", B: "初步设计和施工图设计", C: "技术设计和初步设计", D: "技术设计和施工图设计" }, answer: "B" },
  { number: 16, chapterId: "c2", text: "汽车在某一挡位以速度 V 做稳定行驶，相应的动力因数为 D，设滚动阻力系数为 f，则汽车所能克服的纵坡度 i 为（ ）。", options: { A: "i = D + f", B: "i = D − f", C: "i = Df", D: "i = D / f" }, answer: "B" },
  { number: 17, chapterId: "c2", text: "关于附着系数，正确的是（ ）。", options: { A: "与车速无关", B: "车速越高，φ 越高", C: "车速越高，φ 越低", D: "与荷载无关" }, answer: "C" },
  { number: 18, chapterId: "c2", text: "在直线和半径为 R 的圆曲线之间设置一回旋线，其长度为 L，参数为 A，R、L 和 A 单位均为 m，则计算公式正确的是（ ）。", options: { A: "R + L = A", B: "R − L = A", C: "R·L = A²", D: "R² / L = A" }, answer: "C" },
  { number: 19, chapterId: "c2", text: "各级公路的最小合成坡度不宜小于（ ）。", options: { A: "0.3%", B: "0.5%", C: "0.7%", D: "0.9%" }, answer: "B" },
  { number: 20, chapterId: "c2", text: "三级公路设计车速 v = 30 km/h，最大纵坡为 8% 时，坡长限制为 300 m，而最大纵坡 7% 时，坡长限制为 500 m，当路线连续陡坡，假如纵坡为 8%，坡长为 120 m，相邻坡段纵坡为 7% 时，则坡长不应超过（ ）。", options: { A: "180 m", B: "500 m", C: "200 m", D: "300 m" }, answer: "D" },
  { number: 21, chapterId: "c3", text: "某交点 JD 桩号为 K1+300，设置基本型平曲线，算得切线总长 Th 为 150.5m，则直缓（ZH）点桩号为（ ）。", options: { A: "K1+375.25", B: "K1+149.5", C: "K1+450.5", D: "K1+224.25" }, answer: "B", note: "题库截图常把答案标成 A，但按 ZH = JD − Th 计算应为 B。" },
  { number: 22, chapterId: "c3", text: "在交点 JD 处设置平曲线，算得切线总长为 Th，曲线总长为 Lh，则校正数 D 为（ ）。", options: { A: "D = Th + Lh", B: "D = Th − Lh", C: "D = 2Th + Lh", D: "D = 2Th − Lh" }, answer: "D" },
  { number: 23, chapterId: "c3", text: "设计车速为 100km/h 的一级公路的平曲线最小长度为（ ）。", options: { A: "250m", B: "170m", C: "850m", D: "85m" }, answer: "B" },
  { number: 24, chapterId: "c3", text: "横向力系数 μ 的合适范围为（ ）。", options: { A: "0.1～0.16", B: "0.2～0.3", C: "0.3～0.4", D: "0.4～0.5" }, answer: "A" },
  { number: 25, chapterId: "c3", text: "在海拔很高的高原地区，最大纵坡折减后，若小于 4%，则采用（ ）。", options: { A: "折减后的纵坡值", B: "2%", C: "4%", D: "5%" }, answer: "C" },
  { number: 26, chapterId: "c3", text: "二、三、四级公路当连续纵坡大于 5% 时，应在不大于规范规定的长度处设置（ ）。", options: { A: "平坡段", B: "最大纵坡的坡段", C: "纵坡为 5% 的坡段", D: "缓和坡段" }, answer: "D" },
  { number: 27, chapterId: "c3", text: "合成坡度不能过小，是因为（ ）。", options: { A: "汽车可能沿合成坡度方向倾斜、滑移", B: "对排水不利", C: "对路面施工不利", D: "对平纵组合不利" }, answer: "B" },
  { number: 28, chapterId: "c4", text: "高速公路和一级公路容许的交通组成是（ ）。", options: { A: "专供汽车行驶", B: "专供小客车行驶", C: "混合交通行驶" }, answer: "A" },
  { number: 29, chapterId: "c4", text: "《公路工程技术标准》中规定的各级公路所能适应的交通量是指（ ）。", options: { A: "年平均昼夜交通量", B: "日平均小时交通量", C: "最大交通量", D: "公路设计时的交通量" }, answer: "A", note: "原题库排版混乱，这里按常见规范表述整理。" },
  { number: 30, chapterId: "c4", text: "双车道二级公路应能适应将各种汽车折合成小客车的年平均日交通流量为（ ）。", options: { A: "1000—4000 辆", B: "3000—7500 辆", C: "5000—15000 辆" }, answer: "C" },
  { number: 31, chapterId: "c4", text: "确定公路等级的重要依据是（ ）。", options: { A: "设计车辆", B: "交通量", C: "设计车速" }, answer: "B" },
  { number: 32, chapterId: "c4", text: "公路的设计车速是指在该设计路段内（ ）行车速度。", options: { A: "最小", B: "最大", C: "受限制部分所能允许的最大" }, answer: "B" },
  { number: 33, chapterId: "c4", text: "横向力系数的定义（ ）。", options: { A: "单位车重上受到的横向力", B: "横向力和竖向力的比值", C: "横向力和垂向力的比值" }, answer: "A" },
  { number: 34, chapterId: "c4", text: "超高附加纵坡度，是指超高后的（ ）纵坡比原设计纵坡增加的坡度。", options: { A: "外侧路肩边缘", B: "外侧路面边缘", C: "路面中心" }, answer: "A" },
  { number: 35, chapterId: "c4", text: "二、三、四级公路的路基设计标高一般是指（ ）。", options: { A: "路基中线标高", B: "路面边缘标高", C: "路基边缘标高", D: "路基坡角标高" }, answer: "C" },
  { number: 36, chapterId: "c4", text: "设有中间带的高速公路和一级公路，其路基设计标高为（ ）。", options: { A: "路面中线标高", B: "路面边缘标高", C: "路缘带外侧边缘标高", D: "中央分隔带外侧边缘标高" }, answer: "D" },
  { number: 37, chapterId: "c5", text: "凸形竖曲线最小长度和最小半径的确定，主要根据（ ）来选取其中较大值。", options: { A: "行程时间、离心力和视距", B: "行车时间和离心力", C: "行车时间和视距", D: "视距和离心加速度" }, answer: "A" },
  { number: 38, chapterId: "c5", text: "竖曲线起终点对应的里程桩号之差为竖曲线的（ ）。", options: { A: "切线长", B: "切曲差", C: "曲线长" }, answer: "C" },
  { number: 39, chapterId: "c5", text: "平原微丘区一级公路合成坡度的限制值为 10%，设计中某一路段，按平曲线半径设置超高横坡度达到 10%，则此路段纵坡度只能用到（ ）。", options: { A: "0%", B: "0.3%", C: "2%", D: "3%" }, answer: "A" },
  { number: 40, chapterId: "c5", text: "汽车在公路上行驶，当牵引力的大小等于各种行驶阻力的代数和时，汽车就（ ）行驶。", options: { A: "加速", B: "等速", C: "减速", D: "无法确定" }, answer: "B" },
  { number: 41, chapterId: "c5", text: "最大纵坡的限制主要是考虑（ ）时汽车行驶的安全。", options: { A: "上坡", B: "下坡", C: "平坡" }, answer: "A" },
  { number: 42, chapterId: "c5", text: "确定路线最小纵坡的依据是（ ）。", options: { A: "汽车动力性能", B: "公路等级", C: "自然因素", D: "排水要求" }, answer: "D" },
  { number: 43, chapterId: "c5", text: "公路的最小坡长通常是以设计车速行驶（ ）的行程来规定的。", options: { A: "3—6s", B: "6—9s", C: "9—15s", D: "15—20s" }, answer: "B" },
  { number: 44, chapterId: "c5", text: "在平原区，纵断面设计标高的控制主要取决于（ ）。", options: { A: "路基最小填土高度", B: "土石方填挖平衡", C: "最小纵坡和坡长", D: "路基设计洪水频率" }, answer: "A" },
  { number: 45, chapterId: "c5", text: "在纵坡设计中，转坡点桩号应设在（ ）的整数倍桩号处。", options: { A: "5m", B: "10m", C: "20m", D: "5.0m" }, answer: "B" },
  { number: 46, chapterId: "c5", text: "《公路工程技术标准》规定，公路竖曲线采用（ ）。", options: { A: "二次抛物线", B: "三次抛物线", C: "回旋曲线", D: "双曲线" }, answer: "A" },
  { number: 47, chapterId: "c6", text: "各级公路超高横坡度的最小值是（ ）。", options: { A: "1.5%", B: "2%", C: "3%", D: "直线段路拱横坡度" }, answer: "D" },
  { number: 48, chapterId: "c6", text: "路基设计表是汇集了路线（ ）设计成果。", options: { A: "平面", B: "纵断面", C: "横断面", D: "平、纵、横" }, answer: "D" },
  { number: 49, chapterId: "c6", text: "高速公路和一级、二级公路的净高为（ ）m。", options: { A: "5", B: "4.5", C: "3.5", D: "3.0" }, answer: "A" },
  { number: 50, chapterId: "c6", text: "各级公路的最小合成坡度，不应小于（ ）。", options: { A: "0.3%", B: "0.4%", C: "0.5%", D: "0.6%" }, answer: "C" },
  { number: 51, chapterId: "c6", text: "（ ）的横断面称为典型横断面。", options: { A: "特殊设计", B: "经常采用", C: "不常采用" }, answer: "B" },
];

const chapterMeta = [
  { id: "c1", title: "平曲线、超高与视距", rangeText: "第 1-13 题" },
  { id: "c2", title: "纵坡与基础公式", rangeText: "第 14-20 题" },
  { id: "c3", title: "平曲线计算与坡度控制", rangeText: "第 21-27 题" },
  { id: "c4", title: "技术标准与交通量", rangeText: "第 28-36 题" },
  { id: "c5", title: "竖曲线与纵断面", rangeText: "第 37-46 题" },
  { id: "c6", title: "横断面与综合指标", rangeText: "第 47-51 题" },
];

const questions = rawQuestions.map((item) => ({
  ...item,
  id: `q${String(item.number).padStart(3, "0")}`,
  chapterTitle: chapterMeta.find((chapter) => chapter.id === item.chapterId)?.title || "未分类",
  optionsList: Object.entries(item.options).map(([key, text]) => ({ key, text })),
}));

const chapters = chapterMeta.map((chapter) => ({
  ...chapter,
  questions: questions.filter((question) => question.chapterId === chapter.id),
}));

function loadProgress() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return {
      stats: parsed.stats || {},
      mistakes: parsed.mistakes || {},
      favorites: parsed.favorites || {},
      lastQuestionId: parsed.lastQuestionId || questions[0].id,
    };
  } catch {
    return { stats: {}, mistakes: {}, favorites: {}, lastQuestionId: questions[0].id };
  }
}

const progress = loadProgress();

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

function percent(value, total) {
  if (!total) return "0%";
  return `${Math.round((value / total) * 100)}%`;
}

function findQuestion(id) {
  return questions.find((question) => question.id === id);
}

window.quizApp = {
  chapters,
  findQuestion,
  percent,
  progress,
  questions,
  saveProgress,
};

if (document.body.dataset.page === "practice") {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode") || "sequential";
  const chapterId = params.get("chapter");
  const jumpQuestionId = params.get("question");

  const elements = {
    modeLabel: document.querySelector("#modeLabel"),
    setTitle: document.querySelector("#setTitle"),
    questionIndex: document.querySelector("#questionIndex"),
    questionMeta: document.querySelector("#questionMeta"),
    questionScope: document.querySelector("#questionScope"),
    questionText: document.querySelector("#questionText"),
    optionsList: document.querySelector("#optionsList"),
    feedback: document.querySelector("#feedback"),
    prevQuestion: document.querySelector("#prevQuestion"),
    nextQuestion: document.querySelector("#nextQuestion"),
    submitAnswer: document.querySelector("#submitAnswer"),
    favoriteQuestion: document.querySelector("#favoriteQuestion"),
    answerGrid: document.querySelector("#answerGrid"),
    progressFill: document.querySelector("#progressFill"),
    answeredCount: document.querySelector("#answeredCount"),
    correctCount: document.querySelector("#correctCount"),
    wrongCount: document.querySelector("#wrongCount"),
    setSummary: document.querySelector("#setSummary"),
    modeButtons: document.querySelectorAll("[data-mode-link]"),
  };

  function buildQueue() {
    if (mode === "random") return [...questions].sort(() => Math.random() - 0.5);
    if (mode === "mistakes") return questions.filter((question) => progress.mistakes[question.id]);
    if (mode === "favorites") return questions.filter((question) => progress.favorites[question.id]);
    if (mode === "chapter") return chapters.find((chapter) => chapter.id === chapterId)?.questions || questions;
    return questions;
  }

  const queue = buildQueue();
  const initialIndex = jumpQuestionId ? Math.max(0, queue.findIndex((question) => question.id === jumpQuestionId)) : Math.max(0, queue.findIndex((question) => question.id === progress.lastQuestionId));

  const state = {
    queue,
    index: initialIndex === -1 ? 0 : initialIndex,
    selected: "",
    answers: {},
  };

  function getModeName() {
    return {
      sequential: "顺序练习",
      random: "随机练习",
      mistakes: "错题练习",
      favorites: "收藏练习",
      chapter: "专题练习",
    }[mode] || "题库练习";
  }

  function getSetTitle() {
    if (mode === "chapter") {
      const chapter = chapters.find((item) => item.id === chapterId);
      return chapter ? chapter.title : "专题练习";
    }
    if (mode === "mistakes") return "错题练习";
    if (mode === "favorites") return "收藏练习";
    if (mode === "random") return "随机练习";
    return "全部题目";
  }

  function currentQuestion() {
    return state.queue[state.index];
  }

  function renderEmpty() {
    elements.questionIndex.textContent = "0 / 0";
    elements.questionMeta.textContent = "暂无题目";
    elements.questionScope.textContent = "请先去做题";
    elements.questionText.textContent = "当前模式下还没有题目。";
    elements.optionsList.innerHTML = '<div class="empty-state">可以先进行顺序练习，系统会自动生成错题和进度。</div>';
    elements.answerGrid.innerHTML = "";
    elements.feedback.hidden = true;
    elements.submitAnswer.disabled = true;
    elements.prevQuestion.disabled = true;
    elements.nextQuestion.disabled = true;
    elements.favoriteQuestion.disabled = true;
    elements.progressFill.style.width = "0%";
    elements.setSummary.hidden = true;
  }

  function renderStats() {
    const answered = Object.keys(state.answers).length;
    const correct = Object.values(state.answers).filter((item) => item.correct).length;
    const wrong = answered - correct;
    elements.answeredCount.textContent = answered;
    elements.correctCount.textContent = correct;
    elements.wrongCount.textContent = wrong;
  }

  function renderAnswerGrid() {
    elements.answerGrid.innerHTML = state.queue
      .map((question, index) => {
        const result = state.answers[question.id];
        const status = result ? (result.correct ? "done" : "missed") : "";
        const current = index === state.index ? "current" : "";
        return `<button class="answer-dot ${status} ${current}" type="button" data-jump="${index}">${question.number}</button>`;
      })
      .join("");

    document.querySelectorAll("[data-jump]").forEach((button) => {
      button.addEventListener("click", () => {
        state.index = Number(button.dataset.jump);
        state.selected = "";
        render();
      });
    });
  }

  function renderSummary() {
    const total = state.queue.length;
    const answered = Object.keys(state.answers).length;
    if (!total || answered !== total) {
      elements.setSummary.hidden = true;
      elements.setSummary.innerHTML = "";
      return;
    }

    const correct = Object.values(state.answers).filter((item) => item.correct).length;
    elements.setSummary.hidden = false;
    elements.setSummary.innerHTML = `本组完成：共 ${total} 题，答对 ${correct} 题，正确率 ${percent(correct, total)}。`;
  }

  function renderFeedback(question) {
    const result = state.answers[question.id];
    if (!result) {
      elements.feedback.hidden = true;
      elements.feedback.className = "feedback";
      elements.feedback.innerHTML = "";
      return;
    }

    const answerText = `${question.answer}. ${question.options[question.answer]}`;
    const extra = question.note ? `<div>备注：${question.note}</div>` : "";
    elements.feedback.hidden = false;
    elements.feedback.className = `feedback ${result.correct ? "correct" : "wrong"}`;
    elements.feedback.innerHTML = `
      <strong>${result.correct ? "回答正确" : "回答错误"}</strong>
      <div>正确答案：${answerText}</div>
      ${extra}
    `;
  }

  function renderOptions(question) {
    const result = state.answers[question.id];
    const selected = result ? result.selected : state.selected;

    elements.optionsList.innerHTML = question.optionsList
      .map((option) => {
        const classes = [];
        if (selected === option.key) classes.push("selected");
        if (result) {
          if (option.key === question.answer) classes.push("correct");
          else if (option.key === result.selected) classes.push("wrong");
        }
        return `
          <button class="option-button ${classes.join(" ")}" type="button" data-option="${option.key}" ${result ? "disabled" : ""}>
            <span class="option-key">${option.key}</span>
            <span>${option.text}</span>
          </button>
        `;
      })
      .join("");

    document.querySelectorAll("[data-option]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selected = button.dataset.option;
        render();
      });
    });
  }

  function render() {
    elements.modeLabel.textContent = getModeName();
    elements.setTitle.textContent = getSetTitle();
    elements.modeButtons.forEach((button) => {
      const targetMode = button.dataset.modeLink;
      button.classList.toggle("active", targetMode === mode);
    });

    if (!state.queue.length) {
      renderEmpty();
      return;
    }

    const question = currentQuestion();
    progress.lastQuestionId = question.id;
    saveProgress();

    const result = state.answers[question.id];
    elements.questionIndex.textContent = `${state.index + 1} / ${state.queue.length}`;
    elements.questionMeta.textContent = `单选题 · 第 ${question.number} 题`;
    elements.questionScope.textContent = question.chapterTitle;
    elements.questionText.textContent = question.text;
    elements.favoriteQuestion.textContent = progress.favorites[question.id] ? "已收藏" : "收藏";
    elements.progressFill.style.width = `${((state.index + 1) / state.queue.length) * 100}%`;
    elements.submitAnswer.disabled = Boolean(result) || !state.selected;
    elements.prevQuestion.disabled = state.index === 0;
    elements.nextQuestion.disabled = state.index >= state.queue.length - 1;
    elements.favoriteQuestion.disabled = false;

    renderOptions(question);
    renderFeedback(question);
    renderStats();
    renderAnswerGrid();
    renderSummary();
  }

  function submitAnswer() {
    const question = currentQuestion();
    if (!question || !state.selected || state.answers[question.id]) return;

    const correct = state.selected === question.answer;
    state.answers[question.id] = { selected: state.selected, correct };

    progress.stats[question.id] = {
      attempts: (progress.stats[question.id]?.attempts || 0) + 1,
      lastCorrect: correct,
    };

    if (correct) delete progress.mistakes[question.id];
    else progress.mistakes[question.id] = true;

    saveProgress();
    render();
  }

  elements.prevQuestion.addEventListener("click", () => {
    if (state.index > 0) {
      state.index -= 1;
      state.selected = "";
      render();
    }
  });

  elements.nextQuestion.addEventListener("click", () => {
    if (state.index < state.queue.length - 1) {
      state.index += 1;
      state.selected = "";
      render();
    }
  });

  elements.submitAnswer.addEventListener("click", submitAnswer);

  elements.favoriteQuestion.addEventListener("click", () => {
    const question = currentQuestion();
    if (!question) return;
    if (progress.favorites[question.id]) delete progress.favorites[question.id];
    else progress.favorites[question.id] = true;
    saveProgress();
    render();
  });

  elements.modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetMode = button.dataset.modeLink;
      window.location.href = `practice.html?mode=${targetMode}`;
    });
  });

  window.addEventListener("keydown", (event) => {
    const key = event.key.toUpperCase();
    if (["A", "B", "C", "D"].includes(key)) {
      state.selected = key;
      render();
    }
    if (event.key === "Enter") submitAnswer();
    if (event.key === "ArrowLeft") elements.prevQuestion.click();
    if (event.key === "ArrowRight") elements.nextQuestion.click();
  });

  render();
}
