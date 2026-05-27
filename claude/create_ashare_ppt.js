const pptxgen = require("pptxgenjs");

let pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Claude Code";
pres.title = "中国A股市场投资指南";
pres.subject = "A-Share Market Overview";

// ===== COLOR PALETTE =====
// Chinese red & gold theme
const C = {
  red:      "C41E3A",
  darkRed:  "8B1A2B",
  gold:     "D4A843",
  lightRed: "FEF0F0",
  cream:    "FFF8F0",
  white:    "FFFFFF",
  dark:     "1A1A2E",
  gray:     "64748B",
  lightBg:  "FAFAFA",
  navy:     "1E2761",
  green:    "16A34A",
  orange:   "EA580C",
  blue:     "2563EB",
  darkBg:   "1A1A2E",
  text:     "334155",
  muted:    "94A3B8",
};

// ===== HELPER FUNCTIONS =====
const mkShadow = () => ({ type: "outer", color: "000000", blur: 4, offset: 2, angle: 135, opacity: 0.1 });
const goldShadow = () => ({ type: "outer", color: "D4A843", blur: 8, offset: 0, angle: 0, opacity: 0.3 });

function addSlideNumber(slide, num, total) {
  slide.addText(`${num} / ${total}`, {
    x: 8.5, y: 5.2, w: 1.2, h: 0.35,
    fontSize: 9, color: C.gray, align: "right", fontFace: "Arial"
  });
}

function addSectionDivider(slide) {
  slide.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 4.8, w: 9, h: 0.04, fill: { color: C.gold } });
}

const TOTAL_SLIDES = 13;

// ==========================================
// SLIDE 1: TITLE
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.darkBg };

  // Decorative top bar
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: C.gold } });

  // Large decorative circle (subtle)
  slide.addShape(pres.shapes.OVAL, {
    x: 6.5, y: -1.5, w: 5, h: 5,
    fill: { color: C.red, transparency: 85 }
  });
  slide.addShape(pres.shapes.OVAL, {
    x: -1.5, y: 3, w: 4, h: 4,
    fill: { color: C.gold, transparency: 90 }
  });

  // Gold accent line
  slide.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 1.5, w: 1.2, h: 0.06, fill: { color: C.gold } });

  // Title
  slide.addText("中国A股市场", {
    x: 0.8, y: 1.7, w: 7, h: 1.0,
    fontSize: 44, fontFace: "Arial", color: C.white, bold: true,
    margin: 0
  });
  slide.addText("投资指南", {
    x: 0.8, y: 2.5, w: 7, h: 0.8,
    fontSize: 36, fontFace: "Arial", color: C.gold, bold: true,
    margin: 0
  });

  // Subtitle
  slide.addText("从基础到进阶的全面解读", {
    x: 0.8, y: 3.5, w: 6, h: 0.5,
    fontSize: 16, fontFace: "Arial", color: C.muted, margin: 0
  });

  // Date
  slide.addText("2026年5月", {
    x: 0.8, y: 4.6, w: 3, h: 0.4,
    fontSize: 12, fontFace: "Arial", color: C.gray, margin: 0
  });

  addSlideNumber(slide, 1, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 2: AGENDA
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.white };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });

  slide.addText("目录", {
    x: 0.8, y: 0.3, w: 4, h: 0.7,
    fontSize: 32, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.95, w: 0.8, h: 0.04, fill: { color: C.gold } });

  const agendaItems = [
    "什么是A股？——定义与核心特征",
    "A股市场发展历程",
    "两大交易所：上交所与深交所",
    "主要市场指数",
    "板块结构全景",
    "交易规则详解",
    "北向资金与外资参与",
    "市场热点与趋势",
    "A股投资策略",
    "风险提示",
    "总结与展望"
  ];

  slide.addText(
    agendaItems.map((item, i) => ({
      text: `${String(i + 1).padStart(2, "0")}  ${item}`,
      options: { bullet: false, breakLine: true, fontSize: 14, fontFace: "Arial", color: C.text }
    })),
    { x: 0.8, y: 1.3, w: 8.4, h: 3.8, valign: "top", lineSpacingMultiple: 1.4 }
  );

  addSectionDivider(slide);
  addSlideNumber(slide, 2, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 3: WHAT IS A-SHARE
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.lightBg };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });

  // Section header
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.red } });
  slide.addText("什么是A股？", {
    x: 0.3, y: 0.2, w: 5, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  // Definition card
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.9, w: 9, h: 1.2,
    fill: { color: C.white }, shadow: mkShadow()
  });
  slide.addText("A股，即人民币普通股票，是由中国境内公司发行、在境内交易所上市、以人民币认购和交易的股票。", {
    x: 0.8, y: 1.0, w: 8.4, h: 1.0,
    fontSize: 14, fontFace: "Arial", color: C.text, valign: "middle", margin: 0
  });

  // Key features
  const features = [
    { title: "境内上市", desc: "在上海或深圳证券交易所上市交易" },
    { title: "人民币计价", desc: "以人民币认购、报价和交易" },
    { title: "中国公民主导", desc: "长期以来以境内投资者为主" },
    { title: "T+1交易", desc: "当日买入，次日方可卖出" }
  ];

  features.forEach((f, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 4.6;
    const y = 2.4 + row * 1.3;

    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 4.3, h: 1.1,
      fill: { color: C.white }, shadow: mkShadow()
    });
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 0.06, h: 1.1, fill: { color: C.red }
    });
    slide.addText(f.title, {
      x: x + 0.2, y: y + 0.1, w: 3.8, h: 0.4,
      fontSize: 15, fontFace: "Arial", color: C.red, bold: true, margin: 0
    });
    slide.addText(f.desc, {
      x: x + 0.2, y: y + 0.5, w: 3.8, h: 0.4,
      fontSize: 12, fontFace: "Arial", color: C.gray, margin: 0
    });
  });

  addSectionDivider(slide);
  addSlideNumber(slide, 3, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 4: DEVELOPMENT HISTORY
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.white };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.red } });
  slide.addText("A股市场发展历程", {
    x: 0.3, y: 0.2, w: 5, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const milestones = [
    { year: "1990", event: "上交所、深交所相继成立，中国股市诞生" },
    { year: "2005", event: "股权分置改革启动，全流通时代来临" },
    { year: "2014", event: "沪港通开通，外资进入A股的重要通道" },
    { year: "2016", event: "深港通开通，进一步扩大互联互通" },
    { year: "2018", event: "A股纳入MSCI新兴市场指数，国际化里程碑" },
    { year: "2019", event: "科创板开板，注册制试点启动" },
    { year: "2021", event: "北交所成立，打造服务创新型中小企业主阵地" },
    { year: "2023", event: "全面注册制落地，资本市场基础制度深化改革" }
  ];

  // Timeline line
  slide.addShape(pres.shapes.RECTANGLE, { x: 1.6, y: 1.1, w: 0.04, h: 4.2, fill: { color: C.red } });

  milestones.forEach((m, i) => {
    const y = 1.1 + i * 0.52;

    // Dot on timeline
    slide.addShape(pres.shapes.OVAL, {
      x: 1.48, y: y + 0.12, w: 0.28, h: 0.28,
      fill: { color: i === milestones.length - 1 ? C.gold : C.red }
    });

    // Year
    slide.addText(m.year, {
      x: 0.2, y, w: 1.2, h: 0.4,
      fontSize: 13, fontFace: "Arial", color: C.red, bold: true, align: "right", margin: 0
    });

    // Event
    slide.addText(m.event, {
      x: 2.0, y, w: 7.5, h: 0.4,
      fontSize: 12, fontFace: "Arial", color: C.text, margin: 0
    });
  });

  addSectionDivider(slide);
  addSlideNumber(slide, 4, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 5: TWO EXCHANGES
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.lightBg };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.red } });
  slide.addText("两大交易所：上交所 vs 深交所", {
    x: 0.3, y: 0.2, w: 8, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  // SH Exchange
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.0, w: 4.2, h: 4.0,
    fill: { color: C.white }, shadow: mkShadow()
  });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.0, w: 4.2, h: 0.7, fill: { color: C.red } });
  slide.addText("上海证券交易所", {
    x: 0.7, y: 1.05, w: 3.8, h: 0.6,
    fontSize: 16, fontFace: "Arial", color: C.white, bold: true, margin: 0
  });
  slide.addText("SSE / 沪市", {
    x: 0.7, y: 1.55, w: 3.8, h: 0.35,
    fontSize: 10, fontFace: "Arial", color: C.gold, margin: 0
  });
  slide.addText([
    { text: "主板", options: { bold: true, breakLine: true, fontSize: 13, color: C.dark } },
    { text: "大型蓝筹、国有企业为主", options: { fontSize: 11, color: C.gray, breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 6 } },
    { text: "科创板", options: { bold: true, breakLine: true, fontSize: 13, color: C.dark } },
    { text: "科技创新企业、注册制试点", options: { fontSize: 11, color: C.gray, breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 6 } },
    { text: "知名企业", options: { bold: true, breakLine: true, fontSize: 13, color: C.dark } },
    { text: "茅台、工商银行、中国石油等", options: { fontSize: 11, color: C.gray } },
  ], { x: 0.7, y: 2.0, w: 3.8, h: 2.8, valign: "top", margin: 0 });

  // SZ Exchange
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 5.3, y: 1.0, w: 4.2, h: 4.0,
    fill: { color: C.white }, shadow: mkShadow()
  });
  slide.addShape(pres.shapes.RECTANGLE, { x: 5.3, y: 1.0, w: 4.2, h: 0.7, fill: { color: C.gold } });
  slide.addText("深圳证券交易所", {
    x: 5.5, y: 1.05, w: 3.8, h: 0.6,
    fontSize: 16, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });
  slide.addText("SZSE / 深市", {
    x: 5.5, y: 1.55, w: 3.8, h: 0.35,
    fontSize: 10, fontFace: "Arial", color: C.gray, margin: 0
  });
  slide.addText([
    { text: "主板", options: { bold: true, breakLine: true, fontSize: 13, color: C.dark } },
    { text: "中型企业、制造业为主", options: { fontSize: 11, color: C.gray, breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 6 } },
    { text: "创业板", options: { bold: true, breakLine: true, fontSize: 13, color: C.dark } },
    { text: "成长型创新创业企业", options: { fontSize: 11, color: C.gray, breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 6 } },
    { text: "知名企业", options: { bold: true, breakLine: true, fontSize: 13, color: C.dark } },
    { text: "宁德时代、比亚迪、迈瑞医疗等", options: { fontSize: 11, color: C.gray } },
  ], { x: 5.5, y: 2.0, w: 3.8, h: 2.8, valign: "top", margin: 0 });

  addSectionDivider(slide);
  addSlideNumber(slide, 5, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 6: MARKET INDICES
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.white };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.red } });
  slide.addText("主要市场指数", {
    x: 0.3, y: 0.2, w: 5, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const indices = [
    { name: "上证指数", code: "000001", desc: "上交所全部上市股票，A股最权威的基准指数", color: C.red },
    { name: "沪深300", code: "000300", desc: "沪深两市市值最大、流动性最好的300只股票", color: C.blue },
    { name: "深证成指", code: "399001", desc: "深交所代表性股票价格指数", color: C.green },
    { name: "创业板指", code: "399006", desc: "创业板最具代表性的100只股票", color: C.orange },
    { name: "科创50", code: "000688", desc: "科创板市值大、流动性好的50只股票", color: C.gold },
    { name: "北证50", code: "899050", desc: "北交所最具代表性的50只股票", color: C.navy },
  ];

  indices.forEach((idx, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.5 + col * 3.1;
    const y = 0.9 + row * 2.2;

    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 2.8, h: 1.9,
      fill: { color: C.lightBg }, shadow: mkShadow()
    });
    // Top accent
    slide.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.8, h: 0.06, fill: { color: idx.color } });

    slide.addText(idx.name, {
      x: x + 0.15, y: y + 0.2, w: 2.5, h: 0.4,
      fontSize: 18, fontFace: "Arial", color: C.dark, bold: true, margin: 0
    });
    slide.addText(idx.code, {
      x: x + 0.15, y: y + 0.55, w: 2.5, h: 0.3,
      fontSize: 10, fontFace: "Arial", color: C.gray, margin: 0
    });
    slide.addText(idx.desc, {
      x: x + 0.15, y: y + 0.9, w: 2.5, h: 0.8,
      fontSize: 11, fontFace: "Arial", color: C.text, margin: 0
    });
  });

  addSectionDivider(slide);
  addSlideNumber(slide, 6, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 7: MARKET STRUCTURE
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.lightBg };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.red } });
  slide.addText("板块结构全景", {
    x: 0.3, y: 0.2, w: 5, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const boards = [
    {
      name: "主板", location: "沪市 / 深市",
      desc: "规模较大、成熟期企业",
      rules: "核准制 → 注册制", feat: "蓝筹股聚集地",
      color: C.red
    },
    {
      name: "科创板", location: "上交所",
      desc: "硬科技、高研发投入企业",
      rules: "注册制", feat: "允许未盈利企业上市",
      color: C.blue
    },
    {
      name: "创业板", location: "深交所",
      desc: "成长型创新创业企业",
      rules: "注册制", feat: "更具成长性、高波动",
      color: C.green
    },
    {
      name: "北交所", location: "北京",
      desc: "创新型中小企业",
      rules: "注册制", feat: "与新三板互联互通",
      color: C.gold
    }
  ];

  boards.forEach((b, i) => {
    const x = 0.5 + i * 2.35;

    // Card
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y: 0.9, w: 2.1, h: 3.8,
      fill: { color: C.white }, shadow: mkShadow()
    });
    // Header
    slide.addShape(pres.shapes.RECTANGLE, { x, y: 0.9, w: 2.1, h: 0.65, fill: { color: b.color } });
    slide.addText(b.name, {
      x: x + 0.1, y: 0.95, w: 1.9, h: 0.55,
      fontSize: 16, fontFace: "Arial", color: C.white, bold: true, margin: 0
    });

    slide.addText(b.location, {
      x: x + 0.1, y: 1.65, w: 1.9, h: 0.3,
      fontSize: 10, fontFace: "Arial", color: C.gray, margin: 0
    });

    slide.addText([
      { text: "定位", options: { bold: true, fontSize: 11, color: C.dark, breakLine: true } },
      { text: b.desc, options: { fontSize: 11, color: C.text, breakLine: true } },
      { text: " ", options: { breakLine: true, fontSize: 4 } },
      { text: "发行制度", options: { bold: true, fontSize: 11, color: C.dark, breakLine: true } },
      { text: b.rules, options: { fontSize: 11, color: C.text, breakLine: true } },
      { text: " ", options: { breakLine: true, fontSize: 4 } },
      { text: "特点", options: { bold: true, fontSize: 11, color: C.dark, breakLine: true } },
      { text: b.feat, options: { fontSize: 11, color: C.text } },
    ], { x: x + 0.1, y: 2.0, w: 1.9, h: 2.5, valign: "top", margin: 0 });
  });

  addSectionDivider(slide);
  addSlideNumber(slide, 7, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 8: TRADING RULES
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.white };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.red } });
  slide.addText("交易规则详解", {
    x: 0.3, y: 0.2, w: 5, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const rules = [
    { label: "交易时间", value: "09:30-11:30 上午 / 13:00-15:00 下午" },
    { label: "交易单位", value: "100股（1手）为一整数倍" },
    { label: "报价单位", value: "A股：0.01元" },
    { label: "涨跌幅限制", value: "主板 ±10% / 科创板 ±20% / 北交所 ±30%" },
    { label: "交易制度", value: "T+1（当日买入，次一交易日才能卖出）" },
    { label: "交易费用", value: "印花税（卖出时0.05%）+ 券商佣金（约0.01%-0.03%）" },
    { label: "大宗交易", value: "单笔交易数量≥30万股或金额≥200万元" },
    { label: "盘后定价", value: "15:05-15:30 盘后固定价格交易" },
  ];

  // Table-like layout
  rules.forEach((r, i) => {
    const y = 0.9 + i * 0.52;
    const bgColor = i % 2 === 0 ? C.lightBg : C.white;

    slide.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 9, h: 0.48, fill: { color: bgColor } });
    slide.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 2.2, h: 0.48, fill: { color: C.red, transparency: 90 } });

    slide.addText(r.label, {
      x: 0.6, y, w: 2.0, h: 0.48,
      fontSize: 13, fontFace: "Arial", color: C.red, bold: true, valign: "middle", margin: 0
    });
    slide.addText(r.value, {
      x: 2.8, y, w: 6.5, h: 0.48,
      fontSize: 12, fontFace: "Arial", color: C.text, valign: "middle", margin: 0
    });
  });

  addSectionDivider(slide);
  addSlideNumber(slide, 8, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 9: NORTHBOUND & FOREIGN CAPITAL
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.lightBg };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.red } });
  slide.addText("北向资金与外资参与", {
    x: 0.3, y: 0.2, w: 6, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  // Info cards
  const cards = [
    {
      title: "互联互通机制",
      items: [
        "沪港通（2014年开通）",
        "深港通（2016年开通）",
        "内地与香港股市双向开放",
        "每日额度：沪股通520亿元，深股通520亿元"
      ],
      color: C.blue
    },
    {
      title: "国际化进程",
      items: [
        "2018年纳入MSCI新兴市场指数",
        "2019年纳入富时罗素",
        "2020年纳入标普道琼斯",
        "A股在MSCI中权重持续提升"
      ],
      color: C.green
    },
    {
      title: "外资影响力",
      items: [
        "北向资金日均成交约1000-1500亿元",
        "外资持股市值约3万亿元",
        "被市场视为'聪明钱'风向标",
        "偏好消费、医药、新能源等龙头"
      ],
      color: C.red
    },
    {
      title: "QFII/RQFII",
      items: [
        "合格境外机构投资者制度",
        "额度限制已全面取消",
        "可投资范围持续扩大",
        "适用境外养老金、主权基金等长线资金"
      ],
      color: C.gold
    }
  ];

  cards.forEach((c, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 4.6;
    const y = 0.8 + row * 2.3;

    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 4.3, h: 2.0,
      fill: { color: C.white }, shadow: mkShadow()
    });
    // Left accent
    slide.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.06, h: 2.0, fill: { color: c.color } });

    slide.addText(c.title, {
      x: x + 0.2, y: y + 0.1, w: 3.8, h: 0.4,
      fontSize: 14, fontFace: "Arial", color: c.color, bold: true, margin: 0
    });

    slide.addText(
      c.items.map((item, idx) => ({
        text: item,
        options: { bullet: true, breakLine: idx < c.items.length - 1, fontSize: 11, color: C.text }
      })),
      { x: x + 0.2, y: y + 0.5, w: 3.9, h: 1.4, valign: "top", margin: 0 }
    );
  });

  addSectionDivider(slide);
  addSlideNumber(slide, 9, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 10: TRENDS
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.white };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.red } });
  slide.addText("市场热点与趋势", {
    x: 0.3, y: 0.2, w: 6, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const trends = [
    { icon: "新", title: "新质生产力", desc: "科技创新引领产业升级，AI、半导体、高端制造成为核心驱动力" },
    { icon: "绿", title: "绿色发展", desc: "双碳目标下，新能源产业链、储能、碳交易市场持续扩张" },
    { icon: "改", title: "制度改革", desc: "全面注册制落地、分红监管加强、退市制度完善推动优胜劣汰" },
    { icon: "开", title: "高水平开放", desc: "互联互通扩容、衍生品市场开放、国际指数权重提升" },
    { icon: "数", title: "数字经济", desc: "数字产业化与产业数字化加速，数据要素市场化配置改革" },
    { icon: "养", title: "养老金融", desc: "个人养老金制度落地，长线资金入市渠道拓宽" },
  ];

  trends.forEach((t, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.5 + col * 3.1;
    const y = 0.85 + row * 2.3;

    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 2.8, h: 2.0,
      fill: { color: C.lightBg }, shadow: mkShadow()
    });

    // Icon circle
    slide.addShape(pres.shapes.OVAL, {
      x: x + 1.0, y: y + 0.15, w: 0.7, h: 0.7,
      fill: { color: C.red }
    });
    slide.addText(t.icon, {
      x: x + 1.0, y: y + 0.18, w: 0.7, h: 0.65,
      fontSize: 16, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });

    slide.addText(t.title, {
      x: x + 0.15, y: y + 0.95, w: 2.5, h: 0.35,
      fontSize: 14, fontFace: "Arial", color: C.dark, bold: true, align: "center", margin: 0
    });
    slide.addText(t.desc, {
      x: x + 0.15, y: y + 1.25, w: 2.5, h: 0.65,
      fontSize: 11, fontFace: "Arial", color: C.text, align: "center", margin: 0
    });
  });

  addSectionDivider(slide);
  addSlideNumber(slide, 10, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 11: INVESTMENT STRATEGIES
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.lightBg };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.red } });
  slide.addText("A股投资策略", {
    x: 0.3, y: 0.2, w: 5, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const strategies = [
    {
      title: "价值投资", accent: C.blue,
      items: [
        "关注低估值、高股息蓝筹股",
        "以PB/PE等指标筛选",
        "长期持有，穿越周期"
      ]
    },
    {
      title: "成长投资", accent: C.green,
      items: [
        "挖掘高增长赛道",
        "关注营收和利润增速",
        "侧重科技、医药、新能源"
      ]
    },
    {
      title: "趋势交易", accent: C.orange,
      items: [
        "技术分析与动量策略",
        "关注量价关系和资金流向",
        "适合短线波段操作"
      ]
    },
    {
      title: "指数投资", accent: C.red,
      items: [
        "ETF定投，分散风险",
        "跟踪沪深300/中证500等",
        "费率低，适合初学者"
      ]
    },
    {
      title: "行业轮动", accent: C.gold,
      items: [
        "根据经济周期配置行业",
        "关注政策驱动型机会",
        "景气度投资为核心"
      ]
    },
    {
      title: "量化投资", accent: C.navy,
      items: [
        "程序化交易与因子模型",
        "多因子选股 + 风险控制",
        "机构化趋势明显"
      ]
    }
  ];

  strategies.forEach((s, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.5 + col * 3.1;
    const y = 0.85 + row * 2.3;

    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 2.8, h: 2.0,
      fill: { color: C.white }, shadow: mkShadow()
    });
    slide.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.8, h: 0.06, fill: { color: s.accent } });

    slide.addText(s.title, {
      x: x + 0.15, y: y + 0.2, w: 2.5, h: 0.4,
      fontSize: 15, fontFace: "Arial", color: C.dark, bold: true, margin: 0
    });

    slide.addText(
      s.items.map((item, idx) => ({
        text: item,
        options: { bullet: true, breakLine: idx < s.items.length - 1, fontSize: 11, color: C.text }
      })),
      { x: x + 0.15, y: y + 0.65, w: 2.5, h: 1.2, valign: "top", margin: 0 }
    );
  });

  addSectionDivider(slide);
  addSlideNumber(slide, 11, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 12: RISK DISCLAIMER
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.darkBg };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: C.gold } });

  slide.addText("风险提示", {
    x: 0.8, y: 0.4, w: 8, h: 0.7,
    fontSize: 28, fontFace: "Arial", color: C.white, bold: true, margin: 0
  });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 1.05, w: 1.0, h: 0.04, fill: { color: C.gold } });

  const risks = [
    "市场风险：股市波动可能导致投资本金损失，过往业绩不代表未来表现",
    "政策风险：宏观经济政策、监管政策调整可能影响市场走势",
    "流动性风险：部分小市值股票可能存在流动性不足的问题",
    "行业风险：特定行业可能面临技术变革、政策变化等冲击",
    "汇率风险：对于通过互联互通机制投资的外资，人民币汇率波动会影响收益",
    "操作风险：不了解交易规则可能导致的失误，建议充分学习后再投资"
  ];

  slide.addText(
    risks.map((item, idx) => ({
      text: `⚠  ${item}`,
      options: { bullet: false, breakLine: idx < risks.length - 1, fontSize: 13, color: "CBD5E1", fontFace: "Arial" }
    })),
    { x: 0.8, y: 1.3, w: 8.4, h: 3.5, valign: "top", lineSpacingMultiple: 1.6 }
  );

  // Bottom disclaimer
  slide.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 4.6, w: 9, h: 0.5, fill: { color: C.red, transparency: 80 } });
  slide.addText("本文档仅供参考，不构成投资建议。投资有风险，入市需谨慎。", {
    x: 0.8, y: 4.6, w: 8.4, h: 0.5,
    fontSize: 11, fontFace: "Arial", color: C.gold, align: "center", valign: "middle", margin: 0
  });

  addSlideNumber(slide, 12, TOTAL_SLIDES);
})();

// ==========================================
// SLIDE 13: SUMMARY
// ==========================================
(() => {
  const slide = pres.addSlide();
  slide.background = { color: C.lightBg };

  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.red } });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.red } });
  slide.addText("总结与展望", {
    x: 0.3, y: 0.2, w: 5, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  // Key takeaways
  const takeaways = [
    { num: "01", title: "全球第二大股市", desc: "A股总市值超80万亿元，仅次于美股，是中国经济的重要晴雨表" },
    { num: "02", title: "制度日趋完善", desc: "全面注册制、退市新规、分红监管等改革持续深化市场基础制度" },
    { num: "03", title: "开放持续扩大", desc: "互联互通、国际指数纳入、外资准入放宽，A股国际化水平不断提升" },
    { num: "04", title: "结构分化加剧", desc: "龙头溢价与尾部折价并存，专业化投资和风险管理日益重要" },
  ];

  takeaways.forEach((t, i) => {
    const y = 0.9 + i * 1.05;

    slide.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y, w: 9, h: 0.85,
      fill: { color: C.white }, shadow: mkShadow()
    });

    // Number circle
    slide.addShape(pres.shapes.OVAL, {
      x: 0.65, y: y + 0.15, w: 0.55, h: 0.55,
      fill: { color: C.red }
    });
    slide.addText(t.num, {
      x: 0.65, y: y + 0.15, w: 0.55, h: 0.55,
      fontSize: 14, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });

    slide.addText(t.title, {
      x: 1.4, y: y + 0.08, w: 7.5, h: 0.35,
      fontSize: 15, fontFace: "Arial", color: C.dark, bold: true, margin: 0
    });
    slide.addText(t.desc, {
      x: 1.4, y: y + 0.4, w: 7.5, h: 0.35,
      fontSize: 11, fontFace: "Arial", color: C.gray, margin: 0
    });
  });

  // Bottom CTA
  slide.addShape(pres.shapes.RECTANGLE, { x: 2.5, y: 4.6, w: 5, h: 0.5, fill: { color: C.red } });
  slide.addText("理性投资  长期配置  行稳致远", {
    x: 2.5, y: 4.6, w: 5, h: 0.5,
    fontSize: 13, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
  });

  addSlideNumber(slide, 13, TOTAL_SLIDES);
})();

// ===== WRITE FILE =====
pres.writeFile({ fileName: "/Volumes/SSD.A/Documents/AI/claude/中国A股市场投资指南.pptx" })
  .then(() => console.log("PPT generated successfully!"))
  .catch(err => console.error("Error:", err));
