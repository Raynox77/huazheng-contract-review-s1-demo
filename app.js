const STORE_KEY = "s1-contract-review-interactive-v1";

const slides = [
  {
    title: "先别急着改条款",
    lead: "客户发来合同初稿。你看到付款、验收、售后都有问题，现在能不能直接开始逐条修改？",
    time: "建议 3 分钟",
    type: "判断",
    narration:
      "第一步不是马上改条款，而是固定审查立场、审查范围和客户目标。否则后续修改很容易偏题。",
    points: [
      "合同审查不是抽象评价合同好坏。",
      "先确认代表谁、审到什么程度、客户真正担心什么。",
      "本案统一代表买方华东智造有限公司审查。"
    ],
    visual: { kind: "docCompare" },
    task: {
      kind: "choice",
      prompt: "现在可以直接开始逐条修改合同吗？",
      correct: "B",
      options: [
        ["A", "可以。先把看到的问题改掉。"],
        ["B", "不可以。先确认审查边界和交易目标。"]
      ],
      feedback: "正确。S1 的目标是先把审查准备做扎实，再进入条款风险判断。"
    }
  },
  {
    title: "本节要交付什么",
    lead: "S1 结束时，不要求你找出所有风险；你要交付三件能被检查的成果。",
    time: "建议 2 分钟",
    type: "清单",
    narration:
      "本节的三个产出是审查立场表、交易关系图和追问清单。它们是后续合同类型判断和条款审查的输入。",
    points: [
      "审查立场表用于固定代表哪一方和审查范围。",
      "交易关系图用于看清钱、货、服务、验收、售后如何流动。",
      "追问清单用于补齐影响审查判断的事实。"
    ],
    visual: { kind: "signals" },
    task: {
      kind: "checklist",
      prompt: "勾选本节最终要交付的三项成果。",
      items: ["审查立场表", "交易关系图", "追问清单"],
      feedback: "这三项完成后，才进入 S2。"
    }
  },
  {
    title: "审查第一问：我代表谁",
    lead: "同一条责任限制，代表买方和代表卖方会得出不同审查重点。",
    time: "建议 3 分钟",
    type: "填写",
    narration:
      "合同审查必须服务特定一方的交易目标。本案材料显示，是华东智造委托审查，因此审查方是买方。",
    points: [
      "代表买方：关注按期投产、验收清楚、维修可落实。",
      "代表卖方：关注责任范围是否可控、交付义务是否过重。",
      "不要只写甲方或乙方，要写明完整主体。"
    ],
    visual: { kind: "party" },
    task: {
      kind: "fields",
      prompt: "填写本案审查方和相对方。",
      fields: [
        ["reviewer", "审查方", "例如：买方……"],
        ["counterparty", "相对方", "例如：卖方……"]
      ],
      feedback: "参考：审查方为买方华东智造有限公司，相对方为卖方星河自动化设备有限公司。"
    }
  },
  {
    title: "审查第二问：本次审到什么程度",
    lead: "审查范围不是一句“帮我看看合同”。范围不同，产出也不同。",
    time: "建议 4 分钟",
    type: "判断",
    narration:
      "本案准备签署，且客户明确担心交付、验收、售后，适合做全合同审查。但如果只有两小时，应改为签署前快速审查。",
    points: [
      "全合同审查：适合进入谈判或签署前的完整审查。",
      "重点条款审查：适合客户只关心几个关键问题。",
      "签署前快速审查：时间极短时只抓重大风险。"
    ],
    visual: { kind: "rangeTable" },
    task: {
      kind: "choice",
      prompt: "如果客户说“2 小时后就要签，只帮我看最要命的问题”，应选择哪一类？",
      correct: "D",
      options: [
        ["A", "初步可行性判断"],
        ["B", "重点条款审查"],
        ["C", "全合同审查"],
        ["D", "签署前快速审查"]
      ],
      feedback: "正确。时间不足时不能承诺完整审查，应明确只抓重大风险。"
    }
  },
  {
    title: "审查第三问：客户真正担心什么",
    lead: "客户说的是业务语言，审查者要把它转成可检查的合同目标。",
    time: "建议 4 分钟",
    type: "改写",
    narration:
      "设备到不了或者装不好，应转化为按期交付、安装调试和投入使用。验收不清，应转化为标准和程序。没人修，应转化为质保和维修响应。",
    points: [
      "按期投产：关注交付、安装、调试、验收时间。",
      "验收清楚：关注技术参数、试运行和不合格处理。",
      "售后有保障：关注质保期、响应时间、费用和备件。"
    ],
    visual: { kind: "quote" },
    task: {
      kind: "textarea",
      id: "clientGoal",
      prompt: "把客户原话改写成 3 条审查目标。",
      placeholder: "1. ……\n2. ……\n3. ……",
      feedback:
        "参考方向：按期投入生产；验收标准和程序明确；质保期限、维修响应和费用承担明确。"
    }
  },
  {
    title: "审查立场表",
    lead: "把前五页的判断固定成表。后续所有风险识别和修改建议都以这张表为边界。",
    time: "建议 5 分钟",
    type: "模板",
    narration:
      "审查立场表不是形式动作。请先独立填写，再打开参考表对照。",
    points: [
      "先写完整主体，不要只写甲方或乙方。",
      "先判断审查范围，再写本次重点。",
      "先把客户原话转成可检查的审查目标。"
    ],
    visual: { kind: "stance" },
    task: {
      kind: "reveal",
      prompt: "先在练习手册中填写审查立场表，再打开参考表。",
      button: "查看参考立场表",
      answerId: "stanceDraft",
      answerLabel: "先简写你的审查立场表",
      placeholder: "审查方：……\n相对方：……\n审查范围：……\n客户目标：……\n修改尺度：……",
      minLength: 35,
      feedback: "对照后，把“未审材料或未核验事项”补完整。"
    }
  },
  {
    title: "看懂交易：谁给谁什么",
    lead: "正式审查前，先找六个交易信息点。找不到的信息，不要假设，放进追问清单。",
    time: "建议 5 分钟",
    type: "提取",
    narration:
      "六个入口是主体、标的、价款、交付、验收和售后。它们不是完整审查清单，但能帮助你看懂交易。",
    points: [
      "主体：谁付款、谁收款、谁实际履行。",
      "标的和价款：设备、服务、成果，以及付款条件。",
      "交付、验收、售后：决定后续风险审查的主线。"
    ],
    visual: { kind: "six" },
    task: {
      kind: "checklist",
      prompt: "从材料中圈出六个交易信息点。",
      items: ["主体", "标的", "价款", "交付", "验收", "售后"],
      feedback: "下一步要把这六个点画成交易关系图。"
    }
  },
  {
    title: "交易关系图怎么画",
    lead: "不用追求美观，关键是看清钱、货、服务、验收、售后如何流动。",
    time: "建议 5 分钟",
    type: "绘制",
    narration:
      "交易关系图的基本规则是方框写主体，箭头写主要权利义务。不要把买方的新订单客户画成本合同主体。",
    points: [
      "方框写合同当事人，先不要写商业背景人物。",
      "箭头写主要权利义务，箭头方向要能看出谁向谁履行。",
      "最后检查是否形成从履行到验收再到后续支持的闭环。"
    ],
    visual: { kind: "mapTemplate" },
    task: {
      kind: "textarea",
      id: "dealMapDraft",
      prompt: "用文字箭头画出本案交易关系图。",
      placeholder:
        "主体一 --主要义务--> 主体二\n主体二 --主要义务--> 主体一\n……",
      feedback: "完成后下一页对照参考图。"
    }
  },
  {
    title: "本案交易关系图",
    lead: "合格交易图必须看出钱、货、服务、验收、售后。新订单客户只是商业背景。",
    time: "建议 4 分钟",
    type: "对照",
    narration:
      "请先完成自己的交易关系图，再查看参考图。对照时重点检查是否漏掉履行路径。",
    points: [
      "先检查是否有付款方向。",
      "再检查是否有设备交付和安装调试。",
      "最后检查是否有验收和售后闭环。"
    ],
    visual: { kind: "dealMap" },
    task: {
      kind: "reveal",
      prompt: "对照参考图，检查自己的图是否漏掉安装、验收或售后。",
      button: "标记已对照",
      answerId: "dealMapDraft",
      answerLabel: "先提交或确认你的交易关系图草稿",
      placeholder:
        "主体一 --主要义务--> 主体二\n主体二 --主要义务--> 主体一\n……",
      minLength: 35,
      feedback: "如果图里只有双方名称，没有权利义务箭头，就需要重画。"
    }
  },
  {
    title: "哪些事实还不清楚",
    lead: "追问不是随便问。合格追问要能影响条款审查、风险判断或修改建议。",
    time: "建议 6 分钟",
    type: "追问",
    narration:
      "本案至少要追问五类事实：投产期限、技术参数、验收标准、付款节点和质保维修。已经写明的信息不需要重复问。",
    points: [
      "8 月 31 日到底是到货、安装完成，还是验收合格并可投产？",
      "技术参数、配置清单和产能指标是否作为附件？",
      "质保期、响应时间、维修费用和备件费用如何承担？"
    ],
    visual: { kind: "questions" },
    task: {
      kind: "tableFields",
      prompt: "写出 5 个正式审查前必须追问的问题。",
      fields: ["q1", "q2", "q3", "q4", "q5"],
      feedback: "至少覆盖交付期限、验收标准、售后责任三类问题。"
    }
  },
  {
    title: "合格追问长什么样",
    lead: "追问不能只表达担心，要指向事实、标准、期限或责任。",
    time: "建议 4 分钟",
    type: "改写",
    narration:
      "空泛问题不能直接服务条款审查。把问题改写成能得到具体答案的问题，后续修改才有依据。",
    points: [
      "不要问：设备是否合格。要问：采用哪些技术参数、产能指标和试运行标准。",
      "不要问：售后有没有保障。要问：质保期、响应时间、费用和备件由谁承担。",
      "好问题应能直接转化为合同条款。"
    ],
    visual: { kind: "rewrite" },
    task: {
      kind: "fields",
      prompt: "把两个空泛追问改写成合格追问。",
      fields: [
        ["rewriteQuality", "设备是否合格？", "改写为具体追问"],
        ["rewriteService", "售后有没有保障？", "改写为具体追问"]
      ],
      feedback: "改写后应包含标准、期限、责任或费用承担。"
    }
  },
  {
    title: "S1 检查清单",
    lead: "没有完成这张清单，不进入合同类型判断和条款审查。",
    time: "建议 5 分钟",
    type: "自检",
    narration:
      "进入 S2 前，确认自己已经完成审查立场表、交易关系图、追问清单，并区分了已知事实和待确认事实。",
    points: [
      "已确认审查方、相对方、审查范围、客户目标。",
      "已提取主体、标的、价款、交付、验收、售后。",
      "已列出至少五个追问事项，并说明不确认会影响什么。"
    ],
    visual: { kind: "finalChecklist" },
    task: {
      kind: "checklist",
      prompt: "逐项确认 S1 最低完成标准。",
      items: [
        "完成审查立场表",
        "写明未审材料或未核验事项",
        "画出交易关系图",
        "列出至少 5 个追问事项",
        "区分已知信息和仍需确认的信息"
      ],
      feedback: "S1 完成。下一节进入合同类型判断和合同结构拆解。"
    }
  }
];

const state = {
  current: 0,
  started: false,
  auto: false,
  audio: true,
  completed: {},
  answers: {},
  selected: {},
  revealed: {},
  progressStartedAt: 0,
  autoTimer: null
};

const saved = safeParse(localStorage.getItem(STORE_KEY));
if (saved) {
  state.current = saved.current || 0;
  state.completed = saved.completed || {};
  state.answers = saved.answers || {};
  state.selected = saved.selected || {};
  state.revealed = saved.revealed || {};
}

const nodes = {
  slideCounter: document.querySelector("#slideCounter"),
  slideStatus: document.querySelector("#slideStatus"),
  deckProgress: document.querySelector("#deckProgress"),
  slideKicker: document.querySelector("#slideKicker"),
  timeHint: document.querySelector("#timeHint"),
  slideTitle: document.querySelector("#slideTitle"),
  slideLead: document.querySelector("#slideLead"),
  visualZone: document.querySelector("#visualZone"),
  teachingPoints: document.querySelector("#teachingPoints"),
  taskType: document.querySelector("#taskType"),
  taskBody: document.querySelector("#taskBody"),
  feedback: document.querySelector("#feedback"),
  filmstrip: document.querySelector("#filmstrip"),
  prevBtn: document.querySelector("#prevBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  autoBtn: document.querySelector("#autoBtn"),
  speakBtn: document.querySelector("#speakBtn"),
  exportBtn: document.querySelector("#exportBtn"),
  startLayer: document.querySelector("#startLayer"),
  startAutoBtn: document.querySelector("#startAutoBtn"),
  startManualBtn: document.querySelector("#startManualBtn")
};

function safeParse(value) {
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function persist() {
  localStorage.setItem(
    STORE_KEY,
    JSON.stringify({
      current: state.current,
      completed: state.completed,
      answers: state.answers,
      selected: state.selected,
      revealed: state.revealed
    })
  );
}

function render() {
  const slide = slides[state.current];
  nodes.slideCounter.textContent = `${state.current + 1} / ${slides.length}`;
  nodes.slideStatus.textContent = state.completed[state.current] ? "已完成" : "未完成";
  nodes.deckProgress.style.width = `${((state.current + 1) / slides.length) * 100}%`;
  nodes.slideKicker.textContent = `第 ${state.current + 1} 页`;
  nodes.timeHint.textContent = slide.time;
  nodes.slideTitle.textContent = slide.title;
  nodes.slideLead.textContent = slide.lead;
  nodes.taskType.textContent = slide.type;
  nodes.visualZone.innerHTML = renderVisual(slide.visual.kind, state.current);
  nodes.teachingPoints.innerHTML = slide.points
    .map((point, index) => `<div class="point"><span>${index + 1}</span><div>${point}</div></div>`)
    .join("");
  nodes.feedback.className = "feedback";
  nodes.feedback.textContent = state.completed[state.current]
    ? slide.task.feedback
    : "完成本页任务后，学习记录会自动保存。";
  renderTask(slide.task);
  renderFilmstrip();
  nodes.prevBtn.disabled = state.current === 0;
  nodes.nextBtn.disabled = state.current === slides.length - 1 || !state.completed[state.current];
  nodes.autoBtn.classList.toggle("is-active", state.auto);
  persist();
  resetAutoClock();
}

function renderVisual(kind, slideIndex) {
  const hasRevealed = Boolean(state.revealed[slideIndex]);
  const visuals = {
    docCompare: `
      <div class="doc-compare">
        <div class="doc-card">
          <h3>直接改条款</h3>
          <div class="doc-line warn"></div><div class="doc-line"></div><div class="doc-line short"></div>
          <p>看见问题就改，容易漏掉交易目标。</p>
        </div>
        <div class="doc-card">
          <h3>先定边界</h3>
          <div class="doc-line"></div><div class="doc-line warn"></div><div class="doc-line short"></div>
          <p>先固定立场、范围、客户目标。</p>
        </div>
      </div>`,
    signals: `
      <div class="signal-grid">
        <div class="signal"><strong>审查立场表</strong>代表谁、审什么、改到什么程度</div>
        <div class="signal"><strong>交易关系图</strong>钱、货、服务、验收、售后</div>
        <div class="signal"><strong>追问清单</strong>哪些事实会影响条款审查</div>
      </div>`,
    party: `
      <div class="callout-row">
        <div class="callout">代表买方：停产、订单违约、替代采购成本</div>
        <div class="callout">代表卖方：责任边界、交付条件、赔偿上限</div>
        <div class="callout">本案：买方华东智造委托审查</div>
      </div>`,
    rangeTable: `
      <table class="range-table">
        <thead><tr><th>范围</th><th>适用场景</th><th>产出</th></tr></thead>
        <tbody>
          <tr><td>初步可行性判断</td><td>交易还没定</td><td>主要风险提示</td></tr>
          <tr><td>重点条款审查</td><td>只关心几个问题</td><td>重点条款修改建议</td></tr>
          <tr><td>全合同审查</td><td>进入谈判或签署前</td><td>风险清单 + 修改建议</td></tr>
          <tr><td>签署前快速审查</td><td>时间极短</td><td>高风险清单</td></tr>
        </tbody>
      </table>`,
    quote: `
      <div class="quote-card">
        <h3>客户原话</h3>
        <p>“设备到不了或者装不好；验收标准不清楚；后面坏了没人修。”</p>
      </div>`,
    stance: hasRevealed
      ? `
      <table class="stance-table">
        <tbody>
          <tr><th>审查方</th><td>买方华东智造有限公司</td></tr>
          <tr><th>相对方</th><td>卖方星河自动化设备有限公司</td></tr>
          <tr><th>审查范围</th><td>全合同审查，重点关注交付、安装调试、验收、付款、质保维修</td></tr>
          <tr><th>客户目标</th><td>按期投入生产、验收标准清楚、售后维修有保障</td></tr>
          <tr><th>修改尺度</th><td>可提出实质修改，同时兼顾签约效率和交付周期</td></tr>
        </tbody>
      </table>`
      : `
      <table class="stance-table">
        <tbody>
          <tr><th>审查方</th><td>先在练习手册填写，再查看参考</td></tr>
          <tr><th>相对方</th><td>先在练习手册填写，再查看参考</td></tr>
          <tr><th>审查范围</th><td>先判断全合同、重点条款或快速审查</td></tr>
          <tr><th>客户目标</th><td>先把客户原话转化为审查目标</td></tr>
          <tr><th>修改尺度</th><td>先结合交易阶段和签约效率判断</td></tr>
        </tbody>
      </table>`,
    six: `
      <div class="six-grid">
        <div><strong>主体</strong>谁是买方、卖方和实际履行方</div>
        <div><strong>标的</strong>设备、服务或成果</div>
        <div><strong>价款</strong>金额、节点、付款条件</div>
        <div><strong>交付</strong>时间、地点、责任</div>
        <div><strong>验收</strong>标准、程序、不合格处理</div>
        <div><strong>售后</strong>质保、响应、费用</div>
      </div>`,
    mapTemplate: `
      <div class="flow-card">
        <h3>文字箭头模板</h3>
        <p>主体 A --某项主要义务--> 主体 B</p>
        <p>主体 B --对应履行动作--> 主体 A 或指定地点</p>
        <p>主体 A --确认或反馈动作--> 主体 B</p>
        <p>主体 B --后续支持义务--> 主体 A</p>
      </div>`,
    dealMap: hasRevealed
      ? `
      <div class="deal-map">
        <div class="party-box">华东智造<br />买方</div>
        <div class="arrow-stack">
          <span>支付 180 万元</span><span class="arrow-line"></span>
          <span>交付 / 安装 / 调试</span><span class="arrow-line"></span>
          <span>验收 / 质保维修</span>
        </div>
        <div class="party-box">星河自动化<br />卖方</div>
      </div>`
      : `
      <div class="flow-card">
        <h3>先完成自己的交易关系图</h3>
        <p>参考图已隐藏。点击右侧按钮后再对照。</p>
        <p>检查重点：付款、交付、安装调试、验收、质保维修是否都出现。</p>
      </div>`,
    questions: `
      <div class="callout-row">
        <div class="callout">8 月 31 日是到货，还是可投产？</div>
        <div class="callout">验收标准和试运行期限是什么？</div>
        <div class="callout">质保期、响应时间和费用怎么定？</div>
      </div>`,
    rewrite: `
      <div class="doc-compare">
        <div class="answer-card"><h3>空泛</h3><p>设备是否合格？</p><p>售后有没有保障？</p></div>
        <div class="answer-card"><h3>合格</h3><p>标准、期限、责任、费用是否明确？</p></div>
      </div>`,
    finalChecklist: `
      <div class="checklist-visual">
        <div class="check-pill">审查方和相对方</div>
        <div class="check-pill">审查范围和客户目标</div>
        <div class="check-pill">六个交易信息点</div>
        <div class="check-pill">交易关系图</div>
        <div class="check-pill">至少 5 个追问事项</div>
        <div class="check-pill">未审材料或未核验事项</div>
      </div>`
  };
  return visuals[kind] || "";
}

function renderTask(task) {
  if (task.kind === "choice") {
    const selected = state.selected[state.current];
    nodes.taskBody.innerHTML = `
      <p>${task.prompt}</p>
      <div class="choice-list">
        ${task.options
          .map(([id, label]) => {
            let cls = "choice";
            if (selected === id && id === task.correct) cls += " is-correct";
            if (selected === id && id !== task.correct) cls += " is-wrong";
            return `<button class="${cls}" type="button" data-choice="${id}"><strong>${id}.</strong> ${label}</button>`;
          })
          .join("")}
      </div>`;
    nodes.taskBody.querySelectorAll("[data-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selected[state.current] = button.dataset.choice;
        if (button.dataset.choice === task.correct) {
          markDone(task.feedback, "good");
        } else {
          persist();
          render();
          showFeedback("这个选项会让审查直接跳到条款层。先回到审查边界。", "bad");
        }
      });
    });
    return;
  }

  if (task.kind === "checklist") {
    const checked = state.answers[`slide-${state.current}`] || {};
    nodes.taskBody.innerHTML = `
      <p>${task.prompt}</p>
      <div class="check-list">
        ${task.items
          .map(
            (item, index) => `
              <label class="check-row">
                <input type="checkbox" data-check="${index}" ${checked[index] ? "checked" : ""} />
                <span>${item}</span>
              </label>`
          )
          .join("")}
      </div>`;
    nodes.taskBody.querySelectorAll("[data-check]").forEach((box) => {
      box.addEventListener("change", () => {
        const key = `slide-${state.current}`;
        state.answers[key] = state.answers[key] || {};
        state.answers[key][box.dataset.check] = box.checked;
        const allDone = task.items.every((_, index) => state.answers[key][index]);
        if (allDone) markDone(task.feedback, "good");
        else showFeedback("还差几项。完成后再进入下一页。", "warn");
        persist();
      });
    });
    return;
  }

  if (task.kind === "fields") {
    nodes.taskBody.innerHTML = `
      <p>${task.prompt}</p>
      <div class="field-list">
        ${task.fields
          .map(
            ([id, label, placeholder]) => `
              <div class="field">
                <label for="${id}">${label}</label>
                <input id="${id}" data-field="${id}" value="${escapeHtml(state.answers[id] || "")}" placeholder="${placeholder}" />
              </div>`
          )
          .join("")}
      </div>
      <button type="button" class="small-btn" data-save-fields>保存本页答案</button>`;
    nodes.taskBody.querySelectorAll("[data-field]").forEach((field) => {
      field.addEventListener("input", () => {
        state.answers[field.dataset.field] = field.value;
        persist();
      });
    });
    nodes.taskBody.querySelector("[data-save-fields]").addEventListener("click", () => {
      const missing = task.fields.filter(([id]) => !hasEnoughText(state.answers[id], 4));
      if (missing.length) {
        showFeedback("请先填写每一个字段，不能空白提交。", "warn");
        return;
      }
      markDone(task.feedback, "good");
    });
    return;
  }

  if (task.kind === "textarea") {
    nodes.taskBody.innerHTML = `
      <p>${task.prompt}</p>
      <div class="field">
        <textarea data-textarea="${task.id}" placeholder="${task.placeholder}">${escapeHtml(state.answers[task.id] || "")}</textarea>
      </div>
      <button type="button" class="small-btn" data-save-text>保存本页答案</button>`;
    const area = nodes.taskBody.querySelector("[data-textarea]");
    area.addEventListener("input", () => {
      state.answers[task.id] = area.value;
      persist();
    });
    nodes.taskBody.querySelector("[data-save-text]").addEventListener("click", () => {
      if (!hasEnoughText(state.answers[task.id], 20)) {
        showFeedback("请先写出可检查的答案，至少用一句完整话说明。", "warn");
        return;
      }
      markDone(task.feedback, "good");
    });
    return;
  }

  if (task.kind === "reveal") {
    nodes.taskBody.innerHTML = `
      <p>${task.prompt}</p>
      ${renderRevealPrecheck(task)}
      <button type="button" class="small-btn" data-reveal>${state.revealed[state.current] ? "已查看参考" : task.button}</button>`;
    nodes.taskBody.querySelectorAll("[data-reveal-answer]").forEach((field) => {
      field.addEventListener("input", () => {
        state.answers[field.dataset.revealAnswer] = field.value;
        persist();
      });
    });
    nodes.taskBody.querySelector("[data-reveal]").addEventListener("click", () => {
      if (task.answerId && !hasEnoughText(state.answers[task.answerId], task.minLength || 20)) {
        showFeedback("请先提交自己的草稿，再查看参考答案。", "warn");
        return;
      }
      state.revealed[state.current] = true;
      markDone(task.feedback, "good");
      render();
    });
    return;
  }

  if (task.kind === "tableFields") {
    nodes.taskBody.innerHTML = `
      <p>${task.prompt}</p>
      <div class="field-list">
        ${task.fields
          .map(
            (id, index) => `
              <div class="field">
                <label for="${id}">追问 ${index + 1}</label>
                <input id="${id}" data-field="${id}" value="${escapeHtml(state.answers[id] || "")}" placeholder="写一个具体追问" />
              </div>`
          )
          .join("")}
      </div>
      <button type="button" class="small-btn" data-save-table>保存追问清单</button>`;
    nodes.taskBody.querySelectorAll("[data-field]").forEach((field) => {
      field.addEventListener("input", () => {
        state.answers[field.dataset.field] = field.value;
        persist();
      });
    });
    nodes.taskBody.querySelector("[data-save-table]").addEventListener("click", () => {
      const filled = task.fields.filter((id) => hasEnoughText(state.answers[id], 10)).length;
      if (filled >= 5) markDone(task.feedback, "good");
      else showFeedback("至少写满 5 个具体追问，每个追问要能看出事实、标准、期限或责任。", "warn");
    });
  }
}

function hasEnoughText(value, minLength) {
  return String(value || "").trim().length >= minLength;
}

function renderRevealPrecheck(task) {
  if (!task.answerId) return "";
  return `
    <div class="field">
      <label for="${task.answerId}-reveal">${task.answerLabel}</label>
      <textarea id="${task.answerId}-reveal" data-reveal-answer="${task.answerId}" placeholder="${task.placeholder || ""}">${escapeHtml(state.answers[task.answerId] || "")}</textarea>
    </div>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showFeedback(message, level) {
  nodes.feedback.className = `feedback ${level || ""}`;
  nodes.feedback.textContent = message;
}

function markDone(message, level) {
  state.completed[state.current] = true;
  showFeedback(message, level || "good");
  persist();
  nodes.slideStatus.textContent = "已完成";
  nodes.nextBtn.disabled = state.current === slides.length - 1 || !state.completed[state.current];
  renderFilmstrip();
  if (state.auto) resetAutoClock();
}

function renderFilmstrip() {
  nodes.filmstrip.innerHTML = slides
    .map((slide, index) => {
      const cls = [
        index === state.current ? "is-current" : "",
        state.completed[index] ? "is-done" : ""
      ]
        .filter(Boolean)
        .join(" ");
      return `<button type="button" class="${cls}" data-go="${index}" aria-label="第 ${index + 1} 页">${index + 1}</button>`;
    })
    .join("");
  nodes.filmstrip.querySelectorAll("[data-go]").forEach((button) => {
    const target = Number(button.dataset.go);
    button.disabled = target > state.current && !canNavigateTo(target, false);
    button.addEventListener("click", () => {
      navigateTo(Number(button.dataset.go));
    });
  });
}

function go(delta) {
  const next = Math.max(0, Math.min(slides.length - 1, state.current + delta));
  if (next === state.current) return;
  navigateTo(next);
}

function navigateTo(index) {
  if (!canNavigateTo(index, true)) return;
  state.current = index;
  render();
  if (state.audio && state.started) speakCurrent();
}

function canNavigateTo(index, report) {
  if (index <= state.current) return true;
  for (let cursor = state.current; cursor < index; cursor += 1) {
    if (!state.completed[cursor]) {
      if (report) {
        if (state.auto) toggleAuto(false);
        showFeedback(`请先完成第 ${cursor + 1} 页任务，再继续学习。`, "warn");
      }
      return false;
    }
  }
  return true;
}

function resetAutoClock() {
  clearInterval(state.autoTimer);
  state.progressStartedAt = Date.now();
  if (!state.auto || !state.started) return;
  state.autoTimer = setInterval(() => {
    const slide = slides[state.current];
    const duration = slide.type === "追问" ? 42000 : 28000;
    const elapsed = Date.now() - state.progressStartedAt;
    if (elapsed >= duration) {
      if (state.completed[state.current]) {
        if (state.current < slides.length - 1) go(1);
        else toggleAuto(false);
      } else {
        toggleAuto(false);
        showFeedback("自动播放已暂停。完成本页任务后可以继续。", "warn");
      }
    }
  }, 600);
}

function toggleAuto(forceValue) {
  state.auto = typeof forceValue === "boolean" ? forceValue : !state.auto;
  nodes.autoBtn.classList.toggle("is-active", state.auto);
  nodes.autoBtn.textContent = state.auto ? "停止自动" : "自动播放";
  resetAutoClock();
}

function speakCurrent() {
  const slide = slides[state.current];
  if (!state.audio || !("speechSynthesis" in window)) {
    showFeedback("当前浏览器不支持本地朗读，仍可继续手动学习。", "warn");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(`${slide.title}。${slide.narration}`);
  utterance.lang = "zh-CN";
  utterance.rate = 0.96;
  const voices = window.speechSynthesis.getVoices();
  const zhVoice = voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith("zh"));
  if (zhVoice) utterance.voice = zhVoice;
  window.speechSynthesis.speak(utterance);
}

function exportMarkdown() {
  const lines = [
    "# S1 学习记录：看懂交易",
    "",
    `导出时间：${new Date().toLocaleString("zh-CN")}`,
    "",
    "## 完成情况",
    ""
  ];
  slides.forEach((slide, index) => {
    lines.push(`- ${index + 1}. ${slide.title}：${state.completed[index] ? "已完成" : "未完成"}`);
  });
  lines.push("", "## 学生填写", "");
  Object.entries(state.answers).forEach(([key, value]) => {
    lines.push(`### ${key}`, "");
    if (typeof value === "object") {
      lines.push(JSON.stringify(value, null, 2), "");
    } else {
      lines.push(String(value || ""), "");
    }
  });
  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "S1-看懂交易-学习记录.md";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

nodes.prevBtn.addEventListener("click", () => go(-1));
nodes.nextBtn.addEventListener("click", () => go(1));
nodes.autoBtn.addEventListener("click", () => toggleAuto());
nodes.speakBtn.addEventListener("click", speakCurrent);
nodes.exportBtn.addEventListener("click", exportMarkdown);
nodes.startAutoBtn.addEventListener("click", () => start(true));
nodes.startManualBtn.addEventListener("click", () => start(false));

document.addEventListener("keydown", (event) => {
  const editable = ["INPUT", "TEXTAREA"].includes(event.target?.tagName);
  if (editable) return;
  if (event.key === "ArrowLeft") go(-1);
  if (event.key === "ArrowRight") go(1);
});

function start(auto) {
  state.started = true;
  nodes.startLayer.classList.add("is-hidden");
  toggleAuto(auto);
  if (auto) speakCurrent();
}

window.speechSynthesis?.addEventListener?.("voiceschanged", () => {});
render();
