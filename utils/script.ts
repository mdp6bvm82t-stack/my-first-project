import { fwById } from '../data/frameworks';
import type { Framework, Script, ScriptMode, Topic } from '../types';

const keywords: Record<Topic['pillar'], string> = {
  product: '测算',
  cost: '成本',
  ops: '会议',
  tools: '模板',
};

const modeNames: Record<ScriptMode, string> = {
  short: '不露脸短视频',
  article: '图文长文',
  template: '模板包说明',
};

export const modeLabel = (mode: ScriptMode): string => modeNames[mode];

const variantNames = ['反常识切入', '场景痛点切入', '数字对比切入'];

export const variantLabel = (i: number): string => variantNames[i % variantNames.length];

const visualSubject = (topic: Topic): string => {
  if (topic.pillar === 'product') return 'BOM 与测算表';
  if (topic.pillar === 'cost') return '差异表与费用表';
  if (topic.pillar === 'ops') return '会议资料页';
  return 'Excel 与模板页';
};

const titleTemplates = (topic: Topic, fw: Framework, variant: number): string[] => {
  const first = fwById[topic.frameworks[0] ?? '']?.name ?? fw.name;
  const base: string[] = [topic.title, `${topic.title}｜用「${fw.name}」一次讲清`];
  if (variant === 0) {
    base.push(`多数人做${topic.audience[0] ? topic.audience[0] + '时' : '这件事'}漏了一步：${first}`);
  } else if (variant === 1) {
    base.push(`给${topic.audience[0] ?? '同行'}的${fw.name}清单：${topic.title.replace(/[：:].*$/, '')}`);
  } else {
    base.push(`${topic.title}？先看这三个数字`);
  }
  return base;
};

export const buildScript = (
  topic: Topic,
  framework: Framework,
  mode: ScriptMode,
  variant: number
): Script => {
  const keyword = keywords[topic.pillar];
  const subject = visualSubject(topic);
  const cleanTitle = topic.title.replace(/[：:].*$/, '');
  const fwNames = topic.frameworks
    .map((id) => fwById[id]?.name)
    .filter((name): name is string => Boolean(name));

  const leadByVariant = [
    '先给结论，再讲为什么——这一条会颠覆你原来的做法。',
    '如果你也遇到过这件事，先别急着改表，问题可能不在这。',
    '我们不谈感觉，只谈三个能被验证的数字。',
  ];
  const lead = leadByVariant[variant % leadByVariant.length];

  const hook = `${lead}${topic.hook}`;

  const stepLines = fwNames.map(
    (name, i) =>
      `第 ${i + 1} 步 · 用「${name}」：${fwById[topic.frameworks[i]]?.oneLiner ?? '拆一层，别急着下结论'}`
  );

  const facelessFormat =
    mode === 'short'
      ? `不露脸短视频：竖屏录屏 ${subject} 局部 + 手部/鼠标特写 + 数据动效 + 旁白；不出现人脸、办公室全景与同事镜头。`
      : mode === 'article'
        ? `不露脸图文：封面用 ${subject} 局部，正文 9 图以内；用表格、流程图、批注截图承担信任，账号头像只做标识。`
        : `不露脸模板导览：Excel/表格录屏 + 手部翻页 + 页码卡；只出现鼠标、手部和文件局部。`;

  const shotList =
    mode === 'short'
      ? [
          `第 1 帧（0–3 秒）：${subject}局部放大，红框圈住「${cleanTitle}」里的冲突点。`,
          `第 2 帧：手部翻到「${framework.name}」标注页，箭头只指向第一个判断项。`,
          `第 3–${Math.max(3, fwNames.length + 2)} 帧：按 ${fwNames.join(' → ') || framework.name} 的顺序切换表格/卡片，每帧只保留一个变量。`,
          `收尾帧：${topic.outcome}`,
          `最后 1 帧：关键词卡「${keyword}」+ 主页置顶提示，不出现真人头像。`,
        ]
      : mode === 'article'
        ? [
            `封面：${cleanTitle}，底图用${subject}局部，不出现人物照。`,
            `图 2：结论先行卡——${topic.outcome}`,
            `图 3–6：按「${framework.name}」拆成 ${Math.max(fwNames.length, 1)} 步，每步配一张表或流程图。`,
            '图 7–8：脱敏案例页：原口径 → 发现问题 → 换口径 → 只给比例变化。',
            `图 9：关键词「${keyword}」领取卡 + 主页置顶。`,
          ]
        : [
            '0–10 秒：打开 Excel 目录页，模板名与 5 个页签依次亮起。',
            '10–60 秒：录屏演示第一页填写，黄色单元格只填一次。',
            `60–120 秒：按「${framework.name}」逐页翻，手部/鼠标特写入镜。`,
            '120–180 秒：错误示范页——把所有假设塞进一页会发生什么。',
            `最后 10 秒：关键词卡「${keyword}」+ 使用说明页。`,
          ];

  const productionKit =
    mode === 'short'
      ? [
          `竖屏 9:16，1080P；${subject}局部放大到 125%`,
          '只拍屏幕、手部、纸张、白板局部；不拍人脸与办公室全景',
          `脱敏素材：${cleanTitle}相关表格统一改成指数或比例`,
          '旁白：本人配音不出镜，或固定 AI 音色；语速 1.05–1.15 倍',
          '字幕：关键词用琥珀色，解释句用白色；每屏不超过 18 字',
          '片尾只放关键词卡与置顶提示，不放真人头像',
        ]
      : mode === 'article'
        ? [
            '9 图以内，统一 3:4 或 1:1 画布，封面字 40px 以上',
            '封面与内页只用表格、批注、流程图；不出现自拍或生活照',
            '所有金额改成指数/比例，企业名、料号、客户名打码',
            '每张图只留一个信息点，正文首段先给结论',
            '图 9 固定关键词领取卡，方便收藏后私信',
          ]
        : [
            '桌面录屏 16:9 或竖屏裁切，Excel 字号 125%',
            '只出现鼠标、手部翻页、文件局部，不录人脸与工位全景',
            '演示数据全部用 100 指数，隐藏真实文件名与路径',
            '操作停顿：关键单元格停留 2 秒，给字幕留时间',
            '片尾固定使用说明页 + 关键词领取卡',
          ];

  const sections: Script['sections'] =
    mode === 'short'
      ? [
          {
            label: '0–3 秒 · 第一帧（不露脸钩子）',
            lines: [
              hook,
              `第一帧只给${subject}局部：红框、红笔或鼠标圈选冲突点，不出现人脸。`,
              '字幕先出结论，旁白后到半秒，保证静音也能看懂。',
            ],
          },
          {
            label: `3–15 秒 · 立冲突（${framework.name}）`,
            lines: [
              `画面继续停留在${subject}与手部动作，不切办公室全景。`,
              `换一个框架：「${framework.name}」——${framework.oneLiner}。`,
              '把问题从「成本是多少」，换成「哪些假设一变，结论就崩」。',
            ],
          },
          {
            label: '15–50 秒 · 拆解（表格逐层放大）',
            lines: stepLines.length
              ? stepLines
              : [`用「${framework.name}」把问题拆成三层，逐层给数据和口径。`],
          },
          {
            label: '50–70 秒 · 给结论',
            lines: [
              topic.outcome,
              '补一句限制条件：这套算法只适用于哪一种产能与订单结构。',
              '画面给一张「适用 / 不适用」对照卡，别让观众误套。',
            ],
          },
          {
            label: '70–90 秒 · 收口',
            lines: [
              `评论区打「${keyword}」，我发你可编辑的空白表。`,
              '片尾只出现关键词卡和主页置顶提示，不放真人照片。',
            ],
          },
        ]
      : mode === 'article'
        ? [
            {
              label: '开头 · 情境与冲突（SCQA）',
              lines: [
                `情境：${topic.audience[0] ?? '同行'}每天都在做这件事，但很少有人把它写下来。`,
                `冲突：${topic.hook}`,
                '疑问：到底是算法错了，还是假设错了？',
                `答案：这一篇用「${framework.name}」给出一个可复用的判断路径。`,
              ],
            },
            {
              label: '第一段 · 结论先行',
              lines: [
                topic.outcome,
                '把结论写在最前面，并明确它成立的前提条件。',
                '配一张「结论 + 三个支撑点」的单图，方便被截图转发；不出现作者自拍。',
              ],
            },
            {
              label: '第二段 · 拆解（配表）',
              lines: stepLines.length
                ? stepLines
                : [`按照「${framework.name}」拆三层，每层配一张小表。`],
            },
            {
              label: '第三段 · 一个脱敏案例',
              lines: [
                '写清：原口径 → 发现问题 → 换口径 → 结果变化，只给比例，不给绝对值。',
                '案例结尾补一句：这是我们自己的项目，口径与你们可能不同。',
              ],
            },
            {
              label: '结尾 · 行动清单 + CTA',
              lines: [
                '给 3 条可以本周就做的事，每条都要能在半天内完成。',
                `关注后回复「${keyword}」，领取可编辑模板。`,
              ],
            },
          ]
        : [
            {
              label: '模板包含什么',
              lines: [
                `围绕「${topic.title}」做的 ${framework.name} 拆解表。`,
                '空白版（自己填）+ 示例版（脱敏后的完整案例）。',
                '附一页使用说明，写清适用与不适用场景。',
              ],
            },
            {
              label: '怎么用（3 步）',
              lines: stepLines.length
                ? stepLines
                : [`按「${framework.name}」的顺序，从第一页填到最后一页。`],
            },
            {
              label: '不要用在哪',
              lines: [
                '不要直接套到不同产能结构与订单批量上。',
                '不要拿它当审计依据，它只是管理决策的支持工具。',
              ],
            },
            {
              label: '交付与 CTA',
              lines: [
                `私信「${keyword}」获取模板包，自动回复含下载说明。`,
                '领取后第 3 天发一条使用提问，把名单激活成对话。',
              ],
            },
          ];

  return {
    titles: titleTemplates(topic, framework, variant),
    hook,
    sections,
    anchor: `${framework.name}：${framework.oneLiner}。全片只保留这一个框架；画面只拍屏幕、手部、资料卡与数据动效，不出现人脸。`,
    cta:
      mode === 'short'
        ? `评论区打「${keyword}」→ 私信自动回复模板链接`
        : mode === 'article'
          ? `关注 + 回复「${keyword}」→ 领取可编辑模板`
          : `私信「${keyword}」→ 自动发送模板包与使用说明`,
    risk: '对外案例一律脱敏：删除企业名、真实料号与精确单价，只保留结构与比例。不摆拍、不伪造客户现场，不用他人会议或报表冒充自己的案例。',
    keyword,
    facelessFormat,
    shotList,
    productionKit,
  };
};