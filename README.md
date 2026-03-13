# New Tab Changer

새 탭을 열면 원하는 페이지로 자동 이동하는 Chrome/Edge 확장 프로그램입니다.

## 설치 방법

### Chrome
1. `chrome://extensions` 접속
2. 우측 상단 **개발자 모드** 활성화
3. **압축해제된 확장 프로그램을 로드합니다** 클릭
4. `newtabchanger` 폴더 선택

### Edge
1. `edge://extensions` 접속
2. 좌측 하단 **개발자 모드** 활성화
3. **압축 풀린 항목 로드** 클릭
4. `newtabchanger` 폴더 선택

## 사용 방법

### URL 설정
1. 확장 프로그램 목록에서 **세부정보** 클릭
2. **확장 프로그램 옵션** 클릭
3. 이동할 URL 입력 후 **저장** 클릭

> `google.com`처럼 입력해도 자동으로 `https://`가 붙습니다.

### 동작
- 새 탭(`Ctrl+T`)을 열면 설정한 URL로 자동 이동합니다.
- 기본값은 `https://www.google.com`입니다.

## 패키징

```bash
bash package.sh
```

`newtabchanger-v{version}.zip` 파일이 생성됩니다.
