// 보여주기용 더미 데이터 — 나중에 실제 내용(또는 MongoDB)으로 교체
export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "홍길동",
  bio: "일상과 작업을 기록하는 크리에이터",
  imageUrl: "/avatar.svg",
};

export const links: LinkItem[] = [
  { id: "1", title: "Instagram", url: "https://instagram.com/" },
  { id: "2", title: "블로그", url: "https://blog.naver.com/" },
  { id: "3", title: "GitHub", url: "https://github.com/" },
];
