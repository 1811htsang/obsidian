/*!
MIT License

Copyright (c) 2026 yuanfoudev

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
"use strict";
const xztModules = Object.create(null);
xztModules["obsidian/assets"] = {"crane":"<svg class=\"mark\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 36\" fill=\"#f6f3ed\" stroke=\"#913e2d\" stroke-width=\"1.55\" stroke-linejoin=\"round\">\n          <path class=\"wing-back\" d=\"M16 23 14 3 29 19Z\" fill=\"#ead6c8\"/>\n          <path d=\"M24 24 46 8 33 27 24 32Z\" fill=\"#f4e5da\"/>\n          <path d=\"M24 32 46 8 33 27Z\" fill=\"#d1ab95\"/>\n          <path d=\"M24 32 13 24 8 13 2 14 9 9 19 20Z\"/>\n          <path d=\"M9 9 13 24 24 32Z\" fill=\"#d1ab95\"/>\n          <g class=\"wing-front\">\n          <path d=\"M13 24 37 3 24 32Z\" fill=\"#fffaf2\"/>\n          <path d=\"M13 24 26 20 24 32Z\" fill=\"#ead6c8\"/>\n          </g>\n        </svg>","toggle":"<button id=\"readerToggle\" aria-label=\"排版设置\" aria-controls=\"readerPanel\" aria-expanded=\"false\" type=\"button\">\n            <svg aria-hidden=\"true\" viewBox=\"0 0 24 22\" width=\"24\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"1.65\">\n              <path d=\"M2 13 6.8 2h1L12.5 13M4 9h6.5M15.5 4H22m-6.5 5H22M2 18h20\"/>\n            </svg>\n            <span>排版</span>\n          </button>","panel":"<section id=\"readerPanel\" aria-label=\"排版设置\" hidden>\n          <button id=\"panelGrip\" type=\"button\" aria-label=\"收起排版设置\"></button>\n          <div class=\"reader-row\">\n            <span class=\"size-caption\">字号</span>\n            <div id=\"fontSizes\" role=\"group\" aria-label=\"字号\">\n              <button id=\"size-small\" type=\"button\" aria-pressed=\"false\">小</button>\n              <button id=\"size-medium\" type=\"button\" aria-pressed=\"true\">中</button>\n              <button id=\"size-large\" type=\"button\" aria-pressed=\"false\">大</button>\n            </div>\n          </div>\n          <div id=\"previewThemes\" class=\"swatches\" role=\"group\" aria-label=\"切换风格\"></div>\n        </section>"};
xztModules["obsidian/i18n"] = (function(module){
'use strict';
// XZT-OB-014 Translate interface strings only. Never translate user content.
let chinese=true;
function setLanguage(language) {
  chinese=/^zh(?:[-_]|$)/i.test(language || 'en');
}
function t(key) {
  return chinese ? key : (Object.hasOwn(en,key) ? en[key] : key);
}
const en={
  "正在加载网络图片…":"Loading remote images…",
  "网络图片未加载，已用占位符代替。":"Some remote images were skipped or unavailable. Placeholders are shown.",
  "由小纸条排版生成":"Typeset with Xiaozhitiao",
  "末页显示小纸条署名":"Credit Xiaozhitiao on the last page",
  "已隐藏。喜欢小纸条，也欢迎把它推荐给朋友。":"Credit hidden. If you like Xiaozhitiao, feel free to recommend it.",
  "保存 PDF":"Save PDF",
  "已保存 PDF":"PDF saved",
  " 页":" pages",
  " 个书签":" bookmarks",
  "导出全部内容为图片或 PDF…":"Export entire note as images or PDF…",
  "导出选中内容为 PDF…":"Export selection as PDF…",
  "部分公式无法排版，已保留原文。": "Some formulas could not be typeset. Their source is shown instead.",
  "部分本地图片缺失、过大或无法读取，已用占位符代替。": "Some local images are missing, too large, or unreadable. Check the placeholders.",
  "请先回到主窗口再打开预览": "Focus the main window and try again.",
  "请等待图片保存完成": "Wait for the images to finish saving.",
  "。": " ",
  "已导出 1 张图卡": "Saved 1 image",
  "小纸条 · ": "Xiaozhitiao · ",
  "无法载入头像，请重新选择": "Could not load the avatar. Choose another image.",
  "图片编码失败，请调小字号或选择分页": "Image encoding failed. Reduce the font size or use pages.",
  "无法复制此图片，请尝试保存或分页": "Could not copy the image. Try saving it or using pages.",
  "图片已复制到剪贴板": "Image copied to clipboard",
  "让纸鹤扇扇翅膀": "Flap the paper crane",
  "小纸条": "Xiaozhitiao",
  "上一张": "Previous page",
  "下一张": "Next page",
  "风格": "Style",
  "自定义": "Custom",
  "导出方式": "Layout",
  "长图": "Long image",
  "分页": "Pages",
  "图片比例": "Aspect ratio",
  "显示页码": "Page numbers",
  "文件名作为标题": "Use filename as title",
  "显示作者信息": "Show author",
  "启用水印": "Watermark",
  "更多设置": "More settings",
  "复制到剪贴板": "Copy image",
  "保存图片": "Save image",
  " 张": " pages",
  "复制当前页到剪贴板": "Copy page",
  "保存全部图片（": "Save all (",
  " 张）": ")",
  "长图无法生成": "Long image unavailable",
  "未找到 Georgia 或苹方，缺失字体使用系统回退": "Georgia or PingFang is missing. Using a fallback font.",
  "文字与背景同色，未保存。请更换颜色": "Text and background colors match. Choose another color to save.",
  "背景颜色": "Background",
  "文字颜色": "Text color",
  "字体": "Font",
  "系统黑体": "System sans",
  "苹方": "PingFang SC",
  "经典混排": "Classic mix",
  "正文字号": "Font size",
  "行距": "Line height",
  "倍": "×",
  "页边距": "Margins",
  "可输入 ": " must be between ",
  "，已恢复有效值": ". Restored the last valid value.",
  "字号和页边距按 1080 px 版面设置，随输出宽度等比缩放。": "Font size and margins scale with the output width from a 1080 px layout.",
  "正在导出 ": "Saving ",
  "已导出 ": "Saved ",
  " 张图卡": " images",
  "请到「下载 / 小纸条」查看图片": "Find your images in Downloads / 小纸条",
  "导出为图片…": "Export note as image…",
  "导出选中内容为图片": "Copy selection as image",
  "本次偏好未能保存": "Could not save settings",
  "未能加载小纸条字体，请重新启用插件": "Could not load the fonts. Re-enable the plugin.",
  "请先选中要导出的文字": "Select text first.",
  "未能复制长图，已保留预览。可保存图片或选择分页": "Could not copy the image. Save it or choose pages in the preview.",
  "共 ": "Total: ",
  " 张，请选择页面或导出全部": " pages. Select a page or save all.",
  "搜索库中的 PNG、JPG 或 WebP 图片": "Search for PNG, JPG or WebP images in this vault",
  "头像": "Avatar",
  "无法读取头像，请换一张 PNG、JPG 或 WebP 图片": "Choose a valid PNG, JPG or WebP image.",
  "上传": "Upload",
  "从库选择": "From vault",
  "移除头像": "Remove avatar",
  "昵称": "Name",
  "作者名称": "Display name",
  "简介": "Bio",
  "一句话介绍": "Short bio",
  "位置": "Position",
  "顶部": "Top",
  "底部": "Bottom",
  "对齐": "Alignment",
  "居左": "Left",
  "居中": "Center",
  "居右": "Right",
  "文字": "Text",
  "水印文字": "Watermark text",
  "颜色": "Color",
  "字号": "Size",
  "不透明度": "Opacity",
  "角度": "Angle",
  "密度": "Density",
  "稀疏": "Sparse",
  "适中": "Medium",
  "密集": "Dense",
  "图片宽度": "Image width",
  "默认 1080 px，可输入 ": "Default: 1080 px. Range: ",
  "图片宽度（px）": "Image width (px)",
  "请输入 ": "Enter an integer in the range ",
  " 之间的整数，已恢复原宽度": ". Restored the previous width.",
  "默认排版": "Default style",
  "默认模板": "Template",
  "自定义样式": "Custom style",
  "调整背景颜色、文字颜色、字体、字号、行距和页边距。修改自动保存。": "Adjust colors, font, size, line height and margins. Changes save automatically.",
  "编辑自定义样式": "Edit custom style",
  "# 留一张小纸条\n\n早上出门的时候，巷口的花店刚开门。\n\n> 那朵花，明天就开了。": "# A little note\n\nThe flower shop was just opening as I left home.\n\n> Tomorrow this bud will bloom.",
  "样式示例": "Style preview",
  "内置风格字号": "Preset font size",
  "小": "S",
  "中": "M",
  "大": "L",
  "将文件名作为图卡标题。": "Use the note filename as the image title.",
  "图片导出": "Image export",
  "文件格式": "File format",
  "分页比例": "Page aspect ratio",
  "仅在分页时生效。": "Applies to pages only.",
  "导出目录": "Export folder",
  " · 图片直接保存到此目录": " · Save images directly here",
  " · 默认按批次新建子目录": " · Create a subfolder per export",
  "选择文件夹": "Choose folder",
  "当前版本不支持系统目录选择，请使用下方路径输入": "The system folder picker is unavailable. Enter a path below.",
  "选择小纸条导出目录": "Choose an export folder",
  "恢复默认导出目录": "Reset export folder",
  "手动输入目录": "Enter folder path",
  "本机路径": "Local path",
  "可输入绝对路径或以 ~/ 开头的路径。只在本机保存。": "Enter an absolute path or start with ~/. Stored only on this device.",
  "应用": "Apply",
  "请填写目录，或点击恢复默认导出目录": "Enter a folder or reset to the default.",
  "显示水印": "Show watermark",
  "作者信息": "Author",
  "水印": "Watermark",
  "支持项目": "Support this project",
  "如果小纸条帮你解决了问题，欢迎在 GitHub 上给项目点个 Star。": "If you find Xiaozhitiao helpful, consider giving it a star on GitHub.",
  "我会继续开源自己在工作和生活中用得上的小工具。感兴趣的话，也欢迎关注我。": "I build and share small tools that solve everyday problems at work and at home. Follow me for more.",
  "⭐ 给项目点个 Star": "⭐ Star on GitHub",
  "关注作者": "Follow @yuanfoudev",
  "画布无法容纳全文": "The note does not fit on this canvas",
  "，可调小字号、缩短选区或选择分页": ". Try a smaller font, select less text or use pages.",
  "没有可排版的正文": "No text to export",
  "当前环境无法绘制图卡": "Canvas is unavailable",
  "长图 ": "An image of ",
  " px 需要的内存过多": " px requires too much memory",
  "当前画布无法绘制 ": "Cannot draw an image of ",
  " px 的长图": " px on this canvas",
  "表格过宽或单行过高，已按行列出各字段。": "The table is too wide or a row is too tall. Showing labeled fields instead.",
  "图卡页码无效": "Invalid page number",
  "# 雨后的河边\n\n风把水面吹出细细的波纹。\n沿着石桥往前走，天色渐渐亮了。": "# After the rain\n\nRipples crossed the river.\nThe sky brightened as we walked along the bridge.",
  "水印预览 · 不透明度为 0%，水印不可见": "Watermark preview · Hidden at 0% opacity",
  "水印预览 ·「小纸条」仅作示例，填写文字后才会导出水印": "Watermark preview · Sample only. Enter text to add a watermark.",
  "水印预览": "Watermark preview",
  "请先补全笔记开头的属性分隔线": "Close the frontmatter at the start of the note.",
  "链接括号未闭合，请先检查笔记中的链接": "Check for an unclosed Markdown link.",
  "〔嵌入内容〕": "[Embedded content]",
  "表格不完整，相关内容按文本显示。可连同表头和分隔行一起选择。": "Partial table shown as text. Include the header and separator row. ",
  "部分内容以占位符显示。": "Some content uses placeholders.",
  "部分内容按文本或占位符显示，请检查预览": "Check the preview. Some content is shown as text or placeholders.",
  "请选择本机的绝对目录": "Choose an absolute local folder path.",
  "导出目录不可用或不可写，请在「设置 → 小纸条」中重新选择：": "Folder unavailable or not writable. Choose another in Xiaozhitiao settings: ",
  "导出未完成，请检查所选目录与权限：": "Export failed. Check the folder and its permissions: ",
  "不支持的图片格式": "Unsupported image format",
  "没有可导出的图卡": "No images to export",
  "请先打开一篇 Markdown 笔记": "Open a Markdown note first.",
  "小纸条选段": "Selection",
  "第": "Column ",
  "列": "",
  "便签": "Paper",
  "备忘录": "Notes",
  "深色": "Dark",
  "渐变": "Gradient",
  "黑曜": "Onyx",
  "切换风格": "Choose style",
  "排版设置": "Layout settings",
  "收起排版设置": "Close settings",
  "版心溢出，无法完整排入一行": "A line does not fit. Reduce the font size or margins.",
  "落款与末行高度溢出": "The signature and last line do not fit.",
  "落款溢出": "The signature does not fit."
};
module.exports={t,setLanguage};

return module.exports;
})({exports:{}});
xztModules["src/themes"] = (function(module){
(function () {
  'use strict';
  const sans = '"PingFang SC", "Hiragino Sans GB", sans-serif';
  const fallback = '"Songti SC", "STSong", "Noto Serif CJK SC", Georgia, serif';
  const family = '"NoteSerif", ' + fallback;
  function styles(title, heading, body, quote, gap, itemGap) {
    function block(pair, bold, spacing, indent) {
      return { size: pair[0], height: pair[1], bold, gap: spacing, indent: indent || 0 };
    }
    return {
      title: block(title, true, 0),
      heading: block(heading, true, gap + 8),
      body: block(body, false, gap),
      item: block(body, false, itemGap, 40),
      quote: Object.assign(block(quote, false, gap, 34), { right: 28, pad: 22 })
    };
  }
  function box(c, color, x, y, w, h, r) {
    c.fillStyle = color;
    if (!r) return c.fillRect(x,y,w,h);
    c.beginPath();
    c.moveTo(x+r,y);
    c.arcTo(x+w,y,x+w,y+h,r);
    c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r);
    c.arcTo(x,y,x+w,y,r);
    c.fill();
  }
  function credit(c, info, x, y, size, color) {
    // XZT-SIGNATURE-001 仅昵称决定署名，头像只影响横向偏移。
    if (!info.name) return;
    c.save();
    if (info.avatar) {
      const diameter = size === 40 ? 90 : 62;
      c.save();
      c.beginPath();
      c.arc(x+diameter/2,y,diameter/2,0,2*Math.PI);
      c.clip();
      c.drawImage(info.avatar,x,y-diameter/2,diameter,diameter);
      c.strokeStyle = '#EBE8DC';
      c.lineWidth = 3;
      c.stroke();
      c.restore();
      x += diameter + (size === 40 ? 24 : 16);
    }
    c.fillStyle = color;
    c.font = '500 ' + size + 'px ' + info.family;
    c.fillText(info.name,x,y,976-x);
    c.restore();
  }
  function panel(c, fill, shadow, radius, height) {
    c.save();
    c.shadowColor = shadow;
    c.shadowBlur = radius;
    c.shadowOffsetY = 12;
    box(c,fill,60,60,960,height-120,30);
    c.restore();
  }
  function footer(c, info, lines, index, styles = this.styles) {
    credit(c,info,this.x,Math.min((this.pageHeight || 1440)-156,lines[lines.length-1].y + styles[lines[lines.length-1].kind].height + 118),36,this.palette.muted);
  }
  const themes = {
    yuanfou: {
      label:'便签', credit, paperNote:true, family, fallback, x:88, top:88, bottom:1352,
      palette:{ paper:'#FFFCF7', ink:'#1F1A17', muted:'#66605B', quote:'#F7F3EA', bar:'#D8CEBE' },
      styles:styles([64,88],[50,72],[44,74],[40,68],38,26),
      // XZT-SIGNATURE-001 有昵称才保留页头。
      start(info, title) { return info.name ? 182 + (title ? 34 : 40) : this.top; },
      header(c, info, lines, index) {
        const height = this.pageHeight || 1440;
        box(c,this.palette.paper,0,0,1080,height);
        c.strokeStyle = '#EBE8DC';
        c.lineWidth = 2;
        for (const d of [25,33]) c.strokeRect(d,d,1080-2*d,height-2*d);
        if (!index) credit(c,info,88,135,40,this.palette.ink);
      },
      footer() {}
    },
    memo: {
      label:'备忘录', family, fallback, x:64, top:88, bottom:1320, unsignedBottom:1380,
      palette:{ paper:'#fff', ink:'#454545', muted:'#655537', quote:'#fff8e8', bar:'#ffb000' },
      styles:styles([78,104],[56,84],[46,82],[46,82],78,36),
      header(c) {
        box(c,this.palette.paper,0,0,1080,this.pageHeight || 1440);
        c.fillStyle = '#edaa00';
        c.font = '36px '+sans;
        c.fillText("〈 "+xztModules["obsidian/i18n"].t("备忘录"),28,52);
        c.strokeStyle = c.fillStyle;
        c.lineWidth = 3;
        c.beginPath(); c.arc(940,51,19,0,Math.PI*2); c.stroke();
        for (const dx of [-9,0,9]) box(c,c.fillStyle,938+dx,49,4,4);
        c.beginPath();
        c.moveTo(996,46); c.lineTo(996,70); c.lineTo(1028,70); c.lineTo(1028,46);
        c.moveTo(1012,56); c.lineTo(1012,30); c.lineTo(1001,41);
        c.moveTo(1012,30); c.lineTo(1023,41); c.stroke();
      },
      footer(c,info) { credit(c,info,64,(this.pageHeight || 1440)-68,34,this.palette.muted); }
    },
    easy: {
      label:'深色', titleGap:88, family, fallback, x:127, top:126, bottom:1230, unsignedBottom:1330,
      palette:{ paper:'#171717', ink:'#fafafa', title:'#fff3d0', muted:'#bababa', quote:'#242424', bar:'#ded1b2' },
      styles:styles([44,62],[39,60],[35,63],[35,60],60,28),
      header(c,info,lines) {
        const height = this.pageHeight || 1440;
        const g = c.createLinearGradient(0,0,1080,height);
        g.addColorStop(0,'#c3b1fa'); g.addColorStop(1,'#f6edce');
        box(c,g,0,0,1080,height);
        panel(c,'#090909','rgba(0,0,0,.65)',54,height);
        const titles = lines.filter(l => l.kind === 'title');
        const split = titles.length ? titles[titles.length-1].y + 96 : 72;
        if (titles.length) box(c,this.palette.paper,88,88,904,split-88);
        // XZT-SIGNATURE-001 有昵称才切分页脚。
        const signed = info.name;
        const limit = height - (signed ? 188 : 76);
        if (split < limit) box(c,this.palette.paper,88,split+16,904,limit-split);
        if (signed) box(c,this.palette.paper,88,height-154,904,94);
      },
      footer(c,info) { credit(c,info,165,(this.pageHeight || 1440)-107,29,this.palette.muted); }
    },
    tempA: {
      label:'渐变', family, fallback, x:116, top:126, bottom:1200, unsignedBottom:1314,
      palette:{ paper:'#fff', ink:'#0b0b0b', muted:'#888', quote:'#eff7fa', bar:'#66b7ce' },
      styles:styles([64,98],[54,82],[49,80],[46,76],94,42),
      header(c) {
        const height = this.pageHeight || 1440;
        const g = c.createLinearGradient(0,0,0,height);
        g.addColorStop(0,'#69d4c4'); g.addColorStop(1,'#5896f8');
        box(c,g,0,0,1080,height);
        panel(c,this.palette.paper,'rgba(38,54,85,.32)',32,height);
      },
      footer(c,info) { credit(c,info,116,(this.pageHeight || 1440)-156,36,this.palette.muted); }
    },
    blacksun: {
      label:'黑曜', family, fallback, x:120, top:120, bottom:1190, unsignedBottom:1314,
      palette:{ paper:'#010510', ink:'#f5f5f6', title:'#fff', muted:'#989aa6', quote:'#121625', bar:'#989ad9' },
      styles:styles([66,96],[54,82],[49,80],[46,76],88,40),
      header(c) {
        const height = this.pageHeight || 1440;
        box(c,'#101014',0,0,1080,height);
        c.save(); c.shadowColor = '#bdbdf2'; c.shadowBlur = 66;
        box(c,'#b4b4c6',57,56,966,height-114,33);
        c.restore();
        box(c,this.palette.paper,60,60,960,height-120,30);
      },
      glow:true, footer
    }
  };
  if (typeof module !== 'undefined') module.exports = themes;
  else window.CardThemes = themes;
}());

return module.exports;
})({exports:{}});
xztModules["src/layout"] = (function(module){
(function () {
  'use strict';
  const themes = typeof module !== 'undefined' ? xztModules["src/themes"] : window.CardThemes;
  const { styles, bottom } = themes.yuanfou;
  function parse(source) {
    const blocks = [];
    let title = '', previousBody = false, divider = false, previousQuote = false;
    for (const raw of source.split(/\r\n?|\n/)) {
      const line = raw.trim();
      // XZT-TYPE-001 Consecutive quoted lines share a frame but keep their line breaks.
      const quoted = line.startsWith('> ');
      if (quoted && previousQuote) {
        blocks[blocks.length - 1].text += '\n' + line.slice(2).trim();
        continue;
      }
      previousQuote = quoted;
      if (!line) {
        previousBody = false;
        continue;
      }
      if (line === '---') {
        divider = true;
        previousBody = false;
        continue;
      }
      const rule = divider;
      divider = false;
      const match = /^(##|#|-|>) (.+)$/.exec(line);
      if (!match) {
        blocks.push({ kind: 'body', rule, text: line, continuation: previousBody });
        previousBody = true;
        continue;
      }
      previousBody = false;
      const text = match[2].trim();
      if (match[1] === '#' && !title) {
        title = text;
        blocks.unshift({ kind: 'title', text });
      } else {
        blocks.push({ rule, kind: ({ '#': 'heading', '##': 'heading', '-': 'item', '>': 'quote' })[match[1]], text });
      }
    }
    return { title, blocks };
  }

  function wrap(text, limit, measure, offset = 0, preserveSpace = false, rich = false) {
    if (text.includes('\n')) {
      const rows = [];
      for (const part of text.split('\n')) {
        rows.push(...wrap(part, limit, measure, offset, preserveSpace, rich));
        offset += part.length + 1;
      }
      return rows;
    }
    // 句末符号跟随前一个字或单词。仅在整词放不下时再按码点拆分。
    const tokens = text.match(/[a-zA-Z0-9_]+(?:['’-][a-zA-Z0-9_]+)*|\s+|./gu) || [];
    const closing = /^[，。、；：！？」』）】”’…,.!?;:)]$/;
    const units = [];
    for (const token of tokens) {
      if (!preserveSpace && closing.test(token) && units.length) {
        // Styled offsets refer to the original string. Bind the space and
        // punctuation to the prior unit instead of deleting an interior space.
        let suffix = token;
        if (/^\s+$/.test(units[units.length - 1])) {
          const space = units.pop();
          if (rich) suffix = space + token;
        }
        if (units.length) {
          units[units.length - 1] += suffix;
          continue;
        }
      }
      units.push(token);
    }
    const lines = [];
    let line = '';
    function flush() {
      const output = preserveSpace ? line : line.trim();
      if (output) lines.push(output);
      offset += line.length;
      line = '';
    }
    for (const unit of units) {
      if (measure(line + unit, offset) <= limit) {
        line += unit;
        continue;
      }
      flush();
      if (!preserveSpace && !unit.trim()) { offset += unit.length; continue; }
      if (measure(unit, offset) <= limit) {
        line = unit;
        continue;
      }
      const chars = Array.from(unit);
      let end = chars.length - 1;
      while (!preserveSpace && end > 0 && closing.test(chars[end])) end--;
      for (let i = 0; i <= end; i++) {
        const part = i === end ? chars.slice(end).join('') : chars[i];
        if (measure(line + part, offset) > limit) flush();
        line += part;
      }
    }
    flush();
    return lines;
  }

  function paginate(blocks, measure, theme = themes.yuanfou, info = {}, styles = theme.styles) {
    const { top, x } = theme;
    // XZT-SIGNATURE-001 无昵称使用未署名底边。
    const bottom = info.name ? theme.bottom : theme.unsignedBottom || theme.bottom;
    const pages = [];
    const styleFor = block => block.style || styles[block.kind];
    const rows = blocks.map(block => {
      if (block.lines) return block.lines;
      const style = styleFor(block);
      return wrap(block.text, 1080 - 2*x - style.indent - (style.right || 0), (s, start) => measure(s, style, block, start), 0, false, !!block.spans);
    });
    let page = [], y = theme.start ? theme.start(info, blocks[0] && blocks[0].kind === 'title') : top;
    function advance() {
      if (page.length) pages.push(page);
      page = [];
      y = top;
    }
    blocks.forEach((block, index) => {
      const style = styleFor(block), pad = style.pad || 0;
      let lines = rows[index];
      const next = blocks[index+1], prev = blocks[index-1];
      const rule = block.rule && theme.paperNote;
      let gap = block.continuation ? 0 : style.gap;
      if (prev && prev.kind === 'title') gap = theme.titleGap || 40;
      if (rule) gap += 50;
      let keep = style.height + 2*pad;
      if ((block.kind === 'heading' || block.kind === 'subheading') && next) {
        const after = styleFor(next);
        keep = lines.length*style.height + after.gap + Math.min(3,rows[index+1].length)*after.height + 2*(after.pad || 0);
      }
      const endNote = next && next.kind === 'endnote';
      const reserve = endNote ? styleFor(next).gap + styleFor(next).height : 0;
      if (endNote && keep + reserve > bottom - top) throw Error('落款与末行高度溢出');
      // An optional leading decoration travels with the first row. It
      // replaces the paragraph gap and counts even on a brand new page.
      const leading=block.leading;
      if(leading)gap=leading.height;
      if (page.length && y + gap + Math.min(keep + reserve,bottom-top) > bottom) advance();
      if(leading) {
        page.push({kind:'body',y,style:leading,paint:leading.paint});
        y+=gap;
      } else if (page.length) y += gap;
      let start = 0, consumed = 0, cursor = 0;
      const naturalBreak = theme.paperNote && block.kind === 'body' && !block.spans;
      while (start < lines.length) {
        y += pad;
        const capacity = Math.floor((bottom-y-pad)/style.height);
        if (capacity < 1) throw Error('版心溢出，无法完整排入一行');
        let end = Math.min(start+capacity,lines.length), reflow = false;
        // Leave room for the last row and its note on the same page.
        if (reserve && end === lines.length && y + (end-start)*style.height + pad + reserve > bottom) {
          if (end === start+1) throw Error('落款溢出');
          end--;
        }
        // 元否长段落跨页时优先在末尾 48 字内断句，保留原文空格。
        if (naturalBreak && end < lines.length && capacity >= 3) {
          const head = lines.slice(start,end).join('');
          const tail = head.slice(-Math.min(48,Math.floor(head.length*0.45)));
          const sentence = /[。！？；][^。！？；]+$/.exec(tail);
          if (sentence && !/[。！？；]$/.test(tail)) {
            let remaining = sentence[0].length-1;
            while (remaining >= lines[end-1].length) remaining -= lines[--end].length;
            if (remaining) {
              lines[end-1] = lines[end-1].slice(0,-remaining);
              reflow = true;
            }
          }
        }
        for (let i=start; i<end; i++) {
          const row = { text:lines[i], y, kind:block.kind, first:i === 0, rule:rule && !i && !!page.length };
          if (block.style) row.style = style;
          if (block.marker) row.marker = block.marker;
          if (block.paint) row.paint = block.paint;
          if (block.decorate) cursor = block.decorate(row, cursor);
          page.push(row);
          y += style.height;
        }
        if (naturalBreak && end < lines.length) {
          // 根据非空白字符数定位原文切口，保留英文单词间的空格。
          let left = lines.slice(start,end).join('').replace(/\s/g,'').length;
          while (left && consumed < block.text.length) {
            if (!/\s/.test(block.text[consumed++])) left--;
          }
          if (reflow) {
            lines = lines.slice(0,end).concat(wrap(block.text.slice(consumed).trim(),1080-2*x,s => measure(s,style)));
          }
        }
        start = end;
        if (start < lines.length) advance();
      }
      y += pad;
    });
    advance();
    return pages;
  }

  function shortTitle(title) {
    const chars = Array.from(title);
    if (chars.length <= 20) return title;
    const pairs = { '“':'”', '‘':'’', '「':'」', '『':'』', '【':'】', '《':'》', '（':'）', '(':')', '[':']', '{':'}', '〈':'〉' };
    const stack = [];
    let end = 0;
    for (let i = 0; i < 20; i++) {
      const ch = chars[i];
      if (pairs[ch]) stack.push(pairs[ch]);
      else if (ch === stack[stack.length-1]) stack.pop();
      else if (ch === '"' || (ch === "'" && !(/[a-z]/i.test(chars[i-1] || '') && /[a-z]/i.test(chars[i+1])))) stack.push(ch);
      else if (Object.values(pairs).includes(ch)) break;
      if (!stack.length) end = i+1;
    }
    return chars.slice(0,end).join('').replace(/[\s，。、；：！？…—,.!?;:、·~～\-]+$/u,'');
  }

  function publication(title, count) {
    return {
      title: shortTitle(title),
      // XZT-POST-018 Keep the full set for saving, even above the post limit.
      count, canPublish: count >= 1 && count <= 18
    };
  }
  function scaledStyles(theme, scale) {
    const styles = {};
    for (const kind of Object.keys(theme.styles)) {
      const base = theme.styles[kind];
      styles[kind] = Object.assign({}, base, { size: base.size * scale, height: base.height * scale });
    }
    return styles;
  }
  // XZT-SIZE-001 The chosen size never depends on the text length.
  function fit(blocks, measure, theme = themes.yuanfou, info = {}, size = 'medium') {
    const scale = size === 'small' ? 0.85 : size === 'large' ? 1.25 : 1;
    const styles = scale === 1 ? theme.styles : scaledStyles(theme, scale);
    const pages = paginate(blocks, measure, theme, info, styles);
    if (pages.length === 1 && !info.alignTop) {
      const top = theme.start ? theme.start(info, blocks[0].kind === 'title') : theme.top;
      const bottom = info.name ? theme.bottom : theme.unsignedBottom || theme.bottom;
      const lines = pages[0], last = lines[lines.length - 1];
      const style = last.style || styles[last.kind];
      const height = last.y + style.height + (style.pad || 0) - top;
      if (height < (bottom-top)*0.43) {
        for (const line of lines) line.y += (bottom-top-height) / 2;
      }
    }
    return { pages, styles, scale };
  }
  const api = { fit, parse, wrap, paginate, publication, styles, bottom };
  if (typeof module !== 'undefined') module.exports = api;
  else window.CardLayout = api;
}());

return module.exports;
})({exports:{}});
xztModules["src/engine"] = (function(module){
// XZT-ENGINE-001 Both clients measure and draw on the same logical canvas.
(function () {
  'use strict';
  function fit(ctx, blocks, theme, info, size, layout) {
    return layout.fit(blocks, (text, style, block, start) => {
      if (block && block.measure) return block.measure(ctx, text, style, start);
      ctx.font = font(style, info.family);
      return ctx.measureText(text).width;
    }, theme, info, size);
  }

  const font = (style, family) => (style.bold ? '700 ' : '500 ') + style.size + 'px ' + family;

  function draw(ctx, index, model) {
    const { theme, pages, styles, info } = model;
    const lines = pages[index], colors = theme.palette;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    theme.header(ctx,info,lines,index);
    lines.forEach((line,i) => {
      const style = line.style || styles[line.kind], x = theme.x;
      const y = line.y + style.height / 2;
      if (line.rule) {
        ctx.fillStyle = '#EBE8DC';
        ctx.fillRect(x,line.y-52,1080-2*x,2);
      }
      if (line.paint) {
        line.paint(ctx, line, theme, info);
        return;
      }
      ctx.font = font(style, info.family);
      ctx.fillStyle = colors.muted;
      if (line.kind === 'item' && line.first) ctx.fillText(line.marker || '•', x+8, y);
      if (line.kind === 'quote' && (!i || line.first)) {
        // XZT-TYPE-001 Round only the right edge of each visible quote fragment.
        let end = i;
        while (lines[end+1] && lines[end+1].kind === 'quote' && !lines[end+1].first) end++;
        const top = line.y - style.pad, bottom = lines[end].y + style.height + style.pad;
        const right = 1080 - x;
        ctx.fillStyle = colors.quote;
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.arcTo(right, top, right, bottom, 12);
        ctx.arcTo(right, bottom, x, bottom, 12);
        ctx.lineTo(x, bottom);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = colors.bar;
        ctx.fillRect(x, top, 6, bottom - top);
      }
      const title = line.kind === 'title';
      ctx.fillStyle = title && colors.title ? colors.title :
        line.kind === 'quote' && theme.paperNote ? colors.muted : colors.ink;
      if (title && theme.glow) {
        ctx.shadowColor = '#9894ff';
        ctx.shadowBlur = 20;
      }
      if (line.paintText) line.paintText(ctx, x+style.indent, y, style, info);
      else ctx.fillText(line.text,x+style.indent,y,1080-2*x-style.indent-(style.right || 0));
      ctx.shadowBlur = 0;
    });
    theme.footer(ctx,info,lines,index,styles);
  }

  const api = { fit, draw, font };
  if (typeof module !== 'undefined') module.exports = api;
  else window.CardEngine = api;
}());

return module.exports;
})({exports:{}});
xztModules["src/controls"] = (function(module){
// Host-neutral controls. Both the mini tool and the Obsidian bundle use these.
(function () {
  'use strict';
  function swatch(doc, id, label, selected) {
    const button = doc.createElement('button');
    const art = doc.createElement('span');
    art.className = id;
    for (let i=0; i<5; i++) art.appendChild(doc.createElement('i'));
    art.setAttribute('aria-hidden','true');
    button.appendChild(art);
    button.appendChild(doc.createTextNode(label));
    button.type = 'button';
    button.setAttribute('aria-pressed',selected);
    return button;
  }
  function moveCrane(crane,action) {
    crane.removeAttribute('data-motion');
    void crane.offsetWidth;
    crane.dataset.motion = action;
  }
  function highlight(dots,index) {
    for (const dot of dots.children) dot.className = '';
    if (dots.children[index]) dots.children[index].className = 'current';
  }
  const api = {swatch,moveCrane,highlight,sizes:['small','medium','large']};
  if (typeof module !== 'undefined') module.exports = api;
  else window.CardControls = api;
}());

return module.exports;
})({exports:{}});
xztModules["src/pager"] = (function(module){
(function () {
  'use strict';
  // XZT-SWIPE-001 Keep the scroll position authoritative for both hosts.
  function attach(viewport, { count, index, preview, hidden }) {
    const host = viewport.ownerDocument?.defaultView || globalThis.window || globalThis;
    const removers = [];
    let frame, destroyed = false;
    const enabled = () => !destroyed && !hidden() && count() > 1 && viewport.clientWidth > 0;
    function listen(node, type, handler, options) {
      node.addEventListener(type, handler, options);
      removers.push(() => node.removeEventListener(type, handler, options));
    }
    listen(viewport, 'scroll', () => {
      if (enabled() && frame == null) frame = host.requestAnimationFrame(() => {
        frame = null;
        if (enabled()) preview();
      });
    });
    let drag, wheel, wheelTimer, animation, target, edge = 0;
    let ignoreClick = false, lastWidth = viewport.clientWidth;
    const clamp = (n,lo,hi) => Math.max(lo, Math.min(n,hi));
    const reduced = () => host.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function position(x) {
      const limit = Math.max(0,count()-1) * viewport.clientWidth;
      const offset = clamp(x,0,limit);
      edge = x-offset;
      // Stretch the viewport, keeping the scrollable extent stable on the last page.
      if (edge) {
        viewport.style.transform = 'translate3d('+(-edge)+'px,0,0)';
      } else if (viewport.style.transform) {
        viewport.style.transform = '';
      }
      viewport.scrollLeft = offset;
    }
    function stop() {
      if (animation != null) host.cancelAnimationFrame(animation);
      animation = target = null;
    }
    function settle(page) {
      stop();
      const from = viewport.scrollLeft + edge;
      const to = page * viewport.clientWidth;
      const start = host.performance.now();
      const duration = 220 + 60 * Math.min(1,Math.abs(to-from)/viewport.clientWidth);
      target = page;
      function step(now) {
        const t = clamp((now-start)/duration,0,1);
        position(to + (from-to)*Math.pow(1-t,3));
        if (t<1) animation = host.requestAnimationFrame(step);
        else { stop(); preview(); }
      }
      if (reduced() || Math.abs(from-to)<1) step(start+duration+1);
      else animation = host.requestAnimationFrame(step);
    }
    function begin() {
      const width = viewport.clientWidth;
      const initial = viewport.scrollLeft+edge;
      const page = target == null ? Math.round(viewport.scrollLeft/width) : target;
      stop();
      return { width, page, initial, distance:0 };
    }
    function follow(g,dx) {
      g.distance = dx;
      const x = g.initial + dx;
      const lo = Math.max(0,g.page-1)*g.width;
      const hi = Math.min(count()-1,g.page+1)*g.width;
      const bound = clamp(x,lo,hi);
      const excess = x-bound;
      const atEdge = bound===0 || bound===(count()-1)*g.width;
      const stretch = atEdge && !reduced() ? 36*Math.tanh(excess/120) : 0;
      position(bound+stretch);
    }
    function releaseGesture(g,velocity) {
      const distance = Math.abs(g.distance);
      const flick = distance >= 24 && Math.abs(velocity) >= 0.32 && velocity*g.distance > 0;
      const delta = distance >= g.width*0.2 || flick ? Math.sign(g.distance) : 0;
      settle(clamp(g.page+delta,0,count()-1));
    }
    function cancel() {
      if (frame != null) host.cancelAnimationFrame(frame);
      frame = null;
      ignoreClick = false;
      if (drag && viewport.hasPointerCapture?.(drag.id)) viewport.releasePointerCapture(drag.id);
      stop();
      clearTimeout(wheelTimer);
      drag = wheel = null;
      viewport.style.transform = '';
      edge = 0;
      lastWidth = viewport.clientWidth;
    }
    function reset() {
      if (destroyed) return;
      cancel();
      viewport.classList?.toggle('paged', Boolean(host.PointerEvent) && enabled());
    }
    function go(page) {
      if (!enabled()) return;
      cancel();
      settle(clamp(page,0,count()-1));
    }
    function destroy() {
      if (destroyed) return;
      destroyed = true;
      for (const remove of removers) remove();
      cancel();
      viewport.classList?.remove('paged');
    }
    reset();
    if (host.addEventListener) listen(host, 'resize', () => {
      if (!enabled() || viewport.clientWidth === lastWidth) return;
      const page = target == null ? Math.max(0,index()) : target;
      reset();
      position(page*lastWidth);
      preview();
    });
    if (!host.PointerEvent) return { reset, go, destroy };
    listen(viewport, 'dragstart', e => { if (enabled()) e.preventDefault(); });
    listen(viewport, 'pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      ignoreClick = false;
      if (!enabled()) return;
      if (wheel) {
        clearTimeout(wheelTimer);
        if (!wheel.done) releaseGesture(wheel,0);
        wheel = null;
      }
      drag = { id:e.pointerId, x:e.clientX, y:e.clientY, samples:[[e.timeStamp,0]] };
    });
    listen(viewport, 'pointermove', e => {
      if (!drag || drag.id!==e.pointerId) return;
      const dx = drag.x-e.clientX;
      if (!drag.gesture) {
        const dy = drag.y-e.clientY;
        if (Math.max(Math.abs(dx),Math.abs(dy))<6) return;
        ignoreClick = true;
        if (Math.abs(dx)<=Math.abs(dy)) { drag=null; return; }
        viewport.setPointerCapture(e.pointerId);
        drag.gesture = begin();
      }
      follow(drag.gesture,dx);
      const samples = drag.samples;
      samples.push([e.timeStamp,dx]);
      while (samples.length>2 && e.timeStamp-samples[0][0]>100) samples.shift();
    });
    function endDrag(e) {
      // Transfer from the image's implicit touch capture bubbles through the viewport.
      if (e.type === 'lostpointercapture' && e.target !== viewport) return;
      if (!drag || drag.id!==e.pointerId) return;
      const {gesture, samples, x} = drag;
      drag = null;
      if (!gesture) return;
      if (e.type!=='pointerup') { settle(gesture.page); return; }
      follow(gesture,x-e.clientX);
      const [time,distance] = samples[0];
      const paused = e.timeStamp - samples[samples.length-1][0] > 90;
      const velocity = paused ? 0 : (gesture.distance-distance)/Math.max(1,e.timeStamp-time);
      releaseGesture(gesture,velocity);
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture']) {
      listen(viewport, type,endDrag);
    }
    listen(viewport, 'click', e => {
      if (ignoreClick && e.detail) e.stopImmediatePropagation();
      ignoreClick = false;
    },true);

    // Consume the inertial tail of a trackpad gesture after committing one page.
    listen(viewport, 'wheel', e => {
      if (drag || !enabled() || e.ctrlKey || Math.abs(e.deltaX)<=Math.abs(e.deltaY)) return;
      e.preventDefault();
      const dx = e.deltaX * (e.deltaMode===1 ? 16 : e.deltaMode===2 ? viewport.clientWidth : 1);
      if (!wheel || wheel.distance*dx<0) {
        if (wheel && !wheel.done) settle(wheel.page);
        wheel = begin();
      }
      if (!wheel.done) {
        follow(wheel,wheel.distance+dx);
        if (Math.abs(wheel.distance)>=wheel.width*0.2) {
          releaseGesture(wheel,0);
          wheel.done = true;
        }
      }
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => {
        if (!wheel.done) releaseGesture(wheel,0);
        wheel = null;
      },100);
    },{ passive:false });
    return { reset, go, destroy };
  }
  const api = { attach };
  if (typeof module !== 'undefined') module.exports = api;
  else window.CardPager = api;
}());

return module.exports;
})({exports:{}});
xztModules["obsidian/math"] = (function(module){
'use strict';
const {t}=xztModules["obsidian/i18n"];

// XZT-OB-018. Only process already filtered, selected text. Placeholders are
// single code points so the existing line breaker cannot split a formula.
function split(text) {
  const parts=[];
  let fence='',at=0;
  const pattern=/^ *(\x60{3,}|~{3,}).*$|\x60+|\\[\x60$\\]|\${1,}/gm;
  for(let m;(m=pattern.exec(text));) {
    const [,edge]=m;
    if(edge) {
      if(!fence)fence=edge;
      else if(edge.startsWith(fence))fence='';
      continue;
    }
    if(fence || m[0][0]==='\\')continue;
    const start=pattern.lastIndex;
    if(m[0][0]==='\x60') {
      const close=text.indexOf(m[0],start);
      if(close>=0 && !text.slice(start,close).includes('\n'))pattern.lastIndex=close+m[0].length;
      continue;
    }
    const display=m[0]==='$$';
    if(!display && (m[0]!=='$' || /\s/.test(text[start])))continue;
    let j=start;
    for(;j<text.length;j++) {
      if(text[j]==='\\'){j++;continue;}
      if(text[j]==='\n' && (!display || text[j+1]==='\n'))break;
      if(text[j]==='$')break;
    }
    if(!text.startsWith(m[0],j) || j===start)continue;
    if(!display && (/\s/.test(text[j-1]) || /[\d$]/.test(text[j+1])))continue;
    const end=j+m[0].length,tex=text.slice(start,j).trim();
    if(!tex)continue;
    parts.push(text.slice(at,m.index),{tex,display,raw:text.slice(m.index,end)});
    pattern.lastIndex=at=end;
  }
  parts.push(text.slice(at));
  return parts;
}

// Do not let user TeX load extensions, install macros, link out or inject HTML.
// Only inert MathML layout elements can reach the local image rasterizer.
function check(tex) {
  if(tex.length>2048 || /\\(?:require|usepackage|def|gdef|edef|xdef|let|newcommand|renewcommand|newenvironment|csname|href|url|class|cssId|style|html\w*|includegraphics|input|write|read|unicode|label|ref|tag|catcode|Declare\w*)\b/i.test(tex))
    throw Error('unsupported TeX');
}
const allowed=new Set('math mrow mi mn mo mtext ms mspace msqrt mroot mfrac msub msup msubsup mover munder munderover mtable mtr mtd mstyle mpadded mphantom menclose mmultiscripts mprescripts none'.split(' '));
async function raster(doc,mml,display) {
  const xml=new DOMParser().parseFromString(mml,'application/xml');
  const root=xml.documentElement;
  // MathJax's noundefined extension turns unknown commands into red text.
  if([...xml.querySelectorAll('mtext[mathcolor="red"]')].some(n=>n.textContent.startsWith('\\')))throw Error('unknown command');
  if(root.localName!=='math' || xml.querySelector('merror,parsererror,[data-mjx-error]'))throw Error('invalid formula');
  for(const node of [root,...root.querySelectorAll('*')]) {
    if(node.namespaceURI!=='http://www.w3.org/1998/Math/MathML'||!allowed.has(node.localName))throw Error('unsupported MathML');
    for(const attr of [...node.attributes]) {
      if(!/^(xmlns|display|displaystyle|scriptlevel|mathvariant|stretchy|fence|separator|accent|accentunder|movablelimits|largeop|columnalign|rowalign|linethickness|width|height|depth|lspace|rspace|symmetric|notation)$/.test(attr.name) || /url\s*\(/i.test(attr.value))
        node.removeAttributeNode(attr);
    }
  }
  const math=doc.importNode(root,true);
  const em=80;
  math.setAttribute('style','display:inline math;font: '+em+'px math;math-style:'+(display?'normal':'compact')+';color:black');
  const probe=doc.createElement('span');
  probe.style.cssText='position:fixed;left:-10000px;top:0;visibility:hidden;width:max-content;line-height:1;pointer-events:none';
  probe.appendChild(math);doc.body.appendChild(probe);
  let bounds;
  try {bounds=math.getBoundingClientRect();} finally {probe.remove();}
  const w=Math.ceil(bounds.width)+12,h=Math.ceil(bounds.height)+12;
  if(w<=12||h<=12||w>6000||h>2400||w*h>4000000)throw Error('formula too large');
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><foreignObject x="6" y="6" width="'+(w-6)+'" height="'+(h-6)+'">'+
    new XMLSerializer().serializeToString(math)+'</foreignObject></svg>';
  const image=doc.createElement('img');
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  await image.decode();
  const canvas=doc.createElement('canvas');canvas.width=w;canvas.height=h;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  c.drawImage(image,0,0);
  if(!c.getImageData(0,0,w,h).data.some((v,i)=>i%4===3 && v>0))throw Error('empty formula');
  c.globalCompositeOperation='source-in';
  let last;
  return {w,h,em,display,paint(ctx,x,y,scale,color){
    if(color!==last){c.fillStyle=last=color;c.fillRect(0,0,w,h);}
    ctx.drawImage(canvas,x,y,w*scale,h*scale);
  }};
}

async function prepare(source,render) {
  if(!source.text.includes('$'))return source;
  const excerpts=[], math=new Map(),cache=new Map();
  let cp=0xe100, attempts=0,failed=false,pixels=0;
  for(const value of source.excerpts||[source.text]) {
    let text='';
    for(const part of split(value)) {
      if(typeof part==='string'){text+=part;continue;}
      try {
        check(part.tex);
        if(!cache.has(part.raw)){
          if(++attempts>100 || pixels>12000000)throw Error('math budget');
          const formula=await render(part.tex,part.display);
          pixels+=formula.w*formula.h;
          cache.set(part.raw,formula);
        }
        while(source.text.includes(String.fromCharCode(cp)))cp++;
        if(cp>0xf8ff)throw Error('math markers');
        const key=String.fromCharCode(cp++);
        math.set(key,cache.get(part.raw));
        text+=part.display?'\n\n'+key+'\n\n':key;
      }catch{
        failed=true;
        text+=part.raw.split('\n').map(s=>'\x60'+s+'\x60').join('\n');
      }
    }
    excerpts.push(text);
  }
  const warning=[source.warning,failed?t('部分公式无法排版，已保留原文。'):''].filter(Boolean).join(' ');
  return {...source,text:excerpts.join('\n\n'),excerpts,math,warning};
}

async function load(source,doc,loadMathJax) {
  let ready;
  return prepare(source,async(tex,display)=>{
    await (ready??=loadMathJax());
    const mj=doc.defaultView.MathJax;
    const mml=await (mj.tex2mmlPromise||mj.tex2mml).call(mj,tex,{display});
    return raster(doc,mml,display);
  });
}

function place(blocks,theme,info) {
  if(!info.math?.size)return;
  for(const b of blocks){
    const eq=info.math.get(b.text);
    if(!eq?.display)continue;
    const size=theme.styles.body.size*(info.fontScale||1);
    const scale=Math.min(size*1.25/eq.em,(1080-2*theme.x)/eq.w,(theme.unsignedBottom-theme.top-(b.leading?.height||0)-1)/eq.h);
    const height=Math.ceil(eq.h*scale);
    Object.assign(b,{lines:[''],style:{...theme.styles.body,pad:0,height},continuation:false,
      paint(ctx,line){eq.paint(ctx,(1080-eq.w*scale)/2,line.y,scale,theme.palette.ink);}
    });
  }
}
module.exports={split,check,prepare,load,place};

return module.exports;
})({exports:{}});
xztModules["obsidian/inline"] = (function(module){
'use strict';
const engine=xztModules["src/engine"];

// XZT-OB-017 Only parse text left after filtering and selection. Pair delimiters
// within a line. Unbalanced runs, comparisons with spaces and code stay literal.
function parse(value) {
  const tokens=[], stack=[];
  const pattern=/\\(?:==|\*{1,2}|_{1,2}|~~|\x60|\\)|\x60+|={2,}|\*+|_+|~{2,}|[\ue100-\uf8ff]|\n/g;
  const markers={'==':'highlight','**':'bold','__':'bold','*':'italic','_':'italic','~~':'strike'};
  let last=0;
  for(let match;(match=pattern.exec(value));) {
    const s=match[0], i=match.index;
    if(s==='\n'){stack.length=0;continue;}
    let part=s;
    if(s[0]==='\\')part=s.slice(1);
    else if(s[0]==='\x60'){
      let end=i+s.length;
      while((end=value.indexOf(s,end))>=0 && value[end+s.length]==='\x60') {
        while(value[end]==='\x60')end++;
      }
      if(end<0 || value.slice(i,end).includes('\n'))continue;
      part=value.slice(i+s.length,end);
      pattern.lastIndex=end+s.length;
    } else if(!markers[s] && !/[\ue100-\uf8ff]/.test(s))continue;
    // Avoid treating compact comparisons (a==b && c==d) as emphasis.
    if((s==='==' || s[0]==='_') && /\w/.test(value[i-1]||'') && /\w/.test(value[pattern.lastIndex]||''))continue;
    if(i>last)tokens.push({part:value.slice(last,i)});
    const token={part,code:s[0]==='\x60'};
    tokens.push(token);
    last=pattern.lastIndex;
    if(markers[s]){
      const flag=markers[s];
      if(stack.at(-1)?.delimiter===s && i>0 && !/\s/.test(value[i-1])){
        stack.pop().token.open=flag;
        token.close=flag;
      }else if(last<value.length && !/\s/.test(value[last]) && !stack.some(x=>x.flag===flag)){
        stack.push({flag,token,delimiter:s});
      }
    }
  }
  if(!tokens.length)return {text:value,spans:[]};
  tokens.push({part:value.slice(last)});
  const active={bold:false,highlight:false},spans=[];
  let text='';
  for(const token of tokens) {
    if(token.open)active[token.open]=true;
    else if(token.close)active[token.close]=false;
    else if(token.part) {
      const start=text.length;
      text+=token.part;
      if(token.code || Object.values(active).some(Boolean) || /^[\ue100-\uf8ff]$/.test(token.part))
        spans.push({start,end:text.length,...active,...(token.code?{code:true}:{})});
    }
  }
  return {text,spans};
}

const marks={yuanfou:'#FFE397',memo:'#FFE16A',easy:'#624A19',tempA:'#AEE9E3',blacksun:'#433874'};
function markColor(key,ink) {
  if(marks[key])return marks[key];
  const n=parseInt(ink.slice(1),16);
  return ((n>>16)*299+((n>>8)&255)*587+(n&255)*114)>135000?'#594311':'#FFE394';
}

// Use identical runs and font weights in the line breaker and canvas painter.
function typeset(raw,info,theme) {
  const {text,spans}=parse(raw);
  function runs(ctx,line,style,start,x,y) {
    const end=start+line.length;
    let pos=start,width=0;
    function piece(to,span) {
      if(to<=pos)return;
      const part=line.slice(pos-start,to-start);
      const eq=info.math?.get(part);
      const fontSize=span?.code?style.size*.91:style.size;
      ctx.font=(span?.italic?'italic ':'')+engine.font({bold:style.bold || span?.bold,size:fontSize},
        span?.code?'Menlo, Consolas, monospace':info.family);
      const limit=style.maxWidth??(1080-2*theme.x-(style.indent||0)-(style.right||0));
      const scale=eq && Math.min(style.size/eq.em,style.height*.94/eq.h,limit/eq.w);
      const w=eq?eq.w*scale:ctx.measureText(part).width;
      if(x!==undefined) {
        if(span?.highlight || span?.code) {
          ctx.save();
          ctx.shadowBlur=0;
          ctx.fillStyle=span.highlight?theme.highlight:theme.codePaper;
          const height=Math.min(style.height,style.size*1.16);
          ctx.fillRect(x+width,y-height/2,w,height);
          ctx.restore();
        }
        if(eq)eq.paint(ctx,x+width,y-eq.h*scale/2,scale,ctx.fillStyle);
        else ctx.fillText(part,x+width,y);
        if(span?.strike)ctx.fillRect(x+width,y-style.size*.045,w,Math.max(1,style.size*.055));
      }
      pos=to;
      width+=w;
    }
    let lo=0,hi=spans.length;
    while(lo<hi) {
      const mid=(lo+hi)>>1;
      if(spans[mid].end<=start)lo=mid+1;
      else hi=mid;
    }
    for(let i=lo;i<spans.length && spans[i].start<end;i++) {
      piece(spans[i].start);
      piece(Math.min(end,spans[i].end),spans[i]);
    }
    piece(end);
    return width;
  }
  function decorate(row,cursor) {
    const start=text.indexOf(row.text,cursor);
    if(start<0)throw Error('Inline text offset mismatch');
    row.paintText=(ctx,x,y,style)=>runs(ctx,row.text,style,start,x,y);
    return start+row.text.length;
  }
  return {text,spans,measure:runs,decorate};
}

function prepare(blocks,info,theme) {
  let fence='';
  for(const block of blocks) {
    if(block.lines || block.spans || !block.text)continue;
    const edge=/^(\x60{3,}|~{3,})/.exec(block.text)?.[1];
    if(edge){
      if(!fence)fence=edge;
      else if(edge.startsWith(fence))fence='';
      continue;
    }
    if(fence || !/==|\*|_|~~|\x60|[\ue100-\uf8ff]/.test(block.text))continue;
    const rich=typeset(block.text,info,theme);
    block.text=rich.text;
    if(rich.spans.length)Object.assign(block,rich);
  }
}
module.exports={parse,typeset,prepare,markColor};

return module.exports;
})({exports:{}});
xztModules["obsidian/tables"] = (function(module){
'use strict';
const {t}=xztModules["obsidian/i18n"];
const engine=xztModules["src/engine"];
const inline=xztModules["obsidian/inline"];
const layout=xztModules["src/layout"];

// XZT-OB-010 Only inspect text already filtered for selection and private links.
function cells(line) {
  const result=[];
  let cell='',pipes=0;
  for(const ch of line.trim()) {
    if(ch==='|' && cell.endsWith('\\')) cell=cell.slice(0,-1)+'|';
    else if(ch==='|') {result.push(cell.trim());cell='';pipes++;}
    else cell+=ch;
  }
  if(!pipes)return null;
  result.push(cell.trim());
  if(!result[0])result.shift();
  if(!result.at(-1))result.pop();
  return result;
}

function scan(text,tables=new Map(),original=text,sourceLines=[]) {
  const lines=text.split(/\r\n?|\n/), plain=[];
  let marker='\uE000', fence='', partial=false;
  while(original.includes(marker))marker+='\uE001';
  for(let i=0;i<lines.length;i++) {
    sourceLines[plain.length]=i;
    const line=lines[i];
    const delimiter=line.trim().match(/^(\x60{3,}|~{3,})/);
    if(delimiter) {
      if(!fence)fence=delimiter[1];
      else if(line.trim().startsWith(fence))fence='';
      plain.push(line);continue;
    }
    const head=!fence && cells(line);
    const rule=head && cells(lines[i+1]||'');
    if(!rule?.length || !head.length || head.length!==rule.length || !rule.every(s=>/^:?-+:?$/.test(s))) {
      if(head && (head.length>1 || /^\s*\|/.test(line)))partial=true;
      plain.push(line);continue;
    }
    const align=rule.map(s=>s.endsWith(':') ? s.startsWith(':')?'center':'right':'left');
    const rows=[];
    i++;
    while(i+1<lines.length) {
      const row=cells(lines[i+1]);
      if(!row || row.length>head.length)break;
      while(row.length<head.length)row.push('');
      rows.push(row);i++;
    }
    const id=marker+tables.size;
    tables.set(id,{head,align,rows});
    plain.push('',id,'');
  }
  return {plain:plain.join('\n'),tables,partial};
}

function grid(ctx,table,theme,info,body) {
  const {head,rows,align}=table;
  const width=1080-2*theme.x;
  const size=Math.round(body.size*.86),pad=Math.round(size*.43);
  const step=Math.round(size*1.48),multi=head.length>=3;
  const cells=new Map();
  function content(value) {
    if(!cells.has(value))cells.set(value,inline.typeset(value.replace(/<br\s*\/?>/gi,'\n'),info,theme));
    return cells.get(value);
  }
  const font=bold=>engine.font({bold,size},info.family);
  // Reserve space for compact numeric values before distributing the rest.
  const minimum=head.map(()=>3*size+2*pad);
  const desired=head.map(()=>0),numbers=head.map(()=>0);
  for(const row of [head,...rows]) {
    ctx.font=font(row===head);
    row.forEach((s,i)=>{
      const rich=content(s);
      s=rich.text;
      const measured=Math.ceil(rich.measure(ctx,s,{bold:row===head,size},0))+2*pad;
      desired[i]=Math.max(desired[i],Math.min(width*2,measured));
      if(multi && /^[¥￥$€+\-]?\d[\d.,:%/年月日\-]*$/.test(s) && measured<=width*.45)
        numbers[i]=Math.max(numbers[i],measured);
    });
  }
  const sum=values=>values.reduce((a,b)=>a+b,0);
  const widths=minimum.map((min,i)=>multi?Math.min(min,Math.max(2*size+2*pad,desired[i])):min);
  let remaining=width-sum(widths);
  if(remaining<0)return null;
  for(const targets of [numbers,desired]) {
    const needs=targets.map((w,i)=>Math.max(0,w-widths[i]));
    const total=sum(needs);
    if(!total)continue;
    const share=Math.min(1,remaining/total);
    needs.forEach((need,i)=>{widths[i]+=need*share;});
    remaining=Math.max(0,remaining-total);
  }
  widths.forEach((_,i)=>{widths[i]+=remaining/widths.length;});
  function measure(row) {
    const bold=row===head;
    ctx.font=font(bold);

    const lines=row.map((value,i)=>{
      const rich=content(value),style={bold,size,height:step,maxWidth:widths[i]-2*pad};
      let cursor=0;
      const measure=(s,start)=>rich.measure(ctx,s,style,start);
      return layout.wrap(rich.text,widths[i]-2*pad,measure,0,false,!!rich.spans.length).map(text=>{
        const line={text};
        if(rich.spans.length) {
          cursor=rich.decorate(line,cursor);
          line.style=style;
          line.width=measure(text,cursor-text.length);
        }
        return line;
      });
    });
    const height=2*pad+step*Math.max(1,...lines.map(col=>col.length));
    return {height,paint(c,y){
      const {ink,quote}=theme.palette;
      let x=theme.x;
      c.save();
      if(bold) {c.fillStyle=quote;c.fillRect(x,y,width,height);}
      c.font=font(bold);
      c.fillStyle=ink;
      c.textBaseline='middle';
      lines.forEach((column,i)=>{
        const dx=align[i]==='center'?widths[i]/2:align[i]==='right'?widths[i]-pad:pad;
        c.textAlign=align[i];
        column.forEach((line,j)=>{
          const cy=y+height/2+(j-(column.length-1)/2)*step;
          if(!line.paintText) {
            c.fillText(line.text,x+dx,cy,widths[i]-2*pad);
            return;
          }
          const shift=align[i]==='center'?line.width/2:align[i]==='right'?line.width:0;
          c.save();
          c.textAlign='left';
          line.paintText(c,x+dx-shift,cy,line.style);
          c.restore();
        });
        x+=widths[i];
        if(multi && i<widths.length-1) {
          c.globalAlpha=.13;
          c.fillRect(Math.round(x)-1,y,2,height-2);
          c.globalAlpha=1;
        }
      });
      c.globalAlpha=.17;
      c.fillRect(theme.x,y+height-2,width,2);
      c.restore();
    }};
  }
  return {header:measure(head),rows:rows.map(measure)};
}

// Use the shared engine's atomic block and paint hooks. Each fragment includes
// its own header and fits a page without slicing a cell or duplicating a row.
function expand(ctx,blocks,tables,theme,info,size) {
  const result=[];
  const fit=parts=>engine.fit(ctx,parts,theme,{...info,alignTop:true},size,layout);
  const {styles}=fit([{kind:'body',text:'M'}]);
  const room=theme.unsignedBottom-theme.top;
  let folded=false;
  for(const block of blocks) {
    const table=tables.get(block.text);
    if(!table || block.kind!=='body'){result.push(block);continue;}
    const firstRoom=room-(block.leading?.height||0);
    const g=grid(ctx,table,theme,info,styles.body);
    if(!g || g.header.height+(g.rows[0]?.height||0)>firstRoom || g.rows.some(r=>r.height+g.header.height>room)) {
      folded=true;
      const from=result.length;
      if(!table.rows.length)result.push({kind:'body',text:table.head.join(' · ')});
      for(const row of table.rows)row.forEach((cell,i)=>result.push({
        kind:'body',text:(table.head[i]||t('第')+(i+1)+t('列'))+'：'+(cell||'—'),continuation:i>0
      }));
      if(block.leading)result[from].leading=block.leading;
      inline.prepare(result.slice(from),info,theme);
      continue;
    }
    const gap=styles.body.gap;
    let available=firstRoom;
    if(!info.alignTop && result.length) {
      const last=fit(result).pages.at(-1).at(-1);
      const style=last.style||styles[last.kind];
      available=theme.unsignedBottom-last.y-style.height-(style.pad||0)
        -(block.leading?.height || (last.kind==='title'?(theme.titleGap||40):gap))-(block.rule && theme.paperNote?50:0);
    }
    let at=0;
    do {
      const first=at===0, part=[g.header];
      let height=g.header.height;
      if(height+(g.rows[at]?.height||0)>available)available=first?firstRoom:room;
      while(at<g.rows.length && height+g.rows[at].height<=available) {
        height+=g.rows[at].height;
        part.push(g.rows[at++]);
      }
      result.push({kind:'body',lines:[''],leading:first?block.leading:undefined,style:{...styles.body,gap,height},rule:first && block.rule,
        paint(c,line){let y=line.y;for(const row of part){row.paint(c,y);y+=row.height;}}
      });
      available=room;
    }while(at<g.rows.length);
  }
  return {blocks:result,folded};
}
module.exports={scan,expand};

return module.exports;
})({exports:{}});
xztModules["src/remote-images"] = (function(module){
'use strict';
// XZT-REMOTE-001. Shared by the desktop plugin and the opt-in CLI only.
// No browser session, cookie jar, automatic redirects or ambient proxy.
const net=require('node:net');
const dns=require('node:dns');
const http=require('node:http');
const https=require('node:https');

const reserved=new net.BlockList();
for(const [ip,prefix] of [
  ['0.0.0.0',8],['10.0.0.0',8],['100.64.0.0',10],['127.0.0.0',8],
  ['169.254.0.0',16],['172.16.0.0',12],['192.0.0.0',24],['192.0.2.0',24],
  ['192.88.99.0',24],['192.168.0.0',16],['198.18.0.0',15],['198.51.100.0',24],
  ['203.0.113.0',24],['224.0.0.0',3],['2001::',23],['2001:db8::',32],
  ['2002::',16],['3fff::',20]
])reserved.addSubnet(ip,prefix,ip.includes(':')?'ipv6':'ipv4');

function publicIP(ip) {
  const family=net.isIP(ip);
  return (family===4 || (family===6 && /^[23]/.test(ip))) &&
    !reserved.check(ip,family===6?'ipv6':'ipv4');
}

function destination(raw,base) {
  if(!raw || raw.length>16384 || /[\x00-\x20\\]/.test(raw))throw Error('address');
  const url=new URL(raw,base);
  const host=url.hostname.replace(/^\[|\]$/g,'');
  if(!['http:','https:'].includes(url.protocol) || url.username || url.password ||
    (base?.protocol==='https:' && url.protocol!=='https:') ||
    (net.isIP(host) ? !publicIP(host) :
      !host.replace(/\.$/,'').includes('.') || /\.(localhost|local|internal|lan|home|invalid|onion|arpa)\.?$/i.test(host)))
    throw Error('address');
  url.hash='';
  return url;
}

// A system tunnel may synthesize benchmark IPs. Accept only a hostname
// mapped back by that same local resolver, with HTTPS certificate validation.
// Never allow a literal benchmark IP, plaintext or an external resolver fallback.
const tunnelIP=ip=>/^198\.(18|19)\./.test(ip) && net.isIPv4(ip);
function checkedLookup(secure,verified){
  return (host,options,callback)=>{
    dns.lookup(host,{all:true},async(err,answers)=>{
      if(err || !answers.length)return callback(Error('address'));
      let records=answers.filter(a=>publicIP(a.address));
      if(!records.length && secure && answers.every(a=>tunnelIP(a.address)) &&
        dns.getServers().some(tunnelIP)){
        const address=answers[0].address;
        try {
          const names=await dns.promises.reverse(address);
          if(names.some(n=>n.toLowerCase()===host.toLowerCase())){
            verified.add(address);
            records=[answers[0]];
          }
        } catch { /* unverifiable proxy mapping */ }
      }
      if(!records.length)return callback(Error('address'));
      if(options.all)return callback(null,records);
      const a=records.find(a=>a.family===4)||records[0];
      callback(null,a.address,a.family);
    });
  };
}

function get(url,quota,signal) {
  const secure=url.protocol==='https:';
  const client=secure?https:http;
  const verified=new Set();
  const lookup=checkedLookup(secure,verified);
  const headers={Accept:'image/png,image/jpeg,image/webp',
    'User-Agent':'Xiaozhitiao (https://github.com/yuanfoudev/xiaozhitiao)'};
  return new Promise((resolve,reject)=>{
    const req=client.get(url,{lookup,agent:false,signal,headers,rejectUnauthorized:true,maxHeaderSize:16384},async res=>{
      try {
        const peer=res.socket.remoteAddress;
        if(!publicIP(peer) && !(secure && res.socket.authorized && verified.has(peer)))throw Error('address');
        if([301,302,303,307,308].includes(res.statusCode))
          return resolve(destination(res.headers.location,url));
        const limit=Math.min(quota.bytes,16*1024*1024);
        if(res.statusCode!==200 || +res.headers['content-length']>limit)throw Error('response');
        const chunks=[];
        let size=0;
        for await(const part of res){
          size+=part.length;
          quota.bytes-=part.length;
          if(size>limit)throw Error('size');
          chunks.push(part);
        }
        if(!res.complete)throw Error('incomplete');
        resolve(Buffer.concat(chunks,size));
      } catch(e){reject(e);}
      finally {res.destroy();}
    });
    req.on('error',reject);
    req.on('upgrade',(_,socket)=>{socket.destroy();reject(Error('upgrade'));});
  });
}

function batch(parent) {
  const quota={bytes:32*1024*1024};
  const end=Date.now()+30000;
  let count=0;
  return async raw=>{
    if(++count>64 || quota.bytes<=0 || Date.now()>=end || parent?.aborted)throw Error('limit');
    const controller=new AbortController();
    const abort=()=>controller.abort();
    parent?.addEventListener('abort',abort,{once:true});
    const timer=setTimeout(abort,Math.min(8000,end-Date.now()));
    try {
      let url=destination(raw);
      for(let hop=0;hop<=3;hop++){
        const reply=await get(url,quota,controller.signal);
        if(Buffer.isBuffer(reply))return reply;
        url=reply;
      }
      throw Error('redirects');
    } finally {
      clearTimeout(timer);
      parent?.removeEventListener('abort',abort);
    }
  };
}

// Check dimensions before asking the browser to allocate decoded pixels.
function dimensions(b) {
  if(b.length>=24 && b.readBigUInt64BE(0)===0x89504e470d0a1a0an && b.toString('ascii',12,16)==='IHDR')
    return [b.readUInt32BE(16),b.readUInt32BE(20),'image/png'];
  if(b.toString('ascii',0,4)==='RIFF' && b.toString('ascii',8,12)==='WEBP') {
    const kind=b.toString('ascii',12,16);
    if(kind==='VP8X' && !(b[20]&2))return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3),'image/webp'];
    if(kind==='VP8 ')return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383,'image/webp'];
    if(kind==='VP8L')return [1+(b.readUInt16LE(21)&16383),1+((b.readUIntLE(22,3)>>6)&16383),'image/webp'];
  }
  if(b[0]===255 && b[1]===216) {
    let i=2;
    while(i<b.length && b[i++]===255) {
      while(b[i]===255)i++;
      const id=b[i++], len=b.readUInt16BE(i);
      if(len<2 || id===218)break;
      if([192,193,194,195].includes(id))return [b.readUInt16BE(i+5),b.readUInt16BE(i+3),'image/jpeg'];
      i+=len;
    }
  }
  throw Error('unsupported');
}

function inspect(bytes,budget){
  const [w,h,type]=dimensions(bytes);
  if(!w || !h || w*h>24000000 || w*h>budget || Math.max(w,h)>32768)throw Error('size');
  return {w,h,type};
}
module.exports={batch,dimensions,inspect,publicIP,destination};

return module.exports;
})({exports:{}});
xztModules["obsidian/images"] = (function(module){
'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
const {t}=xztModules["obsidian/i18n"];
const {batch,dimensions,inspect}=xztModules["src/remote-images"];

// XZT-OB-016 Only a complete embed in the exported range can request an
// attachment. Never turn a remote URL, an arbitrary path or raw HTML into src.
function target(token) {
  const wiki=token.startsWith('![[');
  if(!wiki && !token.startsWith('!['))return;
  let link;
  if(wiki) link=token.slice(3,-2).split('|')[0].trim();
  else {
    const start=token.indexOf('](');
    if(start<0)return;
    link=token.slice(start+2,-1).trim().replace(/\s+["'][^"']*["']$/,'');
    if(link.startsWith('<') && link.endsWith('>'))link=link.slice(1,-1);
    if(/^https?:\/\//i.test(link))return link.replace(/\\([()])/g,'$1');
    try { link=decodeURIComponent(link.replace(/\\([()])/g,'$1')); } catch {return;}
  }
  if(!link || /[:\\?#\x00-\x1f]/.test(link) || link.startsWith('/') || !/\.(png|jpe?g|webp)$/i.test(link))return;
  return link;
}

function inside(base,file) {
  const rel=path.relative(base,file);
  return rel && !path.isAbsolute(rel) && rel.split(path.sep).every(part=>!part.startsWith('.'));
}

async function attachment(app,link,origin) {
  const {vault,metadataCache}=app;
  const resolved=path.posix.join(path.posix.dirname(origin),link);
  if(resolved.startsWith('../'))throw Error('outside');
  const file=/^\.{1,2}\//.test(link) ? vault.getAbstractFileByPath(resolved) :
    metadataCache.getFirstLinkpathDest(link,origin) || vault.getAbstractFileByPath(resolved);
  if(!file?.extension || !/^(png|jpg|jpeg|webp)$/i.test(file.extension))throw Error('missing');
  const root=await fs.realpath(vault.adapter.getBasePath());
  const full=path.resolve(root,file.path);
  if(!inside(root,full))throw Error('outside');
  const real=await fs.realpath(full);
  if(!inside(root,real))throw Error('outside');
  return real;
}

async function decode(file,budget) {
  const stat=await fs.stat(file);
  if(!stat.isFile() || stat.size>16*1024*1024)throw Error('size');
  return bitmap(await fs.readFile(file),budget);
}

async function bitmap(bytes,budget) {
  const {w,h,type}=inspect(bytes,budget);
  const image=await createImageBitmap(new Blob([bytes],{type}));
  if(image.width*image.height!==w*h) {
    image.close();
    throw Error('unexpected image size');
  }
  return image;
}

// Probe an isolated pixel before drawing any browser-loaded image into the
// export canvas. A tainted probe is discarded without affecting the preview.
async function reuse(element,link,budget) {
  if(!element || !element.complete || element.currentSrc!==new URL(link).href)return;
  const w=element.naturalWidth,h=element.naturalHeight;
  if(!w || !h || w*h>Math.min(24000000,budget) || Math.max(w,h)>32768)return;
  const probe=element.ownerDocument.createElement('canvas');
  probe.width=probe.height=1;
  const ctx=probe.getContext('2d');
  ctx.drawImage(element,0,0,1,1);
  ctx.getImageData(0,0,1,1);
  const image=await createImageBitmap(element);
  if(image.width*image.height===w*h)return image;
  image.close();
}

async function loadImages(source,app,load=decode,allow=false,signal) {
  if(!source.attachments?.length)return source;
  const images=new Map(), cache=new Map();
  const excerpts=[...(source.excerpts||[source.text])];
  let budget=48000000, failed=false, skipped=false;
  const download=allow ? batch(signal) : null;
  for(const {key,link,element} of source.attachments) {
    const remote=/^https?:\/\//i.test(link);
    try {
      if(remote && !download)throw Error('offline');
      const file=remote ? link : await attachment(app,link,source.origin);
      if(!cache.has(file)) {
        cache.set(file,null);
        let image;
        if(remote){
          try {image=await reuse(element,link,budget);} catch { /* cross-origin */ }
          if(!image)image=await bitmap(await download(link),budget);
        }else image=await load(file,budget);
        budget-=image.width*image.height;
        cache.set(file,image);
      }
      if(!cache.get(file))throw Error('missing');
      images.set(key,cache.get(file));
    } catch {
      const index=excerpts.findIndex(s=>s.includes(key));
      if(index>=0)excerpts[index]=excerpts[index].replace(key,t('〔嵌入内容〕'));
      if(remote)skipped=true;else failed=true;
    }
  }
  const warning=[source.warning,skipped?t('网络图片未加载，已用占位符代替。'):'',failed?t('部分本地图片缺失、过大或无法读取，已用占位符代替。'):''].filter(Boolean).join(' ');
  return {...source,text:excerpts.join('\n\n'),excerpts,warning,images,attachments:undefined};
}

function releaseImages(source) {
  if(!source.images)return;
  for(const image of new Set(source.images.values()))image.close();
  source.images.clear();
}

function placeImages(blocks,images,theme) {
  if(!images?.size)return;
  for(const [i,b] of blocks.entries()) {
    const image=images.get(b.text);
    if(!image)continue;
    const scale=Math.min((1080-2*theme.x)/image.width,(theme.unsignedBottom-theme.top-(b.leading?.height||0)-1)/image.height);
    const w=image.width*scale,h=image.height*scale;
    Object.assign(b,{kind:'body',lines:[''],continuation:false,
      style:{...theme.styles.body,height:Math.ceil(h),pad:0},
      paint(ctx,line){ctx.drawImage(image,(1080-w)/2,line.y,w,h);}
    });
    if(blocks[i+1])blocks[i+1].continuation=false;
  }
}
module.exports={target,dimensions,attachment,loadImages,placeImages,releaseImages};

return module.exports;
})({exports:{}});
xztModules["src/pdf"] = (function(module){
(function () {
'use strict';

// XZT-PDF-002 Only a complete, local, standalone link can become a hit area.
// Keep the visible line number so another identical label cannot inherit a link.
function localTarget(line) {
  const entry=line.trim().replace(/^(?:[-*+] |\d+[.)]\s+)/,'');
  const wiki=/^\[\[#([^|\]]+)(?:\|[^\]]+)?\]\]$/.exec(entry);
  const md=/^\[[^\]]+\]\(#(.+)\)$/.exec(entry);
  if(wiki)return wiki[1];
  if(md)try{return decodeURIComponent(md[1]);}catch{return null;}
  return null;
}

function markRows(blocks) {
  for(const block of blocks){
    if(!block.depth && !block.pdfTarget)continue;
    const decorate=block.decorate;
    block.decorate=(row,cursor)=>{
      if(block.depth)row.heading={title:block.text,depth:block.depth};
      if(block.pdfTarget)row.target=block.pdfTarget;
      return decorate ? decorate(row,cursor) : cursor+row.text.length;
    };
  }
}

const key=s=>s.trim().normalize('NFC').toLowerCase().replace(/\s+/g,' ');
function navigation(model,logicalHeight,credit){
  const headings=[],links=[],targets=new Map(),pending=[];
  const add=(name,h)=>{
    const prev=targets.get(name);
    targets.set(name,prev===undefined||prev===h?h:null);
  };
  model.pages.forEach((lines,page)=>{
    for(const row of lines){
      if(row.heading && row.first){
        const h={...row.heading,page,y:row.y};
        headings.push(h);
        const name=key(h.title);
        add(name,h);
        add(name.replaceAll(' ','-'),h);
      }
      if(row.target){
        const height=(row.style||model.styles[row.kind]).height;
        pending.push({page,y:row.y,height,name:key(row.target)});
      }
    }
  });
  for(const item of pending){
    const target=targets.get(item.name);
    if(target)links.push({...item,target});
  }
  return {headings,links,logicalHeight,credit};
}

// A small fixed PDF vocabulary: JPEG pages, internal destinations, outlines
// and one opt-in URI. Never interpolate a user string into a PDF operator.
function titleHex(s){
  let hex='FEFF';
  for(let i=0;i<s.length;i++)hex+=s.charCodeAt(i).toString(16).padStart(4,'0');
  return hex;
}
const ref=n=>n+' 0 R';
const pageId=i=>3+3*i;
function drawCredit(ctx,nav,label,color,font,offset=23){
  ctx.save();
  ctx.font='500 22px '+font;
  ctx.fillStyle=color;
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText(label,540,nav.logicalHeight-offset,370);
  ctx.restore();
}
function outline(headings,rootId,dest){
  const root={id:rootId,depth:0,children:[]},stack=[root],nodes=[root];
  for(const h of headings){
    while(stack.at(-1).depth>=h.depth)stack.pop();
    const parent=stack.at(-1);
    const node={...h,id:rootId+nodes.length,parent,children:[],prev:parent.children.at(-1)};
    if(node.prev)node.prev.next=node;
    parent.children.push(node);
    stack.push(node);
    nodes.push(node);
  }
  return nodes.map(n=>{
    const kids=n.children;
    let body=n===root?'/Type /Outlines':'/Title <'+titleHex(n.title)+'> /Parent '+ref(n.parent.id)+' /Dest '+dest(n);
    if(n.prev)body+=' /Prev '+ref(n.prev.id);
    if(n.next)body+=' /Next '+ref(n.next.id);
    if(kids.length)body+=' /First '+ref(kids[0].id)+' /Last '+ref(kids.at(-1).id)+' /Count '+(n===root?kids.length:-kids.length);
    return body;
  });
}

// XZT-PDF-001 Stream each JPEG before drawing the next page. No second layout.
async function* pdfStream(model,encode,{cli=false}={}){
  const project=cli?'https://github.com/yuanfoudev/xiaozhitiao':'https://github.com/yuanfoudev/obsidian-xiaozhitiao';
  const {count,nav,width,height}=model;
  const H=nav.logicalHeight/2;
  const dest=h=>'['+ref(pageId(h.page))+' /XYZ 0 '+Math.min(H,Math.ceil(H-h.y/2+8))+' 0]';
  const outlines=nav.headings.length>0,root=pageId(count);
  const offsets=[0];
  let pos=0;
  const emit=value=>{
    const data=typeof value==='string'?Uint8Array.from(value,c=>c.charCodeAt(0)):value;
    pos+=data.length;
    if(pos>9999999999)throw Error('PDF > 10 GB');
    return data;
  };
  const start=id=>{offsets[id]=pos;return emit(id+' 0 obj\n<< ');};
  const end=' >>\nendobj\n';
  yield emit('%PDF-1.7\n%\xE2\xE3\xCF\xD3\n');
  yield start(1);
  yield emit('/Type /Catalog /Pages 2 0 R'+(outlines?' /Outlines '+ref(root):'')+end);
  yield start(2);
  yield emit('/Type /Pages /Count '+count+' /Kids ['+Array.from({length:count},(_,i)=>ref(pageId(i))).join(' ')+']'+end);
  for(let i=0;i<count;i++){
    const id=pageId(i),annots=[];
    const hit=(x,y,w,h,action)=>annots.push('<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect ['+
      [x,H-y-h,x+w,H-y].map(v=>v.toFixed(2)).join(' ')+'] '+action+' >>');
    for(const l of nav.links)if(l.page===i)hit(12,l.y/2,516,l.height/2,'/Dest '+dest(l.target));
    // XZT-PDF-003 The visible credit and the link share the same opt-in flag.
    if(nav.credit && i===count-1)hit(175,H-(cli?40:21),190,20,'/A << /S /URI /URI ('+project+') >>');
    yield start(id);
    yield emit('/Type /Page /Parent 2 0 R /MediaBox [0 0 540 '+H+'] /Resources << /XObject << /Im '+ref(id+1)+
      ' >> >> /Contents '+ref(id+2)+(annots.length?' /Annots ['+annots.join(' ')+']':'')+end);
    const data=await encode(i);
    yield start(id+1);
    yield emit('/Type /XObject /Subtype /Image /Width '+width+' /Height '+height+
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+data.length+' >>\nstream\n');
    yield emit(data);
    yield emit('\nendstream\nendobj\n');
    const commands='q 540 0 0 '+H+' 0 0 cm /Im Do Q\n';
    yield start(id+2);
    yield emit('/Length '+commands.length+' >>\nstream\n'+commands+'endstream\nendobj\n');
  }
  if(outlines){
    let id=root;
    for(const body of outline(nav.headings,root,dest)){yield start(id++);yield emit(body+end);}
  }
  const xref=pos;
  yield emit('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+
    'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
}
const api={localTarget,markRows,navigation,drawCredit,pdfStream};
if(typeof module!=='undefined')module.exports=api;
else window.CardPDF=api;
})();

return module.exports;
})({exports:{}});
xztModules["obsidian/support"] = (function(module){
'use strict';
const {t}=xztModules["obsidian/i18n"];
const fs = require('node:fs/promises');
const path = require('node:path');
const themes = xztModules["src/themes"];

// XZT-OB-004 Only one saved template, and no executable CSS in its settings.
const defaults = Object.freeze({
  paper:themes.yuanfou.palette.paper, ink:themes.yuanfou.palette.ink,
  font:'serif', fontSize:null, lineHeight:null, padding:themes.yuanfou.x
});

function normalizeCustom(obj) {
  const color = key => typeof obj?.[key] === 'string' && /^#[\da-f]{6}$/i.test(obj[key]) ? obj[key] : defaults[key];
  const number = (key,min,max) => Number.isFinite(obj?.[key])
    ? Math.max(min,Math.min(max,obj[key])) : defaults[key];
  return {
    paper:color('paper'), ink:color('ink'),
    font:['classic','serif','sans','pingfang'].includes(obj?.font) ? obj.font : defaults.font,
    fontSize:Number.isFinite(obj?.fontSize) ? Math.round(number('fontSize',24,72)*10)/10 : null,
    lineHeight:number('lineHeight',1.3,2.6), padding:Math.round(number('padding',48,180))
  };
}

// XZT-OB-007 Keep user text intact while editing. Never load an avatar URL.
const bounded = (n,min,max,fallback) => Number.isFinite(n) ? Math.max(min,Math.min(max,n)) : fallback;
const string = value => typeof value === 'string' ? value : '';

// XZT-OB-012 Bound output memory independently of the logical layout width.
// XZT-OB-RATIO-001. One aspect per export, using the existing width.
const pageRatios=Object.freeze({'3:4':[3,4],'1:1':[1,1],'9:16':[9,16],
  '4:3':[4,3],'16:9':[16,9],'2.35:1':[47,20]});
const widthRange={min:320,max:4096};
const validWidth=n=>Number.isInteger(n) && n>=widthRange.min && n<=widthRange.max;
function preferences(obj) {
  const a=obj?.author || {}, w=obj?.watermark || {};
  const avatar=string(a.avatar);
  const custom = obj?.custom && typeof obj.custom === 'object' && !Array.isArray(obj.custom)
    ? normalizeCustom(obj.custom) : null;
  return {
    theme: Object.keys(themes).includes(obj?.theme) || (obj?.theme === 'custom' && custom) ? obj.theme : 'yuanfou',
    size: ['small','medium','large'].includes(obj?.size) ? obj.size : 'medium',
    mode: obj?.mode === 'pages' ? 'pages' : 'long',
    custom,
    showFilename: obj?.showFilename === true,
    width: validWidth(obj?.width) ? obj.width : 1080,
    format: obj?.format === 'jpg' ? 'jpg' : 'png',
    ratio: Object.hasOwn(pageRatios,obj?.ratio) ? obj.ratio : '3:4',
    pdf:obj?.pdf===true, pdfCredit:obj?.pdfCredit===true,
    pageNumbers: obj?.pageNumbers === true,
    author: {
      enabled:a.enabled === true, name:string(a.name), bio:string(a.bio),
      avatar:avatar.length <= 2*1024*1024 && /^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(avatar) ? avatar : '',
      align:['left','center'].includes(a.align) ? a.align : 'right',
      position:a.position === 'top' ? 'top' : 'bottom'
    },
    watermark: {
      enabled:w.enabled === true, text:string(w.text),
      color:/^#[a-f0-9]{6}$/i.test(string(w.color)) ? w.color : '#cccccc',
      size:bounded(w.size,10,100,22), opacity:bounded(w.opacity,0,1,0.2),
      angle:bounded(w.angle,-180,180,30),
      density:['sparse','dense'].includes(w.density) ? w.density : 'medium'
    }
  };
}

// XZT-OB-001 Offsets refer to the original editor buffer, including CRLFs.
// Omitted ranges mean the full note. An empty selection must never export it.
function input(raw, ranges, origin) {
  let start = 0;
  if (/^\uFEFF?---[ \t]*\r?\n/.test(raw)) {
    const head = /^\uFEFF?---[ \t]*\r?\n[\s\S]*?^(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/m.exec(raw);
    if (!head) throw Error(t('请先补全笔记开头的属性分隔线'));
    start = head[0].length;
  }
  // XZT-OB-EXCERPT-001: normalize offsets before privacy filtering. Adjacent
  // or overlapping selections must never duplicate text or split a token.
  const spans=[];
  for(const {from,to} of ranges ? [...ranges].sort((a,b)=>a.from-b.from) : [{from:0,to:raw.length}]) {
    if(ranges && from>=to)continue;
    const last=spans.at(-1);
    if(last && from<=last.to)last.to=Math.max(last.to,to);
    else spans.push({from,to});
  }
  if (!spans.length) throw Error(t('请先选中要导出的文字'));
  // Resolve hidden ranges before slicing, including selections inside a URL.
  const hidden = [], targets=new Map(), offsets=[];
  const token = /%%[\s\S]*?(?:%%|$)|<!--[\s\S]*?(?:-->|$)|!?\[\[[^\]\n]+\]\]|!?\[(?:\\[\s\S]|[^\\\[\]]|\[(?:\\[\s\S]|[^\\\[\]])*\])*\]\(/g;
  token.lastIndex = start;
  for (let match; (match=token.exec(raw));) {
    const i=match.index, s=match[0];
    if(!ranges && (s.startsWith('[[#') || raw[token.lastIndex]==='#')){
      const left=raw.lastIndexOf('\n',i-1)+1,right=raw.indexOf('\n',i);
      const target=xztModules["src/pdf"].localTarget(raw.slice(left,right<0?raw.length:right));
      if(target)targets.set(i,target);
    }
    const omit=(a,b,image=false)=>hidden.push({a,b,image});
    if (s.startsWith('%%') || s.startsWith('<!--')) {
      omit(i,token.lastIndex);
    } else if (s.endsWith(']]')) {
      if (s.startsWith('!')) omit(i,token.lastIndex,true);
      else {
        const pipe=s.lastIndexOf('|');
        omit(i,i+Math.max(2,pipe>=0 ? pipe+1 : s.lastIndexOf('/')+1));
        omit(token.lastIndex-2,token.lastIndex);
      }
    } else {
      let depth=1, end=token.lastIndex, closing='';
      while (depth && end<raw.length) {
        const c=raw[end++];
        if (c==='\\' && end<raw.length) end++;
        else if (closing) { if(c===closing) closing=''; }
        else if (c==='<' && !raw.slice(token.lastIndex,end-1).trim()) closing='>';
        else if ((c==='"' || c==="'") && /\s/.test(raw[end-2])) closing=c;
        else if (c==='(') depth++;
        else if (c===')') depth--;
      }
      if (depth) throw Error(t('链接括号未闭合，请先检查笔记中的链接'));
      if (s.startsWith('!') || s.includes('![')) omit(i,end,true);
      else {
        omit(i,i+1);
        omit(token.lastIndex-2,end);
      }
      token.lastIndex=end;
    }
  }
  // Link labels can contain comments. Scan independently because a whole
  // link is consumed as one token above. Overlapping hidden ranges form a union.
  for (const marker of [/%%[\s\S]*?(?:%%|$)/g, /<!--[\s\S]*?(?:-->|$)/g]) {
    marker.lastIndex=start;
    for (let m; (m=marker.exec(raw));) hidden.push({a:m.index,b:marker.lastIndex});
  }
  // Reference definitions may occur outside the selection or wrap onto the next line.
  const defs=/^ {0,3}\[([^\]\n]+)\]:[ \t]*(?:\r?\n[ \t]*)?[^\r\n]*/gm;
  defs.lastIndex=start;
  const keys=new Set();
  for(let m;(m=defs.exec(raw));){
    keys.add(m[1].toLowerCase());
    hidden.push({a:m.index,b:defs.lastIndex});
  }
  if(keys.size) {
    const refs=/\[([^\]\n]+)\]\[([^\]\n]*)\]/g;
    refs.lastIndex=start;
    for(let m;(m=refs.exec(raw));) {
      if(keys.has((m[2]||m[1]).toLowerCase())) {
        hidden.push({a:m.index,b:m.index+1},{a:m.index+1+m[1].length,b:refs.lastIndex});
      }
    }
  }
  hidden.sort((x,y)=>x.a-y.a || y.b-x.b);
  // XZT-OB-016 Record references separately, after privacy and selection checks.
  const attachments=[];
  let marker='\uE002';
  while(raw.includes(marker))marker+='\uE003';
  const literal=[];
  if(origin && raw.includes('![')){
    let fence='',begin;
    for(const m of raw.matchAll(/^.*$/gm)){
      const line=m[0], edge=/^\s*(```+|~~~+)/.exec(line)?.[1];
      if(fence){
        if(edge && edge[0]===fence[0] && edge.length>=fence.length) {
          literal.push([begin,m.index+line.length]); fence='';
        }
      }else if(edge){fence=edge;begin=m.index;}
      else if(line.includes('\x60') || line.replace(/!\[\[[^\]]+\]\]/g,'').includes('|'))
        literal.push([m.index,m.index+line.length]);
    }
    if(fence)literal.push([begin,raw.length]);
  }
  let warning=false;
  // Only inspect gaps for visibility. Never resolve an omitted attachment
  // or propagate its path, placeholder, or warning to the selected output.
  function visibleGap(cursor,end) {
    for(const {a,b,image} of hidden) {
      if(a>=end)break;
      if(b<=cursor)continue;
      if(image || /\S/.test(raw.slice(cursor,a)))return true;
      cursor=b;
    }
    return cursor<end && /\S/.test(raw.slice(cursor,end));
  }
  function excerpt({from,to}) {
    const end=Math.min(to,raw.length);
    let cursor=Math.max(from,start), value='';
    for (const {a,b,image} of hidden) {
      if (a>=end) break;
      if (b<=cursor) continue;
      if (a>cursor) value+=raw.slice(cursor,a);
      if(targets.has(a) && a>=cursor)offsets.push([value.length,targets.get(a)]);
      if (image && cursor<end) {
        const complete=origin && from<=a && b<=end && cursor<=a && attachments.length<64;
        const link=complete && !literal.some(([l,r])=>a>=l && a<r) &&
          xztModules["obsidian/images"].target(raw.slice(a,b));
        // XZT-REMOTE-001: an escaped marker or indented code is not an embed.
        const literalRemote=link && /^https?:\/\//i.test(link) &&
          (raw[a-1]==='\\' || /^(?: {4}|\t)/.test(raw.slice(raw.lastIndexOf('\n',a-1)+1,a)));
        if(link && !literalRemote) {
          const key=marker+attachments.length+marker;
          attachments.push({key,link});
          value+='\n\n'+key+'\n\n';
        } else {
          value+=t('〔嵌入内容〕');
          warning=true;
        }
      }
      cursor=b;
    }
    return value+(cursor<end ? raw.slice(cursor,end) : '');
  }
  const excerpts=[],anchors={};
  let previous;
  for(const span of spans) {
    const visible=excerpt(span);
    if(offsets.length){
      let line=0,at=visible.length-visible.trimStart().length;
      for(const [offset,target] of offsets){
        line+=visible.slice(at,offset).split(/\r\n?|\n/).length-1;
        anchors[line]=target;
        at=offset;
      }
    }
    const value=visible.replace(/^\* /gm,'- ').trim();
    if(!value)continue;
    if(!previous || visibleGap(previous.to,span.from))excerpts.push(value);
    else excerpts[excerpts.length-1]+='\n\n'+value;
    previous=span;
  }
  const text=excerpts.join('\n\n');
  warning ||= /^(?:\s*```|\s*>\s*\[!)/m.test(text);
  if (!text) throw Error(t('没有可排版的正文'));
  const extra=attachments.length?{attachments,origin}:{};
  if(offsets.length)extra.anchors=anchors;
  if(excerpts.length>1)extra.excerpts=excerpts;
  if(xztModules["obsidian/tables"].scan(text).partial) {
    return {...extra,text,warning:t('表格不完整，相关内容按文本显示。可连同表头和分隔行一起选择。')+(warning?t('部分内容以占位符显示。'):''),selection:!!ranges};
  }
  return {...extra,text,warning:warning?t('部分内容按文本或占位符显示，请检查预览'):'',selection:!!ranges};
}

// XZT-OB-005 A selected folder may be a watched folder or a removable disk.
// Do not re-create it when offline, and do not redirect output to a default.
async function checkDirectory(dir) {
  if (typeof dir !== 'string' || !path.isAbsolute(dir) || dir.includes('\0')) {
    throw Error(t('请选择本机的绝对目录'));
  }
  const selected=path.normalize(dir);
  try {
    if (!(await fs.stat(selected)).isDirectory()) throw Error();
    await fs.access(selected,fs.constants.W_OK | fs.constants.X_OK);
  } catch {
    throw Error(t('导出目录不可用或不可写，请在「设置 → 小纸条」中重新选择：')+selected);
  }
  return selected;
}

// Publish only complete files. A watcher can move an image right after this call.
// Hard linking within the same volume is atomic and refuses existing names.
async function publishFlat(dir, tmp, names) {
  const installed=[];
  try {
    for (const name of names) {
      const src=path.join(tmp,name+'.part'), dst=path.join(dir,name);
      await fs.link(src,dst);
      installed.push([src,dst]);
    }
  } catch (err) {
    for (const [src,dst] of installed) {
      const current=await fs.lstat(dst).catch(()=>null);
      const staged=await fs.stat(src);
      if (current && current.dev===staged.dev && current.ino===staged.ino) {
        await fs.unlink(dst).catch(()=>{});
      }
    }
    throw Error(t('导出未完成，请检查所选目录与权限：')+err.message);
  }
}

// XZT-OB-002 Stage the batch privately and expose it only after every image succeeds.
async function exportPages(dir, title, count, render, {flat=false,format='png'}={}) {
  if (!['jpg','png','pdf'].includes(format) || (format==='pdf' && count!==1)) throw Error(t('不支持的图片格式'));
  if (!(count>0)) throw Error(t('没有可导出的图卡'));
  const stem = Array.from(title.replace(/[\\/:*?"<>|\x00-\x1f]/g,'-').replace(/^\.+/,'').trim() || t('小纸条')).slice(0,54).join('');
  if (flat) dir=await checkDirectory(dir);
  else await fs.mkdir(dir,{recursive:true});
  const tmp = await fs.mkdtemp(path.join(dir,'.xzt-'));
  const id=path.basename(tmp).slice(5);
  const batch=path.join(dir,stem+'-'+id);
  const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15);
  const prefix=flat ? [stem,stamp,id].join('_') : stem;
  const names=[];
  try {
    for (let i=0;i<count;i++) {
      const number = String(i+1).padStart(Math.max(2,String(count).length),'0');
      const name=format==='pdf'?prefix+'.pdf':prefix+'_'+number+'.'+format;
      names.push(name);
      await fs.writeFile(path.join(tmp,flat ? name+'.part' : name),await render(i),{flag:'wx'});
    }
    if (flat) {
      await publishFlat(dir,tmp,names);
      return dir;
    }
    await fs.rename(tmp,batch);
    return batch;
  } finally {
    await fs.rm(tmp,{recursive:true,force:true});
  }
}
// XZT-OB-008 Pagination is local to a single modal, even for older data.
function persistentPreferences(obj) {
  return preferences({...obj,mode:'long',pdf:false});
}
module.exports = {pageRatios,widthRange,validWidth,persistentPreferences,checkDirectory,input,preferences,exportPages,defaults,normalizeCustom};

return module.exports;
})({exports:{}});
xztModules["obsidian/render"] = (function(module){
'use strict';
const {t}=xztModules["obsidian/i18n"];
const {totalmem} = require('node:os');
const themes = xztModules["src/themes"];
const layout = xztModules["src/layout"];
const engine = xztModules["src/engine"];
const inline=xztModules["obsidian/inline"];
const pdf=xztModules["src/pdf"];
const { preferences, pageRatios } = xztModules["obsidian/support"];

const logicalWidth = 1080, pageHeight = 1440;
const fonts = {
  pingfang: '"PingFang SC", system-ui, sans-serif',
  classic: 'Georgia, "PingFang SC", "Hiragino Sans GB", sans-serif',
  sans: 'system-ui, "PingFang SC", sans-serif',
  serif: '"XztSerif", ' + themes.yuanfou.fallback
};

function customTheme({paper,ink,fontSize,lineHeight,padding}) {
  const base = themes.yuanfou;
  const styles = {};
  for (const [key,style] of Object.entries(base.styles)) {
    const size=fontSize ? style.size*fontSize/base.styles.body.size : style.size;
    // Preserve the note's distinct heading, body and quote metrics until edited.
    const height=lineHeight==null ? style.height*(fontSize ? fontSize/base.styles.body.size : 1)
      : fontSize ? size*lineHeight : Math.round(size*lineHeight);
    styles[key] = {...style,size,height};
  }
  return {
    ...base, x:padding, top:padding, bottom:pageHeight-padding, styles,
    palette:paper.toLowerCase()===base.palette.paper.toLowerCase() && ink.toLowerCase()===base.palette.ink.toLowerCase()
      ? base.palette : {paper,ink,muted:ink,quote:ink+'0D',bar:ink+'66'},
    header(ctx) {
      ctx.fillStyle=this.palette.paper;
      ctx.fillRect(0,0,logicalWidth,this.pageHeight);
    }
  };
}

function tooTall(reason=t('画布无法容纳全文')) {
  return Object.assign(Error(reason+t('，可调小字号、缩短选区或选择分页')),{code:'TOO_TALL'});
}

// Position the avatar and both text rows as one unit within the theme margins.
function signature(ctx,theme,author,avatar,y,family) {
  const name=author.name.trim(), bio=author.bio.trim();
  const rows=[];
  if (name) rows.push({text:name,font:'700 34px '+family,color:theme.palette.ink});
  if (bio) rows.push({text:bio,font:'500 26px '+family,color:theme.palette.muted});
  ctx.save();
  const room=logicalWidth-2*theme.x;
  const offset=avatar ? 80+(rows.length ? 20 : 0) : 0;
  const width=Math.min(room-offset,Math.max(0,...rows.map(row=>{
    ctx.font=row.font;
    return ctx.measureText(row.text).width;
  })));
  const x=theme.x+(room-offset-width)*({left:0,center:0.5,right:1}[author.align]);
  if (avatar) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x+40,y,40,0,2*Math.PI);
    ctx.clip();
    ctx.drawImage(avatar,x,y-40,80,80);
    ctx.restore();
  }
  rows.forEach((row,i)=>{
    ctx.textAlign='left';
    ctx.font=row.font;
    ctx.fillStyle=row.color;
    ctx.fillText(row.text,x+offset,y+(rows.length===1 ? 0 : i ? 22 : -18),width);
  });
  ctx.restore();
}

function watermark(ctx,w,height) {
  const text=w.text.trim();
  if (!w.enabled || !text || !w.opacity) return;
  ctx.save();
  ctx.font='500 '+w.size+'px '+fonts.sans;
  ctx.fillStyle=w.color;
  ctx.globalAlpha=w.opacity;
  ctx.textAlign='center';
  const step={sparse:500,medium:350,dense:230}[w.density];
  const width=Math.min(step-40,ctx.measureText(text).width);
  const pitch=Math.max(step*0.66,w.size+30);
  const angle=-w.angle*Math.PI/180;
  // Rotate each tile independently so work stays linear even for long notes.
  const reach=Math.abs(Math.sin(angle))*width/2+w.size;
  for (let row=-Math.floor((height/2+reach)/pitch);row*pitch<=height/2+reach;row++) {
    const origin=logicalWidth/2+(row%2 ? step/2 : 0);
    for (let x=origin-Math.ceil(origin/step)*step;x<logicalWidth+step/2;x+=step) {
      ctx.save();
      ctx.translate(x,height/2+row*pitch);
      ctx.rotate(angle);
      ctx.fillText(text,0,0,width);
      ctx.restore();
    }
  }
  ctx.restore();
}

// XZT-OB-EXCERPT-001: reserve the ellipsis with the next block, even at page top.
const excerptEllipsis={
  height:116,
  paint(ctx,line,theme,info) {
    ctx.save();
    ctx.fillStyle=theme.palette.muted;
    ctx.globalAlpha=.76;
    ctx.font='500 '+(theme.styles.body.size*info.fontScale)+'px '+info.family;
    ctx.textAlign='left';
    ctx.textBaseline='alphabetic';
    // Center the ink, including fonts whose ellipsis sits near the baseline.
    const m=ctx.measureText('…');
    const x=540+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2;
    const y=line.y+line.style.height/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    ctx.fillText('…',x,y);
    ctx.restore();
  }
};

// XZT-OB-003 Preview and export use the same fitted lines and canvas.
function compose(doc, source, prefs) {
  const {theme:key,size:preset,mode,custom,width,ratio,pageNumbers,pdf:isPdf,pdfCredit,author,showFilename,watermark:mark}=preferences(prefs);
  // Older custom styles inherit the preset. An explicit size is already scaled.
  const size=key==='custom' && custom.fontSize ? 'medium' : preset;
  const base=key==='custom' ? customTheme(custom) : themes[key];
  const long=mode==='long', scale=width/logicalWidth;
  const info={name:'',avatar:null,alignTop:long,family:key==='custom'?fonts[custom.font]:fonts.serif};
  const tables=xztModules["obsidian/tables"];
  const grids=new Map(),blocks=[],levels=[];
  // Parse each visible excerpt separately. No sentinel text reaches the
  // renderer and a fence or a table cannot swallow the next excerpt.
  for(const value of source.excerpts||[source.text]) {
    const sourceLines=[],targets=new Map();
    const parsed=tables.scan(value,grids,source.text,sourceLines);
    let blockIndex=0,quoted=false;
    let first=!blocks.length,fence='';
    const normalized=parsed.plain.split(/\r?\n/).map((line,index)=>{
      const trimmed=line.trim(),edge=/^(\x60{3,}|~{3,})/.exec(trimmed)?.[1];
      if(edge) {
        if(!fence)fence=edge;
        else if(edge.startsWith(fence))fence='';
      }
      const isQuote=trimmed.startsWith('> ');
      const addsBlock=trimmed && trimmed!=='---' && !(quoted && isQuote);
      quoted=isQuote;
      if(addsBlock){
        const target=source.anchors?.[sourceLines[index]];
        if(!fence && target)targets.set(blockIndex,target);
        blockIndex++;
      }
      if(!trimmed)return line;
      const title=first;
      first=false;
      const heading=/^(#{1,6})[ \t]+(.+)$/.exec(trimmed);
      if(!heading)return line;
      if(fence)return '\u200b'+line;
      levels.push(heading[1].length);
      return (title && heading[1]==='#'?'# ':'## ')+heading[2];
    }).join('\n');
    const part=layout.parse(normalized).blocks;
    for(const [i,target] of targets)if(part[i])part[i].pdfTarget=target;
    if(blocks.length && part.length)part[0].leading=excerptEllipsis;
    for(const block of part)blocks.push(block);
  }
  info.math=source.math;
  let headingIndex=0;
  for(const block of blocks)if(block.kind==='title'||block.kind==='heading')block.depth=levels[headingIndex++];
  if (!blocks.length) throw Error(t('没有可排版的正文'));
  const title=showFilename && !source.selection && source.title?.trim();
  if (title && title!==blocks[0].text) {
    if (blocks[0].kind==='title') blocks[0].kind='heading';
    blocks.unshift({kind:'title',text:title});
  }
  const canvas=doc.createElement('canvas');
  const ctx=canvas.getContext('2d');
  if (!ctx) throw Error(t('当前环境无法绘制图卡'));

  // Keep shared engine coordinates at 1080 regardless of export resolution.
  const avatar=author.avatar && source.avatarImage;
  const signed=author.enabled && (author.name.trim() || author.bio.trim() || avatar);
  // XZT-OB-RATIO-001. Horizontal cards still paginate at the configured
  // width. Keep template borders clear without consuming the whole short edge.
  const [rw,rh]=pageRatios[ratio];
  const landscape=!long && rw>rh;
  const outputHeight=Math.ceil(width*rh/rw);
  let logicalHeight=long ? Number.MAX_SAFE_INTEGER : landscape ? outputHeight/scale : logicalWidth*rh/rw;
  const compact=logicalHeight<600;
  const authorSpace=compact?96:120;
  const above=signed && author.position==='top' ? authorSpace : 0;
  const below=signed && !above ? authorSpace : 0;
  const numbers=!long && pageNumbers ? (compact?38:56) : 0;
  const limit=landscape ? Math.max(logicalHeight*.18,key==='easy'?94:88) : Infinity;
  const top=Math.min(base.top,limit);
  const margin=Math.min(pageHeight-(base.unsignedBottom||base.bottom),limit);
  const theme={...base,top:top+above,unsignedBottom:logicalHeight-margin-below-numbers};
  theme.highlight=inline.markColor(key,theme.palette.ink);
  theme.codePaper=theme.palette.ink+'1A';
  const factor=size==='small' ? 0.85 : size==='large' ? 1.25 : 1;
  // A custom line height can exceed the entire landscape text area.
  // Cap only the metrics that cannot fit a single line, keeping prefs intact.
  const room=theme.unsignedBottom-theme.top;
  if(landscape){
    theme.styles={...base.styles};
    for(const [kind,s] of Object.entries(base.styles)){
      const maximum=(room-2*(s.pad||0)-1)/factor;
      if(s.height>maximum)theme.styles[kind]={...s,height:maximum,size:Math.min(s.size,maximum/1.15)};
    }
  }
  info.fontScale=factor;
  for(const block of blocks) {
    if(block.kind!=='heading'||!block.depth)continue;
    const base=block.depth===1?theme.styles.title:theme.styles.heading;
    const ratio=factor*(1-Math.max(0,block.depth-2)*.065);
    block.style={...base,size:base.size*ratio,height:base.height*ratio,gap:theme.styles.heading.gap};
  }
  xztModules["obsidian/math"].place(blocks,theme,info);
  inline.prepare(blocks,info,theme);
  xztModules["obsidian/images"].placeImages(blocks,source.images,theme);
  const expanded=grids.size?tables.expand(ctx,blocks,grids,theme,info,size):{blocks};
  // XZT-PDF-002 Excerpts cannot import the note outline, even on Select All.
  if(!long && isPdf && !source.selection)pdf.markRows(expanded.blocks);
  const fitted=engine.fit(ctx,expanded.blocks,theme,info,size,layout);
  if (!fitted.pages.length) throw Error(t('没有可排版的正文'));
  if (long) {
    if (fitted.pages.length!==1) throw tooTall();
    const last=fitted.pages[0].at(-1);
    const style=last.style || fitted.styles[last.kind];
    logicalHeight=Math.ceil(last.y+style.height+(style.pad||0)+margin+below);
  }
  theme.pageHeight=logicalHeight;
  const height=long ? Math.ceil(logicalHeight*width/logicalWidth) : outputHeight;
  // Budget for the preview, encoded image and clipboard copies. Probe the
  // actual renderer instead of assuming a browser-specific maximum height.
  if (long && width*height*4 > Math.min(totalmem()/16,512*1024*1024))
    throw tooTall(t('长图 ')+width+' × '+height+t(' px 需要的内存过多'));
  canvas.width=width;
  canvas.height=height;
  if (long && ctx.getImageData) {
    try {
      ctx.fillStyle='#fff';
      ctx.fillRect(0,height-1,1,1);
      if(ctx.getImageData(0,height-1,1,1).data[3]!==255) throw tooTall();
      ctx.clearRect(0,height-1,1,1);
    } catch {
      canvas.width=1;
      throw tooTall(t('当前画布无法绘制 ')+width+' × '+height+t(' px 的长图'));
    }
  }
  if (scale!==1) ctx.scale(scale,landscape?scale:height/logicalHeight);
  const model={...fitted,theme,info};
  const nav=!long && isPdf ? pdf.navigation(model,logicalHeight,pdfCredit) : null;
  return {
    nav,
    warning:expanded.folded?t('表格过宽或单行过高，已按行列出各字段。'):'',
    canvas,width,height,count:model.pages.length,
    draw(i) {
      if (!Number.isInteger(i) || !model.pages[i]) throw Error(t('图卡页码无效'));
      engine.draw(ctx,i,model);
      watermark(ctx,mark,logicalHeight);
      const foot=logicalHeight-margin;
      if (signed) signature(ctx,theme,author,avatar,above ? top+40 : foot-numbers-40,info.family);
      if (numbers) {
        ctx.save();
        ctx.textAlign='center';
        ctx.font='500 24px '+fonts.sans;
        ctx.fillStyle=theme.palette.muted;
        ctx.fillText((i+1)+' / '+model.pages.length,logicalWidth/2,foot-12);
        ctx.restore();
      }
      // XZT-PDF-003 Use the bottom margin, outside page numbers and author.
      if(nav?.credit && i===model.pages.length-1){
        pdf.drawCredit(ctx,nav,t('由小纸条排版生成'),theme.palette.muted,fonts.sans);
      }
      return canvas;
    }
  };
}

// XZT-OB-011 Sample text and the empty-state mark never enter saved settings.
function watermarkSample(doc,prefs) {
  const mark=prefs.watermark;
  const empty=!mark.text.trim();
  const sample={...prefs,author:{enabled:false},mode:'long',width:1080,
    watermark:{...mark,text:empty?t('小纸条'):mark.text}};
  const source={selection:true,text:t('# 雨后的河边\n\n风把水面吹出细细的波纹。\n沿着石桥往前走，天色渐渐亮了。')};
  const caption=!mark.opacity?t('水印预览 · 不透明度为 0%，水印不可见'):
    empty?t('水印预览 ·「小纸条」仅作示例，填写文字后才会导出水印'):t('水印预览');
  return {caption,canvas:compose(doc,source,sample).draw(0)};
}
module.exports = {compose,watermarkSample};

return module.exports;
})({exports:{}});
xztModules["obsidian/selection"] = (function(module){
'use strict';
const {t}=xztModules["obsidian/i18n"];
const {input}=xztModules["obsidian/support"];

// XZT-OB-006 Read once while the editor still owns the selection. The menu
// callback receives only the sanitized excerpt, never a live editor range.
function snapshot(view,mode,editor=view?.editor) {
  if (!view?.file) throw Error(t('请先打开一篇 Markdown 笔记'));
  const editing=view.getMode()==='source';
  const raw=editing?editor.getValue():view.getViewData();
  let ranges;
  if(mode!=='note'){
    if(editing && editor.somethingSelected()){
      ranges=editor.listSelections().map(({anchor,head})=>{
        const a=editor.posToOffset(anchor),b=editor.posToOffset(head);
        return {from:Math.min(a,b),to:Math.max(a,b)};
      }).filter(r=>r.from<r.to).sort((a,b)=>a.from-b.from);
    } else if(!editing) {
      const root=view.containerEl;
      const sel=root.ownerDocument.getSelection();
      if(sel && !sel.isCollapsed && root.contains(sel.anchorNode) && root.contains(sel.focusNode)){
        return {...input(sel.toString()),selection:true,title:t('小纸条选段')};
      }
    }
    if(!ranges && (mode==='selection'||mode==='copy')) ranges=[];
  }
  const source=input(raw,ranges,view.file.path);
  // Limit reuse to already loaded images from this view and this snapshot.
  const targets=source.attachments?.filter(a=>/^https?:\/\//i.test(a.link));
  if(targets?.length && view.containerEl?.querySelectorAll){
    const loaded=new Map();
    for(const img of view.containerEl.querySelectorAll('img')){
      if(img.complete && img.naturalWidth)loaded.set(img.currentSrc,img);
    }
    for(const item of targets){
      try {item.element=loaded.get(new URL(item.link).href);}catch { /* malformed URL */ }
    }
  }
  source.title=source.selection?t('小纸条选段'):view.file.basename;
  return source;
}
function hasSelection(view) {
  if(!view?.file)return false;
  if(view.getMode()==='source')return !!view.editor?.somethingSelected();
  const root=view.containerEl, sel=root?.ownerDocument.getSelection();
  return !!(sel && !sel.isCollapsed && root.contains(sel.anchorNode) && root.contains(sel.focusNode));
}
module.exports={snapshot,hasSelection};

return module.exports;
})({exports:{}});
xztModules["obsidian/settings"] = (function(module){
'use strict';
const {t}=xztModules["obsidian/i18n"];
const {PluginSettingTab, Setting, SuggestModal, Notice} = require('obsidian');
const path = require('node:path');
const {homedir} = require('node:os');
const {watermarkSample}=xztModules["obsidian/render"];
const {widthRange,validWidth}=xztModules["obsidian/support"];
const themes = xztModules["src/themes"];

const outputDir = () => path.join(homedir(),'Downloads','小纸条');
const notify = error => new Notice(t('小纸条 · ')+(error.message || error));

function choice(parent, name, value, options, update) {
  return new Setting(parent).setName(name).addDropdown(control=>{
    control.addOptions(options).setValue(String(value))
      .onChange(next=>update(typeof value==='number' ? Number(next) : next));
  });
}

function field(parent, name, value, placeholder, limit, update) {
  new Setting(parent).setName(name).addText(control=>{
    control.inputEl.maxLength=limit;
    control.setPlaceholder(placeholder).setValue(value).onChange(update);
  });
}

// Decode only local raster bytes and keep a square thumbnail without metadata.
async function thumbnail(doc, blob) {
  const image=await doc.defaultView.createImageBitmap(blob);
  try {
    const side=Math.min(image.width,image.height);
    const canvas=doc.createElement('canvas');
    canvas.width=canvas.height=256;
    const ctx=canvas.getContext('2d');
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,0,0,256,256);
    return canvas.toDataURL('image/png');
  } finally { image.close(); }
}

function chooseVaultImage(app, select) {
  const files=app.vault.getFiles().filter(file=>/^(png|jpe?g|webp)$/i.test(file.extension));
  class Picker extends SuggestModal {
    getSuggestions(query) {
      const term=query.trim().toLowerCase();
      return files.filter(file=>file.path.toLowerCase().includes(term));
    }
    renderSuggestion(file, el) { el.setText(file.path); }
    onChooseSuggestion(file) {
      select(async()=>new Blob([await app.vault.readBinary(file)]));
    }
  }
  const picker=new Picker(app);
  picker.setPlaceholder(t('搜索库中的 PNG、JPG 或 WebP 图片'));
  picker.open();
}

function avatarField(parent, value, update, app) {
  const row=new Setting(parent).setName(t('头像'));
  const doc=parent.ownerDocument;
  const preview=row.controlEl.createEl('img',{attr:{width:'28',height:'28',alt:t('头像')}});
  preview.style.borderRadius='50%';
  const input=row.controlEl.createEl('input',{attr:{type:'file',accept:'image/png,image/jpeg,image/webp'}});
  input.hidden=true;
  let revision=0, remove;
  function show(data) {
    preview.hidden=!data;
    if (data) preview.src=data;
    else preview.removeAttribute('src');
    remove.setDisabled(!data);
  }
  async function select(read) {
    const ticket=++revision;
    try {
      const png=await thumbnail(doc,await read());
      if (ticket!==revision || !parent.isConnected) return;
      show(png);
      update(png);
    } catch {
      if (ticket===revision) notify(t('无法读取头像，请换一张 PNG、JPG 或 WebP 图片'));
    }
  }
  input.onchange=()=>{
    const file=input.files[0];
    input.value='';
    if (file) select(()=>file);
  };
  row.addButton(b=>b.setButtonText(t('上传')).onClick(()=>input.click()))
    .addButton(b=>b.setButtonText(t('从库选择')).onClick(()=>chooseVaultImage(app,select)))
    .addExtraButton(b=>{
      remove=b.setIcon('trash-2').setTooltip(t('移除头像')).onClick(()=>{
        revision++;
        show('');
        update('');
      });
    });
  show(value.startsWith('data:image/png;base64,') ? value : '');
}

function authorFields(parent, author, onChange, app) {
  field(parent,t('昵称'),author.name,t('作者名称'),20,name=>onChange({name}));
  field(parent,t('简介'),author.bio,t('一句话介绍'),32,bio=>onChange({bio}));
  avatarField(parent,author.avatar,avatar=>onChange({avatar}),app);
  choice(parent,t('位置'),author.position,{top:t('顶部'),bottom:t('底部')},position=>onChange({position}));
  choice(parent,t('对齐'),author.align,{left:t('居左'),center:t('居中'),right:t('居右')},align=>onChange({align}));
}

function watermarkFields(parent, watermark, onChange) {
  field(parent,t('文字'),watermark.text,t('水印文字'),12,text=>onChange({text}));
  new Setting(parent).setName(t('颜色')).addColorPicker(c=>c.setValue(watermark.color)
    .onChange(color=>onChange({color})));
  function slider(name,key,min,max,suffix='',factor=1) {
    const value=Math.round(watermark[key]*factor);
    const row=new Setting(parent).setName(name);
    row.controlEl.addClass('xzt-mark-control');
    const label=row.controlEl.createSpan({cls:'xzt-reading',text:value+suffix});
    label.setAttribute('aria-hidden','true');
    row.addSlider(c=>{
      c.setLimits(min,max,1).setValue(value);
      const input=row.controlEl.querySelector('input[type=range]');
      input.setAttribute('aria-label',name);
      const update=(next,commit)=>{
        label.setText(next+suffix);
        input.setAttribute('aria-valuetext',next+suffix);
        onChange({[key]:next/factor},commit);
      };
      // Obsidian's onChange runs at release. Preview every input without writing data.json.
      input.addEventListener('input',()=>update(input.valueAsNumber,false));
      c.onChange(next=>update(next,true));
    });
  }
  slider(t('字号'),'size',10,100,' px');
  slider(t('不透明度'),'opacity',0,100,'%',100);
  slider(t('角度'),'angle',-180,180,'°');
  choice(parent,t('密度'),watermark.density,{sparse:t('稀疏'),medium:t('适中'),dense:t('密集')},density=>onChange({density}));
}

// Commit on blur or Enter so partial input never replaces the last valid width.
function outputWidth(parent,initial,save) {
  const {min,max}=widthRange;
  const row=new Setting(parent).setName(t('图片宽度'))
    .setDesc(t('默认 1080 px，可输入 ')+min+'–'+max+' px');
  const group=row.controlEl.createDiv('xzt-width');
  const field=group.createEl('input',{attr:{type:'number',min,max,step:1,required:'', 'aria-label':t('图片宽度（px）')}});
  group.createSpan({text:'px'});
  let current=initial;
  function commit(n) {
    if(!validWidth(n)) {
      notify(new Error(t('请输入 ')+min+'–'+max+t(' 之间的整数，已恢复原宽度')));
      n=current;
    }
    field.value=String(n);
    if(current!==n){current=n;save(n);}
  }
  field.onchange=field.onblur=()=>commit(field.valueAsNumber);
  field.onkeydown=e=>{
    if(e.key==='Enter' || e.key==='Escape'){
      e.preventDefault();e.stopPropagation();
      if(e.key==='Escape')field.value=String(current);
      else commit(field.valueAsNumber);
      field.blur();
    }
  };
  commit(initial);
}

class PreferencesTab extends PluginSettingTab {
  constructor(app,plugin){ super(app,plugin); this.plugin=plugin; }
  display() {
    const el=this.containerEl;
    el.empty();
    const plugin=this.plugin;
    const prefs=plugin.prefs;
    let preview;
    const refreshSample=(current=plugin.prefs)=>{
      if(!preview)return;
      if(!current.watermark.enabled){preview.empty();return;}
      const sample=watermarkSample(el.ownerDocument,current);
      preview.empty();
      preview.createEl('figcaption',{text:sample.caption});
      preview.appendChild(sample.canvas);
    };
    const save=patch=>{
      plugin.remember({...plugin.prefs,...patch});
      if(patch.watermark || patch.theme || patch.size)refreshSample();
    };
    const group=name=>new Setting(el).setName(name).setHeading();
    const toggle=(name,desc,key)=>new Setting(el).setName(name).setDesc(desc)
      .addToggle(t=>t.setValue(prefs[key]).onChange(value=>save({[key]:value})));

    group(t('默认排版'));
    const options=Object.fromEntries(Object.entries(themes).map(([id,theme])=>[id,t(theme.label)]));
    if (prefs.custom) options.custom=t('自定义');
    choice(el,t('默认模板'),prefs.theme,options,theme=>save({theme}));
    new Setting(el).setClass('xzt-custom-launch').setName(t('自定义样式')).setDesc(t('调整背景颜色、文字颜色、字体、字号、行距和页边距。修改自动保存。'))
      .addButton(b=>b.setButtonText(t('编辑自定义样式')).onClick(()=>plugin.present({
        text:t('# 留一张小纸条\n\n早上出门的时候，巷口的花店刚开门。\n\n> 那朵花，明天就开了。'),sample:true,title:t('样式示例'),
        onFinish:()=>{
          if(!el.isConnected || this.app.setting.activeTab!==this)return;
          const top=el.scrollTop,win=el.ownerDocument.defaultView;
          this.display();
          el.scrollTop=top;
          // A covered settings window may suspend animation frames until focused.
          win.electron?.remote?.getCurrentWindow?.()?.focus();
          win.focus();
          el.querySelector('.xzt-custom-launch button')?.focus({preventScroll:true});
        }
      },'note').catch(notify)));
    choice(el,t('内置风格字号'),prefs.size,{small:t('小'),medium:t('中'),large:t('大')},size=>save({size}));
    toggle(t('文件名作为标题'),t('将文件名作为图卡标题。'),'showFilename');

    group(t('图片导出'));
    outputWidth(el,prefs.width,width=>save({width}));
    choice(el,t('文件格式'),prefs.format,{png:'PNG',jpg:'JPG'},format=>save({format}));
    choice(el,t('分页比例'),prefs.ratio,{'3:4':'3:4','1:1':'1:1','9:16':'9:16'},ratio=>save({ratio}));
    toggle(t('显示页码'),t('仅在分页时生效。'),'pageNumbers');
    const folder=new Setting(el).setName(t('导出目录'));
    const refresh=()=>{
      folder.setDesc((plugin.exportDirectory || outputDir()) +
        (plugin.exportDirectory ? t(' · 图片直接保存到此目录') : t(' · 默认按批次新建子目录')));
    };
    refresh();
    folder.addButton(b=>b.setButtonText(t('选择文件夹')).onClick(async()=>{
      try {
        const dialog=require('electron').remote?.dialog;
        if (!dialog) throw Error(t('当前版本不支持系统目录选择，请使用下方路径输入'));
        const result=await dialog.showOpenDialog({
          title:t('选择小纸条导出目录'),defaultPath:plugin.exportDirectory || outputDir(),
          properties:['openDirectory','createDirectory']
        });
        if(result.canceled || !result.filePaths.length) return;
        await plugin.setDirectory(result.filePaths[0]);
        this.display();
      } catch(e) {notify(e);}
    })).addExtraButton(b=>b.setIcon('rotate-ccw').setTooltip(t('恢复默认导出目录')).onClick(async()=>{
      try { await plugin.setDirectory(''); this.display(); } catch(e) {notify(e);}
    }));
    const details=el.createEl('details');
    details.createEl('summary',{text:t('手动输入目录')});
    let draft=plugin.exportDirectory;
    new Setting(details).setName(t('本机路径')).setDesc(t('可输入绝对路径或以 ~/ 开头的路径。只在本机保存。'))
      .addText(t=>t.setPlaceholder('~/Downloads/…').setValue(draft).onChange(value=>{draft=value;}))
      .addButton(b=>b.setButtonText(t('应用')).onClick(async()=>{
        try {
          if(!draft.trim()) throw Error(t('请填写目录，或点击恢复默认导出目录'));
          await plugin.setDirectory(draft);
          this.display();
        } catch(e) {notify(e);}
      }));

    function section(name,key,fields) {
      group(name);
      const change=(patch,commit=true)=>{
        const next={...plugin.prefs[key],...patch};
        if(commit)save({[key]:next});
        else refreshSample({...plugin.prefs,[key]:next});
      };
      const row=new Setting(el).setName(key==='author'?t('显示作者信息'):t('显示水印'));
      const body=el.createDiv();
      body.hidden=!prefs[key].enabled;
      row.addToggle(t=>t.setValue(prefs[key].enabled).onChange(enabled=>{
        body.hidden=!enabled;
        change({enabled});
      }));
      fields(body,prefs[key],change,plugin.app);
      if(key==='watermark'){
        preview=body.createEl('figure',{cls:'xzt-mark-preview'});
        refreshSample();
      }
    }
    section(t('作者信息'),'author',authorFields);
    section(t('水印'),'watermark',watermarkFields);
    // XZT-OB-015 GitHub links only. No requests on render or export.
    group(t('支持项目'));
    const support=el.createDiv('xzt-support');
    support.createEl('p',{text:t('如果小纸条帮你解决了问题，欢迎在 GitHub 上给项目点个 Star。')});
    support.createEl('p',{text:t('我会继续开源自己在工作和生活中用得上的小工具。感兴趣的话，也欢迎关注我。')});
    const actions=support.createDiv('xzt-support-actions');
    const author='https://github.com/yuanfoudev';
    const project=author+'/obsidian-xiaozhitiao';
    for(const [href,label] of [[project,t('⭐ 给项目点个 Star')],[author,t('关注作者')]]) {
      actions.createEl('a',{text:label,attr:{href,target:'_blank',rel:'noopener noreferrer',title:href}});
    }
  }
}

module.exports={PreferencesTab,authorFields,watermarkFields};

return module.exports;
})({exports:{}});
xztModules["obsidian/main"] = (function(module){
'use strict';
const {t,setLanguage}=xztModules["obsidian/i18n"];
const { loadMathJax, getLanguage, Plugin, Setting, Modal, MarkdownView, Notice, setIcon, addIcon } = require('obsidian');
const { clipboard, nativeImage, shell } = require('electron');
const { homedir } = require('node:os');
const path = require('node:path');
const themes = xztModules["src/themes"];
const ui = xztModules["src/controls"];
const pager = xztModules["src/pager"];
const {pdfStream}=xztModules["src/pdf"];
const {compose} = xztModules["obsidian/render"];
const {loadImages,releaseImages}=xztModules["obsidian/images"];
const {PreferencesTab,authorFields,watermarkFields}=xztModules["obsidian/settings"];
const {snapshot,hasSelection}=xztModules["obsidian/selection"];
const assets = xztModules["obsidian/assets"];
const { pageRatios, checkDirectory, persistentPreferences, preferences, defaults, normalizeCustom, exportPages } = xztModules["obsidian/support"];

const directoryKey = 'xiaozhitiao:output-directory';
const outputDir = () => path.join(homedir(),'Downloads','小纸条');
const notify = error => new Notice(t('小纸条 · ')+t(error.message || error));
function action(parent, text, label, fn, cls='') {
  const b=parent.createEl('button',{cls,text,attr:{type:'button','aria-label':label}});
  b.onclick=fn;
  return b;
}
function iconButton(parent, icon, label, fn) {
  const b=action(parent,'',label,fn,'xzt-icon');
  setIcon(b,icon);
  return b;
}

async function avatar(doc,author) {
  if (!author.enabled || !author.avatar) return null;
  const image=doc.createElement('img');
  image.src=author.avatar;
  try { await image.decode(); } catch { throw Error(t('无法载入头像，请重新选择')); }
  return image;
}

function bytes(canvas,format='png') {
  return new Promise((resolve,reject)=>canvas.toBlob(async blob=>{
    try {
      if (!blob) throw Error(t('图片编码失败，请调小字号或选择分页'));
      resolve(Buffer.from(await blob.arrayBuffer()));
    } catch(e) {reject(e);}
  },format==='jpg'?'image/jpeg':'image/png',0.95));
}
async function copy(canvas) {
  const image=nativeImage.createFromBuffer(await bytes(canvas));
  if (image.isEmpty()) throw Error(t('无法复制此图片，请尝试保存或分页'));
  clipboard.writeImage(image);
  new Notice(t('图片已复制到剪贴板'));
}

// These static fragments are extracted from src/index.html at build time.
// Markdown and preferences are never used as markup.
function fragment(parent, key) {
  const doc=parent.ownerDocument;
  const parsed=new doc.defaultView.DOMParser().parseFromString(assets[key],'text/html');
  const el=doc.importNode(parsed.body.firstElementChild,true);
  for (const node of [el,...el.querySelectorAll('[id]')]) {
    if (!node.id) continue;
    node.classList.add('xzt-'+node.id);
    node.removeAttribute('id');
    node.removeAttribute('aria-controls');
  }
  parent.appendChild(el);
  return el;
}

class CardModal extends Modal {
  constructor(plugin, source, prefs) {
    super(plugin.app);
    this.plugin=plugin;
    this.source=source;
    this.prefs=persistentPreferences(prefs);
    this.index=0;
    this.request=0;
    this.scope.register([], 'Escape',()=>{
      this.close();
      return false;
    });
    for (const [key,step] of [['ArrowLeft',-1],['ArrowRight',1]]) {
      this.scope.register([],key,e=>{
        if (this.prefs.mode==='long' || e?.target?.matches?.('input,select')) return;
        this.step(step);
        return false;
      });
    }
  }
  onOpen() {
    this.modalEl.addClass('xzt-modal');
    if(t('小纸条')==='Xiaozhitiao')this.modalEl.addClass('xzt-en');
    const el=this.contentEl;
    this.cardDoc=el.ownerDocument;
    const head=el.createDiv('xzt-head');
    const crane=action(head,'',t('让纸鹤扇扇翅膀'),()=>ui.moveCrane(crane,'flutter'),'xzt-crane');
    fragment(crane,'crane');
    ui.moveCrane(crane,'flutter');
    head.createEl('h2',{text:t('小纸条')});
    const body=el.createDiv('xzt-body');
    const preview=body.createDiv('xzt-preview');
    this.stage=preview.createDiv('xzt-stage');
    this.frame=this.stage.createDiv('xzt-frame');
    this.track=this.frame.createDiv('xzt-track');
    this.prev=iconButton(this.stage,'chevron-left',t('上一张'),()=>this.step(-1));
    this.next=iconButton(this.stage,'chevron-right',t('下一张'),()=>this.step(1));
    this.dots=preview.createDiv('xzt-dots');
    this.counter=preview.createDiv({cls:'xzt-count',attr:{'aria-live':'polite'}});
    this.notice=preview.createDiv({cls:'xzt-warning',attr:{role:'status'}});

    this.side=body.createDiv('xzt-side');
    this.panel=this.side.createDiv('xzt-panel');
    this.form=this.side.createDiv('xzt-form');
    this.form.hidden=true;
    this.options=[];
    this.panel.createEl('h3',{text:t('风格')});
    const controls=fragment(this.panel,'panel');
    controls.hidden=false;
    for(const el of controls.querySelectorAll('[aria-label]'))el.setAttribute('aria-label',t(el.getAttribute('aria-label')));
    const caption=controls.querySelector('.size-caption');
    caption.setText(t(caption.textContent));
    const find=key=>controls.querySelector('.xzt-'+key);
    find('panelGrip').remove();
    this.sizeRow=controls.querySelector('.reader-row');
    const swatches=find('previewThemes');
    controls.prepend(swatches);
    for(const value of ui.sizes) {
      const b=find('size-'+value);
      b.setText(t(b.textContent));
      b.onclick=()=>this.change({size:value});
      this.options.push({b,key:'size',value});
    }
    for (const value of [...Object.keys(themes),'custom']) {
      const cell=swatches.createDiv('xzt-cell');
      const custom=value==='custom';
      const b=ui.swatch(this.cardDoc,custom?'xzt-custom-art':value,custom?t('自定义'):t(themes[value].label),false);
      cell.appendChild(b);
      b.onclick=()=>custom?this.edit():this.change({theme:value});
      this.options.push({b,key:'theme',value});
    }
    controls.after(this.form);
    const modes=this.panel.createDiv('xzt-line');
    modes.createSpan({text:t('导出方式')});
    const group=modes.createDiv('xzt-modes');
    for(const [value,label] of [['long',t('长图')],['pages',t('分页')]]) {
      const b=action(group,label,label,()=>this.change({mode:value}));
      this.options.push({b,key:'mode',value});
    }
    this.pagesBox=this.panel.createDiv('xzt-extra');
    this.ratio=new Setting(this.pagesBox).setName(t('图片比例')).addDropdown(d=>{
      this.ratioSelect=d;
      for(const value of Object.keys(pageRatios)) d.addOption(value,value);
      d.onChange(ratio=>{if(!this.syncing)this.change({ratio});});
    });
    new Setting(this.pagesBox).setName(t('文件格式')).addDropdown(d=>{
      this.pageFormat=d;
      for(const f of ['png','jpg','pdf'])d.addOption(f,f.toUpperCase());
      d.onChange(f=>{
        if(!this.syncing)this.change(f==='pdf'?{pdf:true}:{pdf:false,format:f});
      });
    });
    this.creditBox=this.pagesBox.createDiv('xzt-extra');
    this.credit=this.switch(this.creditBox,t('末页显示小纸条署名'),pdfCredit=>{
      if(this.change({pdfCredit}) && !pdfCredit)new Notice(t('已隐藏。喜欢小纸条，也欢迎把它推荐给朋友。'));
    });
    this.pageNumberToggle=this.switch(this.pagesBox,t('显示页码'),pageNumbers=>this.change({pageNumbers}));
    this.basic=this.panel.createDiv('xzt-basic');
    if(!this.source.selection){
      this.filename=this.switch(this.basic,t('文件名作为标题'),showFilename=>this.change({showFilename}));
    }
    this.fields={};
    for(const [key,label,fill] of [['author',t('显示作者信息'),authorFields],['watermark',t('启用水印'),watermarkFields]]) {
      const toggle=this.switch(this.basic,label,enabled=>this.updateGroup(key,{enabled}));
      const row=this.basic.createDiv('xzt-extra');
      this.fields[key]={toggle,row,fill};
    }
    const more=action(this.panel,t('更多设置'),t('更多设置'),()=>{
      this.close();
      this.app.setting.open();
      this.app.setting.openTabById(this.plugin.manifest.id);
    },'xzt-more');
    setIcon(more.createSpan(),'arrow-up-right');

    const foot=el.createDiv('xzt-foot');
    this.info=foot.createSpan('xzt-info');
    this.actions=foot.createDiv('xzt-actions');
    this.copyBtn=action(this.actions,t('复制到剪贴板'),t('复制到剪贴板'),()=>this.copyPage(),'xzt-save');
    this.saveBtn=action(this.actions,t('保存图片'),t('保存图片'),()=>this.save(),'xzt-post');
    this.pager=pager.attach(this.frame,{
      count:()=>this.model?.count || 0, index:()=>this.index,
      hidden:()=>!this.model || this.prefs.mode!=='pages',
      preview:()=>this.preview()
    });
    this.resize=new this.cardDoc.defaultView.ResizeObserver(()=>{
      if(this.model && this.prefs.mode==='pages') {
        this.frame.scrollLeft=this.frame.clientWidth*this.index;
        this.pager.reset();
      }
    });
    this.resize.observe(this.frame);
    if(!this.change({},false)) this.close();
  }
  switch(el,label,fn) {
    let control;
    new Setting(el).setName(label).addToggle(t=>{control=t;t.onChange(value=>{if(!this.syncing)fn(value);});});
    return control;
  }
  async updateGroup(key,delta,commit=true) {
    const ticket=++this.request;
    const group={...this.prefs[key],...delta};
    if(key==='author' && (delta.avatar!==undefined || delta.enabled)) {
      try {
        const image=await avatar(this.cardDoc,group);
        if(ticket!==this.request || this.closed)return;
        this.source.avatarImage=image;
      } catch(e) {
        this.fields.author.toggle.setValue(this.prefs.author.enabled);
        notify(e);return;
      }
    }
    this.change({[key]:group},commit);
  }
  syncControls() {
    const p=this.prefs;
    this.pagesBox.hidden=p.mode!=='pages';
    this.pageFormat.setValue(p.pdf?'pdf':p.format);
    this.creditBox.hidden=!p.pdf;
    this.credit.setValue(p.pdfCredit);
    this.ratioSelect.setValue(p.ratio);
    this.pageNumberToggle.setValue(p.pageNumbers);
    this.filename?.setValue(p.showFilename);
    for (const [key,field] of Object.entries(this.fields)) {
      const {row,fill,toggle}=field;
      toggle.setValue(p[key].enabled);
      row.hidden=!p[key].enabled;
      if(!row.hidden && !row.childElementCount) fill(row,p[key],(delta,commit)=>this.updateGroup(key,delta,commit),this.app);
      if(row.hidden) row.empty();
    }
    this.sizeRow.hidden=p.theme==='custom';
    this.form.hidden=p.theme!=='custom';
    if(!this.form.hidden && !this.form.childElementCount) this.customFields();
    if(this.form.hidden) this.form.empty();
  }
  step(n) {
    if(this.model && !this.saving) this.pager.go(this.index+n);
  }
  preview() {
    const w=this.frame.clientWidth;
    if (!this.model || !w || this.prefs.mode!=='pages') return;
    const page=Math.max(0,Math.min(this.model.count-1,Math.round(this.frame.scrollLeft/w)));
    if(page!==this.index) { this.index=page; this.paint(); }
  }
  paint() {
    const {count,width,height}=this.model;
    // Only the current page and its immediate neighbours need backing stores.
    for (const [n,slot] of Array.from(this.track.children).entries()) {
      if(Math.abs(n-this.index)>1) { if(slot.firstChild)slot.empty(); continue; }
      if(!slot.firstChild){
        if (count===1) {
          slot.appendChild(this.model.draw(n));
          continue;
        }
        const copy=this.cardDoc.createElement('canvas');
        copy.width=width;
        copy.height=height;
        copy.getContext('2d').drawImage(this.model.draw(n),0,0);
        slot.appendChild(copy);
      }
    }
    this.prev.disabled=this.index===0;
    this.next.disabled=this.index===count-1;
    this.prev.hidden=this.next.hidden=count<2;
    this.dots.hidden=count<2 || count>=16;
    this.counter.hidden=count<16;
    this.counter.setText((this.index+1)+' / '+count);
    ui.highlight(this.dots,this.index);
    const nav=this.model.nav;
    const summary=nav ? 'PDF · '+count+t(' 页')+(nav.headings.length?' · '+nav.headings.length+t(' 个书签'):'') : '';
    this.info.setText(summary || this.prefs.format.toUpperCase()+'  ·  '+width+' × '+height+' px'+(count>1?'  ·  '+count+t(' 张'):''));
    this.copyBtn.setText(count===1?t('复制到剪贴板'):t('复制当前页到剪贴板'));
    this.saveBtn.setText(nav?t('保存 PDF'):count===1?t('保存图片'):t('保存全部图片（')+count+t(' 张）'));
    for (const b of [this.copyBtn,this.saveBtn]) b.setAttribute('aria-label',b.textContent);
  }
  // XZT-OB-003 No silent truncation or implicit export of only the first page.
  change(update,persist=true) {
    if(this.saving) return;
    const prefs=preferences({...this.prefs,...update});
    let model,warning=this.source.warning;
    try {
      model=compose(this.cardDoc,this.source,prefs);
    } catch(e) {
      if(e.code!=='TOO_TALL') {notify(e);return false;}
      warning=e.message;
      model=null;
    }
    const oldCanvas=this.model?.canvas;
    const old=this.prefs.mode;
    const scrollRatio=this.frame.scrollTop/Math.max(1,this.frame.scrollHeight-this.frame.clientHeight);
    this.model=model;
    this.prefs=prefs;
    this.index=old===prefs.mode ? Math.min(this.index,(model?.count||1)-1) : 0;
    this.frame.dataset.mode=prefs.mode;
    this.track.empty();
    if(oldCanvas)oldCanvas.width=1;
    this.dots.empty();
    for(let i=0;model && i<model.count;i++) {
      this.track.createDiv('xzt-page');
      if(model.count<16)this.dots.createSpan();
    }
    this.pager.reset();
    this.saveBtn.disabled=this.copyBtn.disabled=!model;
    if(model) this.paint();
    else {
      this.prev.hidden=this.next.hidden=this.dots.hidden=this.counter.hidden=true;
      this.info.setText(t('长图无法生成'));
      this.track.createDiv({cls:'xzt-overflow',text:warning});
      warning='';
    }
    this.frame.scrollLeft=this.index*this.frame.clientWidth;
    this.frame.scrollTop=old===prefs.mode ? scrollRatio*Math.max(0,this.frame.scrollHeight-this.frame.clientHeight) : 0;
    for(const {b,key,value} of this.options) b.setAttribute('aria-pressed',String(prefs[key]===value));
    if (prefs.theme==='custom' && prefs.custom?.font==='classic' && !this.plugin.classicAvailable) {
      warning=[warning,t('未找到 Georgia 或苹方，缺失字体使用系统回退')].filter(Boolean).join(t('。'));
    }
    // Native controls can emit change events during programmatic updates.
    this.syncing=true;
    try {this.syncControls();} finally {this.syncing=false;}
    this.notice.setText([warning,model?.warning].filter(Boolean).join(' '));
    if(persist) this.plugin.remember(prefs);
    return true;
  }
  // XZT-OB-009 Keep one live template. Presets never overwrite its values.
  edit(persist=true) {
    this.change({theme:'custom',custom:this.prefs.custom||defaults},persist);
  }
  customFields() {
    const draft={...this.prefs.custom};
    const colorRow=this.form.createDiv('xzt-pair');
    const update=()=>{
      if(draft.paper.toLowerCase()===draft.ink.toLowerCase()){
        this.notice.setText(t('文字与背景同色，未保存。请更换颜色'));
        return;
      }
      this.change({custom:normalizeCustom(draft)});
    };
    for(const [k,title] of [['paper',t('背景颜色')],['ink',t('文字颜色')]]) {
      const label=colorRow.createEl('label',{text:title});
      const chip=label.createSpan('xzt-color-chip');
      const box=chip.createEl('input',{attr:{type:'color','aria-label':title}});
      box.value=draft[k];
      chip.style.backgroundColor=box.value;
      const value=label.createSpan({text:box.value.toUpperCase()});
      box.oninput=()=>{chip.style.backgroundColor=box.value;draft[k]=box.value;value.setText(box.value.toUpperCase());update();};
    }
    const row=this.form.createDiv('xzt-field');
    row.createSpan({text:t('字体')});
    const select=row.createEl('select',{attr:{'aria-label':t('字体')}});
    for(const [value,text] of [['serif','Noto Serif SC'],['sans',t('系统黑体')],['pingfang',t('苹方')],['classic',t('经典混排')]]) {
      if(value==='classic' && draft.font!=='classic') continue;
      select.createEl('option',{text,attr:{value}});
    }
    select.value=draft.font;
    select.onchange=()=>{draft.font=select.value;update();};
    const inherited={small:37.4,medium:44,large:55}[this.prefs.size];
    for(const [k,name,min,max,step,unit] of [
      ['fontSize',t('正文字号'),24,72,.1,'px'],
      ['lineHeight',t('行距'),1.3,2.6,.01,t('倍')],
      ['padding',t('页边距'),48,180,1,'px']
    ]) {
      const row=this.form.createDiv('xzt-field xzt-precise');
      row.createSpan({text:name});
      const slider=row.createEl('input',{attr:{type:'range',min,max,step,'aria-label':name}});
      const field=row.createEl('input',{attr:{type:'number',min,max,step,required:'',
        title:min+'–'+max+' '+unit,'aria-label':name+'（'+unit+'）'}});
      row.createEl('small',{text:unit});
      const body=themes.yuanfou.styles.body;
      let last=draft[k]??(k==='lineHeight'?Number((body.height/body.size).toFixed(2)):inherited);
      field.value=slider.value=String(last);
      const apply=n=>{
        if(last===n && draft[k]!=null)return;
        last=draft[k]=n;
        update();
      };
      slider.oninput=()=>{
        field.value=slider.value;
        apply(slider.valueAsNumber);
      };
      field.oninput=()=>{
        if(!field.validity.valid)return;
        slider.value=field.value;
        apply(field.valueAsNumber);
      };
      field.onblur=()=>{
        if(!field.validity.valid)notify(new Error(name+t('可输入 ')+min+'–'+max+' '+unit+t('，已恢复有效值')));
        field.value=String(last);
      };
      field.onkeydown=e=>{
        if(e.key==='Enter'){e.preventDefault();e.stopPropagation();field.blur();}
      };
    }
    this.form.createDiv({cls:'xzt-scale-note',text:t('字号和页边距按 1080 px 版面设置，随输出宽度等比缩放。')});
  }
  async copyPage() {
    if(!this.model || this.saving) return;
    try { await copy(this.track.children[this.index].firstChild); } catch(e) {notify(e);}
  }
  async save() {
    if(!this.model || this.saving) return;
    this.saving=true;
    this.actions.inert=true;
    try {
      const model=this.model;
      this.side.inert=true;
      const chosen=this.plugin.exportDirectory;
      if(model.nav){
        const stream=pdfStream(model,i=>{
          this.saveBtn.setText(t('正在导出 ')+(i+1)+' / '+model.count);
          return bytes(model.draw(i),'jpg');
        });
        const dir=await exportPages(chosen||outputDir(),this.source.title,1,()=>stream,{flat:Boolean(chosen),format:'pdf'});
        new Notice(t('已保存 PDF')+' · '+path.basename(dir));
        if(!chosen)await shell.openPath(dir);
        return;
      }
      const folder=await exportPages(chosen || outputDir(),this.source.title,model.count,i=>{
        this.saveBtn.setText(t('正在导出 ')+(i+1)+' / '+model.count);
        return bytes(model.draw(i),this.prefs.format);
      },{flat:Boolean(chosen),format:this.prefs.format});
      new Notice((model.count===1?t('已导出 1 张图卡'):t('已导出 ')+model.count+t(' 张图卡'))+(chosen ? ' · '+path.basename(chosen) : ''));
      if (!chosen && await shell.openPath(folder)) new Notice(t('请到「下载 / 小纸条」查看图片'));
    } catch(e) {notify(e);}
    finally {
      this.saving=false;
      this.side.inert=this.actions.inert=false;
      if(this.model && !this.closed) this.paint();
      if(this.closed)releaseImages(this.source);
    }
  }
  onClose() {
    this.closed=true;
    this.resize?.disconnect();
    this.pager?.destroy();
    if(this.model && !this.saving)this.model.canvas.width=1;
    if(!this.saving)releaseImages(this.source);
    this.plugin.modals.delete(this);
    if(this.plugin.alive && !this.replaced)this.source.onFinish?.();
    this.contentEl.empty();
  }
}

module.exports=class Xiaozhitiao extends Plugin {
  // Device paths are separate from synced style preferences and modal drafts.
  async setDirectory(dir) {
    const expanded=dir.startsWith('~/') ? path.join(homedir(),dir.slice(2)) : dir;
    const next=expanded==='' ? '' : await checkDirectory(expanded);
    this.app.saveLocalStorage(directoryKey,next || null);
    this.exportDirectory=next;
  }
  useLanguage(locale=getLanguage?.() || document.documentElement.lang || window.localStorage.getItem('language')) {
    setLanguage(locale);
  }
  async onload() {
    this.useLanguage();
    this.exportDirectory=this.app.loadLocalStorage(directoryKey) || '';
    this.prefs=persistentPreferences(await this.loadData());
    this.pending=Promise.resolve();
    this.modals=new Set();
    this.alive=true;
    // A small monochrome mark for Obsidian's ribbon and menus.
    addIcon('xzt-crane','<path d="M5 38 20 26 40 48 79 11 68 42 95 27 69 67 49 83 25 66 18 38Z M25 66 40 48 M68 42 49 83 M40 48 34 13 55 33" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>');
    this.addSettingTab(new PreferencesTab(this.app,this));
    const active=()=>this.app.workspace.getActiveViewOfType(MarkdownView);
    const run=(view,mode)=>this.run(view,mode).catch(notify);
    // XZT-OB-013 The note command never depends on the selection.
    const noteLabel=t('导出全部内容为图片或 PDF…'),pdfLabel=t('导出选中内容为 PDF…'),copyLabel=t('导出选中内容为图片');
    for(const [id,name] of [['note',noteLabel],['copy',copyLabel],['pdf',pdfLabel]]) {
      this.addCommand({id,name,checkCallback:checking=>{
        const view=active();
        if(!view?.file || (id!=='note' && !hasSelection(view)))return false;
        if(!checking)run(view,id);
        return true;
      }});
    }
    this.addRibbonIcon('xzt-crane',noteLabel,()=>run(active(),'note'));
    this.registerEvent(this.app.workspace.on('editor-menu',(menu,editor,view)=>{
      if(!view?.file)return;
      if(editor.somethingSelected()){
        let captured,error;
        try {captured=snapshot(view,'selection',editor);}
        catch(e){error=e;}
        menu.addItem(i=>i.setTitle(copyLabel).setIcon('copy').onClick(()=>{
          if(error)return notify(error);
          return this.present(captured,'copy').catch(notify);
        }));
        menu.addItem(i=>i.setTitle(pdfLabel).setIcon('file-text').onClick(()=>{
          if(error)return notify(error);
          return this.present(captured,'pdf').catch(notify);
        }));
      }
      menu.addItem(i=>i.setTitle(noteLabel).setIcon('xzt-crane').onClick(()=>run(view,'note')));
    }));
  }
  remember(prefs) {
    this.prefs=persistentPreferences(prefs);
    const next=this.prefs;
    this.pending=this.pending.then(()=>this.saveData(next)).catch(()=>new Notice(t('本次偏好未能保存')));
  }
  async run(view,mode) {
    return this.present(snapshot(view,mode==='pdf'?'selection':mode),mode);
  }
  async present(source,mode) {
    const doc=this.app.workspace.containerEl.ownerDocument;
    const prefs=source.sample
      ? {...this.prefs,theme:'custom',custom:this.prefs.custom||defaults}
      : this.prefs;
    const request=Symbol();
    this.latestExport=request;
    // XZT-REMOTE-001. Only explicit export/copy actions reach this point.
    this.download?.abort();
    if(source.attachments){
      const allow=source.attachments.some(a=>/^https?:\/\//i.test(a.link));
      const controller=this.download=new AbortController();
      const notice=allow ? new Notice(t('正在加载网络图片…'),0) : null;
      try {source=await loadImages(source,this.app,undefined,allow,controller.signal);}
      finally {
        notice?.hide();
        if(this.download===controller)this.download=null;
      }
    }
    let modal;
    try {
      if(!this.alive || this.latestExport!==request)return;
      if(source.text.includes('$'))source=await xztModules["obsidian/math"].load(source,doc,loadMathJax);
      if(!this.alive || this.latestExport!==request)return;
      modal=await this.presentReady(source,mode,doc,prefs,request);
      return modal;
    } finally {
      if(!modal)releaseImages(source);
    }
  }
  async presentReady(source,mode,doc,prefs,request) {
    source={...source,avatarImage:await avatar(doc,prefs.author)};
    if (this.classicAvailable===undefined) {
      const local=['Georgia','PingFangSC-Regular'];
      this.classicAvailable=await Promise.all(local.map(name=>
        new doc.defaultView.FontFace('XztProbe','local("'+name+'")').load()
      )).then(()=>true,()=>false);
    }
    const faces=await Promise.all([500,700].map(w=>doc.fonts.load(w+' 44px XztSerif','文章')));
    if (faces.some(f=>!f.length)) throw Error(t('未能加载小纸条字体，请重新启用插件'));
    if (!this.alive || this.latestExport!==request) return;
    if (mode==='copy') {
      if(!source.selection) throw Error(t('请先选中要导出的文字'));
      let model;
      try {model=compose(doc,source,prefs);}
      catch(e) { if(e.code!=='TOO_TALL') throw e; }
      if (model) {
        const missing=this.prefs.theme==='custom' && this.prefs.custom?.font==='classic' && !this.classicAvailable;
        if (model.count===1 && !source.warning && !model.warning && !missing) {
          try { await copy(model.draw(0)); return; }
          catch {
            if(!this.alive) return;
            new Notice(t('未能复制长图，已保留预览。可保存图片或选择分页'));
          }
        }
        model.canvas.width=1;
        if (model.count>1) new Notice(t('共 ')+model.count+t(' 张，请选择页面或导出全部'));
      }
    }
    // Modal.open uses the focused Obsidian window, including settings pop-outs.
    // Activate the workspace before constructing either kind of preview.
    const win=doc.defaultView;
    if(activeDocument!==doc || source.sample) {
      win.electron?.remote?.getCurrentWindow?.()?.focus();
      win.focus();
      for(let frame=0;activeDocument!==doc && frame<50;frame++)
        await new Promise(resolve=>win.setTimeout(resolve,16));
    }
    if(!this.alive || this.latestExport!==request)return;
    const existing=this.modals.values().next().value;
    if(activeDocument!==doc)throw Error(t('请先回到主窗口再打开预览'));
    if(existing) {
      if(existing.saving)throw Error(t('请等待图片保存完成'));
      if(existing.source.sample && source.sample)return existing;
      existing.replaced=true;
      existing.close();
    }
    const modal=new CardModal(this,source,prefs);
    if(mode==='pdf')Object.assign(modal.prefs,{mode:'pages',pdf:true});
    this.modals.add(modal);
    modal.open();
    return modal;
  }
  onunload() {
    this.alive=false;
    this.download?.abort();
    for (const modal of this.modals) modal.close();
  }
};

return module.exports;
})({exports:{}});
module.exports = xztModules['obsidian/main'];
/* nosourcemap */