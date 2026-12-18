
import {
  Wrench,
  LayoutDashboard,
  ClipboardList,
  Users,
  Package,
  ShoppingCart,
  Settings,
  Plus,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Repair Orders", icon: ClipboardList },
  { name: "Customers", icon: Users },
  { name: "Inventory", icon: Package },
  { name: "POS / Checkout", icon: ShoppingCart },
  { name: "Settings", icon: Settings },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-5">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Wrench size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg">Redsville</h1>
            <p className="text-xs text-slate-400">
              Repair Desk POS
            </p>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`w-full flex items-center gap-3 p-3 rounded-lg
                  ${item.name === "Dashboard"
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                  }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Dashboard
            </h2>
            <p className="text-slate-500">
              Welcome to Redsville Repair Desk
            </p>
          </div>

          <button className="bg-blue-600 text-white px-4 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700">
            <Plus size={18} />
            New Repair
          </button>
        </header>

        {/* Statistics */}
        <div className="grid grid-cols-4 gap-5">
          {[
            ["Active Repairs", "12"],
            ["Pending Repairs", "5"],
            ["Completed Today", "8"],
            ["Today's Revenue", "₱12,500"],
          ].map(([label, value]) => (
            <div key={label} className="bg-white p-5 rounded-xl shadow-sm">
              <p className="text-sm text-slate-500">{label}</p>
              <h3 className="text-2xl font-bold mt-2 text-slate-800">
                {value}
              </h3>
            </div>
          ))}
        </div>

        {/* Recent Repairs */}
        <section className="bg-white rounded-xl shadow-sm mt-8 p-6">
          <h3 className="text-lg font-bold mb-4">
            Recent Repair Orders
          </h3>
          <p className="text-slate-500 text-sm">
            Your repair orders will appear here.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
