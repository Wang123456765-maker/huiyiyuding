import { useState } from 'react';
import { Shield, Plus, Edit, Trash2, Users, Check } from 'lucide-react';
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
import { Checkbox } from './ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const users = [
  {
    id: 1,
    username: 'admin',
    name: '系统管理员',
    role: '超级管理员',
    email: 'admin@zhixuan.com',
    status: 'active',
    lastLogin: '2026-03-05 10:30',
  },
  {
    id: 2,
    username: 'operation1',
    name: '张运营',
    role: '运营专员',
    email: 'zhang@zhixuan.com',
    status: 'active',
    lastLogin: '2026-03-05 09:15',
  },
  {
    id: 3,
    username: 'supplier1',
    name: '李供应商',
    role: '供应商管理',
    email: 'li@supplier.com',
    status: 'active',
    lastLogin: '2026-03-04 16:20',
  },
];

const roles = [
  {
    id: 1,
    name: '超级管理员',
    description: '拥有所有权限,可以管理系统所有功能',
    userCount: 1,
    permissions: ['all'],
  },
  {
    id: 2,
    name: '运营专员',
    description: '负责商品管理、订单处理和促销配置',
    userCount: 5,
    permissions: ['products', 'orders', 'promotions'],
  },
  {
    id: 3,
    name: '供应商管理',
    description: '仅能管理自己供应商的商品和库存',
    userCount: 8,
    permissions: ['supplier_products', 'supplier_inventory'],
  },
];

const allPermissions = [
  { id: 'dashboard', name: '仪表盘', group: '基础功能' },
  { id: 'products', name: '商品管理', group: '核心功能' },
  { id: 'orders', name: '订单管理', group: '核心功能' },
  { id: 'suppliers', name: '供应商管理', group: '核心功能' },
  { id: 'promotions', name: '促销管理', group: '核心功能' },
  { id: 'permissions', name: '权限管理', group: '系统管理' },
  { id: 'settings', name: '系统设置', group: '系统管理' },
];

export function PermissionsManagement() {
  const [showUserDialog, setShowUserDialog] = useState(false);
  const [showRoleDialog, setShowRoleDialog] = useState(false);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const togglePermission = (id: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const groupedPermissions = allPermissions.reduce((acc, perm) => {
    if (!acc[perm.group]) {
      acc[perm.group] = [];
    }
    acc[perm.group].push(perm);
    return acc;
  }, {} as Record<string, typeof allPermissions>);

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <h2 className="text-3xl mb-2">用户权限管理</h2>
        <p className="text-slate-600">管理系统用户和角色权限</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">用户总数</p>
          <div className="text-3xl">{users.length}</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">活跃用户</p>
          <div className="text-3xl text-green-600">
            {users.filter((u) => u.status === 'active').length}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">角色数量</p>
          <div className="text-3xl text-blue-600">{roles.length}</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-sm text-slate-600 mb-2">权限模块</p>
          <div className="text-3xl text-purple-600">{allPermissions.length}</div>
        </div>
      </div>

      {/* 标签页 */}
      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="bg-white">
          <TabsTrigger value="users">用户管理</TabsTrigger>
          <TabsTrigger value="roles">角色管理</TabsTrigger>
        </TabsList>

        {/* 用户管理标签页 */}
        <TabsContent value="users" className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl">用户列表</h3>
              <Button
                onClick={() => setShowUserDialog(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="mr-2 h-4 w-4" />
                添加用户
              </Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>用户信息</TableHead>
                  <TableHead>用户名</TableHead>
                  <TableHead>邮箱</TableHead>
                  <TableHead>角色</TableHead>
                  <TableHead>最后登录</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-slate-500">ID: {user.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{user.username}</TableCell>
                    <TableCell className="text-slate-600">{user.email}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{user.role}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {user.lastLogin}
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                        正常
                      </Badge>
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
        </TabsContent>

        {/* 角色管理标签页 */}
        <TabsContent value="roles" className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl">角色列表</h3>
              <Button
                onClick={() => setShowRoleDialog(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="mr-2 h-4 w-4" />
                创建角色
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {roles.map((role) => (
                <div
                  key={role.id}
                  className="border rounded-lg p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Shield className="h-6 w-6 text-purple-600" />
                    </div>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>

                  <h4 className="text-lg mb-2">{role.name}</h4>
                  <p className="text-sm text-slate-600 mb-4">{role.description}</p>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Users className="h-4 w-4" />
                      {role.userCount} 个用户
                    </div>
                    <Button variant="ghost" size="sm" className="text-blue-600">
                      查看详情
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* 添加用户对话框 */}
      <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>添加新用户</DialogTitle>
            <DialogDescription>创建新的系统用户并分配角色</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm mb-2 block">用户名 *</label>
              <Input placeholder="请输入用户名" />
            </div>

            <div>
              <label className="text-sm mb-2 block">姓名 *</label>
              <Input placeholder="请输入姓名" />
            </div>

            <div>
              <label className="text-sm mb-2 block">邮箱 *</label>
              <Input placeholder="请输入邮箱" type="email" />
            </div>

            <div>
              <label className="text-sm mb-2 block">初始密码 *</label>
              <Input placeholder="请输入初始密码" type="password" />
            </div>

            <div>
              <label className="text-sm mb-2 block">角色 *</label>
              <div className="space-y-2">
                {roles.map((role) => (
                  <label
                    key={role.id}
                    className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-slate-50"
                  >
                    <input type="radio" name="role" className="w-4 h-4" />
                    <div>
                      <p className="font-medium">{role.name}</p>
                      <p className="text-sm text-slate-600">{role.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUserDialog(false)}>
              取消
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">添加用户</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 创建角色对话框 */}
      <Dialog open={showRoleDialog} onOpenChange={setShowRoleDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>创建新角色</DialogTitle>
            <DialogDescription>定义角色名称、描述和权限</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm mb-2 block">角色名称 *</label>
              <Input placeholder="请输入角色名称" />
            </div>

            <div>
              <label className="text-sm mb-2 block">角色描述</label>
              <Input placeholder="请输入角色描述" />
            </div>

            <div>
              <label className="text-sm mb-2 block">权限配置 *</label>
              <div className="border rounded-lg p-4 space-y-4 max-h-80 overflow-y-auto">
                {Object.entries(groupedPermissions).map(([group, perms]) => (
                  <div key={group}>
                    <h5 className="mb-3 flex items-center gap-2">
                      <Shield className="h-4 w-4 text-blue-600" />
                      {group}
                    </h5>
                    <div className="space-y-2 ml-6">
                      {perms.map((perm) => (
                        <label
                          key={perm.id}
                          className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded cursor-pointer"
                        >
                          <Checkbox
                            checked={selectedPermissions.includes(perm.id)}
                            onCheckedChange={() => togglePermission(perm.id)}
                          />
                          <span>{perm.name}</span>
                          {selectedPermissions.includes(perm.id) && (
                            <Check className="h-4 w-4 text-green-600 ml-auto" />
                          )}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRoleDialog(false)}>
              取消
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">创建角色</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
