import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'

function Icon({ name, className = "w-5 h-5" }) {
  const icons = {
    home: <><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /></>,
    search: <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
    bell: <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
    clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
    activity: <><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></>,
    chart: <><line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" /></>,
    clipboard: <><rect x="8" y="2" width="8" height="4" rx="1" /><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" /></>,
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  )
}

const schedule = [
  { time: "09:00", subject: "Математика", group: "ИС-21", room: "Ауд. 304" },
  { time: "10:45", subject: "Программирование", group: "ИС-22", room: "Ауд. 118" },
  { time: "13:00", subject: "Базы данных", group: "ИС-21", room: "Ауд. 304" },
  { time: "14:45", subject: "Веб-разработка", group: "ИС-23", room: "Ауд. 201" },
]

const activity = [
  { text: "Иванов И. сдал лабораторную №4", time: "5 мин назад", color: "bg-green-400" },
  { text: "Новое сообщение от Петровой А.", time: "20 мин назад", color: "bg-blue-400" },
  { text: "Выставлены оценки за контрольную", time: "1 час назад", color: "bg-amber-400" },
  { text: "Смирнов Д. пропустил пару", time: "сегодня", color: "bg-red-400" },
]

const analytics = [
  { label: "Средний балл", value: "4.3", bar: "86%", color: "bg-cyan-500" },
  { label: "Посещаемость", value: "78%", bar: "78%", color: "bg-emerald-500" },
  { label: "Сдано работ", value: "12/15", bar: "80%", color: "bg-amber-500" },
]

const students = [
  { name: "Иванов Иван", group: "ИС-21", avg: "4.5", status: "Отличник", statusColor: "bg-green-100 text-green-700" },
  { name: "Петрова Анна", group: "ИС-21", avg: "4.1", status: "Хорошист", statusColor: "bg-blue-100 text-blue-700" },
  { name: "Смирнов Дмитрий", group: "ИС-22", avg: "3.6", status: "Требует внимания", statusColor: "bg-amber-100 text-amber-700" },
  { name: "Кузнецова Мария", group: "ИС-22", avg: "4.8", status: "Отличник", statusColor: "bg-green-100 text-green-700" },
]

const grades = [
  { name: "Иванов И.", items: ["5", "4", "5", "4", "5"] },
  { name: "Петрова А.", items: ["4", "4", "3", "5", "4"] },
  { name: "Смирнов Д.", items: ["3", "2", "4", "3", "4"] },
  { name: "Кузнецова М.", items: ["5", "5", "5", "4", "5"] },
]

function HomePage() {
  return (
    <div>
      <h1 className="font-title text-4xl text-dark mb-6">Главная</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Icon name="clock" />
            <h2 className="font-title text-xl text-dark">Расписание</h2>
          </div>
          <div className="space-y-3">
            {schedule.map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                <div className="flex items-center gap-4">
                  <span className="font-mono font-semibold text-cyan-600 w-14">{s.time}</span>
                  <div>
                    <p className="font-semibold text-dark">{s.subject}</p>
                    <p className="text-sm text-gray-500">{s.group} · {s.room}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">Пара</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Icon name="chart" />
            <h2 className="font-title text-xl text-dark">Аналитика</h2>
          </div>
          <div className="space-y-5">
            {analytics.map((a, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">{a.label}</span>
                  <span className="text-sm font-bold text-dark">{a.value}</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div className={`h-full ${a.color} rounded-full`} style={{ width: a.bar }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Icon name="activity" />
            <h2 className="font-title text-xl text-dark">Лента активности</h2>
          </div>
          <div className="space-y-3">
            {activity.map((a, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-3">
                  <span className={`w-2.5 h-2.5 rounded-full ${a.color}`}></span>
                  <span className="text-dark">{a.text}</span>
                </div>
                <span className="text-sm text-gray-400">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function StudentsPage() {
  return (
    <div>
      <h1 className="font-title text-4xl text-dark mb-6">Студенты</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {students.map((st, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-300 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
              {st.name.charAt(0)}
            </div>
            <div className="flex-1">
              <p className="font-bold text-dark">{st.name}</p>
              <p className="text-sm text-gray-500">{st.group} · Средний балл: {st.avg}</p>
            </div>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${st.statusColor}`}>{st.status}</span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <Icon name="clipboard" />
          <h2 className="font-title text-xl text-dark">Журнал оценок</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="py-3 pr-4 font-medium">Студент</th>
                {["ПР1", "ПР2", "КР", "ПР3", "Экзамен"].map((h, i) => (
                  <th key={i} className="py-3 px-4 font-medium text-center">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {grades.map((g, i) => (
                <tr key={i} className="border-b border-gray-50 last:border-0">
                  <td className="py-3 pr-4 font-semibold text-dark">{g.name}</td>
                  {g.items.map((val, j) => (
                    <td key={j} className="py-3 px-4 text-center">
                      <span className={`inline-block w-8 h-8 leading-8 rounded-lg font-bold ${
                        val >= "4" ? "bg-green-100 text-green-700" : val === "3" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                      }`}>{val}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function Layout({ children }) {
  const menuItems = [
    { to: "/", label: "Главная", icon: "home", end: true },
    { to: "/students", label: "Студенты", icon: "users" },
  ]

  return (
    <div className="flex h-screen app-bg">
      <aside className="w-72 bg-white flex flex-col border-r border-gray-200">
        <div className="p-6 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-300 to-blue-600 mb-3 flex items-center justify-center text-white text-3xl font-bold">
            П
          </div>
          <h2 className="font-bold text-dark text-lg">Имя Преподавателя</h2>
          <p className="text-sm text-gray-500">Колледж</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium ${
                  isActive ? "bg-white text-dark" : "text-gray-600"
                }`
              }
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4">
          <button className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-gray-300 text-gray-700 font-medium">
            <Icon name="logout" /> Выйти
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-24 bg-white flex items-center px-8 gap-4 border-b border-gray-100">
  <div className="relative flex-1 max-w-xl mx-auto">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><Icon name="search" /></span>
            <input
              type="text"
              placeholder="Поиск студентов, групп..."
              className="w-full pl-12 pr-4 py-3 rounded-full bg-gray-200 border-0 focus:outline-none text-dark placeholder-gray-400"
            />
          </div>
          <button className="relative p-3 rounded-full bg-gray-200 text-gray-600">
            <Icon name="bell" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500"></span>
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-300 to-blue-600"></div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/students" element={<StudentsPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App