// 보여주기용 더미 데이터 — 나중에 실제 내용(또는 MongoDB)으로 교체
export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  emoji: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "bmc log",
  bio: "AI BABY",
  imageUrl: "/profile.jpg",
};

export const links: LinkItem[] = [
  { id: "1", emoji: "📸", title: "Instagram", url: "https://www.instagram.com/bmclog_official/" },
  { id: "2", emoji: "✍️", title: "블로그", url: "https://blog.naver.com/bmclog_official" },
  { id: "3", emoji: "✉️", title: "이메일", url: "mailto:bmclog0823@gmail.com" },
];
