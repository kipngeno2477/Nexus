import React from 'react'
import { ShieldCheck, BookOpen, ChevronDown, Menu } from 'lucide-react'

export default function TopNav({ onOpenKb, onOpenMenu, menuOpen = false }) {
  return (
    <header className="nexus-top-nav">
      {/* Mobile/tablet only: menu button + compact brand (the sidebar becomes a drawer) */}
      <div className="mobile-nav-start">
        <button
          type="button"
          className="btn-mobile-menu"
          onClick={onOpenMenu}
          aria-label="Open menu"
          aria-controls="nexus-sidebar"
          aria-expanded={menuOpen}
        >
          <Menu size={20} />
        </button>
        <div className="mobile-brand" aria-hidden="true">
          <span className="mobile-brand-mark">N</span>
          <span className="mobile-brand-name">Nexus</span>
        </div>
      </div>

      {/* Trust Badge */}
      <div className="trust-pill" title="Verified against statutory Kenya legislation">
        <ShieldCheck size={16} className="trust-icon" />
        <span className="trust-text">Trusted Legal Information • 24/7</span>
      </div>

      {/* Right Actions */}
      <div className="top-nav-actions">
        <button
          type="button"
          className="btn-kb-dropdown"
          onClick={onOpenKb}
          title="Open statutory knowledge base documents"
        >
          <BookOpen size={16} className="kb-icon" />
          <span className="kb-label">Knowledge Base</span>
          <ChevronDown size={14} className="kb-chevron" />
        </button>
      </div>
    </header>
  )
}
