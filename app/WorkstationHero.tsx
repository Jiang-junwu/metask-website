const sources = [
  { icon: "▤", label: "市场资料", meta: "42 份文档", delay: "0s" },
  { icon: "▥", label: "销售数据", meta: "已同步", delay: "0.7s" },
  { icon: "◫", label: "历史项目", meta: "18 个项目", delay: "1.4s" },
];

const workflow = [
  { no: "01", label: "生成方案", meta: "策略与行动路径", delay: "3.6s" },
  { no: "02", label: "分配任务", meta: "团队与系统协同", delay: "4.5s" },
  { no: "03", label: "跟踪执行", meta: "进度与风险监测", delay: "5.4s" },
  { no: "04", label: "优化结果", meta: "反馈持续优化", delay: "6.3s" },
];

export function WorkstationHero() {
  return (
    <section className="workstation-hero" aria-label="Metask 新品上市计划智能协同演示">
      <div className="workstation-stage" aria-hidden="true">
        <img className="workstation-scene" src="./metask-workstation-hero-v2.png" alt="" />
        <div className="workstation-screen">
          <div className="screen-appbar">
            <div className="screen-app-brand">
              <img src="./metask-symbol-purple.png" alt="" />
              <span>METASK</span>
            </div>
            <div className="screen-run-state"><i /> 协同运行中</div>
          </div>

          <div className="screen-task-head">
            <div>
              <small>#MT-284 · ENTERPRISE TASK</small>
              <h2>新品上市计划</h2>
            </div>
            <span className="screen-task-progress">07 / 09</span>
          </div>

          <div className="screen-workflow">
            <div className="screen-source-column">
              <div className="screen-column-label">输入 / CONTEXT</div>
              {sources.map((source) => (
                <div className="screen-source" style={{ "--flow-delay": source.delay } as React.CSSProperties} key={source.label}>
                  <span>{source.icon}</span>
                  <div><strong>{source.label}</strong><small>{source.meta}</small></div>
                  <i />
                </div>
              ))}
            </div>

            <div className="screen-core-lane">
              <div className="screen-data-line"><i /></div>
              <div className="screen-core">
                <span className="screen-core-ring" />
                <img src="./metask-symbol-white.png" alt="" />
                <strong>METASK</strong>
                <small>理解目标 · 组织执行</small>
              </div>
              <div className="screen-data-line out"><i /></div>
            </div>

            <div className="screen-output-column">
              <div className="screen-column-label">工作流 / EXECUTION</div>
              {workflow.map((step) => (
                <div className="screen-output" style={{ "--flow-delay": step.delay } as React.CSSProperties} key={step.no}>
                  <span>{step.no}</span>
                  <div><strong>{step.label}</strong><small>{step.meta}</small></div>
                  <i>✓</i>
                </div>
              ))}
            </div>
          </div>

          <div className="screen-footer">
            <span>任务智能流</span>
            <div className="screen-progress"><i /></div>
            <strong>持续优化</strong>
          </div>
        </div>

      </div>
      <div className="workstation-brand">
        <img src="./metask-logo-white.png" alt="METASK" />
        <span>ENTERPRISE AI WORK SYSTEM</span>
      </div>

      <div className="workstation-note">
        <i />
        <span>新品上市计划</span>
        <strong>任务正在协同推进</strong>
      </div>
      <div className="workstation-scroll" aria-hidden="true">
        <span>SCROLL TO EXPLORE</span><i>↓</i>
      </div>
    </section>
  );
}
