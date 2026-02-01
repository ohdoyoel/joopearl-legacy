// 명언 타입
export interface Quote {
  id: string;
  text: string;
  source: string;
  date?: string;
}

// 짤 타입 (태그 제거, 원본 URL 추가)
export interface Meme {
  id: string;
  imageUrl: string;
  caption?: string;
  originalUrl?: string; // 원본 URL
}

// 라디오 사연 타입
export interface RadioStory {
  id: string;
  title: string;
  youtubeUrl: string;
  thumbnailUrl?: string;
  category?: string;
}

// 사건 타임라인 타입
export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  sources: string[];
}

// 유튜브 비디오 타입
export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnailUrl: string;
  publishedAt: string;
  playlistId?: string;
  playlistTitle?: string;
  category: 'highlight' | 'fullstream' | 'other';
}

// 작품 타입
export interface Work {
  id: string;
  title: string;
  year: number;
  endYear?: number;
  description?: string;
  platform?: string;
  imageUrl?: string;
  link?: string;
}

// 링크 타입
export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon?: string;
  description?: string;
}

// 유튜브 영상 ID 추출 헬퍼
export const getYoutubeVideoId = (url: string): string | null => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

// 유튜브 썸네일 URL 생성
export const getYoutubeThumbnail = (url: string): string => {
  const videoId = getYoutubeVideoId(url);
  return videoId 
    ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
    : '/placeholder.jpg';
};
