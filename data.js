/* 剧目数据（由 CSV 待选清单整理而来，按场次逐条记录）。
   字段说明：
   id      唯一标识，用于保存「想看」标记
   date    日期 YYYY-MM-DD
   time    开场时间 HH:MM，未公布写 "-"
   title   剧目名称
   city    深圳 | 广州 | 东莞 | 珠海
   theater 剧院名称
   cast    本场卡司
   note    备注（可选） */
window.MUSICAL_SHOWS = [
  // —— 星空与半棵树（深圳）——
  { id: "perf-01", date: "2026-12-31", time: "20:00", title: "星空与半棵树", city: "深圳", theater: "鹭湖艺术中心", cast: "安北斗高杨、温如风鞠红川、花如屏徐瑶、孙铁锤华英杰、南归雁赵晏伯、杨艳梅党韫葳（官方换卡蔡忻如，以现场为准）" },
  { id: "perf-02", date: "2027-01-01", time: "20:00", title: "星空与半棵树", city: "深圳", theater: "鹭湖艺术中心", cast: "安北斗赵晏伯、温如风鞠红川、花如屏徐瑶、杨艳梅蔡忻如、南归雁李晨源" },
  { id: "perf-03", date: "2027-01-02", time: "14:30", title: "星空与半棵树", city: "深圳", theater: "鹭湖艺术中心", cast: "安北斗赵晏伯、温如风鞠红川、花如屏徐瑶、杨艳梅王艺臻、南归雁乐巍" },

  // —— 寻找李二狗（深圳）——
  { id: "perf-04", date: "2027-01-15", time: "20:00", title: "寻找李二狗", city: "深圳", theater: "鹭湖艺术中心", cast: "常卫国金圣权 / 李二狗奇煜；秀儿毋子玥、爷爷韩涵、常志胜白子涵、班长华英木、刘伢子林子兴、大个皮云赫" },
  { id: "perf-05", date: "2027-01-16", time: "19:30", title: "寻找李二狗", city: "深圳", theater: "鹭湖艺术中心", cast: "常卫国奇煜 / 李二狗金圣权；秀儿毋子玥、爷爷韩涵、常志胜白子涵、班长华英杰、刘伢子林子兴、大个皮云赫" },
  { id: "perf-06", date: "2027-01-17", time: "14:30", title: "寻找李二狗", city: "深圳", theater: "鹭湖艺术中心", cast: "常卫国金圣权 / 李二狗奇煜；秀儿毋子玥、爷爷韩涵、常志胜白子涵、班长华英杰、刘伢子林子兴、大个皮云赫" },

  // —— 长腿叔叔 / 鼓浪之声（深圳）——
  { id: "perf-07", date: "2027-01-24", time: "19:30", title: "长腿叔叔", city: "深圳", theater: "深圳保利剧院", cast: "Jerusha 张会芳 / Jervis 高杨" },
  { id: "perf-08", date: "2027-01-30", time: "20:00", title: "鼓浪之声", city: "深圳", theater: "深圳保利剧院", cast: "未宣卡" },
  { id: "perf-09", date: "2027-01-31", time: "20:00", title: "鼓浪之声", city: "深圳", theater: "深圳保利剧院", cast: "未宣卡" },

  // —— 双姝 / 坏家伙 / LIZZIE 丽兹（深圳）——
  { id: "perf-10", date: "2027-03-05", time: "-", title: "双姝", city: "深圳", theater: "万象天地剧场", cast: "未宣卡" },
  { id: "perf-11", date: "2027-03-06", time: "-", title: "双姝", city: "深圳", theater: "万象天地剧场", cast: "未宣卡" },
  { id: "perf-12", date: "2027-03-07", time: "-", title: "双姝", city: "深圳", theater: "万象天地剧场", cast: "未宣卡" },
  { id: "perf-13", date: "2027-03-05", time: "20:00", title: "坏家伙 Musical Show", city: "深圳", theater: "深圳保利剧院", cast: "王郑艺彬；富曹牧之；友毛二；奥尔巴文豪；莱拉霍泽安；黑姜均；白闫子钧"},
  { id: "perf-14", date: "2027-03-06", time: "20:00", title: "坏家伙 Musical Show", city: "深圳", theater: "深圳保利剧院", cast: "王郑艺彬；富徐泽辉；友徐杭；奥尔巴文豪；莱拉霍泽安；黑姜均；白闫子钧"},
  { id: "perf-15", date: "2027-03-06", time: "15:00", title: "LIZZIE 丽兹", city: "深圳", theater: "滨海艺术中心", cast: "Lizzie 刘乙萱、Emma 申霓、Bridget 邓贤凌、Alice 蔡忻如" },

  // —— 本杰明·巴顿奇事（广州）——
  { id: "perf-16", date: "2027-03-26", time: "19:30", title: "本杰明·巴顿奇事", city: "广州", theater: "红线女大剧院", cast: "本杰明高杨、黛西丁臻滢；李秋盟、廖婧媛、卢翰林" },
  { id: "perf-17", date: "2027-03-27", time: "14:30", title: "本杰明·巴顿奇事", city: "广州", theater: "红线女大剧院", cast: "本杰明王培杰、黛西丁臻滢；李秋盟、廖婧媛、卢翰林" },

  // —— 致爱 / 宝玉（深圳）——
  { id: "perf-18", date: "2027-04-10", time: "-", title: "致爱", city: "深圳", theater: "滨海艺术中心", cast: "未宣卡" },
  { id: "perf-19", date: "2027-06-25", time: "-", title: "宝玉", city: "深圳", theater: "深圳保利剧院", cast: "未宣卡" },
  { id: "perf-20", date: "2027-06-26", time: "-", title: "宝玉", city: "深圳", theater: "深圳保利剧院", cast: "未宣卡" },

  // —— 深圳大剧院（2027 年 1 月）——
  { id: "perf-21", date: "2027-01-02", time: "20:00", title: "喜欢你", city: "深圳", theater: "深圳大剧院", cast: "南方歌舞团，未详" },
  { id: "perf-22", date: "2027-01-03", time: "15:00", title: "喜欢你", city: "深圳", theater: "深圳大剧院", cast: "南方歌舞团，未详" },
  { id: "perf-29", date: "2027-01-15", time: "20:00", title: "飞天", city: "深圳", theater: "深圳大剧院", cast: "未详" },
  { id: "perf-30", date: "2027-01-16", time: "20:00", title: "飞天", city: "深圳", theater: "深圳大剧院", cast: "未详" },
  { id: "perf-31", date: "2027-01-21", time: "20:00", title: "潮起大湾", city: "深圳", theater: "深圳大剧院", cast: "未详" },
  { id: "perf-32", date: "2027-01-22", time: "20:00", title: "潮起大湾", city: "深圳", theater: "深圳大剧院", cast: "未详" },
  { id: "perf-33", date: "2027-01-29", time: "20:00", title: "老中医", city: "深圳", theater: "深圳大剧院", cast: "未详" },
  { id: "perf-34", date: "2027-01-30", time: "20:00", title: "老中医", city: "深圳", theater: "深圳大剧院", cast: "未详" },

  // —— 织梦 / 最后一颗子弹 / 月亮与六便士 / =——
  { id: "perf-23", date: "2027-01-06", time: "20:00", title: "织梦", city: "深圳", theater: "光明文化艺术中心", cast: "未详" },
  { id: "perf-24", date: "2027-01-07", time: "20:00", title: "织梦", city: "深圳", theater: "光明文化艺术中心", cast: "未详" },
  { id: "perf-25", date: "2027-01-08", time: "20:00", title: "最后一颗子弹", city: "深圳", theater: "坪山大剧院", cast: "未详" },
  { id: "perf-26", date: "2027-01-09", time: "20:00", title: "最后一颗子弹", city: "深圳", theater: "坪山大剧院", cast: "未详" },
  { id: "perf-27", date: "2027-01-13", time: "20:00", title: "月亮与六便士", city: "深圳", theater: "安托山公共文化中心", cast: "未详" },
  { id: "perf-28", date: "2027-01-14", time: "20:00", title: "月亮与六便士", city: "深圳", theater: "安托山公共文化中心", cast: "未详" },

  // —— 广州大剧院 / 广东省友谊剧院 / 红线女大剧院（Sheet_20261229(4).csv）——
  { id: "gz4-01", date: "2027-01-02", time: "19:30", title: "音乐剧明星新年音乐会", city: "广州", theater: "广州大剧院", cast: "嘉宾制，选段音乐会" },
  { id: "gz4-02", date: "2027-01-03", time: "14:30", title: "音乐剧明星新年音乐会", city: "广州", theater: "广州大剧院", cast: "嘉宾制，选段音乐会" },
  { id: "gz4-03", date: "2027-01-03", time: "19:30", title: "音乐剧明星新年音乐会", city: "广州", theater: "广州大剧院", cast: "嘉宾制，选段音乐会" },
  { id: "gz4-04", date: "2027-01-08", time: "19:30", title: "四大美女", city: "广州", theater: "广东省友谊剧院", cast: "西施李艺彤、王昭君张沁丹、貂蝉郭耀嵘、杨玉环赵雨卉" },
  { id: "gz4-05", date: "2027-01-09", time: "19:30", title: "四大美女", city: "广州", theater: "广东省友谊剧院", cast: "西施李艺彤、王昭君张沁丹、貂蝉郭耀嵘、杨玉环年蔓婷" },
  { id: "gz4-06", date: "2027-01-08", time: "19:30", title: "最后的试炼（俄语原版）", city: "广州", theater: "广州大剧院", cast: "原版巡演" },
  { id: "gz4-07", date: "2027-01-09", time: "14:00", title: "最后的试炼（俄语原版）", city: "广州", theater: "广州大剧院", cast: "原版巡演" },
  { id: "gz4-08", date: "2027-01-09", time: "19:30", title: "最后的试炼（俄语原版）", city: "广州", theater: "广州大剧院", cast: "原版巡演" },

  { id: "gz4-09", date: "2027-01-20", time: "19:30", title: "爱因斯坦：时间相对论（德语原版）", city: "广州", theater: "广州大剧院", cast: "原版巡演" },
  { id: "gz4-10", date: "2027-01-21", time: "19:30", title: "爱因斯坦：时间相对论（德语原版）", city: "广州", theater: "广州大剧院", cast: "原版巡演" },
  { id: "gz4-11", date: "2027-01-22", time: "19:30", title: "爱因斯坦：时间相对论（德语原版）", city: "广州", theater: "广州大剧院", cast: "原版巡演" },
  { id: "gz4-12", date: "2027-01-23", time: "14:30", title: "爱因斯坦：时间相对论（德语原版）", city: "广州", theater: "广州大剧院", cast: "原版巡演" },
  { id: "gz4-13", date: "2027-01-23", time: "19:30", title: "爱因斯坦：时间相对论（德语原版）", city: "广州", theater: "广州大剧院", cast: "原版巡演" },
  { id: "gz4-14", date: "2027-01-24", time: "14:30", title: "爱因斯坦：时间相对论（德语原版）", city: "广州", theater: "广州大剧院", cast: "原版巡演" },

  { id: "gz4-18", date: "2027-01-22", time: "19:30", title: "长腿叔叔", city: "广州", theater: "红线女大剧院", cast: "Jerusha 张会芳 / Jervis 高杨" },
  { id: "gz4-15", date: "2027-01-23", time: "19:30", title: "长腿叔叔", city: "广州", theater: "红线女大剧院", cast: "Jerusha 张会芳 / Jervis 高杨" },
  { id: "gz4-16", date: "2027-03-13", time: "-", title: "双姝", city: "广州", theater: "红线女大剧院", cast: "未宣卡" },
  { id: "gz4-17", date: "2027-03-14", time: "-", title: "双姝", city: "广州", theater: "红线女大剧院", cast: "未宣卡" },

  // —— 东莞 玉兰大剧院 / 松山湖展演中心（Sheet_20261229(6).csv）——
  { id: "dg6-01", date: "2027-01-08", time: "20:00", title: "潜伏", city: "东莞", theater: "玉兰大剧院", cast: "余则成张弛；翠平王骏迪/张小婉；黎队长赵超凡；站长郝晓辉/王茂蕾" },
  { id: "dg6-02", date: "2027-01-09", time: "19:30", title: "潜伏", city: "东莞", theater: "玉兰大剧院", cast: "余则成张弛；翠平王骏迪/张小婉；黎队长赵超凡；站长郝晓辉/王茂蕾", note: "翠平分场轮换" },
  { id: "dg6-03", date: "2027-01-10", time: "14:30", title: "潜伏", city: "东莞", theater: "玉兰大剧院", cast: "余则成张弛；翠平王骏迪/张小婉；黎队长赵超凡；站长郝晓辉/王茂蕾" },
  { id: "dg6-06", date: "2027-07-02", time: "-", title: "宝玉", city: "东莞", theater: "玉兰大剧院", cast: "未宣卡" },
  { id: "dg6-07", date: "2027-07-03", time: "-", title: "宝玉", city: "东莞", theater: "玉兰大剧院", cast: "未宣卡" },

   // 
   { id: "dg6-08", date: "2027-03-13", time: "-", title: "她对此感到厌烦", city: "广州", theater: "广东艺术剧院", cast: "未宣卡" },
   { id: "dg6-09", date: "2027-03-114", time: "-", title: "她对此感到厌烦", city: "广州", theater: "广东艺术剧院", cast: "未宣卡" },
   { id: "dg6-10", date: "2027-03-20", time: "-", title: "她对此感到厌烦", city: "珠海", theater: "珠海金湾艺术中心", cast: "未宣卡" },
   { id: "dg6-11", date: "2027-03-21, time: "-", title: "她对此感到厌烦", city: "珠海", theater: "珠海金湾艺术中心", cast: "未宣卡" },
   { id: "dg6-12", date: "2027-03-26", time: "-", title: "她对此感到厌烦", city: "中山", theater: "中山文化艺术中心", cast: "未宣卡" },
   { id: "dg6-13", date: "2027-03-27, time: "-", title: "她对此感到厌烦", city: "中山", theater: "中山文化艺术中心", cast: "未宣卡" },

   
];
