export type NavItem = {
  href: `#${string}`;
  label: string;
};

export type HeroAction = {
  href: `#${string}`;
  label: string;
  className: "button-primary" | "button-secondary";
};

export type HeroStat = {
  value: string;
  label: string;
};

export type FloatCard = {
  title: string;
  text: string;
};

export type ServiceItem = {
  icon: string;
  title: string;
  description: string;
  tags: string[];
};

export type PriceItem = {
  badge: string;
  title: string;
  price: string;
  description: string;
  features: string[];
  popular: boolean;
};

export type ReviewItem = {
  quote: string;
  avatar: string;
  name: string;
  meta: string;
};

export type ContactItem = {
  icon: string;
  label: string;
  text: string;
};

export type FormOption = {
  value: string;
  label: string;
};

export const siteData = {
  brand: {
    ariaLabel: "泡泡尾巴首页",
    title: "泡泡尾巴",
    subtitle: "PET SPA & GROOMING",
  },
  navToggleLabel: "展开菜单",
  navAriaLabel: "主导航",
  navigation: [
    { href: "#services", label: "服务项目" },
    { href: "#why-us", label: "门店优势" },
    { href: "#pricing", label: "参考价目" },
    { href: "#reviews", label: "顾客评价" },
    { href: "#contact", label: "预约到店" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "温柔洗护 · 精致美容 · 安心护理",
    titleLines: ["让毛孩子在", "泡泡里闪闪发亮"],
    description:
      "从基础洗护到精修美容，我们用低刺激洗剂、分犬猫护理流程和透明可视化操作，为每一只小可爱打造干净、轻松、像度假一样的洗护体验。",
    actions: [
      { href: "#contact", label: "立即预约洗护", className: "button-primary" },
      { href: "#pricing", label: "查看护理套餐", className: "button-secondary" },
    ] satisfies HeroAction[],
    stats: [
      { value: "3000+", label: "累计服务宠物家庭" },
      { value: "4.9 分", label: "门店真实好评口碑" },
      { value: "1 对 1", label: "安抚式陪伴洗护流程" },
    ] satisfies HeroStat[],
    floatCards: {
      top: {
        title: "今日热卖",
        text: "深层净味 SPA 套餐 + 足底护理，换季爆毛期尤其受欢迎。",
      },
      bottom: {
        title: "安心看得见",
        text: "开放式洗护区、用品可追溯、敏感肌宠物可单独建档护理。",
      },
    } satisfies Record<"top" | "bottom", FloatCard>,
  },
  services: {
    eyebrow: "服务项目",
    title: "从洗净到变美，一站式搞定",
    description:
      "我们把洗护拆成更细的环节，照顾不同体型、毛量、性格和皮肤状态，让宠物舒服，主人也更放心。",
    items: [
      {
        icon: "🛁",
        title: "基础洗护",
        description:
          "温水净洗、吹毛梳顺、耳道清洁、指甲修剪、脚底毛整理，适合定期清洁和日常维护。",
        tags: ["犬猫分区", "低敏洗剂", "轻柔吹护"],
      },
      {
        icon: "✂️",
        title: "造型美容",
        description:
          "根据脸型、毛质和季节需求做修剪设计，包含圆脸萌系、清爽夏日、比赛级轮廓等多种风格。",
        tags: ["定制造型", "修毛精剪", "面部细修"],
      },
      {
        icon: "🌿",
        title: "护理 SPA",
        description:
          "针对掉毛、体味、皮屑和敏感肌问题，搭配精油泡泡浴、深层净味、肉垫修护等舒缓护理流程。",
        tags: ["净味舒缓", "皮毛护理", "放松安抚"],
      },
    ] satisfies ServiceItem[],
  },
  whyUs: {
    eyebrow: "为什么选择我们",
    title: "比“洗得干净”再多做一点",
    photo: {
      eyebrow: "门店优势",
      title: "像宠物会喜欢待着的“护理小客厅”",
      captionTitle: "洗护环境重点",
      captionText: "恒温吹护区、独立等待位、全程消毒和香味克制的护理空间。",
    },
    items: [
      "美容师在接宠前做毛发和皮肤状态观察，先沟通再开洗。",
      "针对怕吹风、怕水、年幼或高龄宠物，提供慢节奏安抚式流程。",
      "洗护用品按毛质和肤况选择，不用“一瓶洗遍所有宠物”的方案。",
      "洗后会给出居家梳毛、护毛和饮食小建议，护理更持续。",
    ],
  },
  pricing: {
    eyebrow: "参考价目",
    title: "透明收费，按体型与护理需求选择",
    description:
      "以下为常见套餐示例，实际价格会根据毛量、打结程度和造型复杂度微调，预约前可先发宠物照片估价。",
    items: [
      {
        badge: "轻洗套餐",
        title: "基础清洁",
        price: "¥88 起",
        description: "适合短毛或定期到店的小体型宠物，快速焕新、保持整洁。",
        features: [
          "基础洗浴 + 吹干梳理",
          "耳部清洁 + 指甲修剪",
          "脚底毛与腹底卫生修整",
        ],
        popular: false,
      },
      {
        badge: "明星套餐",
        title: "泡泡 SPA",
        price: "¥168 起",
        description: "兼顾清洁和皮毛养护，适合体味明显、换毛期或想提升毛感的宠物。",
        features: [
          "深层净味洗护 + 护毛乳",
          "肉垫修护 + 泪痕区域清洁",
          "香波定制 + 安抚护理流程",
        ],
        popular: true,
      },
      {
        badge: "精修套餐",
        title: "造型美容",
        price: "¥238 起",
        description: "适合贵宾、比熊、博美等需修剪宠物，清爽和可爱都能兼顾。",
        features: [
          "洗护全流程 + 全身修毛",
          "脸部精修 + 尾巴造型整理",
          "到店造型沟通与拍照留念",
        ],
        popular: false,
      },
    ] satisfies PriceItem[],
  },
  reviews: {
    eyebrow: "顾客评价",
    title: "把宠物交给我们，主人能明显松一口气",
    description:
      "真实回头客最在意的，通常不是价格，而是宠物愿不愿意再次进门，洗完后状态是不是轻松又漂亮。",
    items: [
      {
        quote:
          "“我家比熊以前很怕吹风，这次美容师全程慢慢哄着来，洗完居然还在摇尾巴，毛也修得特别圆。”",
        avatar: "林",
        name: "林小姐",
        meta: "比熊犬「糯米」主人",
      },
      {
        quote:
          "“店里没有很冲的香精味，猫咪洗护区也比较安静。接回家之后手感很蓬松，耳朵和脚底都处理得很细。”",
        avatar: "周",
        name: "周先生",
        meta: "英短猫「奶盖」主人",
      },
      {
        quote:
          "“预约流程很顺，价格提前说得清楚，没有临时加项。洗完还给了日常梳毛建议，这点真的很加分。”",
        avatar: "陈",
        name: "陈女士",
        meta: "柯基犬「Lucky」主人",
      },
    ] satisfies ReviewItem[],
  },
  contact: {
    eyebrow: "预约到店",
    title: "欢迎带宝贝来做一次舒服的泡泡澡",
    description:
      "支持微信预约、电话咨询和到店建档。首次到店建议提前说明宠物品种、体重、年龄以及是否怕水怕吹风，我们会预留更合适的服务时段。",
    items: [
      {
        icon: "📍",
        label: "门店地址",
        text: "XX市春日路 88 号，宠物友好街区一层临街",
      },
      {
        icon: "⏰",
        label: "营业时间",
        text: "周一至周日 10:00 - 20:30，节假日正常营业",
      },
      {
        icon: "📞",
        label: "咨询方式",
        text: "电话：400-888-5200 ｜ 微信：BubbleTailSpa",
      },
    ] satisfies ContactItem[],
  },
  form: {
    eyebrow: "在线留资",
    title: "提交预约需求",
    options: [
      { value: "", label: "选择想预约的服务" },
      { value: "basic", label: "基础洗护" },
      { value: "spa", label: "护理 SPA" },
      { value: "grooming", label: "造型美容" },
      { value: "consultation", label: "首次咨询估价" },
    ] satisfies FormOption[],
    submitLabel: "发送预约信息",
    note: "提示：这是静态展示页面，提交按钮目前不会真实发送数据，后续可再接入表单或微信客服。",
  },
  footer: "泡泡尾巴 Pet Spa · 宠物洗护、美容护理与温柔陪伴都认真对待",
};
