import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Bot,
  ShieldCheck,
  CheckCircle2,
  FileText,
  BarChart3,
  Settings,
  Search,
  Bell,
  User,
  ArrowUpRight,
  Activity,
  AlertTriangle,
  Lock,
  Network,
  X,
  Check,
  XCircle,
  Clock,
  ChevronRight,
  Zap,
  Database,
  Eye,
  CircleDollarSign,
} from "lucide-react";

const initialAgents = [
  {
    id: 1,
    name: "Payment Agent",
    type: "Financial Operations",
    trust: 96,
    risk: "Low",
    status: "Active",
    permissions: ["Process payments", "Read invoices", "Create transactions"],
  },
  {
    id: 2,
    name: "Research Agent",
    type: "Market Intelligence",
    trust: 94,
    risk: "Low",
    status: "Active",
    permissions: ["Read market data", "Generate reports", "Access research"],
  },
  {
    id: 3,
    name: "Support Agent",
    type: "Customer Operations",
    trust: 82,
    risk: "Medium",
    status: "Active",
    permissions: ["Read customer data", "Create refunds"],
  },
  {
    id: 4,
    name: "Trading Agent",
    type: "Autonomous Trading",
    trust: 61,
    risk: "High",
    status: "Restricted",
    permissions: ["Read market data", "Request trade execution"],
  },
];

const initialRequests = [
  {
    id: 1,
    agent: "Payment Agent",
    action: "Transfer ₹8,500",
    reason: "Vendor invoice settlement",
    risk: "Low",
    permission: "Valid",
    status: "Approved",
    time: "2 min ago",
  },
  {
    id: 2,
    agent: "Research Agent",
    action: "Access market data",
    reason: "Weekly intelligence report",
    risk: "Low",
    permission: "Valid",
    status: "Approved",
    time: "8 min ago",
  },
  {
    id: 3,
    agent: "Support Agent",
    action: "Issue refund ₹2,400",
    reason: "Customer compensation",
    risk: "Medium",
    permission: "Valid",
    status: "Pending",
    time: "14 min ago",
  },
  {
    id: 4,
    agent: "Trading Agent",
    action: "Execute trade",
    reason: "Portfolio rebalancing",
    risk: "High",
    permission: "Restricted",
    status: "Blocked",
    time: "21 min ago",
  },
];

function App() {
  const [page, setPage] = useState("Dashboard");
  const [agents, setAgents] = useState(initialAgents);
  const [requests, setRequests] = useState(initialRequests);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [search, setSearch] = useState("");
  const [notifications, setNotifications] = useState(false);
  const [profile, setProfile] = useState(false);
  const [settingsTab, setSettingsTab] = useState("General");

  const pendingCount = requests.filter((r) => r.status === "Pending").length;

  const filteredRequests = useMemo(() => {
    if (!search.trim()) return requests;

    const q = search.toLowerCase();

    return requests.filter(
      (r) =>
        r.agent.toLowerCase().includes(q) ||
        r.action.toLowerCase().includes(q) ||
        r.risk.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
    );
  }, [search, requests]);

  function approveRequest(id) {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === id
          ? { ...request, status: "Approved", time: "Just now" }
          : request
      )
    );

    setSelectedRequest(null);
  }

  function rejectRequest(id) {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === id
          ? { ...request, status: "Blocked", time: "Just now" }
          : request
      )
    );

    setSelectedRequest(null);
  }

  return (
    <div className="min-h-screen bg-[#070b14] text-white">
      {/* HEADER */}
      <header className="fixed left-0 right-0 top-0 z-50 h-[74px] border-b border-white/10 bg-[#080d1a]/95 backdrop-blur-xl">
        <div className="flex h-full items-center justify-between px-6">
          <button
            onClick={() => setPage("Dashboard")}
            className="flex items-center gap-3"
          >
            <motion.div
              whileHover={{ rotate: 8, scale: 1.05 }}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 shadow-lg shadow-cyan-500/20"
            >
              <ShieldCheck size={25} />
            </motion.div>

            <div className="text-left">
              <h1 className="text-xl font-bold">AgentTrust</h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-500">
                AI Trust Infrastructure
              </p>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search agents, actions..."
                className="h-11 w-[300px] rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-9 text-sm text-white outline-none focus:border-cyan-400/50"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setNotifications(!notifications)}
                className="relative rounded-xl p-3 text-slate-400 hover:bg-white/5 hover:text-white"
              >
                <Bell size={21} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-cyan-400" />
              </button>

              <AnimatePresence>
                {notifications && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-14 w-80 rounded-2xl border border-white/10 bg-[#111827] p-4 shadow-2xl"
                  >
                    <h3 className="mb-3 font-semibold">Notifications</h3>

                    <Notification text="Support Agent requires approval" />
                    <Notification text="Trading Agent action blocked" />
                    <Notification text="Audit proof generated successfully" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <button
                onClick={() => setProfile(!profile)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
              >
                <User size={19} />
              </button>

              {profile && (
                <div className="absolute right-0 top-14 w-52 rounded-2xl border border-white/10 bg-[#111827] p-4 shadow-2xl">
                  <p className="font-semibold">Project Admin</p>
                  <p className="mt-1 text-xs text-slate-500">
                    AgentTrust workspace
                  </p>
                  <button
                    onClick={() => {
                      setPage("Settings");
                      setProfile(false);
                    }}
                    className="mt-4 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-white/5 hover:text-white"
                  >
                    <Settings size={16} />
                    Settings
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* SIDEBAR */}
      <aside className="fixed bottom-0 left-0 top-[74px] z-40 w-[258px] border-r border-white/10 bg-[#09101d] px-4 py-6">
        <p className="mb-3 px-3 text-[11px] uppercase tracking-widest text-slate-600">
          Platform
        </p>

        {[
          ["Dashboard", LayoutDashboard],
          ["AI Agents", Bot],
          ["Permissions", ShieldCheck],
          ["Approvals", CheckCircle2],
          ["Audit Logs", FileText],
          ["Analytics", BarChart3],
        ].map(([name, Icon]) => (
          <button
            key={name}
            onClick={() => setPage(name)}
            className={`mb-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
              page === name
                ? "bg-cyan-400/10 text-cyan-300"
                : "text-slate-500 hover:bg-white/[0.03] hover:text-white"
            }`}
          >
            <Icon size={19} />
            {name}

            {name === "Approvals" && pendingCount > 0 && (
              <span className="ml-auto rounded-full bg-yellow-400/10 px-2 py-0.5 text-[10px] text-yellow-300">
                {pendingCount}
              </span>
            )}
          </button>
        ))}

        <div className="my-6 border-t border-white/10" />

        <p className="mb-3 px-3 text-[11px] uppercase tracking-widest text-slate-600">
          System
        </p>

        <button
          onClick={() => setPage("Settings")}
          className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm ${
            page === "Settings"
              ? "bg-cyan-400/10 text-cyan-300"
              : "text-slate-500 hover:bg-white/[0.03] hover:text-white"
          }`}
        >
          <Settings size={19} />
          Settings
        </button>

        <div className="absolute bottom-6 left-4 right-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-sm font-semibold text-emerald-300">
              Network Secure
            </span>
          </div>

          <p className="mt-2 text-xs leading-5 text-slate-500">
            Trust layer actively monitoring autonomous agents.
          </p>
        </div>
      </aside>

      {/* MAIN */}
      <main className="ml-[258px] pt-[74px]">
        <div className="mx-auto max-w-[1500px] px-8 py-10">
          {page === "Dashboard" && (
            <Dashboard
              requests={filteredRequests}
              pendingCount={pendingCount}
              setPage={setPage}
              setSelectedRequest={setSelectedRequest}
            />
          )}

          {page === "AI Agents" && (
            <AgentsPage
              agents={agents}
              setSelectedAgent={setSelectedAgent}
            />
          )}

          {page === "Permissions" && <PermissionsPage agents={agents} />}

          {page === "Approvals" && (
            <ApprovalsPage
              requests={requests}
              setSelectedRequest={setSelectedRequest}
            />
          )}

          {page === "Audit Logs" && <AuditPage requests={requests} />}

          {page === "Analytics" && <AnalyticsPage requests={requests} />}

          {page === "Settings" && (
            <SettingsPage
              settingsTab={settingsTab}
              setSettingsTab={setSettingsTab}
            />
          )}
        </div>
      </main>

      {/* AGENT MODAL */}
      <AnimatePresence>
        {selectedAgent && (
          <AgentModal
            agent={selectedAgent}
            onClose={() => setSelectedAgent(null)}
          />
        )}
      </AnimatePresence>

      {/* REQUEST MODAL */}
      <AnimatePresence>
        {selectedRequest && (
          <RequestModal
            request={selectedRequest}
            onClose={() => setSelectedRequest(null)}
            onApprove={() => approveRequest(selectedRequest.id)}
            onReject={() => rejectRequest(selectedRequest.id)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- DASHBOARD ---------------- */

function Dashboard({ requests, pendingCount, setPage, setSelectedRequest }) {
  return (
    <>
      <div className="mb-8">
        <p className="mb-2 text-sm text-cyan-400">Good evening, Thiksh</p>
        <h2 className="text-4xl font-bold tracking-tight">
          Trust Command Center
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Monitor autonomous AI activity and enforce secure delegation.
        </p>
      </div>

      <div className="mb-6 grid grid-cols-4 gap-4">
        <Stat icon={Bot} title="Active Agents" value="12" text="+3 this week" />
        <Stat
          icon={ShieldCheck}
          title="Trust Score"
          value="96.4%"
          text="+2.8% today"
        />
        <Stat
          icon={Clock}
          title="Pending Requests"
          value={String(pendingCount).padStart(2, "0")}
          text="Requires review"
        />
        <Stat
          icon={AlertTriangle}
          title="Risk Alerts"
          value="02"
          text="1 critical"
        />
      </div>

      <div className="mb-6 grid grid-cols-[1fr_420px] gap-5">
        <RiskChart />
        <BlockchainCard />
      </div>

      <div className="grid grid-cols-[1fr_420px] gap-5">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]">
          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <div>
              <h3 className="font-semibold">Recent AI Requests</h3>
              <p className="mt-1 text-xs text-slate-500">
                Autonomous actions requiring trust decisions
              </p>
            </div>

            <button
              onClick={() => setPage("Approvals")}
              className="text-xs text-cyan-400"
            >
              View approvals →
            </button>
          </div>

          {requests.map((request) => (
            <button
              key={request.id}
              onClick={() => setSelectedRequest(request)}
              className="grid w-full grid-cols-4 items-center border-b border-white/5 px-5 py-4 text-left text-sm last:border-0 hover:bg-white/[0.03]"
            >
              <span className="font-semibold">{request.agent}</span>
              <span className="text-slate-400">{request.action}</span>
              <RiskBadge value={request.risk} />
              <Status value={request.status} />
            </button>
          ))}
        </div>

        <AuditCard />
      </div>
    </>
  );
}

/* ---------------- AGENTS ---------------- */

function AgentsPage({ agents, setSelectedAgent }) {
  return (
    <PageTitle
      label="Autonomous Infrastructure"
      title="AI Agents"
      description="Manage registered agents, trust scores and delegated capabilities."
    >
      <div className="grid grid-cols-2 gap-5">
        {agents.map((agent) => (
          <motion.button
            key={agent.id}
            whileHover={{ y: -4 }}
            onClick={() => setSelectedAgent(agent)}
            className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 text-left hover:border-cyan-400/20"
          >
            <div className="mb-5 flex items-start justify-between">
              <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
                <Bot size={24} />
              </div>

              <Status value={agent.status} />
            </div>

            <h3 className="text-xl font-semibold">{agent.name}</h3>

            <p className="mt-1 text-sm text-slate-500">{agent.type}</p>

            <div className="mt-6">
              <div className="mb-2 flex justify-between text-xs">
                <span className="text-slate-500">Trust Score</span>
                <span className="text-cyan-300">{agent.trust}%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${agent.trust}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <RiskBadge value={agent.risk} />

              <span className="flex items-center gap-1 text-xs text-cyan-400">
                View details <ChevronRight size={14} />
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </PageTitle>
  );
}

/* ---------------- PERMISSIONS ---------------- */

function PermissionsPage({ agents }) {
  return (
    <PageTitle
      label="Delegation Control"
      title="Permissions"
      description="Define what autonomous agents are allowed to do."
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="border-b border-white/10 p-6 last:border-0"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bot className="text-cyan-400" size={20} />
                <div>
                  <h3 className="font-semibold">{agent.name}</h3>
                  <p className="text-xs text-slate-500">{agent.type}</p>
                </div>
              </div>

              <RiskBadge value={agent.risk} />
            </div>

            <div className="flex flex-wrap gap-2">
              {agent.permissions.map((permission) => (
                <span
                  key={permission}
                  className="rounded-lg border border-emerald-400/10 bg-emerald-400/5 px-3 py-2 text-xs text-emerald-300"
                >
                  <Check size={13} className="mr-1 inline" />
                  {permission}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageTitle>
  );
}

/* ---------------- APPROVALS ---------------- */

function ApprovalsPage({ requests, setSelectedRequest }) {
  const pending = requests.filter((r) => r.status === "Pending");

  return (
    <PageTitle
      label="Human-in-the-loop"
      title="Approval Center"
      description="Review sensitive AI actions before they are executed."
    >
      {pending.length === 0 ? (
        <EmptyState
          icon={CheckCircle2}
          title="No pending approvals"
          text="All AI requests have been processed."
        />
      ) : (
        <div className="space-y-4">
          {pending.map((request) => (
            <motion.button
              whileHover={{ x: 3 }}
              key={request.id}
              onClick={() => setSelectedRequest(request)}
              className="flex w-full items-center justify-between rounded-2xl border border-yellow-400/10 bg-yellow-400/[0.03] p-6 text-left"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-yellow-400/10 p-3 text-yellow-300">
                  <AlertTriangle size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">{request.agent}</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {request.action}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {request.reason}
                  </p>
                </div>
              </div>

              <span className="flex items-center gap-2 text-sm text-yellow-300">
                Review <ChevronRight size={16} />
              </span>
            </motion.button>
          ))}
        </div>
      )}
    </PageTitle>
  );
}

/* ---------------- AUDIT ---------------- */

function AuditPage({ requests }) {
  return (
    <PageTitle
      label="Verifiable Accountability"
      title="Audit Logs"
      description="Immutable record of AI decisions and trust events."
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]">
        {requests.map((request, index) => (
          <div
            key={request.id}
            className="flex items-center gap-5 border-b border-white/10 p-5 last:border-0"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
              <FileText size={18} />
            </div>

            <div className="flex-1">
              <p className="font-semibold">{request.agent}</p>
              <p className="text-sm text-slate-500">
                {request.action} → {request.status}
              </p>
            </div>

            <div className="text-right">
              <p className="font-mono text-xs text-violet-300">
                0x{(index + 7).toString(16)}91...c42f
              </p>
              <p className="mt-1 text-xs text-slate-600">{request.time}</p>
            </div>
          </div>
        ))}
      </div>
    </PageTitle>
  );
}

/* ---------------- ANALYTICS ---------------- */

function AnalyticsPage({ requests }) {
  const approved = requests.filter((r) => r.status === "Approved").length;
  const blocked = requests.filter((r) => r.status === "Blocked").length;

  return (
    <PageTitle
      label="Trust Intelligence"
      title="Analytics"
      description="Understand how AgentTrust is evaluating autonomous activity."
    >
      <div className="grid grid-cols-3 gap-5">
        <AnalyticsCard
          icon={CheckCircle2}
          title="Approved Actions"
          value={approved}
        />
        <AnalyticsCard
          icon={XCircle}
          title="Blocked Actions"
          value={blocked}
        />
        <AnalyticsCard
          icon={ShieldCheck}
          title="Trust Coverage"
          value="96.4%"
        />
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.025] p-7">
        <h3 className="font-semibold">Risk Distribution</h3>

        <div className="mt-7 space-y-5">
          <Bar label="Low Risk" value={72} />
          <Bar label="Medium Risk" value={21} />
          <Bar label="High Risk" value={7} />
        </div>
      </div>
    </PageTitle>
  );
}

/* ---------------- SETTINGS ---------------- */

function SettingsPage({ settingsTab, setSettingsTab }) {
  const tabs = ["General", "Security", "Notifications", "Appearance"];

  return (
    <PageTitle
      label="System Configuration"
      title="Settings"
      description="Configure your AgentTrust environment."
    >
      <div className="grid grid-cols-[230px_1fr] gap-6">
        <div className="h-fit rounded-2xl border border-white/10 bg-white/[0.025] p-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setSettingsTab(tab)}
              className={`mb-1 w-full rounded-xl px-4 py-3 text-left text-sm ${
                settingsTab === tab
                  ? "bg-cyan-400/10 text-cyan-300"
                  : "text-slate-500 hover:bg-white/5 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-7">
          <h3 className="text-xl font-semibold">{settingsTab}</h3>

          <Setting title="Autonomous Monitoring" description="Continuously monitor registered AI agents." />
          <Setting title="Automatic Risk Analysis" description="Evaluate every incoming agent request." />
          <Setting title="High-Risk Action Blocking" description="Block actions that violate trust policies." />
          <Setting title="Audit Verification" description="Generate verifiable records for critical decisions." />
        </div>
      </div>
    </PageTitle>
  );
}

/* ---------------- REQUEST MODAL ---------------- */

function RequestModal({ request, onClose, onApprove, onReject }) {
  return (
    <Modal onClose={onClose}>
      <div className="mb-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-xl bg-yellow-400/10 p-3 text-yellow-300">
            <AlertTriangle size={23} />
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-cyan-400">
              Trust Decision
            </p>
            <h2 className="text-2xl font-bold">{request.agent}</h2>
          </div>
        </div>

        <p className="text-lg font-semibold">{request.action}</p>
        <p className="mt-1 text-sm text-slate-500">{request.reason}</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Decision title="Risk Level" value={request.risk} />
        <Decision title="Permission" value={request.permission} />
        <Decision title="Status" value={request.status} />
      </div>

      <div className="mt-6 rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4">
        <div className="flex gap-3">
          <ShieldCheck className="shrink-0 text-cyan-400" />
          <div>
            <p className="font-semibold">AgentTrust Evaluation</p>
            <p className="mt-1 text-sm leading-6 text-slate-400">
              The requested action was evaluated against delegated permissions,
              agent trust score and risk policy before execution.
            </p>
          </div>
        </div>
      </div>

      {request.status === "Pending" && (
        <div className="mt-6 flex gap-3">
          <button
            onClick={onReject}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-400/20 bg-rose-400/10 py-3 text-sm text-rose-300"
          >
            <XCircle size={17} />
            Reject & Block
          </button>

          <button
            onClick={onApprove}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3 text-sm font-semibold text-[#061018]"
          >
            <Check size={17} />
            Approve Action
          </button>
        </div>
      )}
    </Modal>
  );
}

/* ---------------- AGENT MODAL ---------------- */

function AgentModal({ agent, onClose }) {
  return (
    <Modal onClose={onClose}>
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
          <Bot size={25} />
        </div>

        <div>
          <h2 className="text-2xl font-bold">{agent.name}</h2>
          <p className="text-sm text-slate-500">{agent.type}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Decision title="Trust Score" value={`${agent.trust}%`} />
        <Decision title="Risk Level" value={agent.risk} />
      </div>

      <div className="mt-6">
        <p className="mb-3 text-sm font-semibold">Delegated Capabilities</p>

        <div className="space-y-2">
          {agent.permissions.map((permission) => (
            <div
              key={permission}
              className="flex items-center gap-2 rounded-xl bg-emerald-400/5 p-3 text-sm text-emerald-300"
            >
              <Check size={15} />
              {permission}
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}

/* ---------------- COMPONENTS ---------------- */

function PageTitle({ label, title, description, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mb-8">
        <p className="mb-2 text-sm text-cyan-400">{label}</p>
        <h2 className="text-4xl font-bold">{title}</h2>
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      </div>

      {children}
    </motion.div>
  );
}

function Stat({ icon: Icon, title, value, text }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
          <Icon size={20} />
        </div>

        <ArrowUpRight size={17} className="text-slate-600" />
      </div>

      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
      <p className="mt-2 text-xs text-slate-600">{text}</p>
    </motion.div>
  );
}

function RiskChart() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
      <div className="mb-4 flex justify-between">
        <div>
          <h3 className="font-semibold">AI Risk Analysis</h3>
          <p className="text-xs text-slate-500">
            Risk activity across autonomous agents
          </p>
        </div>

        <span className="rounded-lg bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
          LIVE
        </span>
      </div>

      <svg viewBox="0 0 520 220" className="h-[245px] w-full">
        {[40, 80, 120, 160, 200].map((y) => (
          <line
            key={y}
            x1="20"
            x2="500"
            y1={y}
            y2={y}
            stroke="rgba(255,255,255,.06)"
          />
        ))}

        <polyline
          points="20,180 100,135 180,150 260,95 340,125 420,165 500,145"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
          (day, index) => (
            <text
              key={day}
              x={20 + index * 80}
              y="218"
              fill="#475569"
              fontSize="11"
              textAnchor="middle"
            >
              {day}
            </text>
          )
        )}
      </svg>
    </div>
  );
}

function BlockchainCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/[0.08] to-white/[0.02] p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
          <Network size={20} />
        </div>

        <div>
          <h3 className="font-semibold">Verification Layer</h3>
          <p className="text-xs text-slate-500">Blockchain activity</p>
        </div>
      </div>

      {[
        "Permission verified",
        "Agent identity registered",
        "Delegation recorded",
        "Audit proof stored",
      ].map((item, i) => (
        <div
          key={item}
          className="mb-3 flex items-center justify-between rounded-xl bg-black/10 p-3"
        >
          <div>
            <p className="font-mono text-xs text-violet-300">
              0x{(i + 7).toString(16)}91...c42f
            </p>
            <p className="mt-1 text-xs text-slate-500">{item}</p>
          </div>

          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>
      ))}

      <div className="mt-4 rounded-xl bg-emerald-400/5 p-3 text-xs text-emerald-300">
        ✓ Verification network operational
      </div>
    </div>
  );
}

function AuditCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
      <h3 className="font-semibold">Recent Audit Logs</h3>
      <p className="mt-1 text-xs text-slate-500">Verifiable activity trail</p>

      {[
        ["Payment Agent", "Transaction approved"],
        ["Research Agent", "Data access granted"],
        ["Support Agent", "Approval requested"],
        ["Trading Agent", "Action blocked"],
      ].map(([agent, action], i) => (
        <div key={agent} className="mt-5 flex gap-3">
          <div className="rounded-lg bg-cyan-400/10 p-2 text-cyan-300">
            <Activity size={15} />
          </div>

          <div>
            <p className="text-sm font-semibold">{agent}</p>
            <p className="text-xs text-slate-500">{action}</p>
            <p className="mt-1 text-[11px] text-slate-600">
              {i + 2} min ago
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function RiskBadge({ value }) {
  const style =
    value === "Low"
      ? "bg-emerald-400/10 text-emerald-300"
      : value === "Medium"
      ? "bg-yellow-400/10 text-yellow-300"
      : "bg-rose-400/10 text-rose-300";

  return (
    <span className={`w-fit rounded-lg px-2.5 py-1 text-xs ${style}`}>
      {value}
    </span>
  );
}

function Status({ value }) {
  const style =
    value === "Approved" || value === "Active"
      ? "text-emerald-300"
      : value === "Pending"
      ? "text-yellow-300"
      : "text-rose-300";

  return <span className={`text-xs ${style}`}>{value}</span>;
}

function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-2xl rounded-3xl border border-white/10 bg-[#101827] p-7 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
        >
          <X size={19} />
        </button>

        {children}
      </motion.div>
    </div>
  );
}

function Decision({ title, value }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/10 p-4">
      <p className="text-xs text-slate-500">{title}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}

function Notification({ text }) {
  return (
    <div className="mb-2 rounded-xl bg-white/[0.03] p-3 text-sm text-slate-300">
      <Zap size={14} className="mr-2 inline text-cyan-400" />
      {text}
    </div>
  );
}

function Setting({ title, description }) {
  const [on, setOn] = useState(true);

  return (
    <div className="flex items-center justify-between border-b border-white/10 py-5">
      <div>
        <p className="font-medium">{title}</p>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>

      <button
        onClick={() => setOn(!on)}
        className={`relative h-7 w-12 rounded-full ${
          on ? "bg-cyan-400" : "bg-slate-700"
        }`}
      >
        <motion.span
          animate={{ x: on ? 22 : 3 }}
          className="absolute left-0 top-1 h-5 w-5 rounded-full bg-white"
        />
      </button>
    </div>
  );
}

function EmptyState({ icon: Icon, title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-16 text-center">
      <Icon size={40} className="mx-auto text-emerald-400" />
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-slate-500">{text}</p>
    </div>
  );
}

function AnalyticsCard({ icon: Icon, title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
      <div className="w-fit rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
        <Icon size={20} />
      </div>
      <p className="mt-5 text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </div>
  );
}

function Bar({ label, value }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-xs">
        <span className="text-slate-400">{label}</span>
        <span className="text-cyan-300">{value}%</span>
      </div>

      <div className="h-2 rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className="h-full rounded-full bg-cyan-400"
        />
      </div>
    </div>
  );
}

export default App;