import { TrendingUp, Package, AlertCircle, UserCheck, ArrowUpRight } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const orderData = [
  { date: '3/1', orders: 45 },
  { date: '3/2', orders: 52 },
  { date: '3/3', orders: 48 },
  { date: '3/4', orders: 65 },
  { date: '3/5', orders: 58 },
];

const productData = [
  { name: '无线耳机', sales: 234 },
  { name: '智能手表', sales: 189 },
  { name: '蓝牙音箱', sales: 156 },
  { name: '手机壳', sales: 143 },
  { name: '充电宝', sales: 128 },
];

const lowStockProducts = [
  { id: 1, name: '苹果 AirPods Pro 2', stock: 5, supplier: '科技源供应商', status: 'warning' },
  { id: 2, name: '小米手环 8', stock: 3, supplier: '智能配件商', status: 'critical' },
  { id: 3, name: 'JBL 蓝牙音箱', stock: 8, supplier: '音频设备商', status: 'warning' },
];

interface DashboardProps {
  onNavigate: (page: string, filter?: any) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <h2 className="text-3xl mb-2">仪表盘</h2>
        <p className="text-slate-600">欢迎回来,今天是 2026年3月5日</p>
      </div>

      {/* 关键指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">今日订单数</CardTitle>
            <ShoppingCart className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">127</div>
            <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-green-600">+12%</span> 较昨日
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">今日销售额</CardTitle>
            <TrendingUp className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">¥45,231</div>
            <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-green-600">+8.2%</span> 较昨日
            </p>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onNavigate('products', { stockStatus: 'low' })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">低库存商品</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">23</div>
            <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
              需要补货 <ArrowUpRight className="h-3 w-3" />
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">待审核供应商</CardTitle>
            <UserCheck className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">5</div>
            <p className="text-xs text-slate-600 mt-1">等待审核中</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* 订单趋势图 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>近5天订单趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={orderData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 商品销量排行 */}
        <Card>
          <CardHeader>
            <CardTitle>商品销量TOP5</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={productData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="sales" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* 低库存预警列表 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            库存预警商品
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {lowStockProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-200 rounded-lg flex items-center justify-center">
                    <Package className="h-6 w-6 text-slate-500" />
                  </div>
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-slate-600">{product.supplier}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className={`font-medium ${product.status === 'critical' ? 'text-red-600' : 'text-orange-600'}`}>
                      库存: {product.stock}
                    </p>
                    <p className="text-xs text-slate-500">
                      {product.status === 'critical' ? '严重不足' : '需要补货'}
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate('products', { productId: product.id })}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    查看详情
                  </button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// 修复 TypeScript 错误
import { ShoppingCart } from 'lucide-react';
