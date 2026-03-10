import { useState } from 'react';
import { Plus, Tag, Edit, Trash2, Calendar } from 'lucide-react';
import { Button } from './ui/button';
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
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const promotions = [
  {
    id: 1,
    name: '春季大促',
    type: 'discount',
    discount: 20,
    startDate: '2026-03-01',
    endDate: '2026-03-31',
    status: 'active',
    usedCount: 156,
  },
  {
    id: 2,
    name: '新用户优惠券',
    type: 'coupon',
    discount: 50,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    status: 'active',
    usedCount: 89,
  },
  {
    id: 3,
    name: '满减活动',
    type: 'full_reduction',
    discount: 100,
    startDate: '2026-03-01',
    endDate: '2026-03-15',
    status: 'active',
    usedCount: 234,
  },
  {
    id: 4,
    name: '限时折扣',
    type: 'flash_sale',
    discount: 30,
    startDate: '2026-02-01',
    endDate: '2026-02-29',
    status: 'expired',
    usedCount: 445,
  },
];

const typeMap = {
  discount: '折扣活动',
  coupon: '优惠券',
  full_reduction: '满减活动',
  flash_sale: '限时折扣',
};

export function PromotionManagement() {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedType, setSelectedType] = useState('discount');

  const activePromotions = promotions.filter((p) => p.status === 'active').length;
  const totalUsage = promotions.reduce((sum, p) => sum + p.usedCount, 0);

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl mb-2">促销管理</h2>
          <p className="text-slate-600">管理优惠券、满减活动和限时折扣</p>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          新建活动
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">活动总数</p>
          <div className="text-3xl">{promotions.length}</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">进行中活动</p>
          <div className="text-3xl text-green-600">{activePromotions}</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">总使用次数</p>
          <div className="text-3xl text-blue-600">{totalUsage}</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">已过期活动</p>
          <div className="text-3xl text-slate-400">
            {promotions.length - activePromotions}
          </div>
        </div>
      </div>

      {/* 促销活动列表 */}
      <div className="bg-white rounded-lg shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>活动名称</TableHead>
              <TableHead>活动类型</TableHead>
              <TableHead>优惠力度</TableHead>
              <TableHead>活动时间</TableHead>
              <TableHead>使用次数</TableHead>
              <TableHead>状态</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {promotions.map((promo) => (
              <TableRow key={promo.id} className="hover:bg-slate-50">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Tag className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium">{promo.name}</p>
                      <p className="text-sm text-slate-500">ID: {promo.id}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">
                    {typeMap[promo.type as keyof typeof typeMap]}
                  </Badge>
                </TableCell>
                <TableCell>
                  {promo.type === 'discount' || promo.type === 'flash_sale' ? (
                    <span className="font-medium text-red-600">{promo.discount}% OFF</span>
                  ) : promo.type === 'full_reduction' ? (
                    <span className="font-medium text-red-600">满减 ¥{promo.discount}</span>
                  ) : (
                    <span className="font-medium text-red-600">¥{promo.discount}</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {promo.startDate} 至 {promo.endDate}
                    </span>
                  </div>
                </TableCell>
                <TableCell>{promo.usedCount} 次</TableCell>
                <TableCell>
                  {promo.status === 'active' ? (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      进行中
                    </Badge>
                  ) : (
                    <Badge variant="secondary">已过期</Badge>
                  )}
                </TableCell>
                <TableCell>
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
      </div>

      {/* 新建活动对话框 */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>新建促销活动</DialogTitle>
            <DialogDescription>创建优惠券、满减活动或限时折扣</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm mb-2 block">活动类型 *</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="选择活动类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="discount">折扣活动</SelectItem>
                  <SelectItem value="coupon">优惠券</SelectItem>
                  <SelectItem value="full_reduction">满减活动</SelectItem>
                  <SelectItem value="flash_sale">限时折扣</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm mb-2 block">活动名称 *</label>
              <Input placeholder="请输入活动名称" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {selectedType === 'discount' || selectedType === 'flash_sale' ? (
                <div>
                  <label className="text-sm mb-2 block">折扣比例 (%) *</label>
                  <Input type="number" placeholder="如: 20" min="0" max="100" />
                </div>
              ) : selectedType === 'coupon' ? (
                <div>
                  <label className="text-sm mb-2 block">优惠金额 (¥) *</label>
                  <Input type="number" placeholder="如: 50" min="0" />
                </div>
              ) : (
                <>
                  <div>
                    <label className="text-sm mb-2 block">满减金额 (¥) *</label>
                    <Input type="number" placeholder="如: 299" min="0" />
                  </div>
                  <div>
                    <label className="text-sm mb-2 block">减免金额 (¥) *</label>
                    <Input type="number" placeholder="如: 50" min="0" />
                  </div>
                </>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm mb-2 block">开始时间 *</label>
                <Input type="date" />
              </div>
              <div>
                <label className="text-sm mb-2 block">结束时间 *</label>
                <Input type="date" />
              </div>
            </div>

            {selectedType === 'coupon' && (
              <div>
                <label className="text-sm mb-2 block">发放数量</label>
                <Input type="number" placeholder="请输入发放数量" min="0" />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              取消
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">创建活动</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
