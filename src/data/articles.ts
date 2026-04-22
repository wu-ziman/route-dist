export interface Article {
  id: number;
  title: string;
  date: string;
  author: string;
  summary?: string;
  contentSections: {
    title: string;
    text: string;
    code?: string;
  }[];
  tags: string[];
}

export function getArticles() {
  return [
    {
      id: 1,
      title: "关于莎头组合",
      date: "2026-04-02",
      author: "www",
      summary: "莎头组合指国乒王楚钦与孙颖莎，是当下最具人气的混双搭档。",
      contentSections: [{ title: "介绍", text: "王楚钦 × 孙颖莎" }],
      tags: ["莎头"]
    },
    {
      id: 2,
      title: "为什么大家都喜欢莎头",
      date: "2026-04-03",
      author: "www",
      summary: "并肩成长，彼此信任，热血又温柔。",
      contentSections: [{ title: "喜欢的理由", text: "默契与真诚" }],
      tags: ["莎头"]
    }
  ];
}