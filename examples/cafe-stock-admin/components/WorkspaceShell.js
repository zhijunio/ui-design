"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { inventoryItems } from "../data/inventory";

const WorkspaceContext = createContext(null);
const workspaceOptions = ["西街店", "东湖店", "烘焙工坊"];
const navigation = [
  { id: "stock", label: "库存管理", icon: "shelves", items: [{ href: "/", label: "库存概览" }, { href: "/suppliers", label: "供应商" }] },
  { id: "buying", label: "采购管理", icon: "receipt", items: [{ href: "/orders", label: "补货单" }] },
];

export function useWorkspace() {
  const value = useContext(WorkspaceContext);
  if (!value) throw new Error("useWorkspace must be used inside WorkspaceShell");
  return value;
}

function Icon({ name, size = 17 }) {
  const shapes = {
    shelves: <><path d="M4 20h16M5 20V7.5l7-4 7 4V20M9 20v-6h6v6" /><path d="M8.5 9.5h.01M15.5 9.5h.01" /></>,
    receipt: <><path d="M6 3.8h12v16.4l-2.4-1.5-2.1 1.5-2.1-1.5-2.2 1.5L6 18.7V3.8Z" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
    truck: <><path d="M3.5 6h10v10h-10zM13.5 9h4l3 3v4h-7z" /><circle cx="7.5" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.3" /><path d="m16 16 4 4" /></>,
    panel: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    down: <path d="m7 10 5 5 5-5" />,
    store: <><path d="M4 10v10h16V10M3 10l2-6h14l2 6" /><path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    moon: <path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.6 8.6 0 1 0 20.4 15.2Z" />,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.5-3.3 2.9-5 7-5s6.5 1.7 7 5" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.1.8-1 1.8-1.3-.5a8 8 0 0 1-1.6.9l-.2 1.4h-2.1l-.3-1.4a8 8 0 0 1-1.6-.9l-1.3.5-1-1.8 1.1-.8a7 7 0 0 1 0-1.9l-1.1-.8 1-1.8 1.3.5a8 8 0 0 1 1.6-.9l.3-1.4h2.1l.2 1.4a8 8 0 0 1 1.6.9l1.3-.5 1 1.8-1.1.8a7 7 0 0 1 0 1.9Z" transform="translate(-2 -2)" /></>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12 4 4L19 6" />,
    command: <><path d="M9 7V5a2 2 0 1 0-2 2h10a2 2 0 1 0-2-2v14a2 2 0 1 0 2-2H7a2 2 0 1 0 2 2V7Z" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</g></svg>;
}

function Mark() {
  return <svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M18 4.5c7.45 0 13.5 6.05 13.5 13.5S25.45 31.5 18 31.5 4.5 25.45 4.5 18 10.55 4.5 18 4.5Z" fill="currentColor" /><path d="M10.5 21.4c4.8-.2 9.9-3.9 14.6-10.2-1.5 6.1-3.1 11.3-8.1 13.2-2.6 1-5.1-.1-6.5-3Z" stroke="var(--color-primary-foreground)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><path d="M11 26c2.1-3.3 5.2-5.9 8.8-7.7" stroke="var(--color-primary-foreground)" strokeWidth="1.6" strokeLinecap="round" /></svg>;
}

function useAnchoredMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const close = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    if (!open) return undefined;
    const focusFrame = requestAnimationFrame(() => {
      rootRef.current?.querySelector('[role^="menuitem"]:not([disabled])')?.focus({ preventScroll: true });
    });
    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) close(true);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key) || !rootRef.current?.contains(document.activeElement)) return;
      const items = [...rootRef.current.querySelectorAll('[role^="menuitem"]:not([disabled])')];
      if (!items.length) return;
      event.preventDefault();
      const current = items.indexOf(document.activeElement);
      const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (current + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items[next].focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return { open, setOpen, close, rootRef, triggerRef };
}

function UserMenu({ placement = "top", onMessage }) {
  const menu = useAnchoredMenu();
  const run = (label) => { menu.close(true); onMessage(`${label}：此演示账户未连接真实服务`); };
  return <div className={`anchored-menu user-menu ${placement}`} ref={menu.rootRef}>
    <button ref={menu.triggerRef} className={placement === "side" ? "user-avatar side-avatar" : "user-avatar top-avatar"} type="button" aria-label="打开林嘉宁的用户菜单" aria-haspopup="menu" aria-expanded={menu.open} aria-controls={`user-menu-${placement}`} onClick={() => menu.setOpen((value) => !value)}>
      <span>林</span>{placement === "top" && <span className="avatar-caret"><Icon name="down" size={13} /></span>}
    </button>
    {menu.open && <div className="menu-surface user-menu-surface" id={`user-menu-${placement}`} role="menu" aria-label="用户菜单">
      <div className="menu-user-summary"><span className="user-avatar menu-avatar">林</span><div><strong>林嘉宁</strong><small>门店店长 · 西街店</small></div></div>
      <button role="menuitem" type="button" onClick={() => run("个人资料")}><Icon name="user" />个人资料</button>
      <button role="menuitem" type="button" onClick={() => run("账户设置")}><Icon name="settings" />账户设置</button>
      <div className="menu-divider" />
      <button role="menuitem" type="button" onClick={() => run("退出登录")}><Icon name="logout" />退出登录</button>
    </div>}
  </div>;
}

export default function WorkspaceShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [workspace, setWorkspace] = useState(workspaceOptions[0]);
  const [workspacePaths, setWorkspacePaths] = useState({});
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [expandedGroup, setExpandedGroup] = useState("stock");
  const [flyoutGroup, setFlyoutGroup] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);
  const [theme, setTheme] = useState("light");
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [commandIndex, setCommandIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [uiReady, setUiReady] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: "low-stock", title: "冷萃滤纸库存为 0", detail: "补货线为 2 盒 · 12 分钟前", href: "/?q=冷萃滤纸", read: false },
    { id: "dairy", title: "全脂鲜奶即将临期", detail: "有一批次将在 3 天内到期 · 1 小时前", href: "/?q=全脂鲜奶", read: false },
    { id: "order", title: "待确认补货草稿", detail: "最近创建的草稿尚未发送 · 今天", href: "/orders", read: false },
  ]);
  const toggleRef = useRef(null);
  const sidebarRef = useRef(null);
  const previousMobileOpen = useRef(false);
  const workspaceMenu = useAnchoredMenu();
  const notificationMenu = useAnchoredMenu();
  const activeGroup = navigation.find((group) => group.items.some((item) => item.href === pathname))?.id ?? "stock";
  const unreadCount = notifications.filter((item) => !item.read).length;

  const workspaceValue = useMemo(() => ({
    orders,
    createOrder(items) {
      const date = new Date();
      const day = `${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
      const number = `CG-${day}-${String(orders.length + 1).padStart(2, "0")}`;
      const total = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
      const order = { id: `${Date.now()}-${orders.length}`, number, createdAt: `${date.getMonth() + 1} 月 ${date.getDate()} 日 · 刚刚`, status: "草稿", items, total };
      setOrders((previous) => [order, ...previous]);
      return order;
    },
  }), [orders]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 720px)");
    const update = () => setIsNarrow(media.matches);
    update();
    media.addEventListener("change", update);
    const storedWorkspace = localStorage.getItem("dou-cang-workspace");
    const storedPaths = JSON.parse(localStorage.getItem("dou-cang-workspace-paths") || "{}");
    if (workspaceOptions.includes(storedWorkspace)) setWorkspace(storedWorkspace);
    setWorkspacePaths(storedPaths);
    setSidebarExpanded(localStorage.getItem("dou-cang-sidebar-expanded") !== "false");
    const storedGroup = localStorage.getItem("dou-cang-expanded-group");
    if (navigation.some((group) => group.id === storedGroup)) setExpandedGroup(storedGroup);
    const storedTheme = localStorage.getItem("dou-cang-theme");
    if (storedTheme === "dark" || storedTheme === "light") setTheme(storedTheme);
    setUiReady(true);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!uiReady) return;
    localStorage.setItem("dou-cang-workspace", workspace);
    localStorage.setItem("dou-cang-sidebar-expanded", String(sidebarExpanded));
    localStorage.setItem("dou-cang-expanded-group", expandedGroup);
    localStorage.setItem("dou-cang-theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [uiReady, workspace, sidebarExpanded, expandedGroup, theme]);

  useEffect(() => {
    if (!uiReady) return;
    const nextPaths = { ...workspacePaths, [workspace]: pathname };
    setWorkspacePaths(nextPaths);
    localStorage.setItem("dou-cang-workspace-paths", JSON.stringify(nextPaths));
  }, [pathname, uiReady]);

  useEffect(() => {
    setExpandedGroup(activeGroup);
  }, [activeGroup]);

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
      if (event.key === "Escape" && mobileOpen) setMobileOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      window.setTimeout(() => sidebarRef.current?.querySelector("button, a")?.focus(), 0);
    } else if (previousMobileOpen.current) {
      toggleRef.current?.focus({ preventScroll: true });
    }
    previousMobileOpen.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    if (!message) return undefined;
    const timer = window.setTimeout(() => setMessage(""), 2600);
    return () => window.clearTimeout(timer);
  }, [message]);

  const pageActions = [
    { id: "page-inventory", kind: "页面", name: "库存概览", href: "/", keywords: "库存 原料 盘点" },
    { id: "page-orders", kind: "页面", name: "补货单", href: "/orders", keywords: "采购 草稿" },
    { id: "page-suppliers", kind: "页面", name: "供应商", href: "/suppliers", keywords: "配送 联系方式" },
    { id: "action-reorder", kind: "操作", name: "开始补货", href: "/", keywords: "新建 补货 采购" },
  ];
  const itemResults = inventoryItems.map((item) => ({ id: item.id, kind: "原料", name: item.name, href: `/?q=${encodeURIComponent(item.name)}`, keywords: `${item.category} ${item.supplier}` }));
  const commandResults = [...pageActions, ...itemResults].filter((item) => `${item.kind} ${item.name} ${item.keywords}`.toLocaleLowerCase("zh-CN").includes(commandQuery.trim().toLocaleLowerCase("zh-CN"))).slice(0, 8);

  function selectCommand(item) {
    setCommandOpen(false);
    setCommandQuery("");
    router.push(item.href);
  }

  function selectWorkspace(nextWorkspace) {
    workspaceMenu.close(true);
    if (nextWorkspace === workspace) return;
    const nextPaths = { ...workspacePaths, [workspace]: pathname };
    setWorkspacePaths(nextPaths);
    localStorage.setItem("dou-cang-workspace-paths", JSON.stringify(nextPaths));
    setWorkspace(nextWorkspace);
    router.push(nextPaths[nextWorkspace] || "/");
    if (isNarrow) setMobileOpen(false);
  }

  function selectNotification(item) {
    setNotifications((current) => current.map((notification) => notification.id === item.id ? { ...notification, read: true } : notification));
    notificationMenu.close(true);
    router.push(item.href);
  }

  const title = pathname === "/orders" ? "补货单" : pathname === "/suppliers" ? "供应商" : "库存";

  return <WorkspaceContext.Provider value={workspaceValue}>
    <div className={`app-shell ${sidebarExpanded ? "is-expanded" : "is-collapsed"} ${mobileOpen ? "is-mobile-open" : ""}`}>
      {mobileOpen && <button className="sidebar-scrim" type="button" aria-label="关闭导航菜单" onClick={() => setMobileOpen(false)} />}
      <aside className="sidebar" id="app-sidebar" ref={sidebarRef} aria-label="侧边导航">
        <div className="sidebar-brand-row">
          <Link className="brand-lockup" href="/" aria-label="豆仓，前往库存"><span className="brand-mark"><Mark /></span><span className="brand-name">豆仓<span>门店工作台</span></span></Link>
          <div className="anchored-menu workspace-menu" ref={workspaceMenu.rootRef}>
            <button ref={workspaceMenu.triggerRef} className="workspace-trigger" type="button" aria-label={`工作区：${workspace}`} title={`工作区：${workspace}`} aria-haspopup="menu" aria-expanded={workspaceMenu.open} aria-controls="workspace-menu" onClick={() => workspaceMenu.setOpen((value) => !value)}>
              <Icon name="store" size={17} /><span className="workspace-trigger-label"><small>当前工作区</small><strong>{workspace}</strong></span><span className="workspace-trigger-caret"><Icon name="down" size={13} /></span>
            </button>
            {workspaceMenu.open && <div className="menu-surface workspace-menu-surface" id="workspace-menu" role="menu" aria-label="切换工作区">
              <div className="menu-section-label">切换工作区</div>
              {workspaceOptions.map((option) => <button key={option} role="menuitemradio" aria-checked={workspace === option} type="button" onClick={() => selectWorkspace(option)}><Icon name="store" size={15} /><span>{option}</span>{workspace === option && <Icon name="check" size={15} />}</button>)}
            </div>}
          </div>
        </div>
        <nav className="side-nav" aria-label="主导航">
          {navigation.map((group) => {
            const active = group.items.some((item) => item.href === pathname);
            const open = sidebarExpanded ? expandedGroup === group.id : flyoutGroup === group.id;
            return <div className={`nav-group ${active ? "has-active" : ""} ${open ? "is-open" : ""}`} key={group.id} onMouseEnter={() => { if (!sidebarExpanded && !isNarrow) setFlyoutGroup(group.id); }} onMouseLeave={() => { if (!sidebarExpanded && !isNarrow) setFlyoutGroup(null); }}>
              <button className="nav-group-trigger" type="button" aria-label={`${group.label}${active ? "，当前页面分组" : ""}`} aria-expanded={open} aria-controls={`nav-group-${group.id}`} title={!sidebarExpanded ? group.label : undefined} onFocus={() => { if (!sidebarExpanded && !isNarrow) setFlyoutGroup(group.id); }} onClick={() => { if (isNarrow) { setMobileOpen(true); setExpandedGroup(group.id); } else if (sidebarExpanded) setExpandedGroup((current) => current === group.id ? "" : group.id); else setFlyoutGroup((current) => current === group.id ? null : group.id); }}>
                <Icon name={group.icon} /><span>{group.label}</span><span className="nav-group-chevron"><Icon name="down" size={14} /></span>
              </button>
              <div className="nav-submenu" id={`nav-group-${group.id}`} role="group" aria-label={`${group.label}页面`} hidden={!open}>
                {group.items.map((item) => <Link className={`nav-link ${pathname === item.href ? "is-active" : ""}`} href={item.href} key={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => { setExpandedGroup(group.id); setFlyoutGroup(null); if (isNarrow) setMobileOpen(false); }}>
                  <span>{item.label}</span>{item.href === "/orders" && orders.length > 0 && <span className="nav-badge">{orders.length}</span>}
                </Link>)}
              </div>
            </div>;
          })}
        </nav>
        <div className="sidebar-foot"><div className="sidebar-user"><div className="sidebar-user-copy"><strong>林嘉宁</strong><span>门店店长</span></div><UserMenu placement="side" onMessage={setMessage} /></div></div>
      </aside>

      <div className="workspace-main">
        <header className="topbar">
          <button ref={toggleRef} className="sidebar-toggle" type="button" aria-label={isNarrow ? (mobileOpen ? "关闭侧边导航" : "打开侧边导航") : (sidebarExpanded ? "折叠侧边导航" : "展开侧边导航")} aria-expanded={isNarrow ? mobileOpen : sidebarExpanded} aria-controls="app-sidebar" onClick={() => isNarrow ? setMobileOpen((value) => !value) : setSidebarExpanded((value) => !value)}><Icon name="panel" size={18} /></button>
          <div className="breadcrumb"><span>{workspace}</span><span className="breadcrumb-separator">/</span><strong>{title}</strong></div>
          <div className="topbar-right">
            <button className="global-search-trigger" type="button" aria-label="全局搜索" onClick={() => setCommandOpen(true)}><Icon name="search" /><span>搜索页面、原料和操作</span><kbd><Icon name="command" size={11} /> K</kbd></button>
            <span className="local-data"><i />本地演示</span>
            <button className="toolbar-icon" type="button" aria-label={theme === "light" ? "切换为深色主题" : "切换为浅色主题"} aria-pressed={theme === "dark"} title={theme === "light" ? "切换为深色主题" : "切换为浅色主题"} onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}><Icon name={theme === "light" ? "moon" : "sun"} /></button>
            <div className="anchored-menu notification-menu" ref={notificationMenu.rootRef}>
              <button ref={notificationMenu.triggerRef} className="toolbar-icon notification-trigger" type="button" aria-label={`通知${unreadCount ? `，${unreadCount} 条未读` : ""}`} aria-haspopup="menu" aria-expanded={notificationMenu.open} aria-controls="notification-menu" onClick={() => notificationMenu.setOpen((value) => !value)}><Icon name="bell" />{unreadCount > 0 && <span className="notification-badge" aria-hidden="true">{unreadCount}</span>}</button>
              {notificationMenu.open && <div className="menu-surface notification-surface" id="notification-menu" role="menu" aria-label="通知">
                <div className="notification-heading"><div><strong>通知</strong><span>{unreadCount} 条未读</span></div><button type="button" role="menuitem" disabled={!unreadCount} onClick={() => setNotifications((current) => current.map((item) => ({ ...item, read: true })))}>全部已读</button></div>
                <div className="notification-list">{notifications.map((item) => <button role="menuitem" className={`notification-item ${item.read ? "is-read" : ""}`} key={item.id} type="button" onClick={() => selectNotification(item)}><i /><span><strong>{item.title}</strong><small>{item.detail}</small></span><Icon name="chevron" size={14} /></button>)}</div>
              </div>}
            </div>
            <UserMenu onMessage={setMessage} />
          </div>
        </header>
        <main className="main-content" id="main-content" tabIndex={-1}>{children}</main>
      </div>
    </div>

    <Dialog open={commandOpen} onOpenChange={(open) => { setCommandOpen(open); if (!open) { setCommandQuery(""); setCommandIndex(0); } }}>
      <DialogContent className="command-dialog sm:max-w-[560px]" showCloseButton={false}>
        <DialogHeader className="command-header"><DialogTitle>全局搜索</DialogTitle><DialogDescription>搜索页面、原料和常用操作。</DialogDescription></DialogHeader>
        <div className="command-input-wrap"><Icon name="search" /><input autoFocus value={commandQuery} onChange={(event) => { setCommandQuery(event.target.value); setCommandIndex(0); }} onKeyDown={(event) => {
          if (event.key === "ArrowDown") { event.preventDefault(); setCommandIndex((current) => Math.min(current + 1, Math.max(commandResults.length - 1, 0))); }
          if (event.key === "ArrowUp") { event.preventDefault(); setCommandIndex((current) => Math.max(current - 1, 0)); }
          if (event.key === "Enter" && commandResults[commandIndex]) { event.preventDefault(); selectCommand(commandResults[commandIndex]); }
        }} placeholder="输入页面、原料名称或操作…" role="combobox" aria-label="全局搜索" aria-expanded="true" aria-controls="command-results" aria-activedescendant={commandResults[commandIndex] ? `command-result-${commandResults[commandIndex].id}` : undefined} /></div>
        <div className="command-results" id="command-results" role="listbox" aria-label="搜索结果">
          {commandResults.length ? commandResults.map((item, index) => <button id={`command-result-${item.id}`} key={item.id} type="button" role="option" aria-selected={commandIndex === index} className={commandIndex === index ? "is-selected" : ""} onMouseEnter={() => setCommandIndex(index)} onClick={() => selectCommand(item)}><span className="command-result-icon"><Icon name={item.kind === "原料" ? "shelves" : item.kind === "操作" ? "command" : "chevron"} size={15} /></span><span>{item.name}</span><small>{item.kind}</small></button>) : <p className="command-empty">没有匹配结果，试试原料名称或页面名。</p>}
        </div>
        <div className="command-hints"><span><kbd>↑</kbd><kbd>↓</kbd> 选择</span><span><kbd>↵</kbd> 打开</span><span><kbd>Esc</kbd> 关闭</span></div>
      </DialogContent>
    </Dialog>
    {message && <div className="toast" role="status" aria-live="polite">{message}</div>}
  </WorkspaceContext.Provider>;
}
