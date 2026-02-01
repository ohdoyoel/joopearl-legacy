/**
 * YouTube Data API v3를 사용하여 주펄 채널의 영상 정보를 가져오는 스크립트
 * 
 * 사용법:
 * 1. .env 파일에 YOUTUBE_API_KEY를 설정
 * 2. node scripts/fetch-youtube.js 실행
 * 
 * API 키 발급: https://console.cloud.google.com/apis/credentials
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 설정
const CHANNEL_ID = 'UCFsyeRb-ShbdPQ2azhd6-fg'; // 주펄 채널 ID
const API_KEY = process.env.YOUTUBE_API_KEY;
const OUTPUT_PATH = path.join(__dirname, '../src/data/youtube.json');

// 재생목록 ID와 카테고리 매핑 (필요시 수정)
const PLAYLIST_CATEGORIES = {
  // 실제 재생목록 ID를 여기에 추가
  // 'PLxxxxxxx': { title: '하이라이트', category: 'highlight' },
  // 'PLyyyyyyy': { title: '다시보기', category: 'fullstream' },
};

async function fetchChannelVideos() {
  if (!API_KEY) {
    console.error('Error: YOUTUBE_API_KEY 환경 변수가 설정되지 않았습니다.');
    console.log('');
    console.log('사용 방법:');
    console.log('  1. Google Cloud Console에서 YouTube Data API v3 활성화');
    console.log('  2. API 키 발급');
    console.log('  3. YOUTUBE_API_KEY=your_api_key node scripts/fetch-youtube.js');
    process.exit(1);
  }

  try {
    console.log('채널 정보 가져오는 중...');
    
    // 채널의 업로드 재생목록 ID 가져오기
    const channelUrl = `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${CHANNEL_ID}&key=${API_KEY}`;
    const channelResponse = await fetch(channelUrl);
    const channelData = await channelResponse.json();
    
    if (!channelData.items || channelData.items.length === 0) {
      throw new Error('채널을 찾을 수 없습니다.');
    }
    
    const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads;
    console.log(`업로드 재생목록 ID: ${uploadsPlaylistId}`);
    
    // 영상 목록 가져오기
    const videos = [];
    let nextPageToken = '';
    
    do {
      const videosUrl = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=50&pageToken=${nextPageToken}&key=${API_KEY}`;
      const videosResponse = await fetch(videosUrl);
      const videosData = await videosResponse.json();
      
      if (videosData.items) {
        for (const item of videosData.items) {
          const video = {
            id: item.snippet.resourceId.videoId,
            title: item.snippet.title,
            thumbnailUrl: item.snippet.thumbnails?.maxres?.url || 
                         item.snippet.thumbnails?.high?.url ||
                         item.snippet.thumbnails?.medium?.url ||
                         '',
            publishedAt: item.snippet.publishedAt.split('T')[0],
            category: categorizeVideo(item.snippet.title)
          };
          videos.push(video);
        }
      }
      
      nextPageToken = videosData.nextPageToken || '';
      console.log(`${videos.length}개 영상 수집됨...`);
      
    } while (nextPageToken);
    
    // JSON 파일로 저장
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(videos, null, 2));
    console.log(`\n완료! ${videos.length}개 영상이 ${OUTPUT_PATH}에 저장되었습니다.`);
    
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

// 영상 제목으로 카테고리 분류 (키워드 기반)
function categorizeVideo(title) {
  const lowerTitle = title.toLowerCase();
  
  // 하이라이트 키워드
  const highlightKeywords = ['하이라이트', 'highlight', '명장면', '레전드', '모음'];
  if (highlightKeywords.some(keyword => lowerTitle.includes(keyword))) {
    return 'highlight';
  }
  
  // 풀방송 키워드
  const fullstreamKeywords = ['다시보기', '풀방', '전체', 'full', 'vod'];
  if (fullstreamKeywords.some(keyword => lowerTitle.includes(keyword))) {
    return 'fullstream';
  }
  
  return 'other';
}

fetchChannelVideos();
