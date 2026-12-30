/* 2일차 ② 빈칸을 채우는 50분 — 영업운영그룹 업무교육 자료 11장 (screen.html · screen_3x1.html 공용)
   · 휴식 장(break3) 다음에 edu1~edu11로 들어갑니다.
   · 클리커(→): edu2 영상 재생 → 다음 장 / edu3 사람들이 채운 빈칸 사진 → 다음 장 / edu9 만들기 4단계 → 다음 장
   · 마우스: edu1 목차·아래 이동줄로 바로 가기, edu3 빈칸 입력, edu8 서류를 누르면 빈칸 채우기, edu9 그림을 누르면 크게 */
const EDU = (function () {
  const DEFS = "<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><defs><linearGradient id=\"edg\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#fdf6d2\"/><stop offset=\".62\" stop-color=\"#fdf0b8\"/><stop offset=\"1\" stop-color=\"#f1de96\"/></linearGradient><g id=\"edbt\">\n  <ellipse cx=\"450\" cy=\"905\" rx=\"300\" ry=\"22\" fill=\"#e6c14a\"/>\n  <path d=\"M292 120 C270 250 120 380 100 520 L800 520 C780 380 630 250 608 120Z\" fill=\"url(#edg)\"/>\n  <path d=\"M112 566 C130 700 180 800 200 880 Q206 905 236 905 L664 905 Q694 905 700 880 C720 800 770 700 788 566Z\" fill=\"url(#edg)\"/>\n  <rect x=\"82\" y=\"512\" width=\"736\" height=\"60\" rx=\"26\" fill=\"#f8e7a0\"/><rect x=\"82\" y=\"548\" width=\"736\" height=\"24\" rx=\"12\" fill=\"#ead27a\"/>\n  <path d=\"M268 62 Q268 40 292 40 L608 40 Q632 40 632 62 L624 124 Q622 136 608 136 L292 136 Q278 136 276 124Z\" fill=\"#1d6b3c\"/>\n  <path d=\"M276 62 Q450 84 624 62\" fill=\"none\" stroke=\"#3f9562\" stroke-width=\"7\"/>\n  <path d=\"M330 170 C305 280 215 370 180 470\" fill=\"none\" stroke=\"#fff\" stroke-width=\"20\" stroke-linecap=\"round\" opacity=\".8\"/></g></defs></svg>";
  const SECS = [
  "<div class=\"r\"></div>\n <img class=\"l\" src=\"edu/logo-white.png\" alt=\"GoodRich\">\n <p class=\"d\">2027. 1. 9 업무교육</p><h1>빈칸을<br>채우는<br>50분</h1>\n <img class=\"o\" src=\"edu/owl-pencil.png\" alt=\"\">\n <div id=\"ed-toc\"></div>",
  "<h2>같은 우유, 새로운 마시는 법</h2>\n <div class=\"v\"><video id=\"ed-vid\" src=\"edu/opening.mp4\" poster=\"edu/opening-poster.jpg\" preload=\"metadata\" playsinline controls></video></div>\n <button id=\"ed-play\" aria-label=\"영상 재생\"><i></i></button>",
  "<svg viewBox=\"0 0 900 940\" aria-label=\"빈칸 우유\">\n  <use href=\"#edbt\"/>\n  <g id=\"ed-lab\" font-family=\"EdPT,sans-serif\" font-weight=\"800\" text-anchor=\"middle\"></g>\n </svg>\n <h2 class=\"q\">무슨 맛 우유?</h2>\n <input id=\"ed-inp\" maxlength=\"4\" placeholder=\"ㅏㅏㅏ\" autocomplete=\"off\" aria-label=\"빈칸에 넣을 말\"><span class=\"m\">맛</span>\n <button id=\"ed-show\">사람들이 채운 빈칸</button>\n <div id=\"ed-ph\"><h2>비워 두니, 고객이 채운 이름</h2>\n  <img src=\"edu/milk-1.jpg\" style=\"left:110px;top:230px;width:640px;height:740px\" alt=\"삼각김밥맛 우유\">\n  <img src=\"edu/milk-2.jpg\" style=\"left:774px;top:230px;width:506px;height:358px\" alt=\"핫하다맛 우유\">\n  <img src=\"edu/milk-3.jpg\" style=\"left:1304px;top:230px;width:506px;height:358px\" alt=\"감탄할맛 우유\">\n  <img src=\"edu/milk-4.jpg\" style=\"left:774px;top:612px;width:506px;height:358px\" alt=\"아자자맛 우유\">\n  <img src=\"edu/milk-5.jpg\" style=\"left:1304px;top:612px;width:506px;height:358px\" alt=\"반해라맛 우유\"></div>",
  "<h2>GoodRich One 모바일 위촉</h2><p class=\"date\">2026. 12. 11 오픈</p>\n <ol class=\"flow\"><li><b>1</b>본인인증</li><li><b>2</b>기본정보</li><li><b>3</b>서울보증 동의</li><li><b>4</b>소속조직</li><li><b>5</b>서류 제출</li><li><b>6</b>전자서명</li><li><b>7</b>보험사 협회서류</li><li><b>8</b>위촉희망일</li></ol>\n <div class=\"ph\" style=\"left:1330px\"><img src=\"edu/goodrich-one.jpg\" alt=\"GoodRich One 첫 화면\"></div>",
  "<h2>고객용 보이는 ARS</h2><p class=\"date\">2027. 1. 4 오픈</p>\n <ol class=\"flow\"><li>보험료 납입</li><li>보험계약 문의, 변경</li><li>보험관계자 변경</li><li>담당설계사 찾기</li><li>신계약 가입문의</li><li>증명서 발급</li><li>입사문의</li><li>기타 상담</li></ol>\n <div class=\"ph\" style=\"left:1330px\"><img src=\"edu/ars.jpg\" alt=\"보이는 ARS 첫 화면\"></div>",
  "<div class=\"a\"><strong>RP용<br>보이는 ARS</strong></div>\n <div class=\"b\"><img src=\"edu/owl-phone.png\" alt=\"\"></div>",
  "<div class=\"a\"><p>우유의 빈칸</p><strong>참여의<br>재미</strong><svg viewBox=\"0 0 900 940\"><use href=\"#edbt\"/><g font-family=\"EdPT\" font-weight=\"800\" fill=\"#1d6b3c\" font-size=\"118\" text-anchor=\"middle\"><text x=\"225\" y=\"462\">ㅏ</text><text x=\"330\" y=\"462\">ㅏ</text><text x=\"435\" y=\"462\">ㅏ</text><text x=\"545\" y=\"462\">맛</text></g></svg></div>\n <div class=\"b\"><p>필수 3종의 빈칸</p><strong>청약확정<br>불가</strong><div class=\"m3\"><i><span class=\"sq\"></span></i><i><span class=\"sq\"></span></i><i><span class=\"sq\"></span></i></div></div>",
  "<h2>청약확정 전 필수 3종</h2>\n <button class=\"doc\" style=\"left:110px\"><span>개인정보<br>처리동의서</span><span class=\"sq\"></span><u></u><u></u><u></u></button>\n <button class=\"doc\" style=\"left:740px\"><span>금융소비자보호를<br>위한 계약체결<br>고지의무 확인서</span><span class=\"sq\"></span><u></u><u></u><u></u></button>\n <button class=\"doc\" style=\"left:1370px\"><span>보험상품<br>비교·설명<br>확인서</span><span class=\"sq\"></span><u></u><u></u><u></u></button>\n <div id=\"ed-res\" aria-live=\"polite\">하나라도 누락 시 청약확정 불가</div>",
  "<h2>필수 3종 만들기</h2><img class=\"logo\" src=\"edu/logo-orange.png\" alt=\"GoodRich\">\n <div id=\"ed-st\"></div><img class=\"p\" id=\"ed-sti\" alt=\"필수 3종 만드는 화면\">",
  "<div class=\"a\"><strong>올치가이드<br>주임단 업무 메뉴</strong></div>\n <div class=\"b\"><img src=\"edu/owl-book.png\" alt=\"\"></div>",
  "<h1>빈칸 채우기 완료</h1><ul id=\"ed-end\"></ul><img src=\"edu/owl-check.png\" alt=\"\">"
];
  /* 목차: 이름, 시간(분), 시작 화면, 끝 화면 */
  const T = [["오프닝", 3, 2, 3], ["GoodRich One", 8, 4, 4], ["보이는 ARS", 8, 5, 6], ["필수 3종", 15, 7, 9], ["올치가이드 주임단 메뉴", 3, 10, 10], ["정리·질문", 3, 11, 11]];
  const STEP = [["필수3종서류<br>신규생성", "edu/step-1.jpg"], ["청약상품 검색<br>비교상품 자동 입력", "edu/step-2.jpg"], ["계피 동일 표시<br>계약자 정보 입력·저장", "edu/step-3.jpg"], ["문자 전송 또는<br>확인서 다운로드", "edu/step-4.jpg"]];
  const TITLES = ["빈칸을 채우는 50분", "오프닝 · 같은 우유, 새로운 마시는 법", "오프닝 · 무슨 맛 우유?", "GoodRich One 모바일 위촉", "고객용 보이는 ARS", "RP용 보이는 ARS", "우유의 빈칸, 필수 3종의 빈칸", "청약확정 전 필수 3종", "필수 3종 만들기", "올치가이드 주임단 업무 메뉴", "빈칸 채우기 완료 · 질문"];
  const TIMES = ["09:55", "09:55 ~ 09:58", "09:55 ~ 09:58", "09:58 ~ 10:06", "10:06 ~ 10:14", "10:06 ~ 10:14", "10:14 ~ 10:29", "10:14 ~ 10:29", "10:14 ~ 10:29", "10:29 ~ 10:32", "10:32 ~ 10:35"];
  const NOTES = [
    "② 빈칸을 채우는 50분 시작. 교육 담당자를 소개하고 마이크를 넘깁니다. 오른쪽 목차를 누르면 그 순서로 바로 갑니다. 순서(40분): 오프닝 3분 → GoodRich One 8분 → 보이는 ARS 8분 → 필수 3종 15분 → 올치가이드 주임단 메뉴 3분 → 정리·질문 3분. 이어서 10:35에 소비자보호팀 민원처리 10분.",
    "클리커(→) 한 번: 영상 재생(약 1분) · 한 번 더: 다음 장. 영상이 나오지 않으면 화면의 재생 단추를 누릅니다.",
    "빈칸에 참석자가 부르는 이름을 적으면(4글자까지) 우유에 바로 나타납니다. 클리커(→) 한 번: 사람들이 채운 빈칸 사진 · 한 번 더: 다음 장.",
    "GoodRich One 모바일 위촉 8단계 (2026. 12. 11 오픈).",
    "고객용 보이는 ARS 메뉴 8가지 (2027. 1. 4 오픈).",
    "RP용 보이는 ARS.",
    "우유의 빈칸은 참여의 재미, 필수 3종의 빈칸은 청약확정 불가로 이어집니다.",
    "서류를 하나씩 누르면 빈칸이 채워지고, 셋이 모두 채워지면 아래 띠가 '필수 3종 완료, 청약확정 진행'으로 바뀝니다. 클리커(→)는 바로 다음 장으로 갑니다.",
    "클리커(→)를 누를 때마다 만들기 4단계가 차례로 나오고, 네 번째 다음에 다음 장으로 갑니다. 그림을 누르면 크게 보입니다.",
    "올치가이드 주임단 업무 메뉴.",
    "정리와 질문 3분. 끝나면 담당자께 감사 인사를 드리고, 10:35에 소비자보호팀 '민원처리 프로세스'로 이어 갑니다."];
  const N = SECS.length, q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
  const num = id => { const m = /^edu(\d+)$/.exec(id || ""); return m ? +m[1] : 0; };
  const max = id => ({ 2: 1, 3: 1, 9: STEP.length - 1 })[num(id)] || 0;
  let far = 0, vid = null;
  const send = o => { if (chan) chan.postMessage({ ed: o }); };
  const refresh = () => { draw(curId()); broadcast(); renderSide(); };

  function build(beforeId) {
    const anchor = document.querySelector('.sl[data-id="' + beforeId + '"]'), at = DECK.findIndex(d => d.id === beforeId);
    if (!anchor || at < 0) return;
    document.body.insertAdjacentHTML("afterbegin", DEFS);
    const nav = T.map((t, i) => '<button data-ed="' + t[2] + '" data-i="' + i + '">' + t[0].replace(" 주임단 메뉴", "") + "</button>").join("");
    const add = SECS.map((h, k) => {
      const d = document.createElement("div"); d.className = "sl"; d.dataset.id = "edu" + (k + 1);
      d.innerHTML = '<section class="ed" id="ed' + (k + 1) + '">' + h + (k ? '<div class="ed-bar"><button data-ed="1">목차</button><nav class="ed-jump">' + nav + '</nav><span class="ed-pg">' + (k + 1) + " / " + N + "</span></div>" : "") + "</section>";
      anchor.before(d);
      return { id: "edu" + (k + 1), title: TITLES[k], section: "2일차 ② 빈칸을 채우는 50분", time: "2일차 " + TIMES[k], notes: NOTES[k] };
    });
    DECK.splice(at, 0, ...add);
    q("#ed-toc").innerHTML = T.map(t => '<button data-ed="' + t[2] + '"><span class="sq"></span>' + t[0] + "<b>" + t[1] + "분</b></button>").join("") + '<button data-go="claim1"><span class="sq"></span>민원처리<b>10분</b></button>';
    q("#ed-end").innerHTML = T.slice(1, 5).map(t => '<li><span class="sq"></span>' + t[0] + "</li>").join("");
    q("#ed-st").innerHTML = STEP.map((s, i) => '<button data-i="' + i + '">' + s[0] + "</button>").join("");
    qa(".ed-bar").forEach((b, k) => b.querySelectorAll(".ed-jump button").forEach((x, i) => x.classList.toggle("on", k + 2 >= T[i][2] && k + 2 <= T[i][3])));
    wire(); label();
  }
  function wire() {
    vid = q("#ed-vid");
    document.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".ed button"); if (!b) return; if (b.dataset.ed) goId("edu" + b.dataset.ed); if (b.dataset.go) goId(b.dataset.go); b.blur(); });
    q("#ed-st").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { S.step = +b.dataset.i; refresh(); } });
    q("#ed-sti").onclick = () => { const on = !q("#ed-sti").classList.contains("big"); big(on); send({ big: on }); };
    q("#ed-show").onclick = () => { S.step = 1; refresh(); };
    q("#ed-play").onclick = () => { S.step = 1; refresh(); };
    /* 영상: 뒤쪽 빈 화면 전에 멈춤 */
    vid.onplay = () => { q("#ed-play").style.display = "none"; };
    vid.ontimeupdate = () => { if (vid.currentTime > 64) stop(); };
    q("#ed-inp").oninput = () => { label(); send({ milk: q("#ed-inp").value }); };
    q("#ed-inp").addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.isComposing) e.target.blur();
      if (["ArrowRight", "PageDown", "ArrowLeft", "PageUp"].includes(e.code)) { e.preventDefault(); e.target.blur(); if (/Right|Down/.test(e.code)) next(); else prev(); }
    });
    qa("#ed8 .doc").forEach(d => d.onclick = () => { d.querySelector(".sq").classList.toggle("f"); docs(); send({ docs: qa("#ed8 .doc .sq").map(x => x.classList.contains("f")) }); });
    setTimeout(() => chan && chan.addEventListener("message", e => {   /* chan은 build 뒤에 만들어짐 */
      const o = e.data && e.data.ed; if (!o) return;
      if ("milk" in o) { q("#ed-inp").value = o.milk; label(); }
      if (o.docs) { qa("#ed8 .doc .sq").forEach((x, i) => x.classList.toggle("f", !!o.docs[i])); docs(); }
      if ("big" in o) big(o.big);
    }), 0);
  }
  const big = on => q("#ed-sti").classList.toggle("big", on);
  function stop() { vid.pause(); vid.currentTime = 0; q("#ed-play").style.display = "block"; }
  function docs() { const ok = qa("#ed8 .doc .sq.f").length === 3, r = q("#ed-res"); r.classList.toggle("ok", ok); r.textContent = ok ? "필수 3종 완료, 청약확정 진행" : "하나라도 누락 시 청약확정 불가"; }
  /* 우유 이름 */
  function label() {
    const v = q("#ed-inp").value.trim(), c = [...(v || "ㅏㅏㅏ")], g = q("#ed-lab"); g.textContent = "";
    const w = !v ? 92 : c.length > 3 ? 96 : 112, all = c.length * w + 108 + 136; let x = 450 - all / 2;
    const put = (t, sz, fill, dx, rot, o) => {
      const e = document.createElementNS("http://www.w3.org/2000/svg", "text");
      e.setAttribute("font-size", sz); e.setAttribute("fill", fill); e.setAttribute("x", x + dx / 2); e.setAttribute("y", 462);
      if (rot) e.setAttribute("transform", `rotate(${rot} ${x + dx / 2} 420)`);
      if (o) { e.setAttribute("fill", "none"); e.setAttribute("stroke", "#1d6b3c"); e.setAttribute("stroke-width", 5); }
      e.textContent = t; g.append(e); x += dx;
    };
    c.forEach((t, i) => put(t, v ? w * 1.02 : 118, v ? "#262626" : "#1d6b3c", w, v ? [-5, 3, -3, 4][i] : 0));
    put("맛", 106, "#1d6b3c", 108, 0); put("우유", 74, "", 136, 0, 1);
  }
  function draw(id) {
    const n = num(id);
    if (n === 2 && S.step > 0 && !PRESENTER && vid.paused) { const p = vid.play(); if (p && p.catch) p.catch(() => { q("#ed-play").style.display = "block"; }); }
    if (n === 3) { q("#ed-ph").classList.toggle("on", S.step > 0); if (S.step > 0) q("#ed-inp").blur(); }
    if (n === 9) { const k = Math.min(S.step, STEP.length - 1), im = q("#ed-sti"); if (im.getAttribute("src") !== STEP[k][1]) im.src = STEP[k][1]; qa("#ed-st button").forEach((b, i) => b.classList.toggle("on", i === k)); }
  }
  /* 장이 바뀔 때마다 부름: 들어온 방향에 맞춰 단계를 정하고, 떠난 장의 영상은 멈춤 */
  function show(id, prevI, i, quiet) {
    const n = num(id); document.body.classList.toggle("edu-on", n > 1);
    if (!vid) return;
    if (n !== 2 && !vid.paused) stop();
    if (!n) return;
    if (prevI !== i) {
      if (!quiet) S.step = prevI > i && n !== 2 ? max(id) : 0;
      if (n === 2) stop();
      if (n === 9) big(false);
      if (n === 8 && prevI < i) { qa("#ed8 .doc .sq").forEach(x => x.classList.remove("f")); docs(); }
    }
    far = Math.max(far, n);
    qa("#ed-toc [data-ed] .sq").forEach((x, k) => x.classList.toggle("f", far > T[k][3] || far === N));
    draw(id);
  }
  const step = (id, d) => { const k = S.step + d; if (!num(id) || k < 0 || k > max(id) || (num(id) === 2 && d < 0)) return false; S.step = k; refresh(); return true; };
  const label2 = id => ({ 2: S.step < 1 ? "영상 재생 (약 1분)" : "", 3: S.step < 1 ? "사람들이 채운 빈칸 사진" : "", 9: S.step < STEP.length - 1 ? "만들기 " + (S.step + 2) + "단계 · " + STEP[S.step + 1][0].replace("<br>", " ") : "" })[num(id)] || "";
  return { build, show, step, nextLabel: label2, ids: SECS.map((_, k) => "edu" + (k + 1)) };
})();
