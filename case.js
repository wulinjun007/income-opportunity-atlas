(() => {
  const $ = (s) => document.querySelector(s);
  const states = [
    [
      "先补材料",
      "目前只有一句担心。玩家点了几次、提示出现几次、实际发放几笔，都还不知道。",
      "请客户给出同一事件的脱敏录屏、时间和发奖流水。拿不到流水，就只约定评审界面。",
      "我可以先看一条领奖路径。能否提供一次从点击到重连的录屏，以及同一事件的脱敏发奖记录？我会先标出玩家何时不清楚结果，再和你确认诊断范围、验收人和预算。",
      "待核对",
      "还没有可核对的记录",
    ],
    [
      "可以讨论反馈设计",
      "同一事件出现两次成功提示，流水只有一笔。当前样本能支持“反馈重复”，还不能推广到其他版本。",
      "交付一张等待、查询、已到账状态图和一次走查。模拟断网重连，核对结果明确后只显示一次成功。",
      "这条记录显示两次提示、一次入账。我可以做一页状态图和一次走查，重点确认重连时玩家如何知道奖励已到账。请先确认适用版本、验收人和修改次数。",
      "+ 10",
      "一次入账",
    ],
    [
      "先交给工程师核账",
      "同一领取资格对应两笔发放，需查是否有补偿、规则例外或重复处理。只看界面无法确定根因。",
      "先交事件时间线和异常清单。请工程师核对领取资格、请求标识、补发与回滚记录后再定界面。",
      "这里同一资格下有两笔记录，想请工程师先核对补发规则和服务端流水。我可以先整理复现路径和界面状态，等原因明确后，再约定具体修改范围。",
      "+ 20",
      "两笔入账",
    ],
  ];
  let selected = 0;
  function draw(i) {
    selected = i;
    [...$("#cases").children].forEach((b, k) =>
      b.setAttribute("aria-pressed", k === i),
    );
    const [title, reason, next, reply, count, txt] = states[i];
    $("#stage").innerHTML =
      `<div class="slip"><div class="mono">U01　/　模拟记录</div><div class="coin">✦</div><h3>${txt}</h3><strong>${count}</strong><div class="line"><span>成功提示</span><span>${i ? "2 次" : "未知"}</span></div><div class="line"><span>发奖流水</span><span>${["未提供", "A01　+10", "A01　+10 ／ A02　+10"][i]}</span></div></div>`;
    $("#explain").innerHTML =
      `<h3>${title}</h3><p>${reason}</p><h4>下一步</h4><p>${next}</p>`;
    $("#reply").textContent = reply;
  }
  [...$("#cases").children].forEach((b, i) => (b.onclick = () => draw(i)));
  draw(0);
  $("#draft").onclick = () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob(
        [
          [
            "U01 · 模拟委托 / " + $("#cases").children[selected].innerText,
            "首次领奖后断网重试，怕重复发奖。能帮看流程吗？",
            $("#stage").innerText,
            ...states[selected].slice(0, 4),
            "边界：没有预算或成交承诺。正式工作前另约范围、回款与验收。",
          ].join("\n\n"),
        ],
        { type: "text/plain;charset=utf-8" },
      ),
    );
    link.download = "U01-试单说明-" + selected + ".txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1500);
  };
  const film = $("#movie"),
    v = $("video");
  $("#watch").onclick = $("#watch2").onclick = () => {
    film.showModal();
    v.play().catch(() => {});
  };
  $("#movie button").onclick = $("#movie a").onclick = () => film.close();
  film.onclose = () => v.pause();
  film.onclick = (e) => {
    if (e.target === film) film.close();
  };
  function links() {
    if (location.hash === "#github") $("#github").open = true;
  }
  window.addEventListener("hashchange", links);
  links();
  const labels = [
    "实收总额（扣费前）",
    "退款和渠道费用",
    "其他现金开支",
    "获客和沟通（时）",
    "制作交付（时）",
    "返工售后（时）",
    "期望时薪",
  ];
  $("#inputs").innerHTML = labels
    .map(
      (l, i) =>
        `<label>${l}<input type="number" min="0" step="any" inputmode="decimal" id="n${i}" placeholder="未填"></label>`,
    )
    .join("");
  const all = [...document.querySelectorAll("#inputs input")];
  const fmt = (n) => n.toLocaleString("zh-CN", { maximumFractionDigits: 2 });
  function calc(mode) {
    $("#scenario").textContent =
      mode === "demo"
        ? "虚构数字，仅演算。可改任意一项。"
        : mode === "clear"
          ? "等待输入，数据只在当前页面计算。"
          : "本次试算含手动输入，数据不上传。";
    if (
      all.some((e) => !e.value || !e.validity.valid || e.valueAsNumber > 1e10)
    )
      return ($("#answer").textContent = "请填完 7 项非负数，无费用的项填 0。");
    const [gross, fees, cost, lead, make, fix, rate] = all.map(
      (e) => e.valueAsNumber,
    );
    const h = lead + make + fix,
      take = gross - fees - cost,
      room = take - rate * h;
    if (!h)
      return ($("#answer").textContent = "请补充实际投入时间，合计需大于 0。");
    $("#answer").innerHTML =
      `<strong>¥${fmt(take / h)} / 小时</strong>现金结余 ¥${fmt(take)}，共 ${fmt(h)} 小时。按期望时薪计，${room >= 0 ? "多出" : "还差"} ¥${fmt(Math.abs(room))}。多返工一小时后约为 ¥${fmt(take / (h + 1))} / 小时。`;
  }
  $("#calc").onsubmit = (e) => e.preventDefault();
  $("#calc").oninput = () => calc();
  $("#example").onclick = () => {
    all.forEach((el, i) => (el.value = [600, 30, 20, 1, 3, 1, 100][i]));
    calc("demo");
  };
  $("#clear").onclick = () => {
    $("#calc").reset();
    calc("clear");
  };
  calc("clear");
})();
