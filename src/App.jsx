function App() {
  return (
    <main className="page">
      <header className="page-header">
        <h1 className="site-title">My Video Portfolio</h1>
        <nav className="site-nav" aria-label="주요 메뉴">
          <a href="#">소개</a>
          <a href="#">기획서</a>
          <a href="#">영상</a>
          <a href="#">포트폴리오</a>
          <a href="#">연락처</a>
        </nav>
      </header>
      <section className="page-content">
        <div className="hero-intro">
          <h2>안녕하세요, 영상으로 나를 소개하는 포트폴리오입니다.</h2>
          <p className="hero-summary">
            나의 경험과 역량을 영상 중심으로 보여주기 위한 웹사이트입니다.
          </p>
          <p className="hero-description">
            앞으로 소개, 기획서, 영상, 포트폴리오 내용을 차근차근 담아갈 예정입니다.
          </p>
          <div className="hero-actions">
            <button type="button" className="hero-button hero-button-primary">
              기획서 보기
            </button>
            <button type="button" className="hero-button hero-button-secondary">
              영상 보기
            </button>
          </div>
        </div>
      </section>
      <section className="profile-section">
        <h2>소개</h2>
        <div className="profile-content">vv
          <p className="profile-tag">경험을 바탕으로 AI 시대를 준비하는 디지털 크리에이터</p>
          <p>안녕하십니까. 이등구입니다.</p>
          <p>
            저는 45년 이상 IT 분야에서 다양한 경험을 쌓아왔으며, 현재는 환경 관련 언론사의 편집위원으로 활동하고 있습니다. 오랜 기간 정보기술 분야에서 축적한 실무 경험과 문제 해결 능력을 바탕으로, 새로운 기술과 변화에 적극적으로 대응하며 끊임없이 성장해 왔습니다.
          </p>
          <p>
            급변하는 디지털 전환 시대 속에서 인공지능(AI)은 산업과 사회 전반에 혁신을 가져오고 있습니다. 저는 이러한 변화가 단순한 기술 발전에 그치는 것이 아니라 새로운 콘텐츠와 새로운 직업을 창출하는 중요한 기회라고 생각합니다. 그래서 현재 국가지원 교육기관에서 AI 기반 영상 제작, 웹 콘텐츠 제작, 생성형 AI 활용 기술을 체계적으로 학습하며 새로운 도전을 이어가고 있습니다.
          </p>
          <p>
            특히 환경 분야 언론 활동을 통해 사회적 이슈와 공익적 가치를 전달하는 콘텐츠의 중요성을 깊이 이해하게 되었으며, 이를 AI 영상 기술과 접목하여 보다 효과적이고 영향력 있는 콘텐츠를 제작하고자 노력하고 있습니다. 단순히 영상을 만드는 것이 아니라, 정보와 메시지를 시청자에게 정확하게 전달하고 공감을 이끌어내는 콘텐츠 제작자가 되는 것이 저의 목표입니다.
          </p>
          <p>
            저는 나이를 한계로 생각하지 않습니다. 오히려 오랜 현장 경험과 다양한 사회적 활동을 통해 얻은 통찰력은 AI 기술과 결합될 때 더욱 큰 가치를 만들어 낼 수 있다고 믿습니다. 새로운 기술을 배우는 열정과 지속적인 자기계발을 바탕으로 AI 영상 제작, 디지털 콘텐츠 기획, 웹 기반 미디어 제작 분야에서 전문성을 갖춘 크리에이터로 성장하고자 합니다.
          </p>
          <p>
            앞으로도 끊임없이 배우고 도전하며, 시대가 요구하는 AI 기반 콘텐츠를 제작하여 기업과 사회, 그리고 사람들에게 실질적인 가치를 제공하는 전문가가 되겠습니다.
          </p>
        </div>
      </section>
      <section className="about-section">
        <h2>자기소개</h2>
        <div className="about-card-list">
          <article className="about-card">
            <h3>이름</h3>
            <p>이등구</p>
          </article>
          <article className="about-card">
            <h3>관심 분야</h3>
            <p>영상 제작, 웹 디자인, 인터랙티브 콘텐츠</p>
          </article>
          <article className="about-card">
            <h3>강점</h3>
            <p>기획력, 꾸준함, 새로운 도구를 배우는 태도</p>
          </article>
          <article className="about-card">
            <h3>목표</h3>
            <p>나만의 이야기를 영상과 웹으로 효과적으로 전달하는 포트폴리오를 완성하는 것입니다.</p>
          </article>
        </div>
      </section>
      <section className="plan-section">
        <h2>영상 기획서 소개</h2>
        <div className="plan-content">
          <article className="plan-card">
            <h3>기획 의도</h3>
            <p>나의 경험과 강점을 영상으로 명확하게 전달하기 위한 포트폴리오입니다.</p>
          </article>
          <article className="plan-card">
            <h3>타겟 사용자</h3>
            <p>역량과 작업 방향을 빠르게 파악하려는 채용 담당자와 프로젝트 관계자입니다.</p>
          </article>
          <article className="plan-card">
            <h3>핵심 메시지</h3>
            <p>영상과 웹을 활용해 나의 이야기, 역량, 성장 가능성을 보여줍니다.</p>
          </article>
          <article className="plan-card">
            <h3>기대 효과</h3>
            <p>텍스트만으로 어려운 분위기와 태도를 시각적으로 전달합니다.</p>
          </article>
        </div>
      </section>
      <section className="video-section">
        <h2>자기소개 영상</h2>
        <div className="video-preview">
          <span className="play-indicator">▶</span>
          <span className="video-preview-text">영상 미리보기 영역</span>
        </div>
      </section>
      <section className="project-section">
        <h2>포트폴리오 프로젝트</h2>
        <div className="project-card-list">
          <article className="project-card">
            <h3>자기소개 영상 웹사이트</h3>
            <p>영상 중심으로 나의 경험과 역량을 소개하는 개인 포트폴리오입니다.</p>
            <p>역할: 기획, 화면 구성, 콘텐츠 정리</p>
          </article>
          <article className="project-card">
            <h3>영상 기획서 정리</h3>
            <p>기획 의도와 핵심 메시지를 웹 섹션으로 보기 쉽게 정리한 프로젝트입니다.</p>
            <p>역할: 기획서 구조화, 문장 작성</p>
          </article>
          <article className="project-card">
            <h3>포트폴리오 소개 페이지</h3>
            <p>자기소개, 기획서, 영상 소개를 하나의 흐름으로 연결한 웹페이지입니다.</p>
            <p>역할: UI 구성, 섹션 설계</p>
          </article>
        </div>
      </section>
      <section className="skills-section">
        <h2>핵심 역량</h2>
        <ul className="skills-list">
          <li>기획력: 전달할 메시지와 콘텐츠 흐름을 구조화합니다.</li>
          <li>디자인 이해: 화면 구성과 정보 배치를 사용자 관점에서 정리합니다.</li>
          <li>영상 제작: 자기소개 영상의 기획 방향과 표현 방식을 설계합니다.</li>
          <li>프론트엔드 구현: React와 CSS를 활용해 웹 화면을 구현합니다.</li>
        </ul>
      </section>
      <section className="contact-section">
        <h2>연락처</h2>
        <div className="contact-list">
          <div className="contact-item">
            <h3>이메일</h3>
            <p>youremail@example.com</p>
          </div>
          <div className="contact-item">
            <h3>GitHub</h3>
            <p>github.com/your-username</p>
          </div>
          <div className="contact-item">
            <h3>포트폴리오</h3>
            <p>portfolio.example.com</p>
          </div>
        </div>
      </section>
      <footer className="page-footer">
        <div className="footer-inner">
          <p className="footer-copy">© 2026 My Video Portfolio. All rights reserved.</p>
          <p className="footer-desc">영상 중심의 자기소개 포트폴리오입니다.</p>
        </div>
      </footer>
    </main>
  )
}

export default App
