const { useState } = React;

function App() {
    const [currentPage, setCurrentPage] = useState('home');

    const navItems = [
        { id: 'home', label: '首页', icon: 'fas fa-home' },
        { id: 'gdg', label: 'GDG & DevFest', icon: 'fas fa-users' },
        { id: 'devtools', label: 'DevTools MCP', icon: 'fas fa-tools' },
        { id: 'about', label: '关于我', icon: 'fas fa-user' }
    ];

    return (
        <div className="min-h-screen">
            {/* Navigation */}
            <nav className="glass-effect sticky top-0 z-50 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex items-center gap-2">
                            <i className="fas fa-rocket text-2xl gradient-text"></i>
                            <span className="text-xl font-bold gradient-text">DevFest Workshop</span>
                        </div>
                        <div className="flex gap-8">
                            {navItems.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => setCurrentPage(item.id)}
                                    className={`transition-smooth flex items-center gap-2 pb-2 ${
                                        currentPage === item.id
                                            ? 'nav-active'
                                            : 'text-gray-600 hover:text-gray-900'
                                    }`}
                                >
                                    <i className={item.icon}></i>
                                    <span>{item.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {currentPage === 'home' && <HomePage />}
                {currentPage === 'gdg' && <GDGPage />}
                {currentPage === 'devtools' && <DevToolsPage />}
                {currentPage === 'about' && <AboutPage />}
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-200 glass-effect mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        <div>
                            <h3 className="text-lg font-bold gradient-text mb-4">DevFest Workshop</h3>
                            <p className="text-gray-600">探索 Chrome DevTools MCP Server 的无限可能</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-4">快速链接</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li><a href="#" className="hover:text-gray-900 transition-smooth">GDG 社区</a></li>
                                <li><a href="#" className="hover:text-gray-900 transition-smooth">DevFest</a></li>
                                <li><a href="#" className="hover:text-gray-900 transition-smooth">Chrome DevTools</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-4">联系方式</h3>
                            <div className="flex gap-4">
                                <a href="https://twitter.com/SiinXu" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 transition-smooth text-xl">
                                    <i className="fab fa-x-twitter"></i>
                                </a>
                                <a href="#" className="text-gray-600 hover:text-gray-900 transition-smooth text-xl">
                                    <i className="fab fa-github"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-200 pt-8 text-center text-gray-500">
                        <p>&copy; 2025 Google DevFest Workshop. Designed with <span className="text-gray-900">♥</span> by Siin</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

function HomePage() {
    return (
        <div className="space-y-16 fade-in">
            {/* Hero Section */}
            <section className="relative py-20">
                <div className="relative text-center space-y-8">
                    <h1 className="text-6xl md:text-7xl font-bold gradient-text animate-float">
                        Chrome DevTools MCP Server
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
                        探索下一代开发工具的无限可能性
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                        <button className="glass-effect hover-glow px-8 py-4 rounded-lg font-semibold text-gray-900 border border-gray-900">
                            <i className="fas fa-play mr-2"></i>了解更多
                        </button>
                        <button className="bg-gray-900 hover-glow px-8 py-4 rounded-lg font-semibold text-white">
                            <i className="fas fa-ticket mr-2"></i>立即报名
                        </button>
                    </div>
                </div>
            </section>

            {/* Event Info */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-effect glow-effect p-8 rounded-xl hover-glow">
                    <div className="text-4xl gradient-text mb-4">
                        <i className="fas fa-calendar-days"></i>
                    </div>
                    <h3 className="text-xl font-bold mb-2">活动时间</h3>
                    <p className="text-gray-700">2025年11月22日</p>
                    <p className="text-gray-600 text-sm mt-2">周六全天</p>
                </div>

                <div className="glass-effect glow-effect p-8 rounded-xl hover-glow">
                    <div className="text-4xl gradient-text mb-4">
                        <i className="fas fa-map-location-dot"></i>
                    </div>
                    <h3 className="text-xl font-bold mb-2">活动地点</h3>
                    <p className="text-gray-700">上海</p>
                    <p className="text-gray-600 text-sm mt-2">中国</p>
                </div>

                <div className="glass-effect glow-effect p-8 rounded-xl hover-glow">
                    <div className="text-4xl gradient-text mb-4">
                        <i className="fas fa-users"></i>
                    </div>
                    <h3 className="text-xl font-bold mb-2">参与社区</h3>
                    <p className="text-gray-700">Google Developers</p>
                    <p className="text-gray-600 text-sm mt-2">GDG 社区</p>
                </div>
            </section>

            {/* Highlights */}
            <section className="space-y-8">
                <h2 className="text-4xl font-bold gradient-text text-center">Workshop 亮点</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="card-gradient glass-effect p-8 rounded-xl border border-gray-300 hover-glow">
                        <h3 className="text-2xl font-bold mb-4 text-gray-900">
                            <i className="fas fa-brain mr-3"></i>深度学习
                        </h3>
                        <p className="text-gray-700">深入了解 Chrome DevTools MCP Server 的核心原理和最佳实践</p>
                    </div>

                    <div className="card-gradient glass-effect p-8 rounded-xl border border-gray-300 hover-glow">
                        <h3 className="text-2xl font-bold mb-4 text-gray-900">
                            <i className="fas fa-code mr-3"></i>实战演练
                        </h3>
                        <p className="text-gray-700">通过实际项目案例，掌握开发工具的高级用法</p>
                    </div>

                    <div className="card-gradient glass-effect p-8 rounded-xl border border-gray-300 hover-glow">
                        <h3 className="text-2xl font-bold mb-4 text-gray-900">
                            <i className="fas fa-network-wired mr-3"></i>社区交流
                        </h3>
                        <p className="text-gray-700">与来自全球的开发者交流经验，拓展技术视野</p>
                    </div>

                    <div className="card-gradient glass-effect p-8 rounded-xl border border-gray-300 hover-glow">
                        <h3 className="text-2xl font-bold mb-4 text-gray-900">
                            <i className="fas fa-rocket mr-3"></i>创新应用
                        </h3>
                        <p className="text-gray-700">探索 MCP Server 在实际开发中的创新应用场景</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

function GDGPage() {
    return (
        <div className="space-y-12 fade-in">
            <div className="text-center space-y-4 mb-12">
                <h1 className="text-5xl font-bold gradient-text">GDG 与 DevFest</h1>
                <p className="text-xl text-gray-700">了解全球开发者社区的力量</p>
            </div>

            <section className="glass-effect p-12 rounded-2xl border border-gray-200">
                <h2 className="text-3xl font-bold mb-6 text-gray-900">
                    <i className="fas fa-users mr-3"></i>什么是 GDG？
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Google Developers Group (GDG) 是由热情的开发者组成的本地社区，致力于分享 Google 技术和最佳实践。GDG 遍布全球，为开发者提供学习、交流和协作的平台。
                </p>
                <ul className="mt-6 space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                        <span className="text-gray-900 mt-1">✓</span>
                        <span>学习最新的 Google 技术和开发工具</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="text-gray-900 mt-1">✓</span>
                        <span>与志同道合的开发者建立联系</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="text-gray-900 mt-1">✓</span>
                        <span>参与技术分享和讨论</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="text-gray-900 mt-1">✓</span>
                        <span>获得职业发展的机会</span>
                    </li>
                </ul>
            </section>

            <section className="glass-effect p-12 rounded-2xl border border-gray-200">
                <h2 className="text-3xl font-bold mb-6 text-gray-900">
                    <i className="fas fa-star mr-3"></i>Google DevFest
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    Google DevFest 是全球最大的开发者盛会，由 GDG 社区组织。每年，DevFest 在全球各地举办数百场活动，汇聚了来自世界各地的开发者、设计师和创新者。
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                    <div className="card-gradient p-6 rounded-lg border border-gray-300">
                        <div className="text-3xl text-gray-900 mb-3">
                            <i className="fas fa-globe"></i>
                        </div>
                        <h3 className="font-bold mb-2">全球规模</h3>
                        <p className="text-gray-700 text-sm">覆盖全球 150+ 个国家和地区</p>
                    </div>
                    <div className="card-gradient p-6 rounded-lg border border-gray-300">
                        <div className="text-3xl text-gray-900 mb-3">
                            <i className="fas fa-people-group"></i>
                        </div>
                        <h3 className="font-bold mb-2">社区驱动</h3>
                        <p className="text-gray-700 text-sm">由热情的 GDG 志愿者组织</p>
                    </div>
                    <div className="card-gradient p-6 rounded-lg border border-gray-300">
                        <div className="text-3xl text-gray-900 mb-3">
                            <i className="fas fa-lightbulb"></i>
                        </div>
                        <h3 className="font-bold mb-2">创新技术</h3>
                        <p className="text-gray-700 text-sm">展示最新的 Google 技术和趋势</p>
                    </div>
                </div>
            </section>

            <section className="glass-effect p-12 rounded-2xl border border-gray-200">
                <h2 className="text-3xl font-bold mb-6 text-gray-900">
                    <i className="fas fa-calendar-check mr-3"></i>DevFest 活动内容
                </h2>
                <div className="space-y-4">
                    <div className="flex items-start gap-4 pb-4 border-b border-gray-300">
                        <div className="text-2xl">🎤</div>
                        <div>
                            <h3 className="font-bold text-lg mb-1">主题演讲</h3>
                            <p className="text-gray-700">来自 Google 和业界领袖的精彩分享</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 pb-4 border-b border-gray-300">
                        <div className="text-2xl">💻</div>
                        <div>
                            <h3 className="font-bold text-lg mb-1">技术工作坊</h3>
                            <p className="text-gray-700">深入学习特定技术的实战课程</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 pb-4 border-b border-gray-300">
                        <div className="text-2xl">🤝</div>
                        <div>
                            <h3 className="font-bold text-lg mb-1">社区交流</h3>
                            <p className="text-gray-700">与开发者、设计师和创新者互动</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="text-2xl">🏆</div>
                        <div>
                            <h3 className="font-bold text-lg mb-1">竞赛和奖励</h3>
                            <p className="text-gray-700">展示你的技能，赢取奖励</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function DevToolsPage() {
    return (
        <div className="space-y-12 fade-in">
            <div className="text-center space-y-4 mb-12">
                <h1 className="text-5xl font-bold gradient-text">Chrome DevTools MCP Server</h1>
                <p className="text-xl text-gray-700">下一代开发工具的革命</p>
            </div>

            <section className="glass-effect p-12 rounded-2xl border border-gray-200">
                <h2 className="text-3xl font-bold mb-6 text-gray-900">
                    <i className="fas fa-info-circle mr-3"></i>什么是 MCP Server？
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    Model Context Protocol (MCP) Server 是一个创新的开发工具架构，它允许 AI 助手和开发工具通过标准化的接口进行通信。Chrome DevTools MCP Server 将强大的浏览器调试功能与 AI 能力相结合。
                </p>
                <div className="bg-gray-100 p-6 rounded-lg border border-gray-300 mt-6">
                    <p className="text-gray-800 italic">
                        "MCP Server 代表了开发工具的未来——让 AI 和人类开发者能够无缝协作，提高开发效率。"
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-3xl font-bold gradient-text">核心功能</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="card-gradient glass-effect p-8 rounded-xl border border-gray-300 hover-glow">
                        <div className="text-4xl text-gray-900 mb-4">
                            <i className="fas fa-bug"></i>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">高级调试</h3>
                        <p className="text-gray-700">利用 Chrome DevTools 的强大调试能力，配合 AI 分析，快速定位和解决问题</p>
                    </div>

                    <div className="card-gradient glass-effect p-8 rounded-xl border border-gray-300 hover-glow">
                        <div className="text-4xl text-gray-900 mb-4">
                            <i className="fas fa-chart-line"></i>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">性能分析</h3>
                        <p className="text-gray-700">深入分析应用性能，获得 AI 驱动的优化建议</p>
                    </div>

                    <div className="card-gradient glass-effect p-8 rounded-xl border border-gray-300 hover-glow">
                        <div className="text-4xl text-gray-900 mb-4">
                            <i className="fas fa-network-wired"></i>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">网络监控</h3>
                        <p className="text-gray-700">实时监控网络请求，智能识别潜在问题</p>
                    </div>

                    <div className="card-gradient glass-effect p-8 rounded-xl border border-gray-300 hover-glow">
                        <div className="text-4xl text-gray-900 mb-4">
                            <i className="fas fa-code"></i>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">代码检查</h3>
                        <p className="text-gray-700">自动检查代码质量，提供改进建议</p>
                    </div>
                </div>
            </section>

            <section className="glass-effect p-12 rounded-2xl border border-gray-200">
                <h2 className="text-3xl font-bold mb-8 text-gray-900">
                    <i className="fas fa-rocket mr-3"></i>应用场景
                </h2>
                <div className="space-y-6">
                    <div className="flex gap-6 items-start">
                        <div className="flex-shrink-0">
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-800">
                                <i className="fas fa-mobile text-white"></i>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Web 应用开发</h3>
                            <p className="text-gray-700">加速 Web 应用的开发和调试流程，提高开发效率</p>
                        </div>
                    </div>

                    <div className="flex gap-6 items-start">
                        <div className="flex-shrink-0">
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-800">
                                <i className="fas fa-brain text-white"></i>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">AI 辅助开发</h3>
                            <p className="text-gray-700">与 AI 助手协作，获得智能代码建议和问题诊断</p>
                        </div>
                    </div>

                    <div className="flex gap-6 items-start">
                        <div className="flex-shrink-0">
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-800">
                                <i className="fas fa-chart-bar text-white"></i>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">性能优化</h3>
                            <p className="text-gray-700">系统化地分析和优化应用性能，提升用户体验</p>
                        </div>
                    </div>

                    <div className="flex gap-6 items-start">
                        <div className="flex-shrink-0">
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-800">
                                <i className="fas fa-shield text-white"></i>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">安全审计</h3>
                            <p className="text-gray-700">识别安全漏洞和最佳实践违规，保护应用安全</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function AboutPage() {
    return (
        <div className="space-y-12 fade-in">
            <div className="text-center space-y-4 mb-12">
                <h1 className="text-5xl font-bold gradient-text">关于我</h1>
                <p className="text-xl text-gray-700">Siin - AI PM & Vibe Designer</p>
            </div>

            {/* Profile Card */}
            <section className="glass-effect p-12 rounded-2xl border border-gray-200 max-w-2xl mx-auto">
                <div className="text-center mb-8">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
                        <i className="fas fa-user text-5xl text-white"></i>
                    </div>
                    <h2 className="text-4xl font-bold gradient-text mb-2">Siin</h2>
                    <p className="text-xl text-gray-900 mb-4">AI Product Manager</p>
                    <p className="text-gray-700">Vibe Designer | Tech Enthusiast | Community Builder</p>
                </div>
            </section>

            {/* About Content */}
            <section className="glass-effect p-12 rounded-2xl border border-gray-200">
                <h2 className="text-3xl font-bold mb-6 text-gray-900">
                    <i className="fas fa-star mr-3"></i>我的故事
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    我是一名 AI 产品经理，对开发工具和开发者体验充满热情。我相信好的工具不仅能提高开发效率，更能改善开发者的工作体验。
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                    作为一名 Vibe Designer，我致力于创造具有良好用户体验和视觉美感的产品。我相信设计不仅仅是外观，更是如何让用户感到愉悦和高效。
                </p>
            </section>

            {/* Skills & Interests */}
            <section className="space-y-6">
                <h2 className="text-3xl font-bold gradient-text">专业领域</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="card-gradient glass-effect p-8 rounded-xl border border-gray-300 hover-glow">
                        <h3 className="text-2xl font-bold mb-4 text-gray-900">
                            <i className="fas fa-brain mr-3"></i>AI & 产品
                        </h3>
                        <ul className="space-y-2 text-gray-700">
                            <li>✓ AI 产品策略</li>
                            <li>✓ 用户研究与分析</li>
                            <li>✓ 产品设计与迭代</li>
                            <li>✓ 开发者工具设计</li>
                        </ul>
                    </div>

                    <div className="card-gradient glass-effect p-8 rounded-xl border border-gray-300 hover-glow">
                        <h3 className="text-2xl font-bold mb-4 text-gray-900">
                            <i className="fas fa-palette mr-3"></i>Vibe Design
                        </h3>
                        <ul className="space-y-2 text-gray-700">
                            <li>✓ 用户体验设计</li>
                            <li>✓ 视觉设计</li>
                            <li>✓ 品牌建设</li>
                            <li>✓ 社区运营</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section className="glass-effect p-12 rounded-2xl border border-gray-200 text-center">
                <h2 className="text-3xl font-bold mb-8 text-gray-900">
                    <i className="fas fa-handshake mr-3"></i>联系我
                </h2>
                <p className="text-gray-700 text-lg mb-8">
                    欢迎通过以下方式与我联系，讨论产品、设计或任何有趣的想法！
                </p>
                <div className="flex justify-center gap-6">
                    <a href="https://twitter.com/SiinXu" target="_blank" rel="noopener noreferrer" className="glass-effect hover-glow px-6 py-3 rounded-lg text-gray-900 border border-gray-900 flex items-center gap-2">
                        <i className="fab fa-x-twitter"></i>
                        <span>X (Twitter)</span>
                    </a>
                    <a href="#" className="glass-effect hover-glow px-6 py-3 rounded-lg text-gray-900 border border-gray-900 flex items-center gap-2">
                        <i className="fab fa-github"></i>
                        <span>GitHub</span>
                    </a>
                </div>
            </section>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));
