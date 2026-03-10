import { useState } from 'react';
import { Search, Plus, Users, Package, Phone, Mail, Edit, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';

interface SupplierManagementProps {
  onNavigate: (page: string, data?: any) => void;
}

const suppliers = [
  {
    id: 1,
    name: '科技源供应商',
    contact: '张经理',
    phone: '13800138001',
    email: 'zhang@techsource.com',
    status: 'active',
    productCount: 45,
    totalStock: 2340,
  },
  {
    id: 2,
    name: '智能配件商',
    contact: '李总',
    phone: '13800138002',
    email: 'li@smartacc.com',
    status: 'active',
    productCount: 32,
    totalStock: 1890,
  },
  {
    id: 3,
    name: '音频设备商',
    contact: '王女士',
    phone: '13800138003',
    email: 'wang@audiodev.com',
    status: 'active',
    productCount: 28,
    totalStock: 1560,
  },
  {
    id: 4,
    name: '电源配件商',
    contact: '赵先生',
    phone: '13800138004',
    email: 'zhao@poweracc.com',
    status: 'pending',
    productCount: 0,
    totalStock: 0,
  },
];

export function SupplierManagement({ onNavigate }: SupplierManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<any>(null);

  const filteredSuppliers = suppliers.filter((supplier) =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.contact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewDetail = (supplier: any) => {
    setSelectedSupplier(supplier);
  };

  const handleCloseDetail = () => {
    setSelectedSupplier(null);
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl mb-2">供应商管理</h2>
          <p className="text-slate-600">管理所有供应商信息及其商品</p>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          新增供应商
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">合作供应商</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {suppliers.filter((s) => s.status === 'active').length}
            </div>
            <p className="text-xs text-slate-600 mt-1">正常合作中</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">待审核供应商</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">
              {suppliers.filter((s) => s.status === 'pending').length}
            </div>
            <p className="text-xs text-slate-600 mt-1">等待审核</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">商品总数</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {suppliers.reduce((sum, s) => sum + s.productCount, 0)}
            </div>
            <p className="text-xs text-slate-600 mt-1">所有供应商商品</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">总库存</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {suppliers.reduce((sum, s) => sum + s.totalStock, 0).toLocaleString()}
            </div>
            <p className="text-xs text-slate-600 mt-1">全部库存</p>
          </CardContent>
        </Card>
      </div>

      {/* 搜索栏 */}
      <div className="bg-white rounded-lg p-6 mb-6 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="搜索供应商名称或联系人..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* 供应商列表 */}
      <div className="bg-white rounded-lg shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>供应商名称</TableHead>
              <TableHead>联系人</TableHead>
              <TableHead>联系方式</TableHead>
              <TableHead>商品数量</TableHead>
              <TableHead>总库存</TableHead>
              <TableHead>合作状态</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSuppliers.map((supplier) => (
              <TableRow
                key={supplier.id}
                className="cursor-pointer hover:bg-slate-50"
                onClick={() => handleViewDetail(supplier)}
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{supplier.name}</p>
                      <p className="text-sm text-slate-500">ID: {supplier.id}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{supplier.contact}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-3 w-3 text-slate-400" />
                      {supplier.phone}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Mail className="h-3 w-3 text-slate-400" />
                      {supplier.email}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span
                    className="text-blue-600 cursor-pointer hover:underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate('products', { supplier: supplier.name });
                    }}
                  >
                    {supplier.productCount} 个商品
                  </span>
                </TableCell>
                <TableCell>{supplier.totalStock.toLocaleString()}</TableCell>
                <TableCell>
                  {supplier.status === 'active' ? (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      正常合作
                    </Badge>
                  ) : (
                    <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                      待审核
                    </Badge>
                  )}
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredSuppliers.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 mb-4">暂无供应商数据</p>
            <Button onClick={() => setShowAddDialog(true)} variant="outline">
              立即新增供应商
            </Button>
          </div>
        )}
      </div>

      {/* 供应商详情对话框 */}
      <Dialog open={!!selectedSupplier} onOpenChange={handleCloseDetail}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>供应商详情</DialogTitle>
            <DialogDescription>查看供应商的详细信息及其商品</DialogDescription>
          </DialogHeader>

          {selectedSupplier && (
            <div className="space-y-6">
              {/* 基本信息 */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-slate-600">供应商名称</label>
                  <p className="mt-1">{selectedSupplier.name}</p>
                </div>
                <div>
                  <label className="text-sm text-slate-600">联系人</label>
                  <p className="mt-1">{selectedSupplier.contact}</p>
                </div>
                <div>
                  <label className="text-sm text-slate-600">联系电话</label>
                  <p className="mt-1">{selectedSupplier.phone}</p>
                </div>
                <div>
                  <label className="text-sm text-slate-600">电子邮箱</label>
                  <p className="mt-1">{selectedSupplier.email}</p>
                </div>
              </div>

              {/* 统计信息 */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="h-4 w-4 text-blue-600" />
                    <span className="text-sm text-slate-600">商品数量</span>
                  </div>
                  <p className="text-2xl">{selectedSupplier.productCount}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-slate-600">总库存</span>
                  </div>
                  <p className="text-2xl">{selectedSupplier.totalStock}</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-purple-600" />
                    <span className="text-sm text-slate-600">合作状态</span>
                  </div>
                  <Badge className="mt-2 bg-green-100 text-green-700">正常合作</Badge>
                </div>
              </div>

              {/* 供应商商品列表 */}
              <div>
                <h4 className="mb-3">供应商商品</h4>
                <div className="border rounded-lg p-4 bg-slate-50">
                  <p className="text-sm text-slate-600 text-center">
                    该供应商共有 {selectedSupplier.productCount} 个商品
                  </p>
                  <Button
                    variant="outline"
                    className="w-full mt-4"
                    onClick={() => {
                      handleCloseDetail();
                      onNavigate('products', { supplier: selectedSupplier.name });
                    }}
                  >
                    查看所有商品
                  </Button>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={handleCloseDetail}>
              关闭
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">编辑供应商</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 新增供应商对话框 */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>新增供应商</DialogTitle>
            <DialogDescription>填写供应商的基本信息</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm mb-2 block">供应商名称 *</label>
              <Input placeholder="请输入供应商名称" />
            </div>
            <div>
              <label className="text-sm mb-2 block">联系人 *</label>
              <Input placeholder="请输入联系人姓名" />
            </div>
            <div>
              <label className="text-sm mb-2 block">联系电话 *</label>
              <Input placeholder="请输入联系电话" />
            </div>
            <div>
              <label className="text-sm mb-2 block">电子邮箱</label>
              <Input placeholder="请输入电子邮箱" type="email" />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              取消
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">添加供应商</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
