import { useState } from 'react';
import { Search, Filter, ChevronDown, Package, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

const orders = [
  {
    id: 'ORD20260305001',
    createTime: '2026-03-05 10:30',
    customer: '张三',
    phone: '138****8001',
    products: 2,
    totalAmount: 2498,
    status: 'pending',
    items: [
      { name: '苹果 AirPods Pro 2', quantity: 1, price: 1199, supplier: '科技源供应商' },
      { name: '小米手环 8', quantity: 1, price: 249, supplier: '智能配件商' },
    ],
  },
  {
    id: 'ORD20260305002',
    createTime: '2026-03-05 09:15',
    customer: '李四',
    phone: '139****8002',
    products: 1,
    totalAmount: 599,
    status: 'shipped',
    items: [
      { name: 'JBL 蓝牙音箱', quantity: 1, price: 599, supplier: '音频设备商' },
    ],
  },
  {
    id: 'ORD20260305003',
    createTime: '2026-03-05 08:45',
    customer: '王五',
    phone: '137****8003',
    products: 3,
    totalAmount: 1547,
    status: 'completed',
    items: [
      { name: '华为智能手表', quantity: 1, price: 1199, supplier: '智能配件商' },
      { name: 'Anker 充电宝', quantity: 2, price: 174, supplier: '电源配件商' },
    ],
  },
  {
    id: 'ORD20260304004',
    createTime: '2026-03-04 16:20',
    customer: '赵六',
    phone: '136****8004',
    products: 1,
    totalAmount: 1299,
    status: 'refund',
    items: [
      { name: '苹果 AirPods Pro 2', quantity: 1, price: 1299, supplier: '智能配件商' },
    ],
  },
];

const statusMap = {
  pending: { label: '待发货', color: 'bg-orange-100 text-orange-700' },
  shipped: { label: '已发货', color: 'bg-blue-100 text-blue-700' },
  completed: { label: '已完成', color: 'bg-green-100 text-green-700' },
  refund: { label: '退款中', color: 'bg-red-100 text-red-700' },
};

export function OrderManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    pending: orders.filter((o) => o.status === 'pending').length,
    shipped: orders.filter((o) => o.status === 'shipped').length,
    completed: orders.filter((o) => o.status === 'completed').length,
    refund: orders.filter((o) => o.status === 'refund').length,
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <h2 className="text-3xl mb-2">订单管理</h2>
        <p className="text-slate-600">查看和处理所有订单信息</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">待发货订单</p>
          <div className="flex items-end justify-between">
            <span className="text-3xl text-orange-600">{stats.pending}</span>
            <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
              待处理
            </Badge>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">已发货订单</p>
          <div className="flex items-end justify-between">
            <span className="text-3xl text-blue-600">{stats.shipped}</span>
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
              配送中
            </Badge>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">已完成订单</p>
          <div className="flex items-end justify-between">
            <span className="text-3xl text-green-600">{stats.completed}</span>
            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
              已完成
            </Badge>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">退款订单</p>
          <div className="flex items-end justify-between">
            <span className="text-3xl text-red-600">{stats.refund}</span>
            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">需处理</Badge>
          </div>
        </div>
      </div>

      {/* 搜索和筛选区 */}
      <div className="bg-white rounded-lg p-6 mb-6 shadow-sm">
        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="搜索订单号或客户姓名..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="h-4 w-4" />
            筛选
            <ChevronDown
              className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`}
            />
          </Button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
            <div>
              <label className="text-sm mb-2 block">订单状态</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="选择订单状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="pending">待发货</SelectItem>
                  <SelectItem value="shipped">已发货</SelectItem>
                  <SelectItem value="completed">已完成</SelectItem>
                  <SelectItem value="refund">退款中</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm mb-2 block">下单时间</label>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue placeholder="选择时间范围" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部时间</SelectItem>
                  <SelectItem value="today">今天</SelectItem>
                  <SelectItem value="week">近7天</SelectItem>
                  <SelectItem value="month">近30天</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setStatusFilter('all');
                  setSearchTerm('');
                }}
              >
                重置筛选
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* 订单列表表格 */}
      <div className="bg-white rounded-lg shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>订单号</TableHead>
              <TableHead>下单时间</TableHead>
              <TableHead>客户信息</TableHead>
              <TableHead>商品数量</TableHead>
              <TableHead>订单金额</TableHead>
              <TableHead>订单状态</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow
                key={order.id}
                className="cursor-pointer hover:bg-slate-50"
                onClick={() => setSelectedOrder(order)}
              >
                <TableCell>
                  <span className="font-mono text-sm">{order.id}</span>
                </TableCell>
                <TableCell className="text-slate-600">{order.createTime}</TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{order.customer}</p>
                    <p className="text-sm text-slate-500">{order.phone}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-slate-400" />
                    {order.products} 件
                  </div>
                </TableCell>
                <TableCell className="font-medium">¥{order.totalAmount}</TableCell>
                <TableCell>
                  <Badge className={statusMap[order.status as keyof typeof statusMap].color}>
                    {statusMap[order.status as keyof typeof statusMap].label}
                  </Badge>
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    {order.status === 'pending' && (
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        发货
                      </Button>
                    )}
                    {order.status === 'refund' && (
                      <Button size="sm" variant="outline" className="text-red-600">
                        处理退款
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600">暂无订单数据</p>
          </div>
        )}

        {/* 分页器 */}
        {filteredOrders.length > 0 && (
          <div className="flex items-center justify-between p-4 border-t">
            <p className="text-sm text-slate-600">共 {filteredOrders.length} 个订单</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                上一页
              </Button>
              <Button variant="outline" size="sm" className="bg-blue-600 text-white">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                下一页
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* 订单详情对话框 */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>订单详情</DialogTitle>
            <DialogDescription>
              订单号: {selectedOrder?.id}
            </DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6">
              {/* 订单信息 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-slate-600">客户姓名</label>
                  <p className="mt-1">{selectedOrder.customer}</p>
                </div>
                <div>
                  <label className="text-sm text-slate-600">联系电话</label>
                  <p className="mt-1">{selectedOrder.phone}</p>
                </div>
                <div>
                  <label className="text-sm text-slate-600">下单时间</label>
                  <p className="mt-1">{selectedOrder.createTime}</p>
                </div>
                <div>
                  <label className="text-sm text-slate-600">订单状态</label>
                  <div className="mt-1">
                    <Badge className={statusMap[selectedOrder.status as keyof typeof statusMap].color}>
                      {statusMap[selectedOrder.status as keyof typeof statusMap].label}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* 商品列表 */}
              <div>
                <h4 className="mb-3">订单商品</h4>
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>商品名称</TableHead>
                        <TableHead>供应商</TableHead>
                        <TableHead>数量</TableHead>
                        <TableHead className="text-right">单价</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedOrder.items.map((item: any, index: number) => (
                        <TableRow key={index}>
                          <TableCell>{item.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{item.supplier}</Badge>
                          </TableCell>
                          <TableCell>{item.quantity}</TableCell>
                          <TableCell className="text-right">¥{item.price}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* 金额汇总 */}
              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">订单总额</span>
                  <span className="text-2xl">¥{selectedOrder.totalAmount}</span>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                  关闭
                </Button>
                {selectedOrder.status === 'pending' && (
                  <Button className="bg-blue-600 hover:bg-blue-700">确认发货</Button>
                )}
                {selectedOrder.status === 'refund' && (
                  <Button variant="outline" className="text-red-600">
                    处理退款
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
