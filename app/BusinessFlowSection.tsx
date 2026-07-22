"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

const inputs = [
  { icon: "◎", title: "业务任务", caption: "目标与约束", detail: "将真实业务目标、上下文与约束条件输入统一执行系统。" },
  { icon: "▤", title: "历史知识", caption: "经验与方法", detail: "调用经过验证的历史经验、业务规则与最佳实践。" },
  { icon: "≋", title: "企业数据", caption: "实时业务信息", detail: "在权限边界内连接业务数据，为任务建立可信上下文。" },
  { icon: "⌘", title: "系统工具", caption: "能力与接口", detail: "连接企业系统与确定性工具，让智能可以执行具体动作。" },
];

const steps = [
  { en: "UNDERSTAND", title: "理解任务", detail: "理解任务目标、业务上下文与约束条件。" },
  { en: "ORGANIZE", title: "组织流程", detail: "将目标、知识、权限与执行路径组织为结构化任务。" },
  { en: "EXECUTE", title: "推动执行", detail: "协调模型、工具与系统，持续推进任务执行。" },
  { en: "EVOLVE", title: "持续优化", detail: "根据执行反馈持续优化工作方法与协同路径。" },
];

const outputs = [
  { icon: "↗", title: "可执行方案", status: "已生成" },
  { icon: "↻", title: "协同执行", status: "执行中" },
  { icon: "✓", title: "业务结果", status: "已同步" },
  { icon: "◇", title: "工作方法优化", status: "持续学习" },
];

const scenarioToOutput = [0, 3, 2, 1];
const outputToScenario = [0, 3, 2, 1];

type FlowNodeProps = {
  icon: string;
  title: string;
  caption?: string;
  status?: string;
  active: boolean;
  side: "input" | "output";
  onActivate: () => void;
  onRelease: () => void;
};

function FlowNode({ icon, title, caption, status, active, side, onActivate, onRelease }: FlowNodeProps) {
  return (
    <button
      type="button"
      className={`business-node ${side} ${active ? "active" : ""}`}
      onMouseEnter={onActivate}
      onMouseLeave={onRelease}
      onFocus={onActivate}
      onBlur={onRelease}
      aria-pressed={active}
    >
      <span className="business-node-icon" aria-hidden="true">{icon}</span>
      <span className="business-node-copy"><strong>{title}</strong>{caption && <small>{caption}</small>}</span>
      {status && <span className="business-node-status"><i />{status}</span>}
    </button>
  );
}

function FlowDetailPanel({ inputIndex, stepIndex, inspectingStep }: { inputIndex: number; stepIndex: number; inspectingStep: number | null }) {
  const content = inspectingStep === null ? inputs[inputIndex] : steps[inspectingStep];
  const title = inspectingStep === null ? content.title : `${steps[inspectingStep].en} · ${content.title}`;
  return (
    <div className="flow-detail-panel" aria-live="polite">
      <div><span className="flow-detail-status"><i /> SYSTEM RUNNING</span><strong>{title}</strong></div>
      <p>{content.detail}</p>
      <span className="flow-detail-progress">0{stepIndex + 1} / 04</span>
    </div>
  );
}

export function BusinessFlowSection() {
  const [activeScenario, setActiveScenario] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inspectingStep, setInspectingStep] = useState<number | null>(null);
  const activeOutput = scenarioToOutput[activeScenario];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveStep((current) => {
        if (current === steps.length - 1) {
          setActiveScenario((scenario) => (scenario + 1) % inputs.length);
          return 0;
        }
        return current + 1;
      });
    }, 1100);
    return () => window.clearInterval(timer);
  }, [paused]);

  function activateInput(index: number) {
    setPaused(true);
    setInspectingStep(null);
    setActiveScenario(index);
    setActiveStep(steps.length - 1);
  }

  function activateStep(index: number) {
    setPaused(true);
    setInspectingStep(index);
    setActiveStep(index);
  }

  function releaseInteraction() {
    setPaused(false);
    setInspectingStep(null);
    setActiveStep(0);
  }

  const inputStyle = { "--active-y": `${20 + activeScenario * 22.5}%` } as CSSProperties;
  const outputStyle = { "--active-y": `${20 + activeOutput * 22.5}%` } as CSSProperties;

  return (
    <section className="business-flow section-grid" id="business-flow">
      <div className="business-flow-copy">
        <h2>真正有价值的 AI，<br />必须进入<br /><span>真实业务。</span></h2>
        <p>Metask 不只是一个 AI 助手，<br />而是让 AI 真正进入企业工作流程的<br />Enterprise AI Work System，<br />帮助组织持续提升工作效率与业务能力。</p>
      </div>

      <div className="flow-visualization" aria-label="Metask 业务任务智能执行流程">
        <div className="flow-visualization-head">
          <span>ENTERPRISE BUSINESS FLOW</span>
          <span className="flow-live"><i /> LIVE PROCESS</span>
        </div>

        <div className="flow-map">
          <div className="flow-lane input-lane" style={inputStyle}>
            <span className="lane-label">INPUT</span>
            {inputs.map((input, index) => (
              <FlowNode
                key={input.title}
                {...input}
                active={activeScenario === index}
                side="input"
                onActivate={() => activateInput(index)}
                onRelease={releaseInteraction}
              />
            ))}
          </div>

          <div className="core-column">
            <div className="core-radar" aria-label="Metask Core">
              <i /><i /><i />
              <div className="core-symbol"><img src="./metask-symbol-purple.png" alt="" /></div>
              <strong>METASK CORE</strong>
              <small>可用 · 可控 · 进化</small>
            </div>
          </div>

          <div className="process-column">
            <span className="lane-label">PROCESS</span>
            <div className="process-track">
              <span className="process-line"><i style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }} /></span>
              {steps.map((step, index) => (
                <button
                  type="button"
                  className={`process-step ${index <= activeStep ? "active" : ""} ${inspectingStep === index ? "inspecting" : ""}`}
                  key={step.en}
                  onMouseEnter={() => activateStep(index)}
                  onMouseLeave={releaseInteraction}
                  onFocus={() => activateStep(index)}
                  onBlur={releaseInteraction}
                  aria-label={`${step.en}：${step.detail}`}
                >
                  <span>{index + 1}</span>
                  <small>{step.en}</small>
                  <strong>{step.title}</strong>
                  {inspectingStep === index && <em role="tooltip">{step.detail}</em>}
                </button>
              ))}
            </div>
          </div>

          <div className="flow-lane output-lane" style={outputStyle}>
            <span className="lane-label">OUTPUT</span>
            {outputs.map((output, index) => {
              const scenario = outputToScenario[index];
              return (
                <FlowNode
                  key={output.title}
                  {...output}
                  active={activeOutput === index}
                  side="output"
                  onActivate={() => activateInput(scenario)}
                  onRelease={releaseInteraction}
                />
              );
            })}
          </div>
        </div>

        <FlowDetailPanel inputIndex={activeScenario} stepIndex={activeStep} inspectingStep={inspectingStep} />
        <p className="flow-foundation">让任务、流程与智能进入统一执行系统。</p>
      </div>
    </section>
  );
}
