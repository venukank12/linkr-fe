export type Link = {
  id: number;
  code: string;
  originalUrl: string;
  alias?: string;
  shortUrl: string;
  aliasUrl?: string;
  clickCount: number;
  uniqueVisitorCount: number;
  createdAt: string;
  updatedAt: string;
};

export type LinkListResponse = {
  items: Link[];
  nextCursor?: string;
  hasMore: boolean;
};

export type AnalyticsOverview = {
  totalLinks: number;
  totalClicks: number;
  totalVisitors: number;
  totalReferrers: number;
};

export type DailyClickStat = {
  date: string;
  count: number;
};

export type LinkStats = {
  totalClicks: number;
  uniqueVisitors: number;
  clicksByDay: DailyClickStat[];
};

export type ApiError = {
  error: {
    code: string;
    message: string;
  };
};

export type LoginResponse = {
  token: string;
  email: string;
};
