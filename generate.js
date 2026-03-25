#!/usr/bin/env node
/**
 * 小红书内容生成器 v1.0
 * 输入：主题关键词
 * 输出：结构化的笔记内容
 */

const topic = process.argv[2] || '全屋定制';
const industry = process.argv[3] || '全屋定制';

const topicMap = {
  '全屋定制': ['#全屋定制', '#定制衣柜', '#室内设计', '#装修日记', '#家居装修', '#装修避坑', '#定制柜体', '#橱柜', '#木工', '#板材', '#省钱装修', '#家居美学', '#干货'],
  '家电': ['#COLMO', '#格力空调', '#中央空调', '#智能家居', '#家电推荐', '#空调怎么选', '#厨房家电', '#装修家电', '#高端家电', '#家居好物'],
  'default': ['#全屋定制', '#家居装修', '#生活美学', '#装修日记', '#避坑指南', '#省钱', '#干货', '#好物推荐']
};

const topics = topicMap[industry] || topicMap.default;

function generateTitle(topic) {
  const templates = [
    `${topic}｜从业10年，说点得罪人的话`,
    `${topic}怎么选？看完这篇就够了`,
    `${topic}内幕曝光｜99%的人都踩过这个坑`,
    `${topic}干货｜装修必看，少花冤枉钱`,
    `${topic}推荐｜这5款值得入手`,
  ];
  return templates[Math.floor(Math.random() * templates.length)];
}

function generateContent(topic, industry) {
  if (industry === '家电') {
    return `买了${topic}，用了3个月，说说真实感受。

▎使用体验
\na）外观：设计感很强，放在客厅完全不突兀
b）功能：该有的都有，智能化程度高
c）噪音：低频运行很安静，睡眠模式几乎听不到声音

▎值不值得买？
\n说实话，同价位里这款性价比是偏上的。但也要看你的具体需求——如果只是基础需求，其实有更便宜的替代款。

▎选购建议
\n1. 先明确自己的核心需求
2. 对比3个品牌再决定
3. 安装和售后要问清楚

有问题的评论区见👇

#${topic} #家电推荐 #空调怎么选 #中央空调 #智能家居 #装修家电 #高端家电 #家居好物`;
  }

  // 全屋定制内容模板
  return `做了这么多年${topic}，见过太多人踩坑了。今天说点实在的。

▎怎么选？
\na）看板材：写清楚品牌和环保等级，ENF > E0
b）看封边：PUR封边比EVA贵，但更环保耐用
c）看五金：铰链、滑轨、拉手逐项问清楚
d）看合同：所有增项项目必须写进去

▎报价要注意
\n投影面积 × 单价 ≠ 最终价格，套餐外增项才是大头。签合同前问清楚哪些不含。

▎安装很重要
\n三分产品七分安装，再好的板材安装不好也白搭。去工地看看师傅的手艺。

正在装修的建议收藏，有问题评论区见👇

#${topic} #装修避坑 #室内设计 #定制衣柜 #木工 #板材 #省钱装修 #家居美学 #干货`;
}

const title = generateTitle(topic);
const content = generateContent(topic, industry);
const selectedTopics = topics.sort(() => Math.random() - 0.5).slice(0, 12).join(' ');

console.log(JSON.stringify({
  title,
  content,
  topics: selectedTopics,
  topic,
  industry,
  generatedAt: new Date().toISOString()
}, null, 2));
