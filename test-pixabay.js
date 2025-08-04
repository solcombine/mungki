// Pixabay API 테스트 스크립트
const API_KEY = '50901604-62e695d4e2106cc59c64a258b';
const BASE_URL = 'https://pixabay.com/api/';

async function searchPixabayImages(query, category = 'all') {
  try {
    const url = `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(query)}&image_type=photo&category=${category}&min_width=800&per_page=6&safesearch=true`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.hits && data.hits.length > 0) {
      console.log(`\n🎯 "${query}" 검색 결과 (${data.totalHits}개 이미지 중 ${data.hits.length}개):\n`);
      
      data.hits.forEach((image, index) => {
        console.log(`${index + 1}. ${image.tags}`);
        console.log(`   📸 이미지: ${image.webformatURL}`);
        console.log(`   🔗 고해상도: ${image.largeImageURL}`);
        console.log(`   📏 크기: ${image.imageWidth}x${image.imageHeight}`);
        console.log(`   👤 작가: ${image.user}`);
        console.log(`   ❤️  좋아요: ${image.likes}`);
        console.log('');
      });
      
      return data.hits;
    } else {
      console.log(`❌ "${query}" 검색 결과가 없습니다.`);
      return [];
    }
  } catch (error) {
    console.error('❌ Pixabay API 오류:', error.message);
    return [];
  }
}

// 피부과 관련 이미지 검색 테스트
async function testPixabayForDermatology() {
  console.log('🏥 뭉키 단아로 피부과 - Pixabay 이미지 검색 테스트\n');
  
  const searchTerms = [
    'dermatology',
    'skincare',
    'facial treatment',
    'skin care clinic',
    'medical spa',
    'beauty treatment'
  ];
  
  for (const term of searchTerms) {
    await searchPixabayImages(term, 'health');
    await new Promise(resolve => setTimeout(resolve, 1000)); // API 호출 간격
  }
}

// Node.js 환경에서 fetch 사용을 위한 polyfill
if (typeof fetch === 'undefined') {
  global.fetch = require('node-fetch');
}

// 테스트 실행
testPixabayForDermatology(); 