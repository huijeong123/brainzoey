# User Context Templates

> **Purpose**: Templates for creating user-specific context that agents use for decision-making
> **Version**: 1.0.0
> **Usage**: Copy these templates to `.claude/user/{username}/` and customize

---

## Directory Structure

```
.claude/user/
├── _template/              # Git tracked (templates)
│   ├── README.md           # This file
│   ├── _meta-template.md   # Summary template
│   └── patterns-template.md # Patterns template
│
└── {username}/             # Git ignored (personal)
    ├── _meta/
    │   ├── summary.md      # Always loaded by agents
    │   └── profile.json    # Structured data
    │
    ├── patterns/           # Context-specific loading
    │   ├── decision-making.md
    │   ├── communication.md
    │   └── problem-solving.md
    │
    └── portfolio/          # Rarely loaded
        ├── identity/
        ├── professional/
        └── reflections/
```

---

## Quick Start

### Option 1: Auto-generate (Recommended)

Agent can auto-generate initial files based on CLAUDE.md:

```bash
# Agent will create:
# - _meta/summary.md (from CLAUDE.md)
# - patterns/ files (basic structure)
```

### Option 2: Manual Copy

```bash
# Copy templates
cp .claude/user/_template/_meta-template.md .claude/user/{username}/_meta/summary.md
cp .claude/user/_template/patterns-template.md .claude/user/{username}/patterns/decision-making.md

# Customize
# Edit files with your preferences
```

---

## Files Overview

### _meta/summary.md (Tier 1: Always Load)

**Purpose**: Quick overview for all agents
**Size**: < 5KB
**Content**:
- Core values
- Capabilities summary
- Decision patterns summary
- Communication style summary

### patterns/ (Tier 2: Context-Specific)

**Purpose**: Detailed patterns for specific work types
**Size**: 10-20KB each
**Files**:
- `decision-making.md`: Architecture, tech stack, trade-offs
- `communication.md`: Tone, detail level, examples
- `problem-solving.md`: Debugging, analysis, refactoring

### portfolio/ (Tier 3: Rarely)

**Purpose**: Deep background for special contexts
**Size**: 50KB+
**Usage**: Only when agents need deep understanding

---

## Privacy & Git

**Git Tracked**:
- `_template/` (templates for everyone)

**Git Ignored**:
- `{username}/` (personal context)

**Security**:
- User context is local-only
- Never committed to repository
- Agents use for decision-making, not sharing

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial templates |

---
