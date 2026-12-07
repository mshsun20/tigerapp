import React from 'react'
import { allApps } from "../data/Applications";

// const Dashboard = () => {
//     const [filter, setFilter] = React.useState("all");
//     const [search, setSearch] = React.useState("");

//     const liveApps = React.memo(() => allApps?.filter(a => a.status === "live"), [allApps]);
//     const progressApps = React.memo(() => allApps?.filter(a => a.status === "progress"), [allApps]);

//     // filter + search
//     const filteredLiveApps = liveApps.filter((app) =>
//         app.name.toLowerCase().includes(search.toLowerCase())
//     );
//     const filteredProgressApps = progressApps.filter((app) =>
//         app.name.toLowerCase().includes(search.toLowerCase())
//     );

//     // Fade-up animation for cards
//     React.useEffect(() => {
//         const cards = document.querySelectorAll(".card");
//         cards.forEach((c, i) => {
//             c.style.animation = `fadeUp .48s cubic-bezier(.2,.9,.2,1) ${i * 60}ms both`;
//         });
//     }, [filter, search]);

//     const AppIcon = ({ name }) => {
//         const initials = name
//             .split(" ")
//             .map((w) => w[0])
//             .slice(0, 2)
//             .join("")
//             .toUpperCase();
//         return <div className="app-icon">{initials}</div>;
//     };

//     const LiveCard = ({ app }) => (
//         <article className="card live-card" data-name={app.name.toLowerCase()}>
//             <div className="meta">
//                 <AppIcon name={app.name} />
//                 <div>
//                     <div className="app-name">{app.name}</div>
//                     <div className="app-sub">{app.id}</div>
//                 </div>
//             </div>

//             <div className="foot">
//                 <div className="links">
//                     <a
//                         className="btn q"
//                         href={app.q}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                     >
//                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
//                             <path
//                                 d="M3 12h18"
//                                 stroke="currentColor"
//                                 strokeWidth="1.6"
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                             />
//                         </svg>
//                         Q Server
//                     </a>

//                     {app.p ? (
//                         <a
//                             className="btn p"
//                             href={app.p}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                         >
//                             <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
//                                 <path
//                                     d="M12 5v14"
//                                     stroke="currentColor"
//                                     strokeWidth="1.6"
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                 />
//                             </svg>
//                             P Server
//                         </a>
//                     ) : (
//                         <button className="btn disabled" disabled>
//                             <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
//                                 <path
//                                     d="M3 12h18"
//                                     stroke="currentColor"
//                                     strokeWidth="1.6"
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                 />
//                             </svg>
//                             Not Yet Live
//                         </button>
//                     )}
//                 </div>
//             </div>
//         </article>
//     );

//     const ProgressCard = ({ app }) => (
//         <article className="card progress-card" data-name={app.name.toLowerCase()}>
//             <div className="meta">
//                 <AppIcon name={app.name} />
//                 <div>
//                     <div className="app-name">{app.name}</div>
//                     <div className="app-sub">In development</div>
//                 </div>
//             </div>

//             <div className="status">
//                 <div className="progress-bar">
//                     <div
//                         className="progress-fill"
//                         style={{ width: `${Math.min(100, app.pct)}%` }}
//                     ></div>
//                 </div>
//             </div>

//             <div className="foot">
//                 <div style={{ fontWeight: 700 }}>{app.pct}%</div>
//             </div>
//         </article>
//     );

//     return (
//         <div className="page-wrapper">
//             <div className="container">
//                 <header>
//                     <div className="brand">
//                         <img src="/shyamlogo.png" alt="Shyam Metalics Logo" className="logo-img" />
//                         <div>
//                             <div className="title">Shyam Digital Portal</div>
//                             <div style={{ fontSize: 13, color: "var(--grey-700)" }}>
//                                 Centralized access to internal applications
//                             </div>
//                         </div>
//                     </div>


//                     <div className="greeting">
//                         <div className="welcome">Welcome to Tiger Digital Application</div>
//                     </div>
//                 </header>

//                 <div className="controls">
//                     <div className="search" role="search">
//                         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.7 }}>
//                             <path
//                                 d="M21 21l-4.35-4.35"
//                                 stroke="#6b7280"
//                                 strokeWidth="1.6"
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                             ></path>
//                             <circle
//                                 cx="11"
//                                 cy="11"
//                                 r="6"
//                                 stroke="#6b7280"
//                                 strokeWidth="1.6"
//                             ></circle>
//                         </svg>
//                         <input
//                             placeholder="Search applications (eg: Quality, Vendor, Insurance)..."
//                             value={search}
//                             onChange={(e) => setSearch(e.target.value)}
//                         />
//                     </div>

//                     <div className="filters">
//                         {["all", "live", "progress"].map((f) => (
//                             <button
//                                 key={f}
//                                 className={`toggle ${filter === f ? "active" : ""}`}
//                                 onClick={() => setFilter(f)}
//                             >
//                                 {f === "all"
//                                     ? "All"
//                                     : f === "live"
//                                         ? "Live"
//                                         : "In Progress"}
//                             </button>
//                         ))}
//                     </div>
//                 </div>

//                 <main>
//                     {(filter === "all" || filter === "live") && (
//                         <section>
//                             <header>
//                                 <h2>Live Applications</h2>
//                                 <p>Apps currently available — click a server to open in a new tab.</p>
//                             </header>
//                             <div className="grid">
//                                 {filteredLiveApps.map((app) => (
//                                     <LiveCard key={app.id} app={app} />
//                                 ))}
//                             </div>
//                         </section>
//                     )}

//                     {(filter === "all" || filter === "progress") && (
//                         <section>
//                             <header>
//                                 <h2>In-Progress Applications</h2>
//                                 <p>Apps under development and scheduled for release.</p>
//                             </header>
//                             <div className="grid">
//                                 {filteredProgressApps.map((app) => (
//                                     <ProgressCard key={app.id} app={app} />
//                                 ))}
//                             </div>
//                         </section>
//                     )}
//                 </main>

//                 <footer>© 2025 Shyam Group – Internal Portal</footer>
//             </div>
//         </div>
//     )
// }


const Dashboard = () => {
    return (
        <div>Dashboard</div>
    )
}

export default Dashboard