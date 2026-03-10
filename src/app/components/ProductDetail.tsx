import { useState } from 'react';
import { ArrowLeft, Plus, Edit2, Trash2, Save, Package } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Switch } from './ui/switch';

interface ProductDetailProps {
  onNavigate: (page: string, data?: any) => void;
  productId?: number;
}

const supplierOptions = [
  '科技源供应商',
  '智能配件商',
  '音频设备商',
  '电源配件商',
];

export function ProductDetail({ onNavigate, productId }: ProductDetailProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showSupplierDialog, setShowSupplierDialog] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<any>(null);

  const [productData, setProductData] = useState({
    name: '苹果 AirPods Pro 2',
    description: '主动降噪无线耳机,支持空间音频和自适应通透模式',
    category: '数码配件/耳机',
    status: true,
    mainImage: '',
  });

  const [suppliers, setSuppliers] = useState([
    {
      id: 1,
      name: '科技源供应商',
      stock: 120,
      basePrice: 999,
      salePrice: 1199,
      status: 'active',
    },
    {
      id: 2,
      name: '智能配件商',
      stock: 36,
      basePrice: 1050,
      salePrice: 1299,
      status: 'active',
    },
  ]);

  const [newSupplier, setNewSupplier] = useState({
    name: '',
    stock: 0,
    basePrice: 0,
    salePrice: 0,
  });

  const handleAddSupplier = () => {
    if (newSupplier.name && newSupplier.stock > 0) {
      setSuppliers([
        ...suppliers,
        {
          id: suppliers.length + 1,
          ...newSupplier,
          status: 'active',
        },
      ]);
      setNewSupplier({ name: '', stock: 0, basePrice: 0, salePrice: 0 });
      setShowSupplierDialog(false);
    }
  };

  const handleEditSupplier = (supplier: any) => {
    setEditingSupplier({ ...supplier });
    setNewSupplier({
      name: supplier.name,
      stock: supplier.stock,
      basePrice: supplier.basePrice,
      salePrice: supplier.salePrice,
    });
    setShowSupplierDialog(true);
  };

  const handleUpdateSupplier = () => {
    if (editingSupplier) {
      setSuppliers(
        suppliers.map((s) =>
          s.id === editingSupplier.id
            ? { ...s, ...newSupplier }
            : s
        )
      );
      setEditingSupplier(null);
      setNewSupplier({ name: '', stock: 0, basePrice: 0, salePrice: 0 });
      setShowSupplierDialog(false);
    }
  };

  const handleDeleteSupplier = (id: number) => {
    if (suppliers.length > 1) {
      setSuppliers(suppliers.filter((s) => s.id !== id));
    }
  };

  const totalStock = suppliers.reduce((sum, s) => sum + s.stock, 0);
  const minPrice = Math.min(...suppliers.map((s) => s.salePrice));
  const maxPrice = Math.max(...suppliers.map((s) => s.salePrice));

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* 头部导航 */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => onNavigate('products')}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            返回列表
          </Button>
          <div>
            <h2 className="text-3xl">商品详情</h2>
            <p className="text-slate-600 mt-1">ID: {productId || 1}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {!isEditing ? (
            <Button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 hover:bg-blue-700 gap-2"
            >
              <Edit2 className="h-4 w-4" />
              编辑商品
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                取消
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
                <Save className="h-4 w-4" />
                保存修改
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧基本信息 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 基本信息卡片 */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl mb-6 flex items-center gap-2">
              <Package className="h-5 w-5 text-blue-600" />
              基本信息
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm mb-2 block">商品名称 *</label>
                <Input
                  value={productData.name}
                  onChange={(e) =>
                    setProductData({ ...productData, name: e.target.value })
                  }
                  disabled={!isEditing}
                  placeholder="请输入商品名称"
                />
              </div>

              <div>
                <label className="text-sm mb-2 block">商品描述</label>
                <Textarea
                  value={productData.description}
                  onChange={(e) =>
                    setProductData({ ...productData, description: e.target.value })
                  }
                  disabled={!isEditing}
                  placeholder="请输入商品描述"
                  rows={4}
                />
              </div>

              <div>
                <label className="text-sm mb-2 block">商品分类</label>
                <Input
                  value={productData.category}
                  onChange={(e) =>
                    setProductData({ ...productData, category: e.target.value })
                  }
                  disabled={!isEditing}
                  placeholder="请选择商品分类"
                />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">上架状态</p>
                  <p className="text-sm text-slate-600">控制商品是否在前台显示</p>
                </div>
                <Switch
                  checked={productData.status}
                  onCheckedChange={(checked) =>
                    setProductData({ ...productData, status: checked })
                  }
                  disabled={!isEditing}
                />
              </div>
            </div>
          </div>

          {/* 供应商信息卡片 */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl flex items-center gap-2">
                供应商信息
                <Badge variant="outline" className="ml-2">
                  {suppliers.length} 个供应商
                </Badge>
              </h3>
              <Button
                onClick={() => {
                  setEditingSupplier(null);
                  setShowSupplierDialog(true);
                }}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <Plus className="h-4 w-4" />
                添加供应商
              </Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>供应商名称</TableHead>
                  <TableHead>库存数量</TableHead>
                  <TableHead>基准价</TableHead>
                  <TableHead>实际售价</TableHead>
                  <TableHead>供货状态</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suppliers.map((supplier) => (
                  <TableRow key={supplier.id}>
                    <TableCell className="font-medium">{supplier.name}</TableCell>
                    <TableCell>
                      <span className={supplier.stock < 50 ? 'text-orange-600 font-medium' : ''}>
                        {supplier.stock}
                      </span>
                    </TableCell>
                    <TableCell>¥{supplier.basePrice}</TableCell>
                    <TableCell className="font-medium">¥{supplier.salePrice}</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                        正常供货
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditSupplier(supplier)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteSupplier(supplier.id)}
                          disabled={suppliers.length === 1}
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
          </div>
        </div>

        {/* 右侧统计信息 */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl mb-6">商品统计</h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-slate-600 mb-1">库存总量</p>
                <p className="text-2xl">{totalStock}</p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-slate-600 mb-1">价格区间</p>
                <p className="text-2xl">
                  ¥{minPrice} - ¥{maxPrice}
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-slate-600 mb-1">供应商数量</p>
                <p className="text-2xl">{suppliers.length}</p>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg">
                <p className="text-sm text-slate-600 mb-1">创建时间</p>
                <p className="text-sm">2026-02-15 14:30</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl mb-4">商品图片</h3>
            <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center mb-4">
              <Package className="h-16 w-16 text-slate-400" />
            </div>
            {isEditing && (
              <Button variant="outline" className="w-full">
                上传图片
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* 添加/编辑供应商对话框 */}
      <Dialog open={showSupplierDialog} onOpenChange={setShowSupplierDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingSupplier ? '编辑供应商信息' : '添加供应商'}
            </DialogTitle>
            <DialogDescription>
              {editingSupplier
                ? '修改供应商的库存和价格信息'
                : '为商品添加新的供应商并设置初始库存和价格'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm mb-2 block">供应商 *</label>
              <Select
                value={newSupplier.name}
                onValueChange={(value) =>
                  setNewSupplier({ ...newSupplier, name: value })
                }
                disabled={!!editingSupplier}
              >
                <SelectTrigger>
                  <SelectValue placeholder="选择供应商" />
                </SelectTrigger>
                <SelectContent>
                  {supplierOptions.map((supplier) => (
                    <SelectItem key={supplier} value={supplier}>
                      {supplier}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm mb-2 block">库存数量 *</label>
              <Input
                type="number"
                value={newSupplier.stock}
                onChange={(e) =>
                  setNewSupplier({ ...newSupplier, stock: parseInt(e.target.value) || 0 })
                }
                placeholder="请输入库存数量"
                min="0"
              />
            </div>

            <div>
              <label className="text-sm mb-2 block">基准价 (¥) *</label>
              <Input
                type="number"
                value={newSupplier.basePrice}
                onChange={(e) =>
                  setNewSupplier({
                    ...newSupplier,
                    basePrice: parseFloat(e.target.value) || 0,
                  })
                }
                placeholder="请输入基准价"
                min="0"
                step="0.01"
              />
            </div>

            <div>
              <label className="text-sm mb-2 block">实际售价 (¥) *</label>
              <Input
                type="number"
                value={newSupplier.salePrice}
                onChange={(e) =>
                  setNewSupplier({
                    ...newSupplier,
                    salePrice: parseFloat(e.target.value) || 0,
                  })
                }
                placeholder="请输入实际售价"
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSupplierDialog(false)}>
              取消
            </Button>
            <Button
              onClick={editingSupplier ? handleUpdateSupplier : handleAddSupplier}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {editingSupplier ? '保存修改' : '添加'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
