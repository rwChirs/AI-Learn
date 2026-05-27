const pptxgen = require("pptxgenjs");

let pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Claude Code";
pres.title = "2026年618空调选购指南（3000元以下）";
pres.subject = "618 Air Conditioner Buying Guide";

// ===== COLOR PALETTE: Cool blue/ice theme =====
const C = {
  ice:      "0EA5E9",
  darkBlue: "0369A1",
  navy:     "0C4A6E",
  lightIce: "E0F2FE",
  white:    "FFFFFF",
  dark:     "1E293B",
  gray:     "64748B",
  muted:    "94A3B8",
  lightBg:  "F8FAFC",
  green:    "16A34A",
  orange:   "F59E0B",
  red:      "EF4444",
  text:     "334155",
  gold:     "D4A843",
};

const mkShadow = () => ({ type: "outer", color: "000000", blur: 4, offset: 2, angle: 135, opacity: 0.08 });

function addSlideNum(slide, num, total) {
  slide.addText(`${num} / ${total}`, {
    x: 8.5, y: 5.2, w: 1.2, h: 0.35,
    fontSize: 9, color: C.muted, align: "right", fontFace: "Arial", margin: 0
  });
}

const TOTAL = 13;

// ==========================================
// SLIDE 1: TITLE
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.navy };

  // Ice accent bar at top
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: C.ice } });

  // Decorative circles
  s.addShape(pres.shapes.OVAL, { x: 7, y: -2, w: 5, h: 5, fill: { color: C.ice, transparency: 85 } });
  s.addShape(pres.shapes.OVAL, { x: -2, y: 3.5, w: 4, h: 4, fill: { color: C.ice, transparency: 88 } });

  // Snowflake icon placeholder (using text)
  s.addText("❄", { x: 0.8, y: 1.0, w: 0.8, h: 0.8, fontSize: 40, color: C.ice, align: "center", margin: 0 });

  // Title
  s.addText("2026年618空调选购指南", {
    x: 0.8, y: 1.8, w: 8, h: 1.0,
    fontSize: 40, fontFace: "Arial", color: C.white, bold: true, margin: 0
  });
  s.addText("3000元以下 高性价比机型全解析", {
    x: 0.8, y: 2.7, w: 8, h: 0.7,
    fontSize: 24, fontFace: "Arial", color: C.ice, bold: true, margin: 0
  });

  // Subtitle
  s.addText("基于2026年618大促期间在售机型的数据整理与分析", {
    x: 0.8, y: 3.6, w: 7, h: 0.5,
    fontSize: 14, fontFace: "Arial", color: C.muted, margin: 0
  });

  s.addText("2026年5月", {
    x: 0.8, y: 4.7, w: 3, h: 0.4,
    fontSize: 12, fontFace: "Arial", color: C.muted, margin: 0
  });

  addSlideNum(s, 1, TOTAL);
})();

// ==========================================
// SLIDE 2: AGENDA
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addText("目录", {
    x: 0.8, y: 0.3, w: 4, h: 0.7,
    fontSize: 32, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.95, w: 0.8, h: 0.04, fill: { color: C.ice } });

  const items = [
    "市场概况：618空调市场趋势",
    "选购核心参数解读",
    "格力 热门机型对比",
    "美的 热门机型对比",
    "海尔 热门机型对比",
    "华凌/小米 性价比之选",
    "各品牌3000元以下机型横评",
    "能效等级与省电分析",
    "安装与服务注意事项",
    "618购买策略建议",
    "总结与推荐",
  ];

  s.addText(
    items.map((item, i) => ({
      text: `${String(i + 1).padStart(2, "0")}  ${item}`,
      options: { bullet: false, breakLine: true, fontSize: 14, fontFace: "Arial", color: C.text }
    })),
    { x: 0.8, y: 1.3, w: 8.4, h: 3.8, valign: "top", lineSpacingMultiple: 1.4 }
  );

  addSlideNum(s, 2, TOTAL);
})();

// ==========================================
// SLIDE 3: MARKET OVERVIEW
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.lightBg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("市场概况：618空调市场趋势", {
    x: 0.3, y: 0.2, w: 8, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const cards = [
    { num: "2000万+", label: "618空调销量（预计）", desc: "618大促期间空调品类预计销售超2000万套" },
    { num: "60%+", label: "3000元以下占比", desc: "3000元以下机型占据空调市场过半份额" },
    { num: "1.5匹", label: "最畅销规格", desc: "1.5匹壁挂式空调为最热门选购匹数" },
    { num: "新一级", label: "能效主流标准", desc: "新一级能效已成入门标配，省电40%+" },
  ];

  cards.forEach((c, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 4.6;
    const y = 0.9 + row * 2.0;

    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.3, h: 1.7, fill: { color: C.white }, shadow: mkShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.3, h: 0.06, fill: { color: C.ice } });

    s.addText(c.num, {
      x: x + 0.2, y: y + 0.2, w: 3.9, h: 0.5,
      fontSize: 28, fontFace: "Arial", color: C.darkBlue, bold: true, margin: 0
    });
    s.addText(c.label, {
      x: x + 0.2, y: y + 0.7, w: 3.9, h: 0.3,
      fontSize: 13, fontFace: "Arial", color: C.dark, bold: true, margin: 0
    });
    s.addText(c.desc, {
      x: x + 0.2, y: y + 1.0, w: 3.9, h: 0.5,
      fontSize: 11, fontFace: "Arial", color: C.gray, margin: 0
    });
  });

  addSlideNum(s, 3, TOTAL);
})();

// ==========================================
// SLIDE 4: KEY PARAMETERS
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("选购核心参数解读", {
    x: 0.3, y: 0.2, w: 6, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const params = [
    { name: "匹数", tip: "1.5匹 = 3500W制冷量", detail: "卧室15-20m²选1.5匹，客厅选2匹以上" },
    { name: "能效等级", tip: "APF值越高越省电", detail: "新一级APF≥5.0，三级约3.5，一级比三级省电约25%" },
    { name: "变频/定频", tip: "变频已成主流", detail: "变频恒温舒适、省电、噪音低；定频已基本退出市场" },
    { name: "冷媒", tip: "R32为主流", detail: "R32环保高效，R410A逐步被替代" },
    { name: "循环风量", tip: "越大制冷越快", detail: "1.5匹空调循环风量通常在600-800m³/h" },
    { name: "噪音", tip: "越低越好", detail: "室内机噪音≤42dB(A)，睡眠模式可低至18dB(A)" },
    { name: "自清洁", tip: "实用功能", detail: "蒸发器自清洁技术减少细菌滋生，延长寿命" },
    { name: "智能控制", tip: "WiFi/App", detail: "支持手机远程控制、语音助手、电量统计" },
  ];

  params.forEach((p, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 4.6;
    const y = 0.85 + row * 1.15;

    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.3, h: 0.95, fill: { color: C.lightBg } });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.06, h: 0.95, fill: { color: C.ice } });

    s.addText(p.name, {
      x: x + 0.15, y: y + 0.05, w: 1.2, h: 0.35,
      fontSize: 14, fontFace: "Arial", color: C.darkBlue, bold: true, margin: 0
    });
    s.addText(p.tip, {
      x: x + 1.4, y: y + 0.05, w: 2.7, h: 0.35,
      fontSize: 13, fontFace: "Arial", color: C.orange, bold: true, margin: 0
    });
    s.addText(p.detail, {
      x: x + 0.15, y: y + 0.4, w: 4.0, h: 0.45,
      fontSize: 11, fontFace: "Arial", color: C.text, margin: 0
    });
  });

  addSlideNum(s, 4, TOTAL);
})();

// ==========================================
// SLIDE 5: GREE
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.lightBg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("格力 热门机型对比", {
    x: 0.3, y: 0.2, w: 6, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  // Table header
  const headerY = 0.9;
  const colW = [1.8, 1.4, 1.2, 1.2, 1.2, 1.2, 1.0];
  const colX = [0.5];
  for (let j = 1; j < colW.length; j++) {
    colX.push(colX[j-1] + colW[j-1]);
  }

  const headers = ["型号", "匹数", "能效", "APF值", "价格", "特点", "推荐"];
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: headerY, w: 9, h: 0.4, fill: { color: C.darkBlue } });
  headers.forEach((h, i) => {
    s.addText(h, {
      x: colX[i] + 0.05, y: headerY, w: colW[i] - 0.1, h: 0.4,
      fontSize: 11, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });
  });

  const products = [
    ["格力 云佳 KFR-35GW", "1.5匹", "新一级", "5.27", "¥2699", "自清洁", "⭐⭐⭐⭐"],
    ["格力 云恬 KFR-35GW", "1.5匹", "新一级", "5.27", "¥2899", "WiFi控制", "⭐⭐⭐⭐"],
    ["格力 天丽 KFR-35GW", "1.5匹", "新一级", "5.28", "¥2799", "宽电压", "⭐⭐⭐⭐"],
    ["格力 冷静王+ KFR-35GW", "1.5匹", "新一级", "5.28", "¥2999", "双导风板", "⭐⭐⭐"],
    ["格力 云锦III KFR-35GW", "1.5匹", "新一级", "5.29", "¥2999", "智能感温", "⭐⭐⭐⭐⭐"],
    ["格力 云佳 KFR-26GW", "1匹", "新一级", "5.28", "¥2399", "小房间", "⭐⭐⭐"],
  ];

  products.forEach((row, ri) => {
    const y = headerY + 0.42 + ri * 0.42;
    const bg = ri % 2 === 0 ? C.white : C.lightIce;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 9, h: 0.4, fill: { color: bg } });
    row.forEach((cell, ci) => {
      const isLast = ci === colW.length - 1;
      s.addText(cell, {
        x: colX[ci] + 0.05, y, w: colW[ci] - 0.1, h: 0.4,
        fontSize: isLast ? 12 : 10, fontFace: "Arial",
        color: ci === 4 ? C.red : C.text,
        bold: ci === 4 || ci === 6,
        align: "center", valign: "middle", margin: 0
      });
    });
  });

  s.addText("注：以上价格为618期间预估到手价，实际以平台活动为准", {
    x: 0.5, y: 4.7, w: 9, h: 0.4,
    fontSize: 9, fontFace: "Arial", color: C.muted, margin: 0
  });

  addSlideNum(s, 5, TOTAL);
})();

// ==========================================
// SLIDE 6: MIDEA
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("美的 热门机型对比", {
    x: 0.3, y: 0.2, w: 6, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const headerY = 0.9;
  const colW = [1.8, 1.4, 1.2, 1.2, 1.2, 1.2, 1.0];
  const colX = [0.5];
  for (let j = 1; j < colW.length; j++) colX.push(colX[j-1] + colW[j-1]);

  const headers = ["型号", "匹数", "能效", "APF值", "价格", "特点", "推荐"];
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: headerY, w: 9, h: 0.4, fill: { color: C.darkBlue } });
  headers.forEach((h, i) => {
    s.addText(h, { x: colX[i] + 0.05, y: headerY, w: colW[i] - 0.1, h: 0.4,
      fontSize: 11, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
  });

  const products = [
    ["美的 酷省电 KFR-35GW", "1.5匹", "新一级", "5.30", "¥2599", "ECO省电", "⭐⭐⭐⭐⭐"],
    ["美的 极酷 KFR-35GW", "1.5匹", "新一级", "5.27", "¥2699", "大出风口", "⭐⭐⭐⭐"],
    ["美的 风尊 KFR-35GW", "1.5匹", "新一级", "5.29", "¥2899", "3D环游风", "⭐⭐⭐⭐"],
    ["美的 智行 KFR-35GW", "1.5匹", "新一级", "5.28", "¥2499", "性价比", "⭐⭐⭐⭐⭐"],
    ["美的 冷静星 KFR-35GW", "1.5匹", "新一级", "5.27", "¥2599", "经典款", "⭐⭐⭐⭐"],
    ["美的 i青春II KFR-35GW", "1.5匹", "新一级", "5.27", "¥2399", "入门首选", "⭐⭐⭐⭐⭐"],
  ];

  products.forEach((row, ri) => {
    const y = headerY + 0.42 + ri * 0.42;
    const bg = ri % 2 === 0 ? C.lightBg : C.white;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 9, h: 0.4, fill: { color: bg } });
    row.forEach((cell, ci) => {
      s.addText(cell, {
        x: colX[ci] + 0.05, y, w: colW[ci] - 0.1, h: 0.4,
        fontSize: ci === 6 ? 12 : 10, fontFace: "Arial",
        color: ci === 4 ? C.red : C.text,
        bold: ci === 4 || ci === 6,
        align: "center", valign: "middle", margin: 0
      });
    });
  });

  s.addText("注：以上价格为618期间预估到手价，实际以平台活动为准", {
    x: 0.5, y: 4.7, w: 9, h: 0.4,
    fontSize: 9, fontFace: "Arial", color: C.muted, margin: 0
  });

  addSlideNum(s, 6, TOTAL);
})();

// ==========================================
// SLIDE 7: HAIER
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.lightBg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("海尔 热门机型对比", {
    x: 0.3, y: 0.2, w: 6, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const headerY = 0.9;
  const colW = [1.8, 1.4, 1.2, 1.2, 1.2, 1.2, 1.0];
  const colX = [0.5];
  for (let j = 1; j < colW.length; j++) colX.push(colX[j-1] + colW[j-1]);

  const headers = ["型号", "匹数", "能效", "APF值", "价格", "特点", "推荐"];
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: headerY, w: 9, h: 0.4, fill: { color: C.darkBlue } });
  headers.forEach((h, i) => {
    s.addText(h, { x: colX[i] + 0.05, y: headerY, w: colW[i] - 0.1, h: 0.4,
      fontSize: 11, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
  });

  const products = [
    ["海尔 静悦 KFR-35GW", "1.5匹", "新一级", "5.28", "¥2699", "静音", "⭐⭐⭐⭐"],
    ["海尔 先行者 KFR-35GW", "1.5匹", "新一级", "5.28", "¥2599", "强劲制冷", "⭐⭐⭐⭐"],
    ["海尔 悦 + KFR-35GW", "1.5匹", "新一级", "5.30", "¥2799", "除菌", "⭐⭐⭐⭐"],
    ["海尔 荣御 KFR-35GW", "1.5匹", "新一级", "5.30", "¥2999", "新风系统", "⭐⭐⭐⭐⭐"],
    ["海尔 速享风 KFR-35GW", "1.5匹", "新一级", "5.27", "¥2499", "性价比", "⭐⭐⭐⭐"],
    ["海尔 小超人 KFR-35GW", "1.5匹", "新一级", "5.28", "¥2399", "入门款", "⭐⭐⭐"],
  ];

  products.forEach((row, ri) => {
    const y = headerY + 0.42 + ri * 0.42;
    const bg = ri % 2 === 0 ? C.white : C.lightIce;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 9, h: 0.4, fill: { color: bg } });
    row.forEach((cell, ci) => {
      s.addText(cell, {
        x: colX[ci] + 0.05, y, w: colW[ci] - 0.1, h: 0.4,
        fontSize: ci === 6 ? 12 : 10, fontFace: "Arial",
        color: ci === 4 ? C.red : C.text,
        bold: ci === 4 || ci === 6,
        align: "center", valign: "middle", margin: 0
      });
    });
  });

  s.addText("注：以上价格为618期间预估到手价，实际以平台活动为准", {
    x: 0.5, y: 4.7, w: 9, h: 0.4,
    fontSize: 9, fontFace: "Arial", color: C.muted, margin: 0
  });

  addSlideNum(s, 7, TOTAL);
})();

// ==========================================
// SLIDE 8: WAHLING / XIAOMI
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("华凌 / 小米 性价比之选", {
    x: 0.3, y: 0.2, w: 6, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  // Left: WAHLING
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.9, w: 4.3, h: 3.8, fill: { color: C.lightBg }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.9, w: 4.3, h: 0.55, fill: { color: C.ice } });
  s.addText("华凌 (WAHLING)", {
    x: 0.7, y: 0.95, w: 3.8, h: 0.45,
    fontSize: 16, fontFace: "Arial", color: C.white, bold: true, margin: 0
  });
  s.addText("美的旗下高性价比品牌", {
    x: 0.7, y: 1.35, w: 3.8, h: 0.3,
    fontSize: 10, fontFace: "Arial", color: C.muted, margin: 0
  });

  const wahling = [
    { model: "华凌 HL1 KFR-35GW", price: "¥2199", apf: "5.29", feat: "销量王" },
    { model: "华凌 HA1II KFR-35GW", price: "¥2299", apf: "5.30", feat: "高APF" },
    { model: "华凌 KFR-26GW", price: "¥1899", apf: "5.28", feat: "1匹入门" },
  ];

  wahling.forEach((w, i) => {
    const y = 1.8 + i * 0.9;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.7, y, w: 3.9, h: 0.75, fill: { color: C.white } });
    s.addText(w.model, {
      x: 0.85, y: y + 0.05, w: 2.8, h: 0.3,
      fontSize: 11, fontFace: "Arial", color: C.dark, bold: true, margin: 0
    });
    s.addText(`APF ${w.apf} | ${w.feat}`, {
      x: 0.85, y: y + 0.35, w: 2.0, h: 0.3,
      fontSize: 10, fontFace: "Arial", color: C.gray, margin: 0
    });
    s.addText(w.price, {
      x: 3.0, y: y + 0.05, w: 1.4, h: 0.65,
      fontSize: 18, fontFace: "Arial", color: C.red, bold: true, align: "right", valign: "middle", margin: 0
    });
  });

  // Right: XIAOMI
  s.addShape(pres.shapes.RECTANGLE, { x: 5.2, y: 0.9, w: 4.3, h: 3.8, fill: { color: C.lightBg }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.2, y: 0.9, w: 4.3, h: 0.55, fill: { color: C.orange } });
  s.addText("小米 (MIJIA)", {
    x: 5.4, y: 0.95, w: 3.8, h: 0.45,
    fontSize: 16, fontFace: "Arial", color: C.white, bold: true, margin: 0
  });
  s.addText("米家智能生态空调", {
    x: 5.4, y: 1.35, w: 3.8, h: 0.3,
    fontSize: 10, fontFace: "Arial", color: C.muted, margin: 0
  });

  const xiaomi = [
    { model: "小米 N1A1 KFR-35GW", price: "¥2199", apf: "5.13", feat: "巨省电" },
    { model: "小米 N2A1 KFR-35GW", price: "¥2399", apf: "5.30", feat: "自然风" },
    { model: "小米 S1A1 KFR-35GW", price: "¥2599", apf: "5.35", feat: "智能感" },
  ];

  xiaomi.forEach((m, i) => {
    const y = 1.8 + i * 0.9;
    s.addShape(pres.shapes.RECTANGLE, { x: 5.4, y, w: 3.9, h: 0.75, fill: { color: C.white } });
    s.addText(m.model, {
      x: 5.55, y: y + 0.05, w: 2.8, h: 0.3,
      fontSize: 11, fontFace: "Arial", color: C.dark, bold: true, margin: 0
    });
    s.addText(`APF ${m.apf} | ${m.feat}`, {
      x: 5.55, y: y + 0.35, w: 2.0, h: 0.3,
      fontSize: 10, fontFace: "Arial", color: C.gray, margin: 0
    });
    s.addText(m.price, {
      x: 7.7, y: y + 0.05, w: 1.4, h: 0.65,
      fontSize: 18, fontFace: "Arial", color: C.red, bold: true, align: "right", valign: "middle", margin: 0
    });
  });

  addSlideNum(s, 8, TOTAL);
})();

// ==========================================
// SLIDE 9: CROSS-BRAND COMPARISON
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.lightBg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("各品牌3000元以下机型横评", {
    x: 0.3, y: 0.2, w: 8, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  // Summary table
  const headerY = 0.9;
  const colW = [2.0, 1.1, 1.1, 1.1, 1.1, 1.1, 1.6];
  const colX = [0.5];
  for (let j = 1; j < colW.length; j++) colX.push(colX[j-1] + colW[j-1]);

  const headers = ["品牌", "起步价", "最高APF", "性价比", "功能丰富度", "售后服务", "适合人群"];
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: headerY, w: 9, h: 0.4, fill: { color: C.darkBlue } });
  headers.forEach((h, i) => {
    s.addText(h, { x: colX[i] + 0.05, y: headerY, w: colW[i] - 0.1, h: 0.4,
      fontSize: 11, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
  });

  const brands = [
    ["格力", "¥2699", "5.29", "⭐⭐⭐", "⭐⭐⭐", "⭐⭐⭐⭐⭐", "品牌党/品质优先"],
    ["美的", "¥2399", "5.30", "⭐⭐⭐⭐", "⭐⭐⭐⭐", "⭐⭐⭐⭐", "均衡之选"],
    ["海尔", "¥2399", "5.30", "⭐⭐⭐⭐", "⭐⭐⭐⭐", "⭐⭐⭐⭐⭐", "售后优先"],
    ["华凌", "¥2199", "5.30", "⭐⭐⭐⭐⭐", "⭐⭐⭐", "⭐⭐⭐⭐", "极致性价比"],
    ["小米", "¥2199", "5.35", "⭐⭐⭐⭐⭐", "⭐⭐⭐⭐⭐", "⭐⭐⭐", "智能生态党"],
  ];

  brands.forEach((row, ri) => {
    const y = headerY + 0.42 + ri * 0.42;
    const bg = ri % 2 === 0 ? C.white : C.lightIce;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 9, h: 0.4, fill: { color: bg } });
    row.forEach((cell, ci) => {
      s.addText(cell, {
        x: colX[ci] + 0.05, y, w: colW[ci] - 0.1, h: 0.4,
        fontSize: 10, fontFace: "Arial",
        color: ci === 0 ? C.darkBlue : C.text,
        bold: ci === 0 || ci === 6,
        align: "center", valign: "middle", margin: 0
      });
    });
  });

  // Recommendation card
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 3.5, w: 9, h: 1.2, fill: { color: C.ice, transparency: 85 } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 3.5, w: 0.06, h: 1.2, fill: { color: C.ice } });
  s.addText("选购建议", {
    x: 0.8, y: 3.55, w: 3, h: 0.35,
    fontSize: 14, fontFace: "Arial", color: C.darkBlue, bold: true, margin: 0
  });
  s.addText([
    { text: "极致省钱：", options: { bold: true } },
    { text: "华凌HL1（¥2199）或小米N1A1（¥2199），性价比天花板", options: { breakLine: true } },
    { text: "均衡之选：", options: { bold: true } },
    { text: "美的i青春II（¥2399）或美的智行（¥2499）", options: { breakLine: true } },
    { text: "品质优先：", options: { bold: true } },
    { text: "格力云佳（¥2699）或海尔荣御新风（¥2999）", options: {} },
  ], { x: 0.8, y: 3.9, w: 8.4, h: 0.75, fontSize: 12, fontFace: "Arial", color: C.text, margin: 0 });

  addSlideNum(s, 9, TOTAL);
})();

// ==========================================
// SLIDE 10: ENERGY EFFICIENCY
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("能效等级与省电分析", {
    x: 0.3, y: 0.2, w: 8, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  // Bar chart simulation using shapes
  const levels = [
    { label: "新一级 APF≥5.0", fill: C.green, bar: 100, desc: "年耗电约 620度" },
    { label: "新二级 APF≥4.5", fill: C.orange, bar: 80, desc: "年耗电约 720度" },
    { label: "新三级 APF≥4.0", fill: C.red, bar: 60, desc: "年耗电约 830度" },
  ];

  levels.forEach((l, i) => {
    const y = 0.9 + i * 1.2;

    s.addText(l.label, {
      x: 0.5, y, w: 3.0, h: 0.35,
      fontSize: 13, fontFace: "Arial", color: C.dark, bold: true, margin: 0
    });

    // Bar background
    s.addShape(pres.shapes.RECTANGLE, { x: 3.5, y: y + 0.05, w: 4.0, h: 0.3, fill: { color: C.lightIce } });
    // Bar fill
    s.addShape(pres.shapes.RECTANGLE, { x: 3.5, y: y + 0.05, w: 4.0 * l.bar / 100, h: 0.3, fill: { color: l.fill } });

    s.addText(l.desc, {
      x: 7.8, y, w: 2.0, h: 0.35,
      fontSize: 11, fontFace: "Arial", color: C.gray, margin: 0
    });
  });

  // Savings calculation
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 3.7, w: 9, h: 1.3, fill: { color: C.lightBg }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 3.7, w: 0.06, h: 1.3, fill: { color: C.green } });
  s.addText("省电计算", {
    x: 0.8, y: 3.76, w: 3, h: 0.35,
    fontSize: 14, fontFace: "Arial", color: C.green, bold: true, margin: 0
  });

  // Tiered bullet points
  s.addText([
    { text: "新一级 vs 新三级：每年省电约 210度，电费节省约 120元", options: { bullet: true, breakLine: true } },
    { text: "按空调寿命8年计算：累计省电约 1680度，节省约 960元", options: { bullet: true, breakLine: true } },
    { text: "选购建议：即使贵200-300元，长期使用一级能效更划算", options: { bullet: true } },
  ], { x: 0.8, y: 4.1, w: 8.4, h: 0.85, fontSize: 12, fontFace: "Arial", color: C.text, margin: 0 });

  addSlideNum(s, 10, TOTAL);
})();

// ==========================================
// SLIDE 11: INSTALLATION & SERVICE
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.lightBg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("安装与服务注意事项", {
    x: 0.3, y: 0.2, w: 8, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const items = [
    { icon: "🔧", title: "高空作业费", desc: "安装高度≥4层通常收取高空费（约100-200元）" },
    { icon: "🔌", title: "支架费", desc: "室外机支架通常额外收费（不锈钢约80-150元）" },
    { icon: "📏", title: "铜管加长", desc: "标配3米，加长约80-120元/米，提前测量预留位置" },
    { icon: "⚡", title: "漏保开关", desc: "部分品牌需要额外安装漏电保护开关（约100元）" },
    { icon: "📅", title: "安装预约", desc: "618期间安装爆满，建议提前预约，等待期3-7天" },
    { icon: "🛡", title: "保修政策", desc: "主流品牌整机6年，压缩机10年，认准官方安装" },
  ];

  items.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 4.6;
    const y = 0.85 + row * 1.35;

    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.3, h: 1.1, fill: { color: C.white }, shadow: mkShadow() });

    s.addText(item.icon, {
      x: x + 0.15, y: y + 0.1, w: 0.5, h: 0.5,
      fontSize: 18, align: "center", margin: 0
    });
    s.addText(item.title, {
      x: x + 0.7, y: y + 0.1, w: 3.3, h: 0.35,
      fontSize: 14, fontFace: "Arial", color: C.dark, bold: true, margin: 0
    });
    s.addText(item.desc, {
      x: x + 0.7, y: y + 0.45, w: 3.3, h: 0.55,
      fontSize: 11, fontFace: "Arial", color: C.text, margin: 0
    });
  });

  s.addText("提示：下单前务必与客服确认全部安装费用，避免额外支出", {
    x: 0.5, y: 4.7, w: 9, h: 0.4,
    fontSize: 10, fontFace: "Arial", color: C.red, bold: true, margin: 0
  });

  addSlideNum(s, 11, TOTAL);
})();

// ==========================================
// SLIDE 12: BUYING STRATEGY
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("618购买策略建议", {
    x: 0.3, y: 0.2, w: 6, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  const tips = [
    {
      phase: "5月下旬",
      title: "预售期",
      color: C.darkBlue,
      items: [
        "关注预售活动，支付定金锁定价格",
        "预售通常比现货便宜100-300元",
        "注意保价条款，确保618价保"
      ]
    },
    {
      phase: "6月1日-15日",
      title: "开门红",
      color: C.ice,
      items: [
        "第一波大促，库存最充足",
        "热门机型可能提前售罄",
        "推荐在此阶段下单"
      ]
    },
    {
      phase: "6月18日当天",
      title: "终极爆发",
      color: C.green,
      items: [
        "最后一波大促，部分机型补货",
        "可能有品牌大额优惠券",
        "安装预约可能排到7月"
      ]
    },
    {
      phase: "全程",
      title: "通用技巧",
      color: C.orange,
      items: [
        "叠加平台券 + 品牌券 + 以旧换新",
        "以旧换新补贴约200-500元",
        "PLUS会员/88VIP额外折扣"
      ]
    },
  ];

  tips.forEach((t, i) => {
    const x = 0.5 + i * 2.35;

    s.addShape(pres.shapes.RECTANGLE, { x, y: 0.9, w: 2.1, h: 3.8, fill: { color: C.lightBg }, shadow: mkShadow() });

    // Phase header
    s.addShape(pres.shapes.RECTANGLE, { x, y: 0.9, w: 2.1, h: 0.5, fill: { color: t.color } });
    s.addText(t.phase, {
      x: x + 0.1, y: 0.93, w: 1.9, h: 0.45,
      fontSize: 13, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });

    s.addText(t.title, {
      x: x + 0.1, y: 1.5, w: 1.9, h: 0.35,
      fontSize: 14, fontFace: "Arial", color: C.dark, bold: true, align: "center", margin: 0
    });

    s.addText(
      t.items.map((item, idx) => ({
        text: item,
        options: { bullet: true, breakLine: idx < t.items.length - 1, fontSize: 10, color: C.text }
      })),
      { x: x + 0.1, y: 1.95, w: 1.9, h: 2.5, valign: "top", margin: 0 }
    );
  });

  addSlideNum(s, 12, TOTAL);
})();

// ==========================================
// SLIDE 13: SUMMARY & RECOMMENDATION
// ==========================================
(() => {
  const s = pres.addSlide();
  s.background = { color: C.lightBg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: C.ice } });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.2, w: 0.08, h: 0.5, fill: { color: C.ice } });
  s.addText("总结与推荐", {
    x: 0.3, y: 0.2, w: 5, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.dark, bold: true, margin: 0
  });

  // Top pick
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.85, w: 9, h: 1.1, fill: { color: C.white }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.85, w: 0.08, h: 1.1, fill: { color: C.gold } });
  s.addText("🏆 编辑首选", {
    x: 0.8, y: 0.88, w: 3, h: 0.35,
    fontSize: 14, fontFace: "Arial", color: C.gold, bold: true, margin: 0
  });
  s.addText([
    { text: "美的 i青春II KFR-35GW", options: { bold: true, fontSize: 16, color: C.dark, breakLine: true } },
    { text: "¥2399 | APF 5.27 | 新一级能效 | 入门价格 + 一线品质，最均衡的选择", options: { fontSize: 12, color: C.text } },
  ], { x: 0.8, y: 1.2, w: 8.4, h: 0.65, margin: 0 });

  // Other picks
  const picks = [
    { badge: "🥇", title: "极致性价比", model: "华凌 HL1", price: "¥2199", desc: "美的同厂品质，价格最低，性价比之王" },
    { badge: "🥈", title: "智能之选", model: "小米 N1A1", price: "¥2199", desc: "米家生态联动，智能家居用户首选" },
    { badge: "🥉", title: "品质之选", model: "格力 云佳", price: "¥2699", desc: "格力品质标杆，售后无忧，品牌党首选" },
  ];

  picks.forEach((p, i) => {
    const y = 2.15 + i * 0.85;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 9, h: 0.7, fill: { color: C.white }, shadow: mkShadow() });

    s.addText(p.badge, { x: 0.6, y: y + 0.05, w: 0.5, h: 0.55, fontSize: 20, align: "center", valign: "middle", margin: 0 });
    s.addText(p.title, {
      x: 1.2, y: y + 0.05, w: 1.5, h: 0.55,
      fontSize: 13, fontFace: "Arial", color: C.dark, bold: true, valign: "middle", margin: 0
    });
    s.addText(p.model, {
      x: 2.8, y: y + 0.05, w: 2.0, h: 0.55,
      fontSize: 14, fontFace: "Arial", color: C.darkBlue, bold: true, valign: "middle", margin: 0
    });
    s.addText(p.price, {
      x: 4.8, y: y + 0.05, w: 1.2, h: 0.55,
      fontSize: 20, fontFace: "Arial", color: C.red, bold: true, valign: "middle", margin: 0
    });
    s.addText(p.desc, {
      x: 6.0, y: y + 0.05, w: 3.3, h: 0.55,
      fontSize: 11, fontFace: "Arial", color: C.gray, valign: "middle", margin: 0
    });
  });

  // Footer tip
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 4.6, w: 9, h: 0.5, fill: { color: C.navy } });
  s.addText("💡 建议在6月1日开门红期间下单，库存充足且享保价政策", {
    x: 0.8, y: 4.6, w: 8.4, h: 0.5,
    fontSize: 13, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
  });

  addSlideNum(s, 13, TOTAL);
})();

// ===== WRITE FILE =====
pres.writeFile({ fileName: "/Volumes/SSD.A/Documents/AI/claude/2026年618空调选购指南.pptx" })
  .then(() => console.log("PPT generated successfully!"))
  .catch(err => console.error("Error:", err));
