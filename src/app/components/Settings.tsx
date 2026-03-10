import { Settings as SettingsIcon, Save, Globe, Bell, Lock, Truck, CreditCard } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function Settings() {
  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <h2 className="text-3xl mb-2">系统设置</h2>
        <p className="text-slate-600">配置系统的基础参数和功能</p>
      </div>

      <Tabs defaultValue="basic" className="space-y-6">
        <TabsList className="bg-white">
          <TabsTrigger value="basic">基础设置</TabsTrigger>
          <TabsTrigger value="payment">支付配置</TabsTrigger>
          <TabsTrigger value="logistics">物流配置</TabsTrigger>
          <TabsTrigger value="notification">通知设置</TabsTrigger>
        </TabsList>

        {/* 基础设置 */}
        <TabsContent value="basic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                网站基本信息
              </CardTitle>
              <CardDescription>配置网站的基本信息和元数据</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm mb-2 block">网站名称</label>
                <Input defaultValue="智选电商" />
              </div>

              <div>
                <label className="text-sm mb-2 block">网站域名</label>
                <Input defaultValue="https://www.zhixuan.com" />
              </div>

              <div>
                <label className="text-sm mb-2 block">网站描述</label>
                <Input defaultValue="智选电商 - 新零售解决方案" />
              </div>

              <div>
                <label className="text-sm mb-2 block">联系邮箱</label>
                <Input defaultValue="support@zhixuan.com" type="email" />
              </div>

              <div>
                <label className="text-sm mb-2 block">客服电话</label>
                <Input defaultValue="400-888-8888" />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">网站状态</p>
                  <p className="text-sm text-slate-600">控制网站是否对外开放</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">维护模式</p>
                  <p className="text-sm text-slate-600">开启后前台将显示维护页面</p>
                </div>
                <Switch />
              </div>

              <Button className="bg-blue-600 hover:bg-blue-700">
                <Save className="mr-2 h-4 w-4" />
                保存设置
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 支付配置 */}
        <TabsContent value="payment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                支付方式配置
              </CardTitle>
              <CardDescription>配置各种支付方式的接口参数</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 微信支付 */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-medium">微信支付</h4>
                    <p className="text-sm text-slate-600">配置微信支付接口</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm mb-1 block">AppID</label>
                    <Input placeholder="请输入微信支付AppID" />
                  </div>
                  <div>
                    <label className="text-sm mb-1 block">商户号</label>
                    <Input placeholder="请输入商户号" />
                  </div>
                  <div>
                    <label className="text-sm mb-1 block">API密钥</label>
                    <Input placeholder="请输入API密钥" type="password" />
                  </div>
                </div>
              </div>

              {/* 支付宝 */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-medium">支付宝</h4>
                    <p className="text-sm text-slate-600">配置支付宝接口</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm mb-1 block">应用ID</label>
                    <Input placeholder="请输入应用ID" />
                  </div>
                  <div>
                    <label className="text-sm mb-1 block">商户私钥</label>
                    <Input placeholder="请输入商户私钥" type="password" />
                  </div>
                  <div>
                    <label className="text-sm mb-1 block">支付宝公钥</label>
                    <Input placeholder="请输入支付宝公钥" type="password" />
                  </div>
                </div>
              </div>

              {/* 银联支付 */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-medium">银联支付</h4>
                    <p className="text-sm text-slate-600">配置银联支付接口</p>
                  </div>
                  <Switch />
                </div>

                <div className="space-y-3 opacity-50">
                  <div>
                    <label className="text-sm mb-1 block">商户号</label>
                    <Input placeholder="请输入商户号" disabled />
                  </div>
                  <div>
                    <label className="text-sm mb-1 block">终端号</label>
                    <Input placeholder="请输入终端号" disabled />
                  </div>
                </div>
              </div>

              <Button className="bg-blue-600 hover:bg-blue-700">
                <Save className="mr-2 h-4 w-4" />
                保存配置
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 物流配置 */}
        <TabsContent value="logistics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                物流接口配置
              </CardTitle>
              <CardDescription>配置物流公司和快递接口</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-medium">顺丰速运</h4>
                    <p className="text-sm text-slate-600">配置顺丰速运API接口</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm mb-1 block">客户编码</label>
                    <Input placeholder="请输入客户编码" />
                  </div>
                  <div>
                    <label className="text-sm mb-1 block">API密钥</label>
                    <Input placeholder="请输入API密钥" type="password" />
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-medium">中通快递</h4>
                    <p className="text-sm text-slate-600">配置中通快递API接口</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm mb-1 block">合作商ID</label>
                    <Input placeholder="请输入合作商ID" />
                  </div>
                  <div>
                    <label className="text-sm mb-1 block">密钥</label>
                    <Input placeholder="请输入密钥" type="password" />
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3">运费模板</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm mb-1 block">包邮金额 (¥)</label>
                    <Input defaultValue="99" type="number" />
                  </div>
                  <div>
                    <label className="text-sm mb-1 block">基础运费 (¥)</label>
                    <Input defaultValue="10" type="number" />
                  </div>
                </div>
              </div>

              <Button className="bg-blue-600 hover:bg-blue-700">
                <Save className="mr-2 h-4 w-4" />
                保存配置
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 通知设置 */}
        <TabsContent value="notification" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                通知提醒设置
              </CardTitle>
              <CardDescription>配置系统通知和提醒规则</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">新订单通知</p>
                  <p className="text-sm text-slate-600">收到新订单时发送通知</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">低库存预警</p>
                  <p className="text-sm text-slate-600">商品库存低于阈值时提醒</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">退款申请通知</p>
                  <p className="text-sm text-slate-600">用户申请退款时通知</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">供应商审核通知</p>
                  <p className="text-sm text-slate-600">新供应商注册时提醒审核</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">邮件通知</p>
                  <p className="text-sm text-slate-600">通过邮件发送重要通知</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">短信通知</p>
                  <p className="text-sm text-slate-600">通过短信发送重要通知</p>
                </div>
                <Switch />
              </div>

              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3">库存预警阈值</h4>
                <div>
                  <label className="text-sm mb-1 block">低库存数量</label>
                  <Input defaultValue="50" type="number" />
                  <p className="text-xs text-slate-500 mt-1">
                    当商品库存低于此值时发送预警通知
                  </p>
                </div>
              </div>

              <Button className="bg-blue-600 hover:bg-blue-700">
                <Save className="mr-2 h-4 w-4" />
                保存设置
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
