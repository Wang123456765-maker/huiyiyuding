import { useState } from 'react';
import { Search, Filter, Plus, Edit, Trash2, ChevronDown, Package } from 'lucide-react';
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
import { Checkbox } from './ui/checkbox';

interface ProductListProps {
  onNavigate: (page: string, data?: any) => void;
  initialFilter?: any;
}

const products = [
  {
    id: 1,
    name: '苹果 AirPods Pro 2',
    image: '',
    supplier: '科技源供应商',
    priceRange: '¥999 - ¥1299',
    stock: 156,
    status: 'active',
    createTime: '2026-02-15',
  },
  {
    id: 2,
    name: '小米手环 8',
    image: '',
    supplier: '智能配件商',
    priceRange: '¥199 - ¥249',
    stock: 89,
    status: 'active',
    createTime: '2026-02-18',
  },
  {
    id: 3,
    name: 'JBL 蓝牙音箱',
    image: '',
    supplier: '音频设备商',
    priceRange: '¥299 - ¥599',
    stock: 45,
    status: 'active',
    createTime: '2026-02-20',
  },
  {
    id: 4,
    name: '华为智能手表',
    image: '',
    supplier: '智能配件商',
    priceRange: '¥899 - ¥1199',
    stock: 12,
    status: 'inactive',
    createTime: '2026-02-22',
  },
  {
    id: 5,
    name: 'Anker 充电宝 20000mAh',
    image: '',
    supplier: '电源配件商',
    priceRange: '¥149 - ¥199',
    stock: 234,
    status: 'active',
    createTime: '2026-02-25',
  },
];

const suppliers = ['全部供应商', '科技源供应商', '智能配件商', '音频设备商', '电源配件商'];

export function ProductList({ onNavigate, initialFilter }: ProductListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSupplier, setSelectedSupplier] = useState('all');
  const [stockStatus, setStockStatus] = useState(initialFilter?.stockStatus || 'all');
  const [productStatus, setProductStatus] = useState('all');
  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSupplier = selectedSupplier === 'all' || product.supplier === selectedSupplier;
    const matchesStock =
      stockStatus === 'all' ||
      (stockStatus === 'low' && product.stock < 50) ||
      (stockStatus === 'out' && product.stock === 0) ||
      (stockStatus === 'in' && product.stock > 0);
    const matchesStatus =
      productStatus === 'all' ||
      (productStatus === 'active' && product.status === 'active') ||
      (productStatus === 'inactive' && product.status === 'inactive');

    return matchesSearch && matchesSupplier && matchesStock && matchesStatus;
  });

  const toggleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map((p) => p.id));
    }
  };

  const toggleSelectProduct = (id: number) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl mb-2">商品管理</h2>
          <p className="text-slate-600">管理所有商品信息,支持多供应商管理</p>
        </div>
        <Button
          onClick={() => onNavigate('product-new')}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          新建商品
        </Button>
      </div>

      {/* 搜索和筛选区 */}
      <div className="bg-white rounded-lg p-6 mb-6 shadow-sm">
        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="搜索商品名称或ID..."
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
            <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </Button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t">
            <div>
              <label className="text-sm mb-2 block">供应商</label>
              <Select value={selectedSupplier} onValueChange={setSelectedSupplier}>
                <SelectTrigger>
                  <SelectValue placeholder="选择供应商" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部供应商</SelectItem>
                  {suppliers.slice(1).map((supplier) => (
                    <SelectItem key={supplier} value={supplier}>
                      {supplier}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm mb-2 block">库存状态</label>
              <Select value={stockStatus} onValueChange={setStockStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="选择库存状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部</SelectItem>
                  <SelectItem value="in">有货</SelectItem>
                  <SelectItem value="low">低库存</SelectItem>
                  <SelectItem value="out">缺货</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm mb-2 block">商品状态</label>
              <Select value={productStatus} onValueChange={setProductStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="选择状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部</SelectItem>
                  <SelectItem value="active">已上架</SelectItem>
                  <SelectItem value="inactive">已下架</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setSelectedSupplier('all');
                  setStockStatus('all');
                  setProductStatus('all');
                  setSearchTerm('');
                }}
              >
                重置筛选
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* 批量操作栏 */}
      {selectedProducts.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-center justify-between">
          <span className="text-sm">
            已选择 <strong>{selectedProducts.length}</strong> 个商品
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              批量上架
            </Button>
            <Button variant="outline" size="sm">
              批量下架
            </Button>
            <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
              批量删除
            </Button>
          </div>
        </div>
      )}

      {/* 商品列表表格 */}
      <div className="bg-white rounded-lg shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedProducts.length === filteredProducts.length}
                  onCheckedChange={toggleSelectAll}
                />
              </TableHead>
              <TableHead>商品信息</TableHead>
              <TableHead>主供应商</TableHead>
              <TableHead>价格区间</TableHead>
              <TableHead>库存总量</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>创建时间</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow
                key={product.id}
                className="cursor-pointer hover:bg-slate-50"
                onClick={() => onNavigate('product-detail', { id: product.id })}
              >
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={selectedProducts.includes(product.id)}
                    onCheckedChange={() => toggleSelectProduct(product.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-200 rounded-lg flex items-center justify-center">
                      <Package className="h-6 w-6 text-slate-500" />
                    </div>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-slate-500">ID: {product.id}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{product.supplier}</Badge>
                </TableCell>
                <TableCell>{product.priceRange}</TableCell>
                <TableCell>
                  <span className={product.stock < 50 ? 'text-orange-600 font-medium' : ''}>
                    {product.stock}
                  </span>
                </TableCell>
                <TableCell>
                  {product.status === 'active' ? (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">已上架</Badge>
                  ) : (
                    <Badge variant="secondary">已下架</Badge>
                  )}
                </TableCell>
                <TableCell className="text-slate-600">{product.createTime}</TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onNavigate('product-detail', { id: product.id })}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 mb-4">暂无商品数据</p>
            <Button onClick={() => onNavigate('product-new')} variant="outline">
              立即新建商品
            </Button>
          </div>
        )}

        {/* 分页器 */}
        {filteredProducts.length > 0 && (
          <div className="flex items-center justify-between p-4 border-t">
            <p className="text-sm text-slate-600">共 {filteredProducts.length} 个商品</p>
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
                3
              </Button>
              <Button variant="outline" size="sm">
                下一页
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
