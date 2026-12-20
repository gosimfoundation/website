import type { Lang } from './ui';
import michaelYuan from '../assets/community/michael-yuan.jpeg';
import jiangTao from '../assets/community/jiang-tao.png';
import billRen from '../assets/community/bill-ren.jpg';
import wensongZhang from '../assets/community/wensong-zhang.png';
import jianminWang from '../assets/community/jianmin-wang.jpg';
import yingxiaMeng from '../assets/community/yingxia-meng.png';
import haochenZeng from '../assets/community/haochen-zeng.jpg';
import haoLi from '../assets/community/hao-li.png';
import alexyKhrabrov from '../assets/community/alexy-khrabrov.jpg';
import karolStryja from '../assets/community/karol-stryja.png';

type Profile = {
  name: string;
  affiliation: string;
  bio: string;
  more?: string;
};

type Member = {
  image: ImageMetadata;
  linkedIn: `https://www.linkedin.com/in/${string}`;
  // Adjust the framing of non-square or pre-framed portraits.
  framing?: string;
} & Record<Lang, Profile>;

type Group = {
  id: string;
  previousId?: string;
  title: Record<Lang, string>;
  members: Member[];
};

export const communityPage = {
  en: {
    title: 'Community',
    intro: 'GOSIM is run by volunteers. Meet the people who bring open-source developers together across languages and borders.',
    description: 'Meet the founders, advisors, operations team and ambassadors of the GOSIM open-source community.',
    photoAlt: 'The audience at GOSIM Paris 2026.',
    sections: 'Browse by role',
    more: 'Read more',
    less: 'Show less',
  },
  zh: {
    title: '社区',
    intro: 'GOSIM 由志愿者共同运营。从筹办大会到支持开源项目，他们让世界各地的开发者有机会相识与合作。',
    description: '认识 GOSIM 开源社区的创始人、顾问、运营团队和社区大使。',
    photoAlt: 'GOSIM 巴黎 2026 大会礼堂里的听众。',
    sections: '按角色浏览',
    more: '展开简介',
    less: '收起简介',
  },
} as const;

export const communityGroups: Group[] = [
  {
    id: 'founders',
    title: { en: 'Founders', zh: '创始人' },
    members: [
      {
        // Higher-resolution version of the original portrait from GOSIM Hangzhou 2025.
        image: michaelYuan,
        linkedIn: 'https://www.linkedin.com/in/myuan/',
        en: {
          name: 'Michael Yuan',
          affiliation: 'WasmEdge Runtime',
          bio: 'Michael founded and maintains WasmEdge, an open-source WebAssembly runtime. In 2022, he co-founded GOSIM to help developers collaborate on open-source projects across cultures and languages.',
          more: 'An entrepreneur and investor, Michael has founded and sold three software companies. He has written six books on software engineering, including “Open Source LLMs on Your Own Computer.” He holds a PhD in astrophysics from the University of Texas at Austin.',
        },
        zh: {
          name: 'Michael Yuan',
          affiliation: 'WasmEdge Runtime',
          bio: 'Michael Yuan 博士是开源 WebAssembly 运行时 WasmEdge 的创建者和维护者。2022 年，他与蒋涛共同创立 GOSIM，帮助不同语言和文化背景的开发者协作开发开源项目。',
          more: 'Michael 是创业者和投资人，曾创办并售出三家软件公司。他著有六本软件工程书籍，包括《Open Source LLMs on Your Own Computer》。他拥有得克萨斯大学奥斯汀分校天体物理学博士学位。',
        },
      },
      {
        image: jiangTao,
        linkedIn: 'https://www.linkedin.com/in/jiangtao/',
        en: {
          name: 'Jiang Tao',
          affiliation: 'CSDN',
          bio: 'Jiang Tao founded CSDN, a Chinese developer community, and serves as its chairman. He also founded Programmer magazine and co-founded GOSIM to connect developers in China with open-source communities worldwide.',
          more: 'Jiang led software projects including Kingsoft Ciba and Haojie Super Player. He founded ITCAST Education and Geek Founders Ventures and has invested in more than 80 technology startups. He has also served as deputy secretary-general of the China Computer Federation.',
        },
        zh: {
          name: '蒋涛',
          affiliation: 'CSDN',
          bio: '蒋涛是开发者社区 CSDN 的创始人兼董事长，也是《程序员》杂志的创办人。他与 Michael Yuan 共同创立 GOSIM，推动中国开发者与全球开源社区交流合作。',
          more: '蒋涛曾主导金山词霸、豪杰超级解霸等软件项目，创办传智教育与极客帮创投，投资了 80 多家科技创业公司。他还曾担任中国计算机学会副秘书长。',
        },
      },
    ],
  },
  {
    id: 'advisors',
    title: { en: 'Advisors', zh: '顾问' },
    members: [
      {
        // GOSIM Hangzhou 2025 portrait and Shenzhen 2026 speaker profile.
        // https://shenzhen2026.gosim.org/speakers/xudong-ren/
        image: billRen,
        framing: 'scale-150 origin-top',
        linkedIn: 'https://www.linkedin.com/in/xudong-ren-80000339/',
        en: {
          name: 'Bill Ren',
          affiliation: 'Huawei',
          bio: 'Bill is Huawei’s chief open source liaison officer. He has helped launch and govern open-source networking and edge computing projects, including ONAP, Akraino and EdgeGallery.',
        },
        zh: {
          name: '任旭东',
          affiliation: '华为',
          bio: '任旭东是华为首席开源联络官。他参与了 ONAP、Akraino 和 EdgeGallery 等网络与边缘计算开源项目的创立和治理，著有《开源心法》等书。',
        },
      },
      {
        // Portrait and profile from the 2025 CCF China Open Source Conference.
        image: wensongZhang,
        framing: 'scale-[1.18]',
        linkedIn: 'https://www.linkedin.com/in/wensong/',
        en: {
          name: 'Wensong Zhang',
          affiliation: 'Linux Virtual Server',
          bio: 'Wensong started Linux Virtual Server (LVS) in 1998 to distribute network traffic across groups of servers. He is a Fellow of the China Computer Federation and vice chair of its Open Source Development Technical Committee.',
        },
        zh: {
          name: '章文嵩',
          affiliation: 'Linux Virtual Server',
          bio: '章文嵩于 1998 年创立开源项目 Linux Virtual Server（LVS），让多台服务器协同分担网络流量。他是中国计算机学会（CCF）会士、CCF 开源发展技术委员会副主任。',
        },
      },
      {
        // https://www.cast.org.cn/xw/BWTJ/art/2026/art_d84fdb113dcd4d8697cb7b578fd3150c.html
        image: jianminWang,
        framing: 'object-[center_16%]',
        linkedIn: 'https://www.linkedin.com/in/jianmin-wang-1153702b/',
        en: {
          name: 'Jianmin Wang',
          affiliation: 'Tsinghua University',
          bio: 'Jianmin is a professor and dean of Tsinghua University’s School of Software. He directs the National Engineering Research Center for Big Data Software and chairs the CAST UN Consultative Committee on Open Source and Innovation.',
        },
        zh: {
          name: '王建民',
          affiliation: '清华大学',
          bio: '王建民是清华大学软件学院院长、教授、博士生导师，担任大数据系统软件国家工程研究中心主任、中国科协联合国咨商开源创新专委会主席。',
        },
      },
    ],
  },
  {
    id: 'operations-team',
    previousId: 'event-team',
    title: { en: 'Operations Team', zh: '运营团队' },
    members: [
      {
        // CSDN event photo https://openvela.csdn.net/694a6ea65b9f5f31781a041d.html
        // https://www.sz.gov.cn/cn/xxgk/zfxxgj/gqdt/content/mpost_13043322.html
        // https://devpress.csdn.net/amd/6a2f8a6d10ee7a33f27d4dfa.html
        image: yingxiaMeng,
        framing: 'scale-150 origin-[50%_5%]',
        linkedIn: 'https://www.linkedin.com/in/yingxia-meng-a8a2174a/',
        en: {
          name: 'Yingxia Meng',
          affiliation: 'CSDN',
          bio: 'Yingxia Meng is vice president and editor-in-chief at CSDN.',
        },
        zh: {
          name: '孟迎霞',
          affiliation: 'CSDN',
          bio: '孟迎霞是 CSDN 副总裁、总编',
        },
      },
      {
        image: haochenZeng,
        framing: 'scale-150 origin-top',
        linkedIn: 'https://www.linkedin.com/in/hzeng4/',
        en: {
          name: 'Haochen Zeng',
          affiliation: 'AIBao',
          bio: 'Haochen helps plan conference programs and events for the GOSIM Foundation. As a technical program manager at AIBao, he works with open-source AI developers to turn research into products.',
        },
        zh: {
          name: 'Haochen Zeng',
          affiliation: 'AIBao',
          bio: 'Haochen Zeng 参与 GOSIM 基金会的大会内容策划与活动组织。他在 AIBao 担任技术项目经理，与开源 AI 开发者合作，将研究成果转化为产品。',
        },
      },
      {
        // Portrait and LinkedIn profile from https://www.bredhill.com/equipe/
        // Role and work: https://haoeasy-ai.eu/ and https://paris2026.gosim.org/zh/speakers/hao-li/
        image: haoLi,
        framing: 'object-top scale-125 origin-top',
        linkedIn: 'https://www.linkedin.com/in/hao-li-phd/',
        en: {
          name: 'Hao Li',
          affiliation: 'HAOEASY AI SAS',
          bio: 'Hao is the founder and CEO of HAOEASY AI SAS, where he develops multi-agent systems for businesses. He supports GOSIM’s operations in Europe. He has helped organize multiple editions of GOSIM Paris and invited European experts to GOSIM Shenzhen.',
        },
        zh: {
          name: '李浩',
          affiliation: 'HAOEASY AI SAS',
          bio: '李浩博士是 HAOEASY AI SAS 创始人兼 CEO，专注于为企业开发多智能体系统。他协助 GOSIM 在欧洲的运营工作，曾多次参与筹办 GOSIM 巴黎大会，并邀请欧洲专家参加 GOSIM 深圳大会。',
        },
      },
    ],
  },
  {
    id: 'ambassadors',
    title: { en: 'Ambassadors', zh: '社区大使' },
    members: [
      {
        // GOSIM AI Paris 2025 portrait.
        image: alexyKhrabrov,
        linkedIn: 'https://www.linkedin.com/in/chiefscientist/',
        en: {
          name: 'Alexy Khrabrov',
          affiliation: 'LakeSail',
          bio: 'Alexy leads ecosystem development at LakeSail and co-founded the AI Alliance. He started the Bay Area AI and AI Agent SF meetups and has organized the By the Bay open-source conferences since 2013.',
        },
        zh: {
          name: 'Alexy Khrabrov',
          affiliation: 'LakeSail',
          bio: 'Alexy Khrabrov 是 LakeSail 生态负责人、AI Alliance 联合创始人。他创办了 Bay Area AI 和 AI Agent SF 技术聚会，并自 2013 年起组织 By the Bay 系列开源技术大会。',
        },
      },
      {
        image: karolStryja,
        framing: 'scale-125 origin-top',
        linkedIn: 'https://www.linkedin.com/in/karolstryja/',
        en: {
          name: 'Karol Stryja',
          affiliation: '99 Faces of AI',
          bio: 'Karol hosts the Polish podcast 99 Faces of AI, where he interviews people building and using AI. At GOSIM Hangzhou, he shared how the Bielik.AI community built an open language model for Polish speakers.',
        },
        zh: {
          name: 'Karol Stryja',
          affiliation: '99 Faces of AI',
          bio: 'Karol Stryja 是波兰语播客《99 Faces of AI》的主持人，采访 AI 开发者和使用者。在 GOSIM 杭州大会上，他分享了 Bielik.AI 社区如何携手开发面向波兰语用户的开放语言模型。',
        },
      },
    ],
  },
];
