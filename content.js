/*
  이 파일이 페이지에 나오는 글자 전부입니다.
  따옴표(" ") 안의 글자만 고치고 저장하면 화면에 그대로 반영됩니다.

  - 줄 끝의 쉼표(,)와 따옴표, 괄호는 지우지 마세요.
  - 글 안에 큰따옴표를 쓰고 싶으면 \" 로 적습니다.
  - 목록은 한 줄을 복사해서 붙이면 항목이 늘고, 지우면 줄어듭니다.
  - 제목(title)과 소개 글(lead)은 [ "첫 줄", "둘째 줄" ] 처럼 대괄호로 묶으면 줄이 나뉩니다.
    대괄호 없이 "첫 줄", "둘째 줄" 로 쓰면 화면이 비어 버립니다.
*/
window.CONTENT = {

  // 01 첫 화면
  hero: {
    eyebrow: "Kim Jae Won / IT Developer",
    title: ["끊임없이,", "발전중인", "개발자입니다."],
    lead: ["개발자 김재원입니다. 새로운 기술을 공부하고,", "내것으로 만들기 위한 노력을 합니다."],
    // number는 숫자만 적습니다. 화면에서 0부터 올라갑니다.
    stats: [
      { number: 21, label: "개발한 서비스" },
      { number: 14, label: "개인 프로젝트" },
      { number: 7, label: "팀 프로젝트" },
    ],
  },

  // 02 프로필
  profile: {
    eyebrow: "02 / Profile",
    title: ["김재원"],
    sub: "Kim Jae Won",
    // note는 옆에 작게 붙는 글자입니다. 없으면 "" 로 둡니다.
    // url을 적으면 그 글자를 누를 때 해당 주소로 갑니다.
    facts: [
      { label: "이름", value: "김재원", note: "" },
      { label: "생년", value: "1998년생", note: "" },
      { label: "최종학력", value: "나사렛대학교", note: "IT융합학부 · 2017.03 ~ 2023.01" },
      { label: "병역", value: "육군 만기 전역", note: "2018.04 ~ 2019.12" },
      { label: "거주지", value: "충남 천안, 경기도 용인", note: "" },
      { label: "희망 분야", value: "SW 개발, 스마트팩토리", note: "" },
      { label: "이메일", value: "cyc05037@naver.com", note: "", url: "mailto:cyc05037@naver.com" },
      { label: "GitHub", value: "github.com/easycd", note: "", url: "https://github.com/easycd" },
    ],
  },

  // 03 교육 수강
  training: {
    eyebrow: "03 / Training",
    title: ["교육 수강"],
    courses: [
      {
        period: "2023.01 ~ 2024.01",
        name: "어소트락 아카데미",
        subjects: [
          "C / C++ / 자료구조 / STL / 알고리즘",
          "Win32API 2D 게임 프로그래밍",
          "DirectX 11 2D 게임 프로그래밍",
          "DirectX 11 3D 게임 프로그래밍 / 고급 렌더링",
        ],
      },
      {
        period: "2026.07 ~ 2026.12",
        name: "현대오토에버 모빌리티SW스쿨",
        subjects: [
          "스마트팩토리 생산관리(MES), 품질관리",
          "CPS / PHM",
          "Python 프로그래밍 · 데이터 분석",
          "C# 프로그래밍",
          "머신비전 시스템 구현",
          "JAVA 프로그래밍",
          "SQL 프로그래밍",
          "Vue · React 프로그래밍",
          "도커 · 쿠버네티스",
          "SFaaS · SCADA",
          "Unreal",
          "디지털 트윈 및 시뮬레이터",
        ],
      },
    ],
  },

  // 챕터 사이에 크게 흘러가는 글자
  marquee: ["AI 자동매매", "AI 코딩 에이전트", "실시간 웹", "홈 서버", "스마트팩토리", "DirectX"],

  // 04 개발 원칙
  principles: {
    eyebrow: "04 / How I work",
    title: ["개발할 때", "지키는", "여섯 가지"],
    lead: "프로젝트를 하면서 굳어진 습관입니다.",
    rules: [
      { title: "적극적인 AI 활용", text: "반복되는 작업과 초안은 AI에게 맡기고, 저는 구조를 잡고 결과를 확인하는 데 시간을 씁니다. AI가 쓴 코드도 직접 읽고 이해한 뒤에 넣습니다." },
      { title: "활발한 소통", text: "막히면 혼자 오래 붙잡고 있지 않고 바로 물어봅니다. 진행 상황과 문제는 숨기지 않고 먼저 알립니다." },
      { title: "제대로 된 설계", text: "코드를 치기 전에 화면과 데이터가 어떻게 오가는지부터 그려 봅니다. 처음에 구조를 잡아 두면 나중에 고칠 일이 줄어듭니다." },
      { title: "끊임없는 검증과 개선", text: "돌아간다고 끝내지 않습니다. 테스트를 돌려 보고 직접 써 보면서 불편한 곳을 찾아 고칩니다." },
      { title: "사용자 중심 사고", text: "만드는 사람이 편한 쪽보다 쓰는 사람이 편한 쪽을 고릅니다. 처음 쓰는 사람도 설명 없이 쓸 수 있는지 봅니다." },
      { title: "기간 내에 개발", text: "일정을 먼저 나누고 중요한 기능부터 만듭니다. 정해진 날짜에 돌아가는 결과물을 내놓는 것을 우선합니다." },
    ],
  },

  // 05 프로젝트
  projects: {
    eyebrow: "05 / Selected work",
    title: ["Projects"],
    whyLabel: "만든 이유",
    whatLabel: "만든 것",
    // live: true 면 초록 불, false 면 개발 중 표시입니다.
    // links가 비어 있으면( [] ) note 글자가 대신 나옵니다.
    cards: [
      {
        status: "Live · 2026.10", live: true,
        name: "실시간 온라인 오목",
        why: "친구들이랑 설치 없이 브라우저에서 오목을 두고 싶었습니다. 1대1도 하고 2대2도 하고요.",
        what: "렌주룰 금수(삼삼, 사사, 장목)를 판정합니다. 2대2 팀전, 관전, 채팅, 무승부와 재대국 신청, 전적 랭킹이 있고, 연결이 끊겨도 20초 안에 돌아오면 이어서 둘 수 있습니다.",
        tags: ["React", "TypeScript", "Node.js", "Socket.IO", "Docker"],
        links: [
          { text: "플레이", url: "https://wodnjs.com/omok/" },
          { text: "저장소", url: "https://github.com/easycd/Concave_Game" },
        ],
        note: "",
      },
      {
        status: "Live · 2026.10", live: true,
        name: "8인 온라인 할리갈리",
        why: "할리갈리는 누가 종을 먼저 쳤느냐로 승부가 갈립니다. 그걸 공정하게 가리는 게 제일 어려웠습니다.",
        what: "카드와 종 판정은 전부 서버에서 합니다. 2명부터 8명까지 한 방에서 할 수 있고, 잘못 치면 벌칙을 받습니다. 혼자 시험해 볼 수 있는 봇이 있고, 연결이 끊겨도 30초 동안은 자리를 지켜 줍니다.",
        tags: ["JavaScript", "Node.js", "SSE", "Liquid Glass UI"],
        links: [
          { text: "플레이", url: "https://wodnjs.com/haligali/" },
          { text: "저장소", url: "https://github.com/easycd/Halli_Galli" },
        ],
        note: "",
      },
      {
        status: "개발 중 · 2026.10", live: false,
        name: "나스닥 AI 자동매매",
        why: "AI한테 매매를 통째로 맡기는 건 위험하다고 생각했습니다. 그래서 살지 말지는 규칙이 정하고, AI는 말리는 역할만 합니다.",
        what: "1분봉마다 전략 4개가 신호를 냅니다. 그 신호를 뉴스, VIX, Claude의 판단으로 한 번 더 걸러서 주문합니다. 손절 주문은 진입과 동시에 걸리고, 프로세스 9개가 일을 나눠 맡습니다.",
        tags: ["C++23", "Python", "Svelte", "gRPC", "Claude"],
        links: [],
        note: "아직 공개하지 않았습니다",
      },
      {
        status: "공모전 · 2026.11", live: false,
        name: "다음에 가게",
        why: "운전하다가 괜찮아 보이는 가게를 지나쳐도 적어 둘 방법이 없습니다. 말 한마디로 저장하고, 다음에 그 근처를 지날 때 차가 알려 주면 좋겠다고 생각했습니다.",
        what: "\"방금 지난 카페 저장해줘\"라고 말하면 버튼을 누른 순간의 위치와 진행 방향으로 지나친 가게를 찾아 되묻고 저장합니다. 현대자동차그룹 차량용 앱 공모전에 Pleos Connect SDK로 만들어 냈습니다.",
        tags: ["Kotlin", "Android", "Pleos Connect SDK"],
        links: [
          { text: "저장소", url: "https://github.com/easycd/Hyundai_Pleos_App_Competition" },
        ],
        note: "",
      },
      {
        status: "완료 · 2026.09", live: false,
        name: "헤드램프 불량 분류",
        why: "헤드램프 반사판 불량을 사람이 눈으로 가려내는 일을 사진 한 장으로 대신할 수 있는지 확인해 보고 싶었습니다.",
        what: "사진을 정상, 미증착, 찍힘, 오염 네 가지로 분류합니다. EfficientNetV2-S와 ResNet18 두 모델을 학습시켜 비교했고, Streamlit으로 검사 화면을 만들었습니다. 새로 찍은 사진에서 틀린 사례도 기록해 두었습니다.",
        tags: ["Python", "PyTorch", "EfficientNetV2", "ResNet18", "Streamlit"],
        links: [
          { text: "저장소", url: "https://github.com/easycd/Headlamp-defect-classification" },
        ],
        note: "",
      },
      {
        status: "완료 · 2024.01", live: false,
        name: "Space Simulator",
        why: "게임 엔진을 가져다 쓰지 않고, 3D 모델이 화면에 나오기까지의 과정을 처음부터 직접 만들어 보고 싶었습니다.",
        what: "C++와 DirectX 11로 만든 태양계 3D 데모와 자체 엔진입니다. FBX 모델을 엔진 리소스로 바꾸고, 씬에 배치하고, 카메라와 재질을 거쳐 그리는 흐름을 전부 구현했습니다. 행성 자전과 우주선 조작이 됩니다.",
        tags: ["C++", "DirectX 11", "HLSL", "FBX"],
        links: [
          { text: "저장소", url: "https://github.com/easycd/Space_Simulator" },
        ],
        note: "",
      },
    ],

    // 아래는 전체 프로젝트 목록입니다. 한 줄이 프로젝트 하나입니다.
    // group은 위 groups 중 하나와 글자가 똑같아야 분류 버튼에 걸립니다.
    // url을 "" 로 두면 "비공개"로 표시됩니다.
    allTitle: "전체 프로젝트",
    allLead: "GitHub에 올려 둔 프로젝트 전부입니다. 분류를 누르면 그 종류만 볼 수 있습니다.",
    allLabel: "전체",
    privateLabel: "비공개",
    groups: ["웹 · 온라인 게임", "AI · 데이터", "모바일 앱", "C++ · 그래픽스"],
    all: [
      { name: "소개 페이지", group: "웹 · 온라인 게임", when: "2026.12", desc: "지금 보고 계신 페이지입니다. 흰 점 애니메이션을 캔버스로 직접 그렸습니다.", tags: ["HTML", "Canvas", "JavaScript"], url: "https://github.com/easycd/Introduction" },
      { name: "wodnjs.com 홈페이지", group: "웹 · 온라인 게임", when: "2026.11", desc: "오목, 할리갈리를 한 계정으로 쓰는 통합 로그인과 관리자 화면이 있는 홈페이지입니다.", tags: ["React", "Node.js", "SQLite"], url: "" },
      { name: "8인 온라인 할리갈리", group: "웹 · 온라인 게임", when: "2026.10", desc: "2명부터 8명까지 한 방에서 하는 할리갈리입니다. 종 판정은 서버가 합니다.", tags: ["JavaScript", "Node.js", "SSE"], url: "https://github.com/easycd/Halli_Galli" },
      { name: "데바데2D", group: "웹 · 온라인 게임", when: "2026.10", desc: "1대4 추격전 규칙을 2D 브라우저 온라인 게임으로 옮긴 프로토타입입니다.", tags: ["JavaScript", "Node.js", "Canvas"], url: "https://github.com/easycd/Dead_by_Daylight_2D" },
      { name: "실시간 온라인 오목", group: "웹 · 온라인 게임", when: "2026.10", desc: "1대1과 2대2로 두는 오목입니다. 렌주룰 금수를 판정합니다.", tags: ["React", "TypeScript", "Socket.IO"], url: "https://github.com/easycd/Concave_Game" },

      { name: "나스닥 AI 자동매매", group: "AI · 데이터", when: "2026.10 ~", desc: "규칙이 낸 매매 신호를 뉴스, VIX, LLM 판단으로 한 번 더 걸러 주문합니다.", tags: ["C++23", "Python", "gRPC"], url: "" },
      { name: "비트코인 AI 자동매매", group: "AI · 데이터", when: "2026.10", desc: "비트코인을 AI 판단으로 자동 매매하는 프로그램입니다.", tags: ["Python"], url: "" },
      { name: "헤드램프 불량 분류", group: "AI · 데이터", when: "2026.09", desc: "헤드램프 반사판 사진을 정상, 미증착, 찍힘, 오염으로 분류합니다.", tags: ["PyTorch", "EfficientNetV2", "Streamlit"], url: "https://github.com/easycd/Headlamp-defect-classification" },
      { name: "마우스패드 손 이탈 분류", group: "AI · 데이터", when: "2026.09", desc: "손이 마우스패드를 벗어났는지 사진으로 판정합니다. MambaVision-T 모델을 썼습니다.", tags: ["PyTorch", "MambaVision"], url: "https://github.com/easycd/ImageClassification_MambaVision-T" },
      { name: "사출 성형 데이터 분석", group: "AI · 데이터", when: "2026.09", desc: "사출 공정 CSV를 불러와 데이터를 점검하고 그래프로 본 뒤 불량 여부를 예측합니다.", tags: ["Python", "scikit-learn", "Tkinter"], url: "https://github.com/easycd/Injection-Molding_DataAnalysis" },
      { name: "식품 영양성분 조회", group: "AI · 데이터", when: "2026.09", desc: "식품 이름으로 칼로리와 영양성분을 찾아 CSV로 저장합니다.", tags: ["Python", "BeautifulSoup", "pandas"], url: "https://github.com/easycd/Food-Information-Search" },

      { name: "냠냠지도", group: "모바일 앱", when: "2026.11 ~", desc: "다녀온 맛집을 지역별로 저장하고 지도로 보고 카카오톡으로 공유하는 앱입니다.", tags: ["Kotlin", "Jetpack Compose", "Room"], url: "https://github.com/easycd/YumYumMap" },
      { name: "다음에 가게", group: "모바일 앱", when: "2026.10 ~ 11", desc: "운전 중 지나친 가게를 말로 저장하는 차량용 앱입니다. 현대자동차그룹 공모전 출품작입니다.", tags: ["Kotlin", "Pleos Connect SDK"], url: "https://github.com/easycd/Hyundai_Pleos_App_Competition" },
      { name: "CarDiary", group: "모바일 앱", when: "2026.09 ~ 11", desc: "자동차 관리 기록을 남기는 다이어리 앱입니다.", tags: ["Dart", "Flutter"], url: "" },
      { name: "PC방 좌석 현황 앱", group: "모바일 앱", when: "2022.09 ~ 12", desc: "PC방 60개 좌석의 사용 여부를 실시간으로 보여 주는 앱입니다. 대학교 졸업작품입니다.", tags: ["Java", "Android", "Firebase"], url: "https://github.com/easycd/PCroom-seat-monitor" },

      { name: "Space Simulator", group: "C++ · 그래픽스", when: "2023.12 ~ 2024.01", desc: "DirectX 11로 만든 태양계 3D 데모와 자체 게임 엔진입니다.", tags: ["C++", "DirectX 11", "HLSL"], url: "https://github.com/easycd/Space_Simulator" },
      { name: "Hollow Knight 2D 모작", group: "C++ · 그래픽스", when: "2023.07 ~ 10", desc: "플레이어 동작과 보스 두 마리의 패턴을 직접 만든 엔진 위에 구현했습니다.", tags: ["C++20", "Direct3D 11", "FMOD"], url: "https://github.com/easycd/HollowKnight_Direct2D" },
      { name: "메이플스토리 모작", group: "C++ · 그래픽스", when: "2023.03 ~ 04", desc: "Windows API만으로 캐릭터 조작, 스킬, 몬스터와 보스 전투를 구현한 2D 게임입니다.", tags: ["C++", "WinAPI", "GDI"], url: "https://github.com/easycd/WinAPI_MapleStory" },
    ],
  },

  // 06 기술 스택
  stack: {
    eyebrow: "06 / Tools in production",
    title: ["Stack"],
    lead: "옆에 적은 건 어디에 썼는지입니다.",
    groups: [
      { name: "Languages", items: [
        { name: "TypeScript", used: "오목" },
        { name: "Python", used: "NQT · FastAPI" },
        { name: "C++23", used: "매매 핵심" },
        { name: "JavaScript", used: "할리갈리" },
      ] },
      { name: "Frontend", items: [
        { name: "React 18", used: "오목 · 홈" },
        { name: "Svelte", used: "NQT 화면" },
        { name: "Vite", used: "빌드" },
        { name: "SSE · Socket.IO", used: "실시간" },
      ] },
      { name: "Backend", items: [
        { name: "FastAPI", used: "API" },
        { name: "Node.js", used: "홈 · 게임" },
        { name: "gRPC", used: "프로세스 간" },
        { name: "SQLite", used: "회원" },
      ] },
      { name: "Infra", items: [
        { name: "Linux 홈서버", used: "운영" },
        { name: "systemd", used: "서비스" },
        { name: "Cloudflare Tunnel", used: "공개" },
        { name: "AWS Lightsail", used: "중계" },
      ] },
    ],
  },

  // 07 연혁
  log: {
    eyebrow: "07 / Timeline",
    title: ["Log"],
    // todo: true 인 항목은 "입력 필요" 표시가 붙습니다. 내용을 채운 뒤 false 로 바꾸세요.
    entries: [
      { when: "2026.11 · Project", title: "통합 로그인과 관리자 화면", text: "세 서비스 로그인을 하나로 합쳤습니다. 서버 상태와 접속 기록을 보는 관리자 화면도 만들었습니다.", todo: false },
      { when: "2026.10 · Project", title: "할리갈리, 나스닥 자동매매 시작", text: "10월 13일에 자동매매, 27일에 할리갈리 첫 커밋을 올렸습니다.", todo: false },
      { when: "2026.10 · Project", title: "실시간 온라인 오목 시작", text: "10월 5일에 첫 커밋을 올렸습니다. 지금은 wodnjs.com/omok에서 돌아가고 있습니다.", todo: false },
      { when: "2026.07 ~ 2026.12 · Training", title: "현대오토에버 모빌리티SW스쿨", text: "스마트팩토리, 머신비전, 디지털 트윈까지 12개 과정", todo: false },
      { when: "2023.01 ~ 2024.01 · Training", title: "어소트락 아카데미", text: "C++와 DirectX 11로 2D, 3D 게임 프로그래밍", todo: false },
      { when: "2017.03 ~ 2023.01 · Education", title: "나사렛대학교", text: "", todo: false },
      { when: "연도 · Certificate", title: "자격증 이름 (예: 정보처리기사)", text: "취득일, 발급 기관", todo: true },
    ],
  },

  // 08 연락처
  contact: {
    eyebrow: "08 / Contact",
    title: ["Say Hello."],
    lead: "코드는 GitHub에, 돌아가고 있는 서비스는 wodnjs.com에 있습니다.",
    links: [
      { text: "GitHub", url: "https://github.com/easycd" },
      { text: "wodnjs.com", url: "https://wodnjs.com" },
    ],
    // 공개할 이메일을 적으면 버튼으로 나옵니다. 비워 두면 "입력 필요" 표시가 나옵니다.
    email: "cyc05037@naver.com",
  },

  footer: "© 2026 Kim Jaewon · wodnjs.com",
};
