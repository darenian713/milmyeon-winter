# 밀면 불기 전에! 겨울 맞춤법 한 그릇

2026 부산교육한마당 부스용 겨울버전입니다. 원본 「밀면 불기 전에! 맞춤법 한 그릇」을 바탕으로 개요서에 따라 고쳤어요.

## 올리는 방법
폴더 안의 파일을 그대로 Netlify(또는 GitHub Pages)에 올리면 됩니다. `index.html` 하나로 돌아가고, 한 번 접속하면 인터넷이 끊겨도 실행돼요.

## 바꾸기 쉬운 곳 (`index.html` 맨 위 "선생님용 설정 구역")
- `levels`: 단계 메뉴 이름과 문제 수 (지금 3단계 × 5문제)
- `difficulties`: 맵기별 시간, 오답 감점, 단계별 문제 칸
- `wrongDelay`: 오답 뒤 자동으로 넘어가는 시간 (3000 = 3초, 0이면 버튼만)
- `resultIdleReset`: 결과 화면에서 처음 화면으로 돌아가는 시간 (30000 = 30초)
- `endingAutoNext`: 엔딩(박수) 화면에서 결과로 넘어가는 시간

## 그림 바꾸기
`images` 폴더의 그림을 같은 이름으로 덮어쓰면 됩니다.
boy·girl·otter·buckang(알바생 4종, 앞치마), judge(상어 심판), grandma·uncle·kid·gull(손님), boss(사장님)

파일을 고친 뒤 다시 올릴 때는 `sw.js`의 `CACHE` 이름 숫자를 하나 올려 주세요. (winter-v1 → winter-v2)
