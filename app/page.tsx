import { ThemeToggle } from "./ThemeToggle";
import { BusinessFlowSection } from "./BusinessFlowSection";
import { IntelligenceArchitecture } from "./IntelligenceArchitecture";
import { OpeningSequence } from "./OpeningSequence";

const capabilities = [
  {
    no: "01",
    title: "统一模型接入",
    en: "MODEL ORCHESTRATION",
    copy: "在统一入口管理不同模型，依据任务、权限与成本策略完成智能路由。",
    stat: "8 个模型服务",
  },
  {
    no: "02",
    title: "安全与治理",
    en: "SECURITY & GOVERNANCE",
    copy: "覆盖身份、权限、调用审计与风险预警，让每一次使用都有清晰边界。",
    stat: "100% 策略覆盖",
  },
  {
    no: "03",
    title: "组织知识复用",
    en: "KNOW-HOW ENGINE",
    copy: "把业务资料、工作方法与最佳实践转化为可追溯、可复用的组织资产。",
    stat: "1,284 项知识资产",
  },
  {
    no: "04",
    title: "连接真实业务",
    en: "BUSINESS EXECUTION",
    copy: "连接团队、系统与流程，让智能能力真正进入任务，推动结果发生。",
    stat: "18.5h 预计节省",
  },
];

const products = [
  {
    no: "01",
    name: "Meta Code",
    type: "AI CODING",
    copy: "企业级 AI 编程助手。连接企业知识、模型能力与身份权限，将 AI 融入真实的软件交付流程。",
    href: "https://metacode.metask-ai.com/",
    action: "访问产品",
    tone: "code",
  },
  {
    no: "02",
    name: "Meta Tools",
    type: "AI TOOLS",
    copy: "确定性 AI 工具集。面向结构明确、结果可验证的业务任务，提供标准化、可调用的工具能力。",
    href: "https://picospark.cn/home",
    action: "访问产品",
    tone: "tools",
  },
  {
    no: "03",
    name: "Meta Gate",
    type: "AI GATEWAY",
    copy: "企业 AI 统一网关。集中管理模型调用、身份权限、使用策略与服务状态。",
    href: "https://napi.metask-ai.com/home",
    action: "访问产品",
    tone: "gate",
  },
  {
    no: "04",
    name: "Meta Work",
    type: "AI WORKSPACE",
    copy: "企业智能工作台。统一连接任务、知识、工具与业务流程，让跨团队协作持续向前。",
    href: "#contact",
    action: "研发中 · 敬请期待",
    tone: "work",
  },
];

const services = [
  ["01", "管理层 AI 共识", "帮助管理团队理解 AI 带来的组织变化，建立清晰的升级路径和行动优先级。"],
  ["02", "企业场景诊断", "识别适合优先落地的业务场景，梳理知识、权限、流程和系统连接需求。"],
  ["03", "项目落地陪跑", "将 AI 能力接入真实工作流程，通过持续运营形成可复用的实践资产。"],
];

function Mark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <img src="./metask-symbol-purple.png" alt="" />
    </span>
  );
}

function Wordmark() {
  return (
    <span className="wordmark" role="img" aria-label="METASK">
      <img className="wordmark-logo wordmark-dark" src="./metask-logo-white.png" alt="" />
      <img className="wordmark-logo wordmark-light" src="./metask-logo-purple.png" alt="" />
    </span>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Metask 首页">
          <Wordmark />
        </a>
        <nav aria-label="主导航">
          <a href="#capabilities">核心能力</a>
          <a href="#products">产品矩阵</a>
          <a href="#services">企业服务</a>
          <a href="#about">关于我们</a>
        </nav>
        <div className="header-tools">
          <ThemeToggle />
          <a className="header-cta" href="#contact">
            获取企业方案 <Arrow />
          </a>
          <a className="header-cta" href="#contact">
            预约咨询 <Arrow />
          </a>
        </div>
      </header>

      <OpeningSequence />

      <section className="hero overview-hero section-grid" id="overview">
        <div className="hero-glow" />
        <h2 className="overview-heading reveal delay-1">
          让智能进入<span>真实工作</span>
        </h2>
        <div className="hero-bottom reveal delay-2">
          <p>
            Metask 连接企业的数据、知识、流程、工具与人员，
            <br />
            推动复杂业务任务从理解、规划到执行与优化形成完整闭环。
          </p>
        </div>

        <div className="intelligence-console reveal delay-3" aria-label="Metask 企业任务中心界面示意">
          <div className="console-topbar">
            <div className="console-brand"><Mark /> METASK INTELLIGENCE</div>
            <div className="system-status"><span /> 受控环境 · 运行正常</div>
          </div>
          <div className="console-body">
            <aside>
              <span className="aside-label">TASK CENTER</span>
              <a className="active" href="#capabilities"><b>⌁</b> 企业任务</a>
              <a href="#products"><b>◇</b> 模型服务 <em>8</em></a>
              <a href="#capabilities"><b>□</b> 知识资产 <em>1,284</em></a>
              <a href="#services"><b>⌘</b> 系统连接</a>
              <div className="aside-foot"><span /> 组织环境已同步</div>
            </aside>
            <div className="task-panel">
              <div className="task-head">
                <div><span className="task-id">#MT-284</span><h3>生成新品上市分析与执行计划</h3></div>
                <span className="running">● 执行中</span>
              </div>
              <p className="task-desc">结合市场资料、销售数据与过往项目经验，输出可执行任务。</p>
              <div className="flow-label"><span>任务智能流</span><span>05 / 05</span></div>
              <div className="flow-track">
                {[
                  ["01", "复杂任务", "COMPLEXITY"],
                  ["02", "经验捕捉", "CAPTURE"],
                  ["03", "智能组织", "ORGANIZE"],
                  ["04", "执行输出", "EXECUTE"],
                  ["05", "持续进化", "EVOLVE"],
                ].map((item, index) => (
                  <div className="flow-step" key={item[0]}>
                    <div className="step-line"><span className={index === 4 ? "pulse" : ""}>{item[0]}</span></div>
                    <strong>{item[1]}</strong>
                    <small>{item[2]}</small>
                  </div>
                ))}
              </div>
              <div className="console-cards">
                <div className="context-card">
                  <div className="card-title"><span>KNOW-HOW</span><em>可信度 94%</em></div>
                  <strong>优先验证华东渠道的三类核心场景</strong>
                  <p>依据历史项目经验，建议以重点客户访谈、区域试点和销售赋能形成闭环。</p>
                  <div className="tags"><span>市场策略</span><span>项目复盘</span><span>销售数据</span></div>
                </div>
                <div className="progress-card">
                  <div className="card-title"><span>执行计划</span><em>7 / 9</em></div>
                  <div className="progress"><i /></div>
                  <p><span className="check">✓</span> 完成重点客户名单筛选</p>
                  <p><span className="check">✓</span> 生成区域试点方案</p>
                  <p className="live"><span>↻</span> 同步销售物料与话术</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="value-strip">
          <span>SECURITY & CONTROL</span>
          <span>GOVERNABLE</span>
          <span>PRACTICAL</span>
          <span>EVOLVING</span>
        </div>
      </section>

      <BusinessFlowSection />

      <section className="capabilities section-grid" id="capabilities">
        <div className="section-heading">
          <h2>让 AI 可用，<br />也让企业始终拥有掌控力。</h2>
          <p>统一的智能底座，让团队在明确边界内安全使用 AI，让经验更好地沉淀、复用与协同。</p>
        </div>
        <div className="capability-list">
          {capabilities.map((item) => (
            <article className="capability-row" key={item.no}>
              <span className="row-no">{item.no}</span>
              <div><small>{item.en}</small><h3>{item.title}</h3></div>
              <p>{item.copy}</p>
              <strong>{item.stat}</strong>
              <span className="row-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <IntelligenceArchitecture />

      <section className="products section-grid" id="products">
        <div className="section-heading">
          <h2>不是单点工具，<br />而是一套<span>可组合</span>的<br />企业智能系统。</h2>
          <p className="product-positioning">为不同角色，提供<br /><strong>恰到好处的 AI 能力</strong></p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <a className={`product-card ${product.tone}`} href={product.href} key={product.name} target={product.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <div className="product-meta"><span>{product.no}</span><small>{product.type}</small></div>
              <div className="product-glyph" aria-hidden="true"><i /><i /><i /></div>
              <h3>{product.name}</h3>
              <p>{product.copy}</p>
              <div className="product-action"><span>{product.action}</span><Arrow /></div>
            </a>
          ))}
        </div>
      </section>

      <section className="services section-grid" id="services">
        <div className="services-lead">
          <h2>从认知到落地，<br />陪伴企业完成<br />AI 化升级。</h2>
          <a className="text-link" href="#contact">讨论你的业务场景 <Arrow /></a>
        </div>
        <div className="service-list">
          {services.map((item) => (
            <article key={item[0]}><span>{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p></article>
          ))}
        </div>
      </section>

      <section className="about section-grid" id="about">
        <div className="about-statement">
          <h2>让技术进入业务，<br />让团队持续增强能力。</h2>
          <p>元任务 Metask 立足杭州，面向企业真实业务场景，推动成熟的 AI 工程能力转化为<span className="nowrap">可部署、可复制、可规模化</span>的企业解决方案。</p>
        </div>
        <div className="beliefs">
          <article className="belief-card belief-mission">
            <div className="belief-visual mission-visual" aria-hidden="true">
              <div className="mission-sources">
                <span><i />业务任务</span>
                <span><i />企业知识</span>
                <span><i />系统工具</span>
              </div>
              <div className="mission-rail"><i /></div>
              <div className="mission-core">
                <span className="mission-core-layer" />
                <Mark />
                <b>METASK</b>
                <em>智能执行</em>
              </div>
              <div className="mission-rail mission-rail-out"><i /></div>
              <div className="mission-result">
                <span>✓</span>
                <b>业务结果</b>
                <em>持续优化</em>
              </div>
            </div>
            <div className="belief-copy">
              <small>MISSION · 使命</small>
              <strong>让 AI 真正成为企业生产力</strong>
              <p>让智能能力进入任务、流程与执行，持续产生可衡量的业务结果。</p>
            </div>
          </article>

          <article className="belief-card belief-vision">
            <div className="belief-visual vision-visual" aria-hidden="true">
              <div className="vision-capability">
                <Mark />
                <b>企业 AI 能力</b>
                <span>统一底座 · 专属运行</span>
              </div>
              <div className="vision-connection"><i /><i /><i /></div>
              <div className="vision-enterprises">
                {["制造", "零售", "专业服务"].map((industry, index) => (
                  <div className={`enterprise-pod pod-${index + 1}`} key={industry}>
                    <div className="enterprise-stack"><i /><i /><i /><b>{index + 1}</b></div>
                    <strong>{industry}企业</strong>
                    <span>专属智能系统</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="belief-copy">
              <small>VISION · 愿景</small>
              <strong>让每一家企业都拥有自己的 AI 能力</strong>
              <p>基于企业自身知识、权限与流程，构建能够长期运行的智能工作系统。</p>
            </div>
          </article>
        </div>
      </section>

      <section className="contact section-grid" id="contact">
        <div className="contact-orb" aria-hidden="true" />
        <div className="contact-mark" aria-hidden="true"><Mark /></div>
        <span className="mini-label">CONTACT METASK</span>
        <h2>一起，把企业 Know-how<br />变成<span>可执行的智能能力。</span></h2>
        <a className="button contact-button" href="mailto:bd@metask.ai">bd@metask.ai <Arrow /></a>
      </section>

      <footer>
        <a className="brand" href="#top"><Wordmark /></a>
        <p>Enterprise AI Work System</p>
        <div><span>© Metask. All rights reserved.</span><span>元任务 · 杭州</span></div>
      </footer>
    </main>
  );
}
