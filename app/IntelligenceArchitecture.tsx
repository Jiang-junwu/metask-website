"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type IntelligenceNodeData = {
  id: "knowledge" | "task" | "workflow" | "execution";
  no: string;
  eyebrow: string;
  title: string;
  description: string;
  status: string;
  metric: string;
  icon: string;
  position: string;
  path: string;
};

const intelligenceNodes: IntelligenceNodeData[] = [
  {
    id: "knowledge",
    no: "01",
    eyebrow: "DATA & KNOWLEDGE",
    title: "数据与知识层",
    description: "沉淀企业信息与经验上下文。",
    status: "Context Ready",
    metric: "1,284 knowledge assets connected",
    icon: "▦",
    position: "node-knowledge",
    path: "M 178 260 C 220 260 252 260 286 260",
  },
  {
    id: "task",
    no: "02",
    eyebrow: "TASK",
    title: "任务层",
    description: "理解业务目标，拆解复杂任务。",
    status: "Task Understanding",
    metric: "Breaking complex requests into executable actions",
    icon: "✓",
    position: "node-task",
    path: "M 360 116 C 360 150 360 174 360 190",
  },
  {
    id: "workflow",
    no: "03",
    eyebrow: "WORKFLOW",
    title: "流程层",
    description: "连接团队、系统和执行路径。",
    status: "Workflow Orchestration",
    metric: "Connecting people, tools and systems",
    icon: "⌁",
    position: "node-workflow",
    path: "M 542 260 C 496 260 466 260 434 260",
  },
  {
    id: "execution",
    no: "04",
    eyebrow: "EXECUTION",
    title: "执行层",
    description: "推动任务完成并产生业务价值。",
    status: "Execution Active",
    metric: "Generating measurable business outcomes",
    icon: "↗",
    position: "node-execution",
    path: "M 360 404 C 360 367 360 344 360 330",
  },
];

const loopPaths = [
  "M 171.7 209.5 A 195 195 0 0 1 312.8 70.8",
  "M 407.2 70.8 A 195 195 0 0 1 548.3 209.5",
  "M 548.3 310.5 A 195 195 0 0 1 407.2 449.2",
  "M 312.8 449.2 A 195 195 0 0 1 171.7 310.5",
];

function ConnectionLine({ path, active, delay = 0 }: { path: string; active: boolean; delay?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <g>
      <path className="architecture-line-base" d={path} />
      <motion.path
        className="architecture-line-active"
        d={path}
        initial={false}
        animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.58, delay, ease: "easeInOut" }}
      />
      {active && !reduceMotion ? (
        <motion.circle
          r="3.25"
          fill="#b358d8"
          initial={{ offsetDistance: "0%", opacity: 0 }}
          animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.35, delay: delay + 0.15, repeat: Infinity, ease: "linear" }}
          style={{ offsetPath: `path('${path}')` }}
        />
      ) : null}
    </g>
  );
}

function IntelligenceNode({
  node,
  active,
  onEnter,
  onLeave,
}: {
  node: IntelligenceNodeData;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      className={`intelligence-node ${node.position}${active ? " active" : ""}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      aria-pressed={active}
      animate={reduceMotion ? undefined : { y: active ? -2 : 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <span className="intelligence-node-icon" aria-hidden="true">{node.icon}</span>
      <span className="intelligence-node-copy">
        <small>{node.no} / {node.eyebrow}</small>
        <strong>{node.title}</strong>
        <span>{node.description}</span>
      </span>
      <i className="intelligence-node-state" aria-hidden="true" />
    </motion.button>
  );
}

function MetaskCore({ activeNode, synchronized }: { activeNode: IntelligenceNodeData | null; synchronized: boolean }) {
  const reduceMotion = useReducedMotion();
  const label = synchronized ? "SYSTEM SYNCHRONIZED" : activeNode?.status ?? "SYSTEM READY";

  return (
    <motion.div
      className={`metask-core${synchronized ? " synchronized" : ""}`}
      animate={reduceMotion ? undefined : { scale: [1, 1.025, 1] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <i className="core-orbit orbit-one" />
      <i className="core-orbit orbit-two" />
      <div className="core-surface">
        <img src="./metask-symbol-purple.png" alt="" />
        <strong>METASK CORE</strong>
        <motion.small key={label} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
          {label}
        </motion.small>
      </div>
    </motion.div>
  );
}

function DetailPanel({ activeNode, synchronized }: { activeNode: IntelligenceNodeData | null; synchronized: boolean }) {
  const status = synchronized ? "SYSTEM SYNCHRONIZED" : activeNode?.status ?? "SYSTEM READY";
  const metric = synchronized
    ? "Context → Task → Workflow → Execution → Evolution"
    : activeNode?.metric ?? "Enterprise intelligence system standing by";
  const description = synchronized
    ? "所有智能层通过 Metask Core 完成协同，并根据反馈持续优化工作流程与协作方式。"
    : activeNode?.description ?? "数据、任务、流程与执行在统一系统中持续协同。";

  return (
    <motion.div className="architecture-detail" layout aria-live="polite">
      <div className="detail-signal"><i /><span>LIVE SYSTEM</span></div>
      <motion.div key={status} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>
        <small>{status}</small>
        <strong>{metric}</strong>
      </motion.div>
      <p>{description}</p>
    </motion.div>
  );
}

function FlowAnimation({ activeIndex }: { activeIndex: number | null }) {
  const synchronized = activeIndex === null;

  return (
    <svg className="architecture-connections" viewBox="0 0 720 520" preserveAspectRatio="none" aria-hidden="true">
      <g className="architecture-loop-lines">
        {loopPaths.map((path, index) => (
          <ConnectionLine key={`loop-${index}`} path={path} active={synchronized} delay={index * 0.12} />
        ))}
      </g>
      {intelligenceNodes.map((node, index) => (
        <ConnectionLine key={node.id} path={node.path} active={synchronized || activeIndex === index} delay={synchronized ? 0.4 + index * 0.1 : 0} />
      ))}
    </svg>
  );
}

export function IntelligenceArchitecture() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.32 });
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [isManual, setIsManual] = useState(false);

  useEffect(() => {
    if (!isInView || isManual || reduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        if (current === null) return 0;
        return current === intelligenceNodes.length - 1 ? null : current + 1;
      });
    }, 1750);

    return () => window.clearInterval(timer);
  }, [isInView, isManual, reduceMotion]);

  const activeNode = activeIndex === null ? null : intelligenceNodes[activeIndex];
  const synchronized = activeIndex === null;

  return (
    <section className="intelligence-architecture section-grid" ref={sectionRef}>
      <div className="intelligence-architecture-copy">
        <h2>全域协同的<br /><span>智能架构</span></h2>
        <p>Metask 将数据、任务、流程与执行连接，<br />形成统一的企业 AI 工作系统。</p>
      </div>

      <div className="architecture-system">
        <div className="architecture-system-head">
          <span><i /> INTERACTIVE INTELLIGENCE SYSTEM</span>
          <small>{isManual ? "MANUAL INSPECTION" : "SYSTEM ORCHESTRATION"}</small>
        </div>
        <div className="architecture-canvas">
          <FlowAnimation activeIndex={activeIndex} />
          {intelligenceNodes.map((node, index) => (
            <IntelligenceNode
              key={node.id}
              node={node}
              active={synchronized || activeIndex === index}
              onEnter={() => { setIsManual(true); setActiveIndex(index); }}
              onLeave={() => setIsManual(false)}
            />
          ))}
          <MetaskCore activeNode={activeNode} synchronized={synchronized} />
        </div>
        <DetailPanel activeNode={activeNode} synchronized={synchronized} />
      </div>
    </section>
  );
}
