<div align="center">

# HeoBrain 상영관

**VR, 무선 뇌파, AI 신약으로 행동 중독과 약물 중독을 다루는 연구 플랫폼 구상을 영상과 가상 연구실로 보여 주는 콘셉트 상영관**

[**▶ 상영관 열기**](https://heotaewoong.github.io/heobrain-choice-film-20261201/) &nbsp;|&nbsp; [3D 기업 소개 66초](https://heotaewoong.github.io/heobrain-choice-film-20261201/company.html) &nbsp;|&nbsp; [가상 연구실](https://heotaewoong.github.io/heobrain-choice-film-20261201/simulator/)

<a href="https://heotaewoong.github.io/heobrain-choice-film-20261201/company.html"><img src="posters/3d-company-66s.jpg" width="760" alt="HeoBrain 3D 기업 소개 필름 썸네일: 중독은 의지가 아니라 뇌의 문제"></a>

</div>

## 한눈에 보기

| 항목 | 내용 |
|---|---|
| 무엇 | 1인 기업 HeoBrain의 중독 치료 연구 플랫폼 구상을 소개하는 영상 4편과 웹 시뮬레이터 |
| 다루는 것 | 무선 EEG + VR 일체형 헤드셋, 고위험 자극 VR 시뮬레이터, 뇌파로 검증하는 AI 신약 파이프라인, 온라인 플랫폼과 오프라인 센터 |
| 형태 | GitHub Pages 정적 사이트. 빌드 없이 HTML, CSS, JS와 MP4만으로 돌아가요 |
| 상태 | 콘셉트 단계. 제품, 시설, 임상 결과는 아직 없어요 (아래 [알아 둘 점](#알아-둘-점)) |

## 상영작

| 포스터 | 작품 | 길이 | 한 줄 소개 |
|:---:|---|:---:|---|
| <img src="posters/3d-company-66s.jpg" width="220" alt=""> | **[읽고, 훈련하고, 치료합니다](https://heotaewoong.github.io/heobrain-choice-film-20261201/company.html)**<br>3D 기업 소개 필름 | 66초 | 뇌, 헤드셋, 분자를 3D 모션그래픽으로 보여 주고 Veo 실사 컷 4개를 더한 기업 소개판. 한국어 자막 포함 |
| <img src="posters/institute-68s.jpg" width="220" alt=""> | **[중독 치료 연구 플랫폼](https://heotaewoong.github.io/heobrain-choice-film-20261201/)**<br>상영관 대표작 | 68초 | 가상 장면 속 선택과 무선 뇌파를 같은 시간축에서 보는 연구 설계를 소개 |
| <img src="posters/choice-60s.jpg" width="220" alt=""> | **[다시 선택하는 순간](https://heotaewoong.github.io/heobrain-choice-film-20261201/60s.html)**<br>연구 콘셉트 필름 | 60초 | 휴대폰에 손을 뻗는 순간, 가상현실에서 거절과 도움 요청을 연습하는 이야기 |
| <img src="posters/choice-78s.jpg" width="220" alt=""> | **[다시 선택하는 순간](https://heotaewoong.github.io/heobrain-choice-film-20261201/previous.html)**<br>첫 판 | 78초 | 같은 이야기의 긴 버전 |

## 가상 연구실

[`simulator/`](simulator/)는 Babylon.js로 만든 웹 시뮬레이터예요. 가상 알림이 뜨면 거절이나 도움 요청을 고르고, 고른 순간이 합성 뇌파 위 어디에 찍히는지 바로 볼 수 있어요. 뇌파는 연출용 합성 신호예요.

## 3D 기업 소개 필름은 이렇게 만들었어요

| 단계 | 쓴 도구 | 한 일 |
|---|---|---|
| 3D 에셋 | Python(numpy, scikit-image), Blender `bpy`, RDKit | 부호 거리 함수로 만든 뇌(점 17만 개), 부품 61개짜리 헤드셋 콘셉트 모델, 날트렉손 분자 3D 구조 |
| 장면과 렌더 | Three.js, Playwright | 장면 7개를 헤드리스 Chrome에서 프레임 단위로 그려 1920×1080, 30fps로 인코딩 |
| 실사 컷 | Google Flow (Veo 3.1 Quality) | VR 훈련실, 집, 연구실, 센터 로비 컷을 만들고 본편과 같은 디자인의 화면 글자를 올림 |
| 내레이션 | Google AI Studio 음성 생성 | 한 번에 녹음한 뒤 무음 구간에서만 잘라 문장 단위로 배치. 음성 인식으로 원고와 대조 |
| 음악과 효과음 | numpy, scipy | 직접 합성하고 내레이션 구간에서 자동으로 낮춤. 통합 음량 -16.4 LUFS |
| 검수 | ffmpeg, faster-whisper | 전체 디코딩, 프레임 수, 음량, 자르는 지점의 무음 여부, 장면 프레임 확인 |

## 폴더 구조

```text
.
├── index.html          상영관 홈 (대표작 + 다른 상영작)
├── company.html        3D 기업 소개 66초판
├── 60s.html            다시 선택하는 순간 60초판
├── previous.html       다시 선택하는 순간 78초판
├── films/              영상 MP4 4편
├── posters/            영상 포스터와 썸네일
├── captions/           자막 (WebVTT)
└── simulator/          가상 연구실 (Babylon.js, 라이선스 포함)
```

## 알아 둘 점

- 모든 영상은 **콘셉트 필름**이에요. 헤드셋, 시뮬레이터, 신약, 센터는 구상 단계이고 실제 제품이나 임상 결과가 아니에요.
- 화면 속 뇌파와 수치는 연출용 모의 신호예요.
- 3D 기업 소개 필름의 실사 컷에 나오는 인물과 장소는 AI(Veo)로 만든 장면이에요.
- 시뮬레이터에 포함된 Babylon.js의 라이선스와 고지는 [`simulator/licenses/`](simulator/licenses/)에 있어요.

## 만든 사람

**허태웅** · HeoBrain 대표, AI 엔지니어 · [GitHub](https://github.com/heotaewoong) · [HeoBrain](https://heobrain.kr)
