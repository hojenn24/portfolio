// 프로젝트 데이터: 여기만 수정하면 카드와 상세 팝업이 자동으로 만들어집니다.
const projects = [
  {
    category: "AI AGENT · INFRA (팀 5명)",
    title: "Gabee · AI 가족 비서 앱",
    role: "인프라 구축 · 정산 기능 · 위치 기능(베타)",
    period: "2026.10.12 ~ 12.06",
    summary: "정산·위치 AI 에이전트를 만들고, 평가 질문으로 품질을 재고 개선했습니다.",
    tags: ["FastAPI", "Claude API", "pgvector", "GCP Cloud Run"],
    details: [
      "정산: AI는 쓰기를 제안만 하고, 사용자가 확인 카드를 눌러야 실행 (10분·1회용 서명 토큰)",
      "위치: 권한은 서버가 결정하고, AI에는 좌표 없는 요약 문장만 전달",
      "검색 recall@3 0.39 → 0.61 (생성 질문 150개, 합성 데이터)",
      "위치: 자연어 검색으로 기록 조회, 계산형 35문항 정확도 63% → 91% (같은 유형의 다른 문항)",
      "정산: 정해둔 사례 221/222 통과 (합성 데이터)",
      "Cloud Run 배포, Secret Manager로 민감 정보 분리",
      "위치 기능은 개인정보 보호 문제로 운영하지 않고 베타로 구현"
    ],
    images: [
      { src: "images/gabee-architecture.png", caption: "시스템 아키텍처: 서비스 · 배포 · 마케팅 · 위치(베타) 흐름" }
    ],
    video: "videos/gabee-demo.mp4",
    link: ""
  },
  {
    category: "AI SERVICE · CLOUD (팀 5명)",
    title: "팝업스토어 중개 플랫폼 AI 서비스",
    role: "RAG 챗봇 · 추천 · VPC 네트워크 · 배포 파이프라인",
    period: "2026.06.29 ~ 08.19 · 장려상",
    summary: "RAG 챗봇·추천·이상징후 대응 AI 기능을 만들고 AWS 서버리스로 옮겼습니다.",
    tags: ["FastAPI", "Bedrock", "Lambda", "Redis", "Argo CD"],
    details: [
      "Redis 캐시 적중 시 처리 6단계 생략, 검색 결과가 없으면 LLM 호출 0회",
      "DB를 외부에 노출하지 않는 VPC 구성",
      "NAT Gateway를 NAT 인스턴스로 교체: 월 약 $42 → 약 $5 (요금표 기준 계산)",
      "입력 가드레일과 출력 검증",
      "3분 주기 폴링 대신 GitHub Webhook으로 배포 변경 즉시 감지"
    ],
    images: [
      { src: "images/popup-architecture.webp", caption: "전체 설계도: 온프레미스 Kubernetes + AWS EKS 하이브리드" },
      { src: "images/popup-chatbot.webp", caption: "서버리스 챗봇 실행·배포 흐름" },
      { src: "images/popup-flow.webp", caption: "팝업 요약 · 추천 처리 흐름" }
    ],
    link: "",
    video: "videos/popup-full.mp4",
    videos: [
      { "src": "videos/popup-chatbot.mp4", "caption": "AI 챗봇: 자연어로 팝업 검색·추천" },
      { "src": "videos/popup-chatbot-link.mp4", "caption": "챗봇 답변의 링크로 상세 페이지 이동" },
      { "src": "videos/popup-summary.mp4", "caption": "팝업 요약" },
      { "src": "videos/popup-reservation.mp4", "caption": "예약 기능" }
    ]
  },
  {
    "category": "MONITORING (팀 4명)",
    "title": "Kubernetes 모니터링 · 부하 테스트",
    "role": "모니터링 인프라 구축 · 부하 테스트",
    "period": "2026.05.21 ~ 06.17",
    "summary": "의류 이커머스 서비스 CURE를 온프레미스 Kubernetes에 올리고, Prometheus·Grafana로 클러스터를 가시화해 부하 상황의 안정성을 확인했습니다.",
    "tags": [
      "Kubernetes",
      "Helm",
      "Prometheus",
      "Grafana",
      "k6"
    ],
    "details": [
      "Metrics Server x509 오류를 로그로 추적해 해결 (테스트 환경)",
      "HPA 충돌 정리 후 Pod 2 → 최대 5개 Scale-out 검증",
      "노드 장애 시 10~25초 내 재스케줄 확인",
      "메모리 limit과 LimitRange로 OOM 대응"
    ],
    "sections": [
      {
        "title": "KEDA vs HPA 비교 · HPA",
        "items": [
          "CPU / Memory 사용량을 기준으로 Pod를 자동 확장·축소",
          "웹 서비스에 최적화"
        ]
      },
      {
        "title": "KEDA vs HPA 비교 · KEDA",
        "items": [
          "외부 이벤트(Queue, Kafka)를 기준으로 동작"
        ]
      },
      {
        "title": "HTTP 트래픽 기반 서비스에 HPA가 적합한 이유",
        "items": [
          "트래픽 증가가 곧 CPU 사용량 증가",
          "사용자 증가 → 요청 증가 → CPU 사용량 증가 → Pod 확장 필요",
          "즉, CPU 기반 스케일링이 가장 직관적이고 정확하게 동작하는 구조"
        ]
      },
      {
        "title": "팀이 함께 만든 서비스 구조",
        "items": [
          "MSA: auth · product · order · cart 서비스를 각각 배포, 클러스터 DNS로 통신",
          "DB 분리: MariaDB(결제·주문·재고), MongoDB(상품·리뷰), Redis(장바구니·세션)",
          "Calico · MetalLB · Istio로 네트워크 구성, RBAC와 NetworkPolicy로 접근 제어",
          "CI/CD: GitHub Actions → SonarQube·Trivy 검사 → Harbor → Argo CD",
          "백업: Debezium·Kafka·MinIO(변경분), Velero(클러스터 스냅샷)"
        ]
      }
    ],
    "video": "",
    "link": "",
    "images": [
      {
        "src": "images/k8s-architecture.webp",
        "caption": "전체 설계도 (팀) · 담당 영역은 모니터링(cure-mon-ns)"
      }
    ]
  },
  {
    "category": "CLOUD PILOT (팀 3명)",
    "title": "AWS Karpenter 오토스케일링",
    "role": "클라우드 아키텍처 설계",
    "period": "2026.06.18 ~ 06.26",
    "summary": "Karpenter 워크샵을 실습하고, 신발 쇼핑몰 서비스를 EKS로 옮기는 구조를 설계했습니다.",
    "tags": [
      "AWS EKS",
      "Karpenter",
      "KEDA",
      "Argo CD"
    ],
    "details": [
      "흐름: 트래픽 증가 → Pod Pending → Karpenter 감지 → 노드 생성",
      "NodePool(스케줄링 정책)과 EC2NodeClass(AWS 설정)로 노드 생성 조건 정의",
      "노드 프로비저닝과 싱글·멀티 Consolidation(남는 노드 정리) 실습"
    ],
    "sections": [
      {
        "title": "EKS 마이그레이션 설계 (팀)",
        "items": [
          "Route 53 · CloudFront · WAF → ALB → EKS(On-Demand + Spot 노드)",
          "KEDA · Karpenter 확장, Argo CD GitOps 배포",
          "CI/CD: GitHub Actions → Amazon ECR → Jenkins → Argo CD",
          "SQS · S3 · RDS · DocumentDB · ElastiCache",
          "Prometheus · Grafana 모니터링, CloudWatch 로그를 S3에 보관"
        ]
      }
    ],
    "link": "",
    "images": [
      {
        "src": "images/aws-architecture.png",
        "caption": "팀 설계도: 비용 최적화 EKS 구조"
      }
    ]
  },
  {
    "category": "CI/CD PILOT (팀 4명)",
    "title": "Docker CI/CD 배포 자동화",
    "role": "Self-hosted Runner 구성 · Harbor 연동",
    "period": "2026.04.27 ~ 05.20",
    "summary": "반려동물 데이터 서비스 Paw-Data를 git push만으로 빌드부터 Docker Swarm 배포까지 되게 했습니다.",
    "tags": [
      "GitHub Actions",
      "Harbor",
      "Docker Swarm",
      "React",
      "FastAPI"
    ],
    "details": [
      "Self-hosted Runner로 사설 Harbor 접근 문제 해결",
      "배포 시간 20초 → 11초 (총 64회 실행)",
      "빌드와 배포를 두 job으로 분리: 이미지 빌드·push 후 main · develop만 배포"
    ],
    "sections": [
      {
        "title": "트러블슈팅",
        "items": [
          "docker push가 context deadline exceeded → GitHub-hosted Runner는 내부망 접근 불가 → Self-hosted Runner 설치, insecure-registry 설정",
          "빌드·로그인 실패 → 빌드 경로 불일치, 로그인 주소 누락, secret 값이 빔 → 경로 수정, 주소 명시, secret 이름 통일",
          "health check 연결 실패 → 이미지에 CSV 데이터 누락(FileNotFoundError) → 원인을 특정해 데이터 제공 방식 확인 요청"
        ]
      },
      {
        "title": "팀이 함께 한 작업",
        "items": [
          "Docker Compose + Traefik 라우팅, Rolling · Blue-Green · Canary 배포 시연",
          "멀티 스테이지 빌드로 이미지 크기 감소: Backend 1.53GB → 278MB, Frontend 1.83GB → 57.5MB",
          "Docker Swarm 배포와 모니터링 · 부하 테스트"
        ]
      }
    ],
    "images": [
      {
        "src": "images/docker-pawdata.png",
        "caption": "서비스 화면: Paw-Data"
      },
      {
        "src": "images/docker-architecture.png",
        "caption": "팀 전체 아키텍처"
      },
      {
        "src": "images/docker-cicd.png",
        "caption": "CI/CD 파이프라인 설계도"
      },
      {
        "src": "images/docker-actions.png",
        "caption": "GitHub Actions 실행 화면"
      },
      {
        "src": "images/docker-harbor.png",
        "caption": "Harbor 이미지 저장소"
      }
    ],
    "link": ""
  },
  {
    "category": "PILOT PROJECT (1인)",
    "title": "Docker Swarm 롤링 배포 자동화",
    "role": "개인 실습 · CI/CD 파이프라인 구성",
    "period": "2026.05.20 – 05.21",
    "summary": "Swarm 3노드 이커머스 구성에 GitHub Actions 파이프라인을 직접 연결해, push만으로 Rolling Update가 되도록 만들었습니다.",
    "tags": [
      "Docker Swarm",
      "GitHub Actions",
      "Self-hosted Runner",
      "Harbor"
    ],
    "details": [
      "실습용 3노드(manager 1 · worker 2) Swarm 이커머스 구성에 배포 파이프라인을 직접 연결",
      "main 브랜치에 push → self-hosted Runner → 이미지 빌드 → Harbor push → docker service update 로 Rolling Update",
      "서비스 이름 오류를 수정하고, 레지스트리 반영을 기다리는 단계를 추가해 배포 흐름을 안정화",
      "화면에 버전을 표시해 새 배포가 반영됐는지 확인"
    ],
    "link": ""
  },
  {
    "category": "DATA SERVICE PILOT (팀 3명)",
    "title": "낭만 노숙 · 캠핑장 데이터 분석 서비스",
    "role": "프론트엔드 (React)",
    "period": "2026.04.14 ~ 04.25",
    "summary": "캠핑장 사장님과 관리팀이 지역별 가격 수준·방문 규모·리뷰를 한눈에 파악할 수 있게 시각화한 서비스입니다.",
    "tags": [
      "React",
      "FastAPI",
      "Pandas",
      "MariaDB",
      "MongoDB",
      "Redis(Valkey)"
    ],
    "details": [
      "KPI 요약과 지역 간 가격 수준·방문 규모 비교",
      "지도에서 지역별 캠핑장 밀집도와 분포 확인",
      "리뷰 감정분석과 긍정·부정 워드 클라우드"
    ],
    "sections": [
      {
        "title": "팀이 함께 한 작업",
        "items": [
          "크롤링 데이터는 MongoDB, CSV 데이터는 MariaDB에 저장 후 Pandas로 분석",
          "동시 사용자 2,000명 부하 테스트: Fullscan 300건 · Index 349건 성공, 캐시(Valkey)는 2,000건 모두 성공 (단건 120ms → 24ms)",
          "iptables로 DB 포트는 백엔드 서버만 접근 허용, crontab으로 매일 백업"
        ]
      }
    ],
    "images": [
      {
        "src": "images/camp-map.png",
        "caption": "지역별 밀집도·분포 화면"
      },
      {
        "src": "images/camp-app.png",
        "caption": "애플리케이션 설계도"
      },
      {
        "src": "images/camp-infra.png",
        "caption": "인프라 설계도"
      },
      {
        "src": "images/camp-redis.png",
        "caption": "캐시 부하 테스트 결과"
      }
    ],
    "link": ""
  },
  {
    "category": "DATA PILOT (팀 2명)",
    "title": "Steam 데이터 DB 모델링",
    "role": "데이터 모델링 · 쿼리 최적화",
    "period": "2026.03.23 ~ 04.10",
    "summary": "Steam 게임 13,301개를 수집해 개념 모델부터 정규화, 물리 모델, 쿼리 활용까지 설계했습니다.",
    "tags": [
      "Python",
      "MariaDB",
      "MongoDB",
      "SQL"
    ],
    "details": [
      "Steam Store API + SteamSpy API를 Python으로 수집 (게임 13,301개, 리뷰 약 39,903개)",
      "1NF → 3NF 정규화로 삽입·삭제·수정 이상현상 제거, M:N 관계는 교차 테이블로 분리",
      "정형 데이터는 MariaDB, 비정형 데이터는 MongoDB에 저장하고 game_id로 연계",
      "조회 조건을 근거로 인덱스 5개 선정, EXPLAIN으로 성능 비교"
    ],
    "sections": [
      {
        "title": "쿼리 활용",
        "items": [
          "셀프조인: 같은 개발사의 다른 게임 찾기",
          "분석함수(DENSE_RANK, FIRST_VALUE): 가격대별 리뷰 순위, 개발사 평점 변화",
          "조건 검색: 한국어 지원 · RPG · 2만원 이하 · 평가 A·B",
          "태그별 평균 플레이타임 통계"
        ]
      }
    ],
    "images": [
      {
        "src": "images/steam-erd.png",
        "caption": "ERD"
      }
    ],
    "link": ""
  },
  {
    category: "NETWORK PILOT (팀 3명)",
    title: "Linux DNS · SMTP 서버 구축",
    role: "DNS·메일 서버 구축 (BIND·Postfix·Dovecot 구성)",
    period: "2026.03.03 ~ 03.21",
    summary: "도메인과 메일을 테스트할 수 있는 인프라를 Linux에 직접 구축했습니다.",
    tags: ["BIND", "Postfix", "Dovecot"],
    details: [
      "DNS 레코드 구성: SOA · NS · A · MX · PTR · SPF",
      "SMTP로 메일을 전달하고, Dovecot(POP3 · IMAP)으로 수신",
      "Roundcube 웹메일에 HTTPS(Let's Encrypt) 적용"
    ],
    images: [
      { src: "images/dns-mail.png", caption: "DNS · 메일 서버 구성도" }
    ],
    link: ""
  },
  {
    "category": "CAPSTONE (팀 5명)",
    "title": "버스 끼임사고 방지 (졸업작품)",
    "role": "버스 기사 화면 UI · GPS 연동",
    "period": "2021.06.21 ~ 11.28",
    "summary": "버스 예약, 승하차 문 끼임 감지, 정류장 흡연 감지를 하나로 묶은 시스템입니다. ICT 캡스톤디자인 대상을 받았습니다.",
    "tags": [
      "Raspberry Pi",
      "Arduino",
      "RF",
      "GPS"
    ],
    "details": [
      "버스 기사 화면 UI 제작·구현",
      "GPS 연동",
      "시나리오·구성도 작성, 보고서·발표자료 정리"
    ],
    "sections": [
      {
        "title": "팀이 함께 만든 기능",
        "items": [
          "정류장 화면에서 버스 예약 → 기사 화면에 탑승·하차 예정 표시",
          "레이저 센서로 앞·뒷문 옷자락 끼임 감지 → 문이 닫히지 않고 기사 화면에 경고",
          "정류장 스모크 센서로 담배 연기 감지 → 음성 경고"
        ]
      }
    ],
    "images": [
      {
        "src": "images/bus-diagram.png",
        "caption": "시스템 구성도"
      },
      {
        "src": "images/bus-ui-detect.png",
        "caption": "기사 화면: 옷자락 감지 경고"
      },
      {
        "src": "images/bus-ui-reserve.png",
        "caption": "기사 화면: 승하차 예약"
      },
      {
        "src": "images/bus-driver-node.png",
        "caption": "기사 단말 구성"
      }
    ],
    "link": ""
  }
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const grid = document.getElementById("project-grid");
const modal = document.getElementById("modal");
const body = document.getElementById("modal-body");

const chips = tags => `<div class="chips">${tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>`;

projects.forEach((p, i) => {
  const el = document.createElement("article");
  el.className = "card project";
  el.innerHTML = `
    <span class="cat">${esc(p.category)}</span>
    <h3>${esc(p.title)}</h3>
    <div class="meta">👤 ${esc(p.role)}<br>📅 ${esc(p.period)}</div>
    <p class="desc">${esc(p.summary)}</p>
    ${chips(p.tags)}
    <button class="btn" data-i="${i}">자세히 보기 →</button>`;
  grid.appendChild(el);
});

grid.addEventListener("click", e => {
  const b = e.target.closest("button[data-i]");
  if (!b) return;
  const p = projects[b.dataset.i];
  body.innerHTML = `
    <span class="cat" style="color:var(--accent);font-weight:700;font-size:.8rem">${esc(p.category)}</span>
    <h3>${esc(p.title)}</h3>
    <p class="meta" style="color:var(--muted)">${esc(p.role)} · ${esc(p.period)}</p>
    <p style="margin-top:12px">${esc(p.summary)}</p>
    <h4>상세 내용</h4>
    <ul>${p.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
    ${(p.sections || []).map(s => `<h4>${esc(s.title)}</h4><ul>${s.items.map(d => `<li>${esc(d)}</li>`).join("")}</ul>`).join("")}
    ${p.images ? `<h4>설계도 · 화면 <small>(누르면 원본 크기)</small></h4>${p.images.map(m => `<figure><a href="${esc(m.src)}" target="_blank" rel="noopener"><img src="${esc(m.src)}" alt="${esc(m.caption)}"></a><figcaption>${esc(m.caption)}</figcaption></figure>`).join("")}` : ""}
    ${p.video ? `<h4>시연 영상</h4><video controls preload="metadata" src="${esc(p.video)}"></video>` : ""}
    ${p.videos ? `<h4>기능별 시연 영상</h4>${p.videos.map(v => `<p>${esc(v.caption)}</p><video controls preload="metadata" src="${esc(v.src)}"></video>`).join("")}` : ""}
    <div style="margin-top:16px">${chips(p.tags)}</div>
    ${p.link ? `<a class="link" href="${esc(p.link)}" target="_blank" rel="noopener">GitHub / 상세 문서 →</a>` : ""}`;
  modal.showModal();
});
modal.addEventListener("close", () => modal.querySelectorAll("video").forEach(v => v.pause()));
modal.addEventListener("click", e => { if (e.target === modal || e.target.closest(".close")) modal.close(); });

// 모바일 메뉴
const menu = document.getElementById("menu");
document.querySelector(".nav-toggle").addEventListener("click", () => menu.classList.toggle("open"));
menu.addEventListener("click", () => menu.classList.remove("open"));
