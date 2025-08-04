import { usePopupBanner } from '../../hooks/usePopupBanner'
import PopupBanner from './PopupBanner'

const PopupBannerDemo = () => {
  const {
    isOpen,
    config,
    hideBanner,
    showHealthCheckBanner,
    showAppointmentBanner,
    showEmergencyBanner,
    showCoronaTestBanner,
    resetBanner
  } = usePopupBanner()

  const handleButtonClick = () => {
    console.log('배너 버튼 클릭:', config.title)
    // 실제 액션 수행 (페이지 이동, 예약 페이지 열기 등)
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          팝업 배너 데모
        </h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">배너 테스트</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <button
              onClick={showHealthCheckBanner}
              className="bg-teal-500 text-white py-3 px-6 rounded-lg hover:bg-teal-600 transition-colors"
            >
              건강검진 배너
            </button>
            
            <button
              onClick={showAppointmentBanner}
              className="bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors"
            >
              예약 시스템 배너
            </button>
            
            <button
              onClick={showEmergencyBanner}
              className="bg-red-500 text-white py-3 px-6 rounded-lg hover:bg-red-600 transition-colors"
            >
              응급실 안내 배너
            </button>
            
            <button
              onClick={showCoronaTestBanner}
              className="bg-purple-500 text-white py-3 px-6 rounded-lg hover:bg-purple-600 transition-colors"
            >
              코로나 검사 배너
            </button>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={resetBanner}
              className="bg-gray-500 text-white py-2 px-4 rounded hover:bg-gray-600 transition-colors"
            >
              배너 초기화
            </button>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">배너 기능</h2>
          <ul className="space-y-2 text-gray-600">
            <li>✅ 자동 팝업 (페이지 로드 후 설정 시간 후 표시)</li>
            <li>✅ 한 번만 표시 (localStorage 활용)</li>
            <li>✅ 부드러운 애니메이션 (Framer Motion)</li>
            <li>✅ 반응형 디자인</li>
            <li>✅ 커스터마이징 가능한 내용</li>
            <li>✅ 다양한 배너 타입 지원</li>
            <li>✅ 접근성 고려 (키보드 ESC로 닫기)</li>
            <li>✅ 클릭 외부 영역으로 닫기</li>
          </ul>
        </div>
      </div>
      
      {/* 팝업 배너 */}
      <PopupBanner
        isOpen={isOpen}
        onClose={hideBanner}
        title={config.title}
        content={config.content}
        buttonText={config.buttonText}
        image={config.image}
        onButtonClick={handleButtonClick}
        autoShow={false} // 데모에서는 수동으로 제어
      />
    </div>
  )
}

export default PopupBannerDemo 