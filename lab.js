(() => {
  const $ = (s) => document.querySelector(s);
  const text = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const link = (url, label) =>
    '<a target="_blank" rel="noopener noreferrer" href="' +
    text(url) +
    '">' +
    text(label) +
    " ↗</a>";
  const rows = window.CATALOG;
  function catalogue() {
    const filter = $("#subset").value;
    $("#ranks").innerHTML = rows
      .map((row, i) => {
        if ((filter === "1" && i > 2) || (filter === "2" && !row.screenshot))
          return "";
        const vals = row.score.map((v) => "<span>" + v + "</span>").join("");
        const diagram = row.steps
          .map((step) => "<li>" + text(step) + "</li>")
          .join("");
        const src = row.proof
          .map((u, i) => link(u, "证据 " + (i + 1)))
          .join("　");
        return `<details id="tool-${i + 1}"><summary class="ranking"><b>${i + 1}</b><span><strong>${text(row.name)}</strong><small>${text(row.mode)}</small></span>${vals}<b>${row.total}</b></summary>
   <div class="cardBody">
   <p>${text(row.status)}　${link("https://github.com/" + row.repo + "/tree/" + row.sha, row.repo + " @ " + row.sha.slice(0, 8))}　${text(row.license)}　${row.version ? "试跑包 " + text(row.version) : ""}</p>
   <p>机制示意</p><ol class="diagram">${diagram}</ol>
   <strong>${text(row.borrow)}</strong>
   ${[
     ["客户端", row.client],
     ["推理地点", row.inference],
     ["交接", row.handoff],
     ["存储", row.storage],
     ["恢复", row.recovery],
   ]
     .map(([l, v]) => "<p><b>" + l + "</b>　" + text(v) + "</p>")
     .join("")}
   <p>${src}</p>
   ${row.screenshot ? "<p>原发布者界面　" + link(row.screenshot, row.screenshotLabel) + "</p>" : ""}
   <p><b>用 <a href="research/field/trial/U01.md">U01 样本</a> 试跑</b>　${i < 3 ? "先按下方试跑包说明准备环境。检查初稿与复核只各调一次，保留退回稿。" : "以下为操作指令，按对应应用的入口执行。"}</p>
   <pre>${text(row.command)}</pre><button class="link" data-copy="${i}">复制试跑指令</button></div></details>`;
      })
      .join("");
  }
  catalogue();
  $("#subset").onchange = catalogue;
  $("#ranks").onclick = async (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    try {
      await navigator.clipboard.writeText(rows[+b.dataset.copy].command);
      b.textContent = "已复制";
    } catch {
      const r = document.createRange();
      r.selectNodeContents(b.previousElementSibling);
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      b.textContent = "已选中，请复制";
    }
  };
  const a = [
    "受理",
    "U01 只有一句咨询。保留原文，预算、事故和责任归属都待证。",
  ];
  const b = [
    "本机起草",
    "qwen3:4b 将已知、待证、样件、补件、拒绝保证和下一步分别写入本机草稿。",
  ];
  const c = [
    "远程审稿",
    "将虚构咨询和草稿交给 gpt-6.2-sol。复核意见单独存放，原稿不覆盖。",
  ];
  const paths = [
    [
      a,
      b,
      c,
      ["人工核对", "检查是否区分提示和实际入账，确认交付范围与验收人。"],
      [
        "留存样件",
        "保留原话、草稿、复核和确认版本。虚构演示到此结束，没有向客户发信。",
      ],
    ],
    [
      a,
      b,
      [
        "请求超时",
        "若确定请求未发出，可从复核步骤继续。这里演示已发出却没有收到答复的情况。",
      ],
      [
        "检查任务记录",
        "用任务号、步骤、模型和输入摘要核对记录。相同请求已在表内，挡住自动重发。",
      ],
      [
        "等待核实",
        "先查服务端结果，无法核对就交给人决定。原稿保留，页面不自动发起新请求。",
      ],
    ],
    [
      a,
      b,
      c,
      [
        "人工退回",
        "退回理由为草稿把客户材料当成交付物。留下原始复核意见，只补需要改的栏。",
      ],
      [
        "新版本待审",
        "提交界面时间、请求标识和流水的核验表。草稿和修改稿可以并排比对，不重复生成原稿。",
      ],
    ],
  ];
  let path = 0,
    step = 0;
  function draw() {
    const parts = paths[path];
    [...$("#routes").children].forEach((el, i) =>
      el.setAttribute("aria-pressed", i === path),
    );
    $("#track").innerHTML = parts
      .map(
        ([k], i) =>
          `<button data-step="${i}" aria-current="${i === step ? "step" : "false"}">${i + 1}　${k}</button>`,
      )
      .join("");
    $("#detail").innerHTML =
      "<h3>" + parts[step][0] + "</h3><p>" + parts[step][1] + "</p>";
    $("#back").disabled = step === 0;
    $("#next").textContent = step === 4 ? "回到开始" : "下一步";
  }
  [...$("#routes").children].forEach(
    (el, i) =>
      (el.onclick = () => {
        path = i;
        step = 0;
        draw();
      }),
  );
  $("#track").onclick = (e) => {
    if (e.target.dataset.step) {
      step = +e.target.dataset.step;
      draw();
      $("#track").children[step].focus({ preventScroll: true });
    }
  };
  $("#back").onclick = () => {
    step = Math.max(step - 1, 0);
    draw();
  };
  $("#next").onclick = () => {
    step = (step + 1) % 5;
    draw();
  };
  draw();
  if (/^#tool-\d+$/.test(location.hash)) {
    const t = $(location.hash);
    if (t) {
      t.open = true;
      t.scrollIntoView();
    }
  }
})();
