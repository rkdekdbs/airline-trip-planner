document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('flight-form');
    const submitButton = document.getElementById('submitButton');

    form.addEventListener('submit', function(event) {
        event.preventDefault();  // 폼 제출 시 페이지 리로드 방지

        const departure = document.getElementById('departure').value;
        const destination = document.getElementById('destination').value;
        const date = document.getElementById('date').value;

        if (departure && destination && date) {
            alert(`항공권 예약이 완료되었습니다!\n출발지: ${departure}\n도착지: ${destination}\n출발 날짜: ${date}`);
        } else {
            alert('모든 정보를 입력해주세요!');
        }
    });

    submitButton.addEventListener('click', function() {
        alert("예약 버튼이 클릭되었습니다!");
    });
});
