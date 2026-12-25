"use client";

import { useEffect, useState } from "react";
import { UserButton } from "@clerk/nextjs";
import Config from "./config/Config";
import Inventory from "./inventory/Inventory/Inventory";
import Receiving from "./receiving/Receiving";
import Shipping from "./shipping/Shipping";
import Tools from "./tools/Tools";

import "./Toolbar.css";

const sections = [
  { id: "INVENTORY", label: "Inventory", icon: "inventory" },
  { id: "RECEIVING", label: "Receiving", icon: "receiving" },
  { id: "SHIPPING", label: "Shipping", icon: "shipping" },
  { id: "TOOLS", label: "Tools", icon: "tools" },
  { id: "CONFIG", label: "Configuration", icon: "config" },
];

const heroCopy = {
  INVENTORY: ["Stock control", "Monitor positions, movements and exceptions across the warehouse."],
  RECEIVING: ["Inbound control", "Track arrivals, dock activity and receiving work."],
  SHIPPING: ["Outbound control", "Coordinate shipments, staging and dispatch activity."],
  TOOLS: ["Operations tools", "Plan work, review performance and manage daily activity."],
  CONFIG: ["System setup", "Configure warehouse locations, doors and operating variables."],
};

const Icon = ({ name }) => {
  const paths = {
    inventory: <><path d="M4 7h16v13H4z" /><path d="M8 7V4h8v3M8 11h8M8 15h5" /></>,
    receiving: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
    shipping: <><path d="M3 6h11v11H3z" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="7" cy="19" r="2" /><circle cx="18" cy="19" r="2" /></>,
    tools: <><path d="m14.7 6.3 3 3-8.4 8.4-3 1 1-3z" /><path d="M13 5l2-2 5 5-2 2" /></>,
    config: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z" /></>,
  };

  return (
    <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
};

const Toolbar = () => {
  const [activeTab, setActiveTab] = useState("INVENTORY");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authControlsMounted, setAuthControlsMounted] = useState(false);

  useEffect(() => {
    setAuthControlsMounted(true);
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case "INVENTORY": return <Inventory />;
      case "SHIPPING": return <Shipping />;
      case "RECEIVING": return <Receiving />;
      case "TOOLS": return <Tools />;
      case "CONFIG": return <Config />;
      default: return null;
    }
  };

  const activeSection = sections.find((section) => section.id === activeTab);

  const selectSection = (id) => {
    setActiveTab(id);
    setSidebarOpen(false);
  };

  return (
    <div className="wms-app">
      <aside className={`wms-sidebar ${sidebarOpen ? "is-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">GB</div>
          <div>
            <div className="brand-name">Great Blue</div>
            <div className="brand-subtitle">Warehouse system</div>
          </div>
        </div>

        <nav className="primary-navigation" aria-label="Primary navigation">
          <div className="nav-caption">Workspace</div>
          {sections.map((section) => (
            <button
              type="button"
              key={section.id}
              className={`nav-item ${activeTab === section.id ? "active" : ""}`}
              onClick={() => selectSection(section.id)}
            >
              <Icon name={section.icon} />
              <span>{section.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="system-status"><span /> System operational</div>
        </div>
      </aside>

      {sidebarOpen && <button className="sidebar-backdrop" type="button" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}

      <div className="wms-workspace">
        <header className="wms-header">
          <button className="mobile-menu" type="button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation">
            <span /><span /><span />
          </button>
          <div className="page-heading">
            <h1>{activeSection.label}</h1>
            <p>Great Blue operations</p>
          </div>
          <div className="header-actions">
            <div className="environment-pill">Production</div>
            {authControlsMounted && <UserButton afterSignOutUrl="/" />}
          </div>
        </header>

        <main className="wms-main">
          <section className="workspace-titlebar">
            <div>
              <div className="titlebar-eyebrow">Great Blue / {activeSection.label}</div>
              <h2>{heroCopy[activeTab][0]}</h2>
            </div>
            <p>{heroCopy[activeTab][1]}</p>
          </section>
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
};

export default Toolbar;
