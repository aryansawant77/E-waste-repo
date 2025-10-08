import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Smartphone,
  Heart,
  Truck,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  Star,
  FileText,
  UserCheck,
  UserX,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  MapPin,
  Calendar,
  Building,
  Globe,
  Mail,
  Phone,
  Key,
} from "lucide-react";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Switch } from "../ui/switch";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useAppContext } from "../../App";

// Mock data
const dashboardStats = {
  totalUsers: 12847,
  totalGadgetsSold: 5623,
  totalDonations: 2341,
  pickupsCompleted: 7854,
  paymentsPending: 156,
  eWasteSaved: 8.7, // in tons
  revenue: 1247832,
  monthlyGrowth: 12.5,
  activeUsers: 8934,
  newUsersToday: 47,
  totalOrders: 8964,
  completionRate: 94.2,
};

// Chart data
const salesData = [
  { month: "Jan", sales: 420, donations: 180, revenue: 45000 },
  { month: "Feb", sales: 380, donations: 220, revenue: 52000 },
  { month: "Mar", sales: 520, donations: 190, revenue: 48000 },
  { month: "Apr", sales: 680, donations: 280, revenue: 61000 },
  { month: "May", sales: 590, donations: 240, revenue: 55000 },
  { month: "Jun", sales: 720, donations: 320, revenue: 67000 },
];

const categoryData = [
  { name: "Mobile Phones", value: 2341, color: "#34A853" },
  { name: "Laptops", value: 1523, color: "#4285F4" },
  { name: "TVs", value: 892, color: "#FF6B35" },
  { name: "Tablets", value: 567, color: "#9C27B0" },
  { name: "Others", value: 300, color: "#607D8B" },
];

const eWasteImpact = [
  {
    metric: "E-Waste Recycled",
    value: 8.7,
    unit: "Tons",
    color: "green",
    change: "+15%",
  },
  {
    metric: "CO2 Emissions Saved",
    value: 23.4,
    unit: "Tons",
    color: "green",
    change: "+8%",
  },
  {
    metric: "Water Conserved",
    value: 45,
    unit: "K Liters",
    color: "blue",
    change: "+12%",
  },
  {
    metric: "Energy Saved",
    value: 120,
    unit: "MWh",
    color: "yellow",
    change: "+18%",
  },
];

// Extended mock data
const courierPartners = [
  {
    id: 1,
    name: "FastPickup",
    active: true,
    orders: 2341,
    rating: 4.8,
    contact: "+91-9876543210",
  },
  {
    id: 2,
    name: "QuickCourier",
    active: true,
    orders: 1890,
    rating: 4.6,
    contact: "+91-9876543211",
  },
  {
    id: 3,
    name: "EcoTransport",
    active: false,
    orders: 567,
    rating: 4.3,
    contact: "+91-9876543212",
  },
  {
    id: 4,
    name: "GreenLogistics",
    active: true,
    orders: 1234,
    rating: 4.9,
    contact: "+91-9876543213",
  },
];

const ngoPartners = [
  {
    id: 1,
    name: "Green Earth Foundation",
    location: "Mumbai",
    contact: "info@greenearth.org",
    donations: 450,
  },
  {
    id: 2,
    name: "Eco Warriors NGO",
    location: "Delhi",
    contact: "contact@ecowarriors.org",
    donations: 320,
  },
  {
    id: 3,
    name: "Digital Divide Bridge",
    location: "Bangalore",
    contact: "hello@digitaldivide.org",
    donations: 280,
  },
  {
    id: 4,
    name: "Tech for Good",
    location: "Chennai",
    contact: "support@techforgood.org",
    donations: 190,
  },
];

const paymentTransactions = [
  {
    id: "TXN-001",
    user: "John Doe",
    amount: 45000,
    type: "sale",
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "TXN-002",
    user: "Jane Smith",
    amount: 32000,
    type: "sale",
    status: "pending",
    date: "2024-01-15",
  },
  {
    id: "TXN-003",
    user: "Green Earth Foundation",
    amount: 15000,
    type: "donation",
    status: "completed",
    date: "2024-01-14",
  },
  {
    id: "TXN-004",
    user: "Bob Wilson",
    amount: 28000,
    type: "sale",
    status: "processing",
    date: "2024-01-14",
  },
];

const recentUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+91-9876543210",
    joined: "2024-01-15",
    status: "active",
    orders: 3,
    lastActive: "2 hours ago",
    totalValue: 45000,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+91-9876543211",
    joined: "2024-01-14",
    status: "active",
    orders: 1,
    lastActive: "1 day ago",
    totalValue: 32000,
  },
  {
    id: 3,
    name: "Bob Wilson",
    email: "bob@example.com",
    phone: "+91-9876543212",
    joined: "2024-01-13",
    status: "inactive",
    orders: 0,
    lastActive: "1 week ago",
    totalValue: 0,
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice@example.com",
    phone: "+91-9876543213",
    joined: "2024-01-12",
    status: "active",
    orders: 2,
    lastActive: "3 hours ago",
    totalValue: 28000,
  },
  {
    id: 5,
    name: "Charlie Davis",
    email: "charlie@example.com",
    phone: "+91-9876543214",
    joined: "2024-01-11",
    status: "suspended",
    orders: 5,
    lastActive: "2 days ago",
    totalValue: 89000,
  },
];

const recentProducts = [
  {
    id: 1,
    name: "iPhone 12 Pro",
    category: "mobile",
    brand: "Apple",
    user: "John Doe",
    price: 45000,
    status: "approved",
    submitted: "2024-01-15",
    condition: "Good",
    warranty: "No",
    image:
      "https://images.unsplash.com/photo-1592286962045-6d0a5e7a7a3a?w=100",
  },
  {
    id: 2,
    name: "MacBook Air M1",
    category: "laptop",
    brand: "Apple",
    user: "Jane Smith",
    price: 65000,
    status: "pending",
    submitted: "2024-01-15",
    condition: "Excellent",
    warranty: "Yes",
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=100",
  },
  {
    id: 3,
    name: 'Samsung TV 55"',
    category: "tv",
    brand: "Samsung",
    user: "Bob Wilson",
    price: 35000,
    status: "rejected",
    submitted: "2024-01-14",
    condition: "Fair",
    warranty: "No",
    image:
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=100",
  },
  {
    id: 4,
    name: "iPad Pro",
    category: "tablet",
    brand: "Apple",
    user: "Alice Brown",
    price: 28000,
    status: "approved",
    submitted: "2024-01-14",
    condition: "Good",
    warranty: "Yes",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=100",
  },
  {
    id: 5,
    name: "Dell XPS 13",
    category: "laptop",
    brand: "Dell",
    user: "Charlie Davis",
    price: 52000,
    status: "pending",
    submitted: "2024-01-13",
    condition: "Excellent",
    warranty: "Yes",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100",
  },
];

const recentPickups = [
  {
    id: 1,
    orderId: "ORD-001",
    user: "John Doe",
    phone: "+91-9876543210",
    address: "123 Marine Drive, Mumbai, MH 400001",
    scheduled: "2024-01-16",
    status: "assigned",
    courier: "FastPickup",
    timeSlot: "10:00-12:00",
    priority: "high",
  },
  {
    id: 2,
    orderId: "ORD-002",
    user: "Jane Smith",
    phone: "+91-9876543211",
    address: "456 CP, Delhi, DL 110001",
    scheduled: "2024-01-16",
    status: "completed",
    courier: "QuickCourier",
    timeSlot: "14:00-16:00",
    priority: "medium",
  },
  {
    id: 3,
    orderId: "ORD-003",
    user: "Bob Wilson",
    phone: "+91-9876543212",
    address: "789 Brigade Road, Bangalore, KA 560001",
    scheduled: "2024-01-17",
    status: "pending",
    courier: null,
    timeSlot: "09:00-11:00",
    priority: "low",
  },
  {
    id: 4,
    orderId: "ORD-004",
    user: "Alice Brown",
    phone: "+91-9876543213",
    address: "321 T Nagar, Chennai, TN 600017",
    scheduled: "2024-01-17",
    status: "in-transit",
    courier: "FastPickup",
    timeSlot: "15:00-17:00",
    priority: "high",
  },
  {
    id: 5,
    orderId: "ORD-005",
    user: "Charlie Davis",
    phone: "+91-9876543214",
    address: "654 Banjara Hills, Hyderabad, TS 500034",
    scheduled: "2024-01-18",
    status: "pending",
    courier: null,
    timeSlot: "11:00-13:00",
    priority: "medium",
  },
];

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const { user, setUser } = useAppContext();
  const [activeTab, setActiveTab] = useState("overview");

  const handleLogout = () => {
    setUser(null);
    navigate("/admin/login");
  };

  if (!user || !(user as any).isAdmin) {
    navigate("/admin/login");
    return null;
  }

  const StatCard = ({
    title,
    value,
    change,
    icon: Icon,
    trend,
  }: any) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">
              {title}
            </p>
            <p className="text-2xl font-bold">{value}</p>
            {change && (
              <div
                className={`flex items-center text-sm mt-2 ${
                  trend === "up"
                    ? "text-green-600"
                    : trend === "warning"
                      ? "text-orange-600"
                      : "text-red-600"
                }`}
              >
                {trend === "up" ? (
                  <TrendingUp className="h-4 w-4 mr-1" />
                ) : trend === "warning" ? (
                  <AlertCircle className="h-4 w-4 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 mr-1" />
                )}
                {change}
              </div>
            )}
          </div>
          <div
            className={`p-3 rounded-full ${
              trend === "warning"
                ? "bg-orange-100"
                : "bg-blue-100"
            }`}
          >
            <Icon
              className={`h-6 w-6 ${
                trend === "warning"
                  ? "text-orange-600"
                  : "text-blue-600"
              }`}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                Admin Dashboard
              </h1>
              <p className="text-sm text-gray-500">
                Welcome back, {user.name}
              </p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="pickups">Pickups</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="analytics">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Primary Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <StatCard
                title="Total Users"
                value={dashboardStats.totalUsers.toLocaleString()}
                change="+12% from last month"
                icon={Users}
                trend="up"
              />
              <StatCard
                title="Gadgets Sold"
                value={dashboardStats.totalGadgetsSold.toLocaleString()}
                change="+8% from last month"
                icon={Smartphone}
                trend="up"
              />
              <StatCard
                title="Donations"
                value={dashboardStats.totalDonations.toLocaleString()}
                change="+15% from last month"
                icon={Heart}
                trend="up"
              />
              <StatCard
                title="Pickups Completed"
                value={dashboardStats.pickupsCompleted.toLocaleString()}
                change="+18% from last month"
                icon={Truck}
                trend="up"
              />
              <StatCard
                title="Payments Pending"
                value={dashboardStats.paymentsPending.toString()}
                change="Needs attention"
                icon={AlertCircle}
                trend="warning"
              />
            </div>

            {/* Secondary Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        Total Revenue
                      </p>
                      <p className="text-2xl font-bold text-green-600">
                        ₹
                        {(
                          dashboardStats.revenue / 100000
                        ).toFixed(1)}
                        L
                      </p>
                      <div className="flex items-center text-sm text-green-600 mt-2">
                        <TrendingUp className="h-4 w-4 mr-1" />+
                        {dashboardStats.monthlyGrowth}% growth
                      </div>
                    </div>
                    <div className="bg-green-100 p-3 rounded-full">
                      <DollarSign className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        E-Waste Saved
                      </p>
                      <p className="text-2xl font-bold text-green-600">
                        {dashboardStats.eWasteSaved}T
                      </p>
                      <p className="text-sm text-green-600 mt-2">
                        CO₂ Impact: 23.4T saved
                      </p>
                    </div>
                    <div className="bg-green-100 p-3 rounded-full">
                      <Package className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        Active Users
                      </p>
                      <p className="text-2xl font-bold text-blue-600">
                        {dashboardStats.activeUsers.toLocaleString()}
                      </p>
                      <p className="text-sm text-blue-600 mt-2">
                        +{dashboardStats.newUsersToday} today
                      </p>
                    </div>
                    <div className="bg-blue-100 p-3 rounded-full">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        Completion Rate
                      </p>
                      <p className="text-2xl font-bold text-purple-600">
                        {dashboardStats.completionRate}%
                      </p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                        <div
                          className="bg-purple-600 h-2 rounded-full"
                          style={{
                            width: `${dashboardStats.completionRate}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div className="bg-purple-100 p-3 rounded-full">
                      <CheckCircle className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Sales & Donations Trend</CardTitle>
                  <CardDescription>
                    Monthly performance over the last 6 months
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer
                    width="100%"
                    height={300}
                  >
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="sales"
                        stroke="#34A853"
                        strokeWidth={2}
                        name="Sales"
                      />
                      <Line
                        type="monotone"
                        dataKey="donations"
                        stroke="#4285F4"
                        strokeWidth={2}
                        name="Donations"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Category Distribution</CardTitle>
                  <CardDescription>
                    Breakdown of products by category
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer
                    width="100%"
                    height={300}
                  >
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name}: ${(percent * 100).toFixed(0)}%`
                        }
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.color}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity with Enhanced Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Recent Users</CardTitle>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentUsers.slice(0, 4).map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium">
                              {user.name}
                            </p>
                            <Badge
                              variant={
                                user.status === "active"
                                  ? "default"
                                  : user.status === "suspended"
                                    ? "destructive"
                                    : "secondary"
                              }
                              className="text-xs"
                            >
                              {user.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500">
                            {user.email}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                            <span>{user.orders} orders</span>
                            <span>
                              ₹
                              {user.totalValue.toLocaleString()}
                            </span>
                            <span>{user.lastActive}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Recent Products</CardTitle>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentProducts
                      .slice(0, 4)
                      .map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center gap-3 flex-1">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-medium">
                                  {product.name}
                                </p>
                                <Badge
                                  variant={
                                    product.status ===
                                    "approved"
                                      ? "default"
                                      : product.status ===
                                          "pending"
                                        ? "secondary"
                                        : "destructive"
                                  }
                                  className="text-xs"
                                >
                                  {product.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-500">
                                by {product.user}
                              </p>
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <span>
                                  ₹
                                  {product.price.toLocaleString()}
                                </span>
                                <span>•</span>
                                <span>{product.condition}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>
                      Manage registered users and their
                      activities
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add User
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-6 gap-4">
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-gray-500" />
                    <Input
                      placeholder="Search users by name, email, or phone..."
                      className="min-w-80"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-gray-500" />
                    <Select defaultValue="all">
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">
                          All Users
                        </SelectItem>
                        <SelectItem value="active">
                          Active
                        </SelectItem>
                        <SelectItem value="inactive">
                          Inactive
                        </SelectItem>
                        <SelectItem value="suspended">
                          Suspended
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead>Orders</TableHead>
                      <TableHead>Total Value</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">
                              {user.name}
                            </p>
                            <p className="text-sm text-gray-500">
                              ID: {user.id}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm">
                              {user.email}
                            </p>
                            <p className="text-sm text-gray-500">
                              {user.phone}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>{user.joined}</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {user.orders}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          ₹{user.totalValue.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {user.lastActive}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              user.status === "active"
                                ? "default"
                                : user.status === "suspended"
                                  ? "destructive"
                                  : "secondary"
                            }
                          >
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                View Profile
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit User
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Mail className="h-4 w-4 mr-2" />
                                Send Email
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Key className="h-4 w-4 mr-2" />
                                Reset Password
                              </DropdownMenuItem>
                              <Separator />
                              <DropdownMenuItem>
                                {user.status === "active" ? (
                                  <UserX className="h-4 w-4 mr-2" />
                                ) : (
                                  <UserCheck className="h-4 w-4 mr-2" />
                                )}
                                {user.status === "active"
                                  ? "Suspend User"
                                  : "Activate User"}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Product Management</CardTitle>
                    <CardDescription>
                      Review and manage submitted products for
                      sale and donation
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Bulk Actions
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-6 gap-4">
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-gray-500" />
                    <Input
                      placeholder="Search products by name, brand, or user..."
                      className="min-w-80"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">
                          All Status
                        </SelectItem>
                        <SelectItem value="pending">
                          Pending
                        </SelectItem>
                        <SelectItem value="approved">
                          Approved
                        </SelectItem>
                        <SelectItem value="rejected">
                          Rejected
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="all">
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">
                          All Categories
                        </SelectItem>
                        <SelectItem value="mobile">
                          Mobile
                        </SelectItem>
                        <SelectItem value="laptop">
                          Laptop
                        </SelectItem>
                        <SelectItem value="tv">TV</SelectItem>
                        <SelectItem value="tablet">
                          Tablet
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentProducts.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded border"
                            />
                            <div>
                              <p className="font-medium">
                                {product.name}
                              </p>
                              <p className="text-sm text-gray-500">
                                {product.brand}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="capitalize"
                          >
                            {product.category}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">
                              {product.user}
                            </p>
                            <p className="text-sm text-gray-500">
                              ID: {product.id}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant={
                                product.condition ===
                                "Excellent"
                                  ? "default"
                                  : product.condition === "Good"
                                    ? "secondary"
                                    : "outline"
                              }
                              className="text-xs"
                            >
                              {product.condition}
                            </Badge>
                            {product.warranty === "Yes" && (
                              <Badge
                                variant="outline"
                                className="text-xs text-green-600 border-green-600"
                              >
                                Warranty
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">
                          ₹{product.price.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              product.status === "approved"
                                ? "default"
                                : product.status === "pending"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {product.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {product.submitted}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Product
                              </DropdownMenuItem>
                              <Separator />
                              {product.status === "pending" && (
                                <>
                                  <DropdownMenuItem className="text-green-600">
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Approve Product
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="text-red-600">
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Reject Product
                                  </DropdownMenuItem>
                                </>
                              )}
                              {product.status !== "pending" && (
                                <DropdownMenuItem className="text-orange-600">
                                  <RefreshCw className="h-4 w-4 mr-2" />
                                  Change Status
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pickups Tab */}
          <TabsContent value="pickups" className="space-y-6">
            {/* Pickup Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Pending Pickups
                  </p>
                  <p className="text-2xl font-bold text-orange-600">
                    12
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Truck className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    In Transit
                  </p>
                  <p className="text-2xl font-bold text-blue-600">
                    8
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Completed Today
                  </p>
                  <p className="text-2xl font-bold text-green-600">
                    24
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <AlertCircle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Delayed
                  </p>
                  <p className="text-2xl font-bold text-red-600">
                    3
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Pickup Management</CardTitle>
                    <CardDescription>
                      Manage pickup schedules and courier
                      assignments
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Pickup
                    </Button>
                    <Button variant="outline" size="sm">
                      <MapPin className="h-4 w-4 mr-2" />
                      Route Optimizer
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-6 gap-4">
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-gray-500" />
                    <Input
                      placeholder="Search by order ID, user, or address..."
                      className="min-w-80"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">
                          All Status
                        </SelectItem>
                        <SelectItem value="pending">
                          Pending
                        </SelectItem>
                        <SelectItem value="assigned">
                          Assigned
                        </SelectItem>
                        <SelectItem value="in-transit">
                          In Transit
                        </SelectItem>
                        <SelectItem value="completed">
                          Completed
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="all">
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">
                          All Priority
                        </SelectItem>
                        <SelectItem value="high">
                          High
                        </SelectItem>
                        <SelectItem value="medium">
                          Medium
                        </SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order Details</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Address</TableHead>
                      <TableHead>Schedule</TableHead>
                      <TableHead>Courier</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentPickups.map((pickup) => (
                      <TableRow key={pickup.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">
                              {pickup.orderId}
                            </p>
                            <p className="text-sm text-gray-500">
                              #{pickup.id}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">
                              {pickup.user}
                            </p>
                            <p className="text-sm text-gray-500">
                              {pickup.phone}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-48">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4 text-gray-400" />
                              <p className="text-sm truncate">
                                {pickup.address}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm font-medium">
                              {pickup.scheduled}
                            </p>
                            <p className="text-sm text-gray-500">
                              {pickup.timeSlot}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          {pickup.courier ? (
                            <div className="flex items-center gap-2">
                              <Truck className="h-4 w-4 text-blue-600" />
                              <span className="text-sm">
                                {pickup.courier}
                              </span>
                            </div>
                          ) : (
                            <Badge
                              variant="outline"
                              className="text-orange-600"
                            >
                              Unassigned
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              pickup.priority === "high"
                                ? "destructive"
                                : pickup.priority === "medium"
                                  ? "secondary"
                                  : "outline"
                            }
                            className="text-xs"
                          >
                            {pickup.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              pickup.status === "completed"
                                ? "default"
                                : pickup.status === "in-transit"
                                  ? "secondary"
                                  : pickup.status === "assigned"
                                    ? "outline"
                                    : "destructive"
                            }
                          >
                            {pickup.status.replace("-", " ")}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <MapPin className="h-4 w-4 mr-2" />
                                Track Location
                              </DropdownMenuItem>
                              <Separator />
                              {!pickup.courier && (
                                <DropdownMenuItem className="text-blue-600">
                                  <Truck className="h-4 w-4 mr-2" />
                                  Assign Courier
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Update Status
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Calendar className="h-4 w-4 mr-2" />
                                Reschedule
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Phone className="h-4 w-4 mr-2" />
                                Call Customer
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <CreditCard className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Total Payments
                  </p>
                  <p className="text-2xl font-bold text-green-600">
                    ₹12.4L
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    This month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Pending Payments
                  </p>
                  <p className="text-2xl font-bold text-orange-600">
                    ₹1.5L
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    156 transactions
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Heart className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    NGO Donations
                  </p>
                  <p className="text-2xl font-bold text-blue-600">
                    ₹2.8L
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    89 donations
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Building className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Platform Fee
                  </p>
                  <p className="text-2xl font-bold text-purple-600">
                    ₹0.8L
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    6.5% avg
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Payment Transactions */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Recent Transactions</CardTitle>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {paymentTransactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-full ${
                              transaction.type === "sale"
                                ? "bg-green-100"
                                : "bg-blue-100"
                            }`}
                          >
                            {transaction.type === "sale" ? (
                              <CreditCard className="h-4 w-4 text-green-600" />
                            ) : (
                              <Heart className="h-4 w-4 text-blue-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">
                              {transaction.id}
                            </p>
                            <p className="text-sm text-gray-500">
                              {transaction.user}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">
                            ₹
                            {transaction.amount.toLocaleString()}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant={
                                transaction.status ===
                                "completed"
                                  ? "default"
                                  : transaction.status ===
                                      "pending"
                                    ? "secondary"
                                    : "outline"
                              }
                              className="text-xs"
                            >
                              {transaction.status}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {transaction.date}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* NGO Partners */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>NGO Partners</CardTitle>
                    <Button variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add NGO
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {ngoPartners.map((ngo) => (
                      <div
                        key={ngo.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-blue-100 p-2 rounded-full">
                            <Building className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">
                              {ngo.name}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <MapPin className="h-3 w-3" />
                              <span>{ngo.location}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-green-600">
                            {ngo.donations} items
                          </p>
                          <p className="text-xs text-gray-500">
                            {ngo.contact}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Payment Analytics Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Analytics</CardTitle>
                <CardDescription>
                  Revenue trends over the last 6 months
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stackId="1"
                      stroke="#34A853"
                      fill="#34A853"
                      fillOpacity={0.6}
                      name="Revenue (₹)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            {/* Analytics Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <BarChart3 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Total Orders
                  </p>
                  <p className="text-2xl font-bold text-blue-600">
                    {dashboardStats.totalOrders.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Growth Rate
                  </p>
                  <p className="text-2xl font-bold text-green-600">
                    {dashboardStats.monthlyGrowth}%
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Active Users
                  </p>
                  <p className="text-2xl font-bold text-purple-600">
                    {dashboardStats.activeUsers.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Success Rate
                  </p>
                  <p className="text-2xl font-bold text-orange-600">
                    {dashboardStats.completionRate}%
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sales Analytics Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Sales & Donations Trend</CardTitle>
                  <CardDescription>
                    Performance over the last 6 months
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer
                    width="100%"
                    height={300}
                  >
                    <BarChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="sales"
                        fill="#34A853"
                        name="Sales"
                      />
                      <Bar
                        dataKey="donations"
                        fill="#4285F4"
                        name="Donations"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Category Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Product Categories</CardTitle>
                  <CardDescription>
                    Distribution by product type
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer
                    width="100%"
                    height={300}
                  >
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) =>
                          `${name}: ${value}`
                        }
                      >
                        {categoryData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.color}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Environmental Impact */}
            <Card>
              <CardHeader>
                <CardTitle>
                  Environmental Impact Dashboard
                </CardTitle>
                <CardDescription>
                  Track our contribution to environmental
                  sustainability
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {eWasteImpact.map((impact, index) => (
                    <div
                      key={index}
                      className="text-center p-4 bg-gray-50 rounded-lg"
                    >
                      <div
                        className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                          impact.color === "green"
                            ? "bg-green-100"
                            : impact.color === "blue"
                              ? "bg-blue-100"
                              : "bg-yellow-100"
                        }`}
                      >
                        <Package
                          className={`h-8 w-8 ${
                            impact.color === "green"
                              ? "text-green-600"
                              : impact.color === "blue"
                                ? "text-blue-600"
                                : "text-yellow-600"
                          }`}
                        />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {impact.metric}
                      </h3>
                      <div
                        className={`text-3xl font-bold mb-2 ${
                          impact.color === "green"
                            ? "text-green-600"
                            : impact.color === "blue"
                              ? "text-blue-600"
                              : "text-yellow-600"
                        }`}
                      >
                        {impact.value} {impact.unit}
                      </div>
                      <div
                        className={`flex items-center justify-center text-sm ${
                          impact.color === "green"
                            ? "text-green-600"
                            : impact.color === "blue"
                              ? "text-blue-600"
                              : "text-yellow-600"
                        }`}
                      >
                        <TrendingUp className="h-4 w-4 mr-1" />
                        {impact.change} from last month
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Detailed Sales Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Top Product Categories</CardTitle>
                  <CardDescription>
                    Best performing categories by volume
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {categoryData.map((category, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-4 h-4 rounded"
                            style={{
                              backgroundColor: category.color,
                            }}
                          ></div>
                          <span className="font-medium">
                            {category.name}
                          </span>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">
                            {category.value.toLocaleString()}{" "}
                            units
                          </p>
                          <div className="w-24 bg-gray-200 rounded-full h-2 mt-1">
                            <div
                              className="h-2 rounded-full"
                              style={{
                                backgroundColor: category.color,
                                width: `${(category.value / Math.max(...categoryData.map((c) => c.value))) * 100}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Monthly Revenue Growth</CardTitle>
                  <CardDescription>
                    Revenue trends and projections
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer
                    width="100%"
                    height={250}
                  >
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip
                        formatter={(value) => [
                          `₹${Number(value).toLocaleString()}`,
                          "Revenue",
                        ]}
                      />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#34A853"
                        strokeWidth={3}
                        dot={{
                          fill: "#34A853",
                          strokeWidth: 2,
                          r: 6,
                        }}
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            {/* System Configuration */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Status</CardTitle>
                  <CardDescription>
                    Overall system health
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">
                      API Services
                    </span>
                    <Badge
                      variant="default"
                      className="bg-green-600"
                    >
                      Online
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">
                      Payment Gateway
                    </span>
                    <Badge
                      variant="default"
                      className="bg-green-600"
                    >
                      Active
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">SMS Service</span>
                    <Badge
                      variant="default"
                      className="bg-green-600"
                    >
                      Active
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">
                      Email Service
                    </span>
                    <Badge variant="secondary">
                      Maintenance
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Platform Settings</CardTitle>
                  <CardDescription>
                    Core platform configuration
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoApprove">
                      Auto Approve Products
                    </Label>
                    <Switch id="autoApprove" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="maintenance">
                      Maintenance Mode
                    </Label>
                    <Switch id="maintenance" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="notifications">
                      Push Notifications
                    </Label>
                    <Switch id="notifications" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="analytics">
                      Analytics Tracking
                    </Label>
                    <Switch id="analytics" defaultChecked />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Commission Settings</CardTitle>
                  <CardDescription>
                    Platform fee configuration
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="salesCommission">
                      Sales Commission (%)
                    </Label>
                    <Input
                      id="salesCommission"
                      defaultValue="5"
                      type="number"
                    />
                  </div>
                  <div>
                    <Label htmlFor="minOrder">
                      Minimum Order Value
                    </Label>
                    <Input
                      id="minOrder"
                      defaultValue="500"
                      type="number"
                    />
                  </div>
                  <Button size="sm">Update Rates</Button>
                </CardContent>
              </Card>
            </div>

            {/* Pricing & Valuation Rules */}
            <Card>
              <CardHeader>
                <CardTitle>Valuation Rules</CardTitle>
                <CardDescription>
                  Manage automatic pricing algorithms for
                  different product categories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="mobileDepreciation">
                      Mobile Depreciation (%/year)
                    </Label>
                    <Input
                      id="mobileDepreciation"
                      defaultValue="20"
                      type="number"
                    />
                    <div className="text-xs text-gray-500">
                      Current: 20% annually
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="laptopDepreciation">
                      Laptop Depreciation (%/year)
                    </Label>
                    <Input
                      id="laptopDepreciation"
                      defaultValue="25"
                      type="number"
                    />
                    <div className="text-xs text-gray-500">
                      Current: 25% annually
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="tvDepreciation">
                      TV Depreciation (%/year)
                    </Label>
                    <Input
                      id="tvDepreciation"
                      defaultValue="30"
                      type="number"
                    />
                    <div className="text-xs text-gray-500">
                      Current: 30% annually
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="tabletDepreciation">
                      Tablet Depreciation (%/year)
                    </Label>
                    <Input
                      id="tabletDepreciation"
                      defaultValue="22"
                      type="number"
                    />
                    <div className="text-xs text-gray-500">
                      Current: 22% annually
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button>Save Rules</Button>
                  <Button variant="outline">
                    Reset to Default
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Courier & NGO Management */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Courier Partners</CardTitle>
                      <CardDescription>
                        Manage pickup and delivery partners
                      </CardDescription>
                    </div>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Partner
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courierPartners.map((courier) => (
                      <div
                        key={courier.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              courier.active
                                ? "bg-green-500"
                                : "bg-gray-400"
                            }`}
                          ></div>
                          <div>
                            <p className="font-medium">
                              {courier.name}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>
                                {courier.orders} orders
                              </span>
                              <span>★ {courier.rating}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              courier.active
                                ? "default"
                                : "secondary"
                            }
                          >
                            {courier.active
                              ? "Active"
                              : "Inactive"}
                          </Badge>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Phone className="h-4 w-4 mr-2" />
                                Contact
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                {courier.active ? (
                                  <>
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Deactivate
                                  </>
                                ) : (
                                  <>
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Activate
                                  </>
                                )}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>NGO Partners</CardTitle>
                      <CardDescription>
                        Manage donation partner organizations
                      </CardDescription>
                    </div>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add NGO
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {ngoPartners.map((ngo) => (
                      <div
                        key={ngo.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-blue-100 p-2 rounded-full">
                            <Building className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">
                              {ngo.name}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <MapPin className="h-3 w-3" />
                              <span>{ngo.location}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-right text-sm">
                            <p className="font-medium text-green-600">
                              {ngo.donations}
                            </p>
                            <p className="text-gray-500">
                              donations
                            </p>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit NGO
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Mail className="h-4 w-4 mr-2" />
                                Send Email
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Site Content Management */}
            <Card>
              <CardHeader>
                <CardTitle>Site Content Management</CardTitle>
                <CardDescription>
                  Update website content and messaging
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="heroTitle">
                        Hero Section Title
                      </Label>
                      <Input
                        id="heroTitle"
                        defaultValue="Turn Your E-Waste Into Cash"
                      />
                    </div>
                    <div>
                      <Label htmlFor="heroSubtitle">
                        Hero Section Subtitle
                      </Label>
                      <Textarea
                        id="heroSubtitle"
                        defaultValue="Sell or donate your old electronics responsibly"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="supportEmail">
                        Support Email
                      </Label>
                      <Input
                        id="supportEmail"
                        defaultValue="support@ecorecycle.com"
                        type="email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="supportPhone">
                        Support Phone
                      </Label>
                      <Input
                        id="supportPhone"
                        defaultValue="+91-1800-123-4567"
                      />
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="privacyPolicy">
                      Privacy Policy URL
                    </Label>
                    <Input
                      id="privacyPolicy"
                      defaultValue="/privacy-policy"
                    />
                  </div>
                  <div>
                    <Label htmlFor="termsConditions">
                      Terms & Conditions URL
                    </Label>
                    <Input
                      id="termsConditions"
                      defaultValue="/terms-conditions"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button>Save Content</Button>
                  <Button variant="outline">
                    Preview Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}