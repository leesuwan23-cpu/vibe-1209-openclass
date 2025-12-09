// 정보보안 관련 속담과 격언 목록
const securityQuotes = [
    "비밀번호는 칫솔과 같다. 남과 공유하지 말고 3개월마다 바꿔라",
    "백업 없는 데이터는 곧 잃어버린 데이터다",
    "보안은 한 번의 실수로 무너진다",
    "의심스러운 이메일은 삭제하라",
    "강한 비밀번호는 당신의 첫 번째 방어선이다",
    "업데이트를 미루지 마라. 보안 패치는 시간이 지날수록 중요해진다",
    "공용 Wi-Fi에서 중요한 작업을 하지 마라",
    "2단계 인증은 선택이 아닌 필수다",
    "소프트웨어를 신뢰하되, 항상 검증하라",
    "보안은 기술이 아닌 습관이다",
    "한 번 공유된 정보는 영원히 공유된 것이다",
    "피싱 이메일은 낚시와 같다. 미끼를 물지 마라",
    "개인정보는 금과 같다. 함부로 내어주지 마라",
    "보안 감사는 정기적으로 실시하라",
    "암호화는 현대의 자물쇠다",
    "사회공학 공격에 주의하라. 기술보다 사람이 약하다",
    "로그를 확인하지 않으면 공격을 발견할 수 없다",
    "최소 권한 원칙을 따르라. 필요한 만큼만 권한을 부여하라",
    "보안은 비용이 아니라 투자다",
    "사이버 보안은 마라톤이지 스프린트가 아니다",
    "의심이 들면 확인하라. 확인이 안 되면 차단하라",
    "백업은 하나가 아니라 여러 개가 있어야 한다",
    "보안 정책은 작성하는 것이 아니라 실행하는 것이다",
    "공개된 정보도 조합하면 위험해진다",
    "보안 인식은 모든 직원의 책임이다",
    "과거의 공격 패턴을 배우면 미래를 방어할 수 있다",
    "보안은 완벽할 수 없지만, 지속적으로 개선할 수 있다",
    "신뢰하되 검증하라. 특히 외부에서 온 것은 더욱 그렇다",
    "보안 사고는 '만약'이 아니라 '언제'의 문제다",
    "작은 보안 습관이 큰 피해를 막는다"
];

// 랜덤 명언 선택 함수
function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * securityQuotes.length);
    return securityQuotes[randomIndex];
}

// 명언 표시 함수
function displayQuote() {
    const quoteText = document.getElementById('quoteText');
    const quoteCard = document.getElementById('quoteCard');
    
    // 페이드 아웃 효과
    quoteCard.style.opacity = '0';
    quoteCard.style.transform = 'translateY(10px)';
    
    setTimeout(() => {
        const newQuote = getRandomQuote();
        quoteText.textContent = newQuote;
        
        // 페이드 인 효과
        quoteCard.style.opacity = '1';
        quoteCard.style.transform = 'translateY(0)';
    }, 300);
}

// 이벤트 리스너 설정
document.addEventListener('DOMContentLoaded', function() {
    // 페이지 로드 시 초기 명언 표시
    displayQuote();
    
    // 버튼 클릭 이벤트
    const generateBtn = document.getElementById('generateBtn');
    generateBtn.addEventListener('click', displayQuote);
});

