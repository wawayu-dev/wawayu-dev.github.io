import{n as e}from"./AppHeader-PBg3M9Sd.js";var t=(e,t)=>t.some(t=>e instanceof t),n,r;function i(){return n||=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]}function a(){return r||=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey]}var o=new WeakMap,s=new WeakMap,c=new WeakMap;function l(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(h(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return c.set(t,e),t}function u(e){if(o.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});o.set(e,t)}var d={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return o.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return h(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)?!0:t in e}};function f(e){d=e(d)}function p(e){return a().includes(e)?function(...t){return e.apply(g(this),t),h(this.request)}:function(...t){return h(e.apply(g(this),t))}}function m(e){return typeof e==`function`?p(e):(e instanceof IDBTransaction&&u(e),t(e,i())?new Proxy(e,d):e)}function h(e){if(e instanceof IDBRequest)return l(e);if(s.has(e))return s.get(e);let t=m(e);return t!==e&&(s.set(e,t),c.set(t,e)),t}var g=e=>c.get(e);function _(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=h(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(h(o.result),e.oldVersion,e.newVersion,h(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}var v=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],y=[`put`,`add`,`delete`,`clear`],b=new Map;function x(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(b.get(t))return b.get(t);let n=t.replace(/FromIndex$/,``),r=t!==n,i=y.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||v.includes(n)))return;let a=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]};return b.set(t,a),a}f(e=>({...e,get:(t,n,r)=>x(t,n)||e.get(t,n,r),has:(t,n)=>!!x(t,n)||e.has(t,n)}));var S=[`continue`,`continuePrimaryKey`,`advance`],C={},w=new WeakMap,T=new WeakMap,E={get(e,t){if(!S.includes(t))return e[t];let n=C[t];return n||=C[t]=function(...e){w.set(this,T.get(this)[t](...e))},n}};async function*D(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;let n=new Proxy(t,E);for(T.set(n,t),c.set(n,g(t));t;)yield n,t=await(w.get(n)||t.continue()),w.delete(n)}function O(e,n){return n===Symbol.asyncIterator&&t(e,[IDBIndex,IDBObjectStore,IDBCursor])||n===`iterate`&&t(e,[IDBIndex,IDBObjectStore])}f(e=>({...e,get(t,n,r){return O(t,n)?D:e.get(t,n,r)},has(t,n){return O(t,n)||e.has(t,n)}}));var k=`thesis-diagram-studio`,A=`projects`;async function j(){return _(k,1,{upgrade(e){e.createObjectStore(A,{keyPath:`id`}).createIndex(`updatedAt`,`updatedAt`)}})}async function M(e){await(await j()).put(A,e)}async function N(e){let t=await(await j()).get(A,e);return t?L(t):void 0}async function P(){return(await(await j()).getAll(A)).flatMap(e=>{try{return[L(e)]}catch{return[]}}).sort((e,t)=>t.updatedAt.localeCompare(e.updatedAt))}async function F(e){await(await j()).delete(A,e)}function I(e,t,n){let r=new Date().toISOString();return{version:4,id:typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`,kind:e,title:t,source:n,model:{nodes:[],edges:[],groups:[],warnings:[]},manualPositions:{},theme:[`er`,`use-case`,`sequence`,`state`,`activity`,`dfd`].includes(e)?`paper`:`presentation`,viewport:{x:42,y:42,zoom:1},settings:{density:`standard`,direction:`TB`,lineWidth:1.25,fontFamily:`sans`,fontSize:14,erMode:`basic`,underlinePrimary:!0,showBoundary:e!==`use-case`,showRelationLabels:!0,verticalLeaves:!0,classLanguage:`zh`,classEdgeStyle:`semantic`,dfdLevel:`top`,dfdStyle:`default`,dfdExternalShape:`rect`},createdAt:r,updatedAt:r}}function L(t){if(!t||typeof t!=`object`)throw Error(`项目文件格式无效`);let n=t;if(n.version!==1&&n.version!==2&&n.version!==3&&n.version!==4)throw Error(`不支持的项目版本：${String(n.version??`未知`)}`);if(!n.id||!n.kind||!n.source||!n.title)throw Error(`项目文件缺少必要字段`);if(!e.some(e=>e.kind===n.kind))throw Error(`项目图表类型无效`);return{...n,version:4,settings:{density:`standard`,direction:`TB`,lineWidth:1.25,fontFamily:`sans`,fontSize:14,erMode:`basic`,underlinePrimary:!0,showBoundary:!0,showRelationLabels:!0,verticalLeaves:!0,classLanguage:`zh`,classEdgeStyle:`semantic`,dfdLevel:`top`,dfdStyle:`default`,dfdExternalShape:`rect`,...n.settings??{}}}}var R=[{id:`student`,name:`学生管理系统`,actor:`学生`,admin:`教务管理员`,object:`课程`,record:`选课记录`,action:`提交选课`,result:`选课结果`},{id:`shop`,name:`校园商城`,actor:`顾客`,admin:`商城管理员`,object:`商品`,record:`订单`,action:`提交订单`,result:`订单结果`},{id:`library`,name:`图书馆系统`,actor:`读者`,admin:`馆员`,object:`图书`,record:`借阅记录`,action:`申请借阅`,result:`借阅结果`},{id:`repair`,name:`宿舍报修系统`,actor:`学生`,admin:`维修管理员`,object:`报修工单`,record:`维修记录`,action:`提交报修`,result:`处理结果`},{id:`booking`,name:`场馆预约系统`,actor:`预约用户`,admin:`场馆管理员`,object:`场馆时段`,record:`预约记录`,action:`提交预约`,result:`预约结果`}],z={id:`dfd-sales`,kind:`dfd`,name:`销售管理系统`,description:`顶图、0 层与处理订单 1 层数据流图`,source:`# 销售管理系统数据流图示例
@level top 销售管理系统-顶图
C-外部-顾客
P-外部-采购部门
W-外部-仓库
M-外部-经理
S-加工-销售管理系统
C -> S : 订单请求
S -> C : 订单结果
S -> P : 缺货通知单
P -> S : 进货通知单
S -> W : 备货单
W -> S : 发货状态
S -> M : 销售统计表

@level 0 销售管理系统-0层图
C-外部-顾客
P-外部-采购部门
W-外部-仓库
M-外部-经理
P1-加工-1 处理订单
P2-加工-2 供货处理
P3-加工-3 处理进货单
P4-加工-4 缺货统计
P5-加工-5 销售统计
D1-存储-D1 缺货记录
D2-存储-D2 库存记录
D3-存储-D3 订单记录
C -> P1 : 订单请求
P1 -> C : 订单回执
P1 -> D1 : 缺货登记
D2 -> P1 : 库存查询
P1 -> P2 : 可供货订单
P2 -> D2 : 扣减库存
P2 -> D3 : 写入订单
P2 -> W : 备货单
W -> P2 : 发货回执
P -> P3 : 进货通知单
P3 -> D2 : 入库登记
P3 -> D1 : 缺货销账
D1 -> P4 : 缺货清单
P4 -> P : 缺货通知单
D3 -> P5 : 销售数据
P5 -> M : 销售统计表

@level 1 处理订单-1层图（P1展开）
C-外部-顾客
NEXT-外部-供货处理(P2)
P11-加工-1.1 校验订单
P12-加工-1.2 查询库存
P13-加工-1.3 判定供货
P14-加工-1.4 生成回执
D2-存储-D2 库存记录
D1-存储-D1 缺货记录
C -> P11 : 订单请求
P11 -> P12 : 合格订单
P11 -> P14 : 无效订单
D2 -> P12 : 库存数据
P12 -> P13 : 库存结果
P13 -> D1 : 缺货登记
P13 -> NEXT : 可供货订单
P13 -> P14 : 处理结果
P14 -> C : 订单回执`};function B(e){let t=e.flatMap(e=>{let t=e.source.includes(`CREATE TABLE app_user`)?`${e.source}
-- @uml class app_user abstract
-- @uml method app_user +login(): Boolean
-- @uml method app_user +logout(): void
-- @uml relation customer --|> app_user
-- @uml relation admin --|> app_user
-- @uml relation book_order "1" *-- "1..*" order_item : 包含`:e.source;return[{...e,id:e.id.replace(`er-`,`table-`),kind:`three-line-table`,description:`${e.name}数据库设计文档`},{...e,source:t,id:e.id.replace(`er-`,`class-`),kind:`class-diagram`,description:`${e.name}领域类结构`}]}),n=R.flatMap(e=>[{id:`module-${e.id}`,kind:`module`,name:e.name,description:`系统功能模块分解`,source:`@title ${e.name}功能模块图\n${e.name}\n  用户端\n    登录与个人中心\n    ${e.action}\n    查询${e.result}\n  管理端\n    用户与权限管理\n    ${e.object}管理\n    ${e.record}管理\n  系统支撑\n    消息通知\n    数据统计`},{id:`use-case-${e.id}`,kind:`use-case`,name:e.name,description:`参与者与系统用例`,source:`@title ${e.name}用例图\nactor ${e.actor}\nactor ${e.admin}\ncase 登录系统\ncase ${e.action}\ncase 查询${e.result}\ncase 查看个人中心\ncase 身份验证\ncase 填写业务信息\ncase 校验业务规则\ncase 查看处理详情\ncase 管理${e.object}\ncase 管理${e.record}\ncase 用户与权限管理\ncase 新增与编辑\ncase 审核与处理\ncase 角色授权\n${e.actor} -> 登录系统\n${e.actor} -> ${e.action}\n${e.actor} -> 查询${e.result}\n${e.actor} -> 查看个人中心\n登录系统 include 身份验证\n${e.action} include 填写业务信息\n${e.action} include 校验业务规则\n查询${e.result} include 查看处理详情\n${e.admin} -> 管理${e.object}\n${e.admin} -> 管理${e.record}\n${e.admin} -> 用户与权限管理\n管理${e.object} include 新增与编辑\n管理${e.record} include 审核与处理\n用户与权限管理 include 角色授权`},{id:`sequence-${e.id}`,kind:`sequence`,name:e.name,description:`核心业务调用时序`,source:`标题: ${e.action}时序图\n角色: ${e.actor}\n对象: Web 前端, 业务服务, 数据库\n${e.actor} -> Web 前端: ${e.action}\nWeb 前端 -> 业务服务: 校验并提交请求\n业务服务 -> 数据库: 查询业务数据\n数据库 --> 业务服务: 返回查询结果\n业务服务 -> 业务服务: 校验业务规则\n如果: 校验通过\n业务服务 --> Web 前端: 返回${e.result}\nWeb 前端 --> ${e.actor}: 展示${e.result}\n否则: 校验失败\n业务服务 --> Web 前端: 返回错误提示\nWeb 前端 --> ${e.actor}: 提示重新填写\n循环: 剩余重试次数 > 0\n${e.actor} -> Web 前端: 重新提交\nWeb 前端 -> 业务服务: 重新发送请求\n结束\n结束`},{id:`state-${e.id}`,kind:`state`,name:e.name,description:`业务记录生命周期`,source:`@title ${e.record}状态图\ninitial -> 待提交: 创建草稿\n待提交 -> 待审核: ${e.action}\n待审核 -> 处理中: 审核通过\n待审核 -> 已驳回: 审核拒绝\n处理中 -> 已完成: 业务完成\n已驳回 -> 待提交: 修改信息\n已完成 -> final: 归档`},{id:`activity-${e.id}`,kind:`activity`,name:e.name,description:`用户与系统活动流程`,source:`@title ${e.name}活动图\n@direction TB\n@lane ${e.actor}\n1-开始-\n2-输入-${e.actor}${e.action}\n@lane 系统\n3-处理-系统校验业务规则\n4-判断-校验是否通过？\n  是->5\n  否->7\n5-处理-保存${e.record}\n6-输出-返回${e.result}->8\n@lane ${e.actor}\n7-异常-提示修正信息->2\n8-结束-`},{id:`dfd-${e.id}`,kind:`dfd`,name:e.name,description:`顶图、0 层与 1 层数据流图`,source:`# ${e.name}数据流图示例
@level top ${e.name}-顶图
U-外部-${e.actor}
A-外部-${e.admin}
S-加工-${e.name}
U -> S : 业务请求
S -> U : ${e.result}
A -> S : 审核指令
S -> A : 统计结果

@level 0 ${e.name}-0层图
U-外部-${e.actor}
A-外部-${e.admin}
P1-加工-1 ${e.action}
P2-加工-2 业务审核
P3-加工-3 结果查询
D1-存储-D1 ${e.object}数据
D2-存储-D2 ${e.record}数据
U -> P1 : 业务请求
P1 -> D1 : 查询基础数据
P1 -> D2 : 写入记录
A -> P2 : 审核指令
P2 -> D2 : 更新状态
U -> P3 : 查询条件
P3 -> U : ${e.result}
P2 -> A : 统计结果

@level 1 ${e.action}-1层图
U-外部-${e.actor}
NEXT-外部-业务审核(P2)
P11-加工-1.1 校验请求
P12-加工-1.2 查询数据
P13-加工-1.3 保存记录
D1-存储-D1 ${e.object}数据
D2-存储-D2 ${e.record}数据
U -> P11 : 业务请求
P11 -> P12 : 合格请求
D1 -> P12 : 基础数据
P12 -> P13 : 校验结果
P13 -> D2 : 写入记录
P13 -> NEXT : 待审核记录
P13 -> U : ${e.result}`},{id:`organization-${e.id}`,kind:`organization`,name:e.name,description:`系统组织与章节层级`,source:`@title ${e.name}组织结构图\n${e.name}\n  用户业务中心\n    ${e.actor}服务组\n    个人中心组\n  核心业务中心\n    ${e.object}管理组\n    ${e.record}管理组\n  运营管理中心\n    ${e.admin}组\n    数据分析组\n  技术保障中心\n    运维监控组\n    数据安全组`}]);return[...t,z,...n]}var V=(e,t,n,r)=>({id:e,kind:`er`,name:t,description:n,source:r.trim()}),H=[V(`er-student`,`校园图书商城`,`用户、图书、订单与收货关系`,`
CREATE TABLE app_user (id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '用户ID', username VARCHAR(50) NOT NULL COMMENT '用户名', password VARCHAR(255) NOT NULL COMMENT '密码', email VARCHAR(100) COMMENT '邮箱', user_type VARCHAR(20) NOT NULL COMMENT '用户类型', created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间') COMMENT='用户表';
CREATE TABLE customer (id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '客户ID', user_id BIGINT NOT NULL COMMENT '用户ID', level INT DEFAULT 1 COMMENT '会员等级', phone VARCHAR(20) COMMENT '手机号', balance DECIMAL(12,2) DEFAULT 0 COMMENT '账户余额', FOREIGN KEY (user_id) REFERENCES app_user(id)) COMMENT='客户表';
CREATE TABLE admin (id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '管理员ID', user_id BIGINT NOT NULL COMMENT '用户ID', department VARCHAR(50) COMMENT '部门', role VARCHAR(30) COMMENT '角色', FOREIGN KEY (user_id) REFERENCES app_user(id)) COMMENT='管理员表';
CREATE TABLE address (id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '地址ID', customer_id BIGINT NOT NULL COMMENT '客户ID', province VARCHAR(30) COMMENT '省份', city VARCHAR(30) COMMENT '城市', detail VARCHAR(160) COMMENT '详细地址', FOREIGN KEY (customer_id) REFERENCES customer(id)) COMMENT='收货地址表';
CREATE TABLE category (id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '分类ID', parent_id BIGINT COMMENT '父分类ID', name VARCHAR(60) NOT NULL COMMENT '分类名称') COMMENT='图书分类表';
CREATE TABLE book (id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '图书ID', category_id BIGINT NOT NULL COMMENT '分类ID', title VARCHAR(160) NOT NULL COMMENT '书名', isbn VARCHAR(32) COMMENT 'ISBN号', price DECIMAL(10,2) NOT NULL COMMENT '单价', stock INT DEFAULT 0 COMMENT '库存', FOREIGN KEY (category_id) REFERENCES category(id)) COMMENT='图书表';
CREATE TABLE book_order (id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '订单ID', customer_id BIGINT NOT NULL COMMENT '客户ID', order_no VARCHAR(64) NOT NULL COMMENT '订单编号', status VARCHAR(20) NOT NULL COMMENT '订单状态', total_amount DECIMAL(12,2) NOT NULL COMMENT '总金额', created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间', FOREIGN KEY (customer_id) REFERENCES customer(id)) COMMENT='订单表';
CREATE TABLE order_item (id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '明细ID', order_id BIGINT NOT NULL COMMENT '订单ID', book_id BIGINT NOT NULL COMMENT '图书ID', quantity INT NOT NULL COMMENT '数量', deal_price DECIMAL(10,2) NOT NULL COMMENT '成交单价', FOREIGN KEY (order_id) REFERENCES book_order(id), FOREIGN KEY (book_id) REFERENCES book(id)) COMMENT='订单明细表';`),V(`er-shop`,`校园商城`,`用户、商品、订单与订单项`,`
CREATE TABLE user (id BIGINT PRIMARY KEY AUTO_INCREMENT, username VARCHAR(50) NOT NULL COMMENT '用户名', phone VARCHAR(20) COMMENT '手机号') COMMENT='用户';
CREATE TABLE category (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(50) NOT NULL COMMENT '分类名称') COMMENT='商品分类';
CREATE TABLE product (id BIGINT PRIMARY KEY AUTO_INCREMENT, category_id BIGINT NOT NULL, name VARCHAR(100) NOT NULL COMMENT '商品名称', price DECIMAL(10,2) NOT NULL, stock INT NOT NULL DEFAULT 0, FOREIGN KEY (category_id) REFERENCES category(id)) COMMENT='商品';
CREATE TABLE orders (id BIGINT PRIMARY KEY AUTO_INCREMENT, user_id BIGINT NOT NULL, order_no VARCHAR(64) NOT NULL, total_amount DECIMAL(12,2) NOT NULL, status VARCHAR(20) NOT NULL, FOREIGN KEY (user_id) REFERENCES user(id)) COMMENT='订单';
CREATE TABLE order_item (id BIGINT PRIMARY KEY AUTO_INCREMENT, order_id BIGINT NOT NULL, product_id BIGINT NOT NULL, quantity INT NOT NULL, price DECIMAL(10,2) NOT NULL, FOREIGN KEY (order_id) REFERENCES orders(id), FOREIGN KEY (product_id) REFERENCES product(id)) COMMENT='订单明细';`),V(`er-library`,`图书借阅`,`读者、图书、分类与借阅记录`,`
CREATE TABLE reader (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(40) NOT NULL COMMENT '读者姓名', card_no VARCHAR(32) NOT NULL COMMENT '借阅证号') COMMENT='读者';
CREATE TABLE book_category (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(60) NOT NULL) COMMENT='图书分类';
CREATE TABLE book (id BIGINT PRIMARY KEY AUTO_INCREMENT, category_id BIGINT NOT NULL, title VARCHAR(160) NOT NULL, author VARCHAR(80), stock INT DEFAULT 0, FOREIGN KEY (category_id) REFERENCES book_category(id)) COMMENT='图书';
CREATE TABLE borrow_record (id BIGINT PRIMARY KEY AUTO_INCREMENT, reader_id BIGINT NOT NULL, book_id BIGINT NOT NULL, borrowed_at DATETIME NOT NULL, returned_at DATETIME NULL, status VARCHAR(20) NOT NULL, FOREIGN KEY (reader_id) REFERENCES reader(id), FOREIGN KEY (book_id) REFERENCES book(id)) COMMENT='借阅记录';`),V(`er-repair`,`宿舍报修`,`学生、宿舍、工单与维修人员`,`
CREATE TABLE dormitory (id BIGINT PRIMARY KEY AUTO_INCREMENT, building VARCHAR(20) NOT NULL, room_no VARCHAR(20) NOT NULL) COMMENT='宿舍';
CREATE TABLE student (id BIGINT PRIMARY KEY AUTO_INCREMENT, dormitory_id BIGINT NOT NULL, name VARCHAR(40) NOT NULL, phone VARCHAR(20), FOREIGN KEY (dormitory_id) REFERENCES dormitory(id)) COMMENT='学生';
CREATE TABLE repairer (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(40) NOT NULL, specialty VARCHAR(80), phone VARCHAR(20)) COMMENT='维修人员';
CREATE TABLE repair_order (id BIGINT PRIMARY KEY AUTO_INCREMENT, student_id BIGINT NOT NULL, repairer_id BIGINT NULL, content VARCHAR(500) NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, FOREIGN KEY (student_id) REFERENCES student(id), FOREIGN KEY (repairer_id) REFERENCES repairer(id)) COMMENT='报修工单';`),V(`er-booking`,`场馆预约`,`用户、场馆、时段与预约`,`
CREATE TABLE app_user (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(40) NOT NULL, role VARCHAR(20) NOT NULL) COMMENT='用户';
CREATE TABLE venue (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(80) NOT NULL, location VARCHAR(160), capacity INT NOT NULL) COMMENT='场馆';
CREATE TABLE time_slot (id BIGINT PRIMARY KEY AUTO_INCREMENT, venue_id BIGINT NOT NULL, start_time DATETIME NOT NULL, end_time DATETIME NOT NULL, available TINYINT NOT NULL DEFAULT 1, FOREIGN KEY (venue_id) REFERENCES venue(id)) COMMENT='预约时段';
CREATE TABLE booking (id BIGINT PRIMARY KEY AUTO_INCREMENT, user_id BIGINT NOT NULL, time_slot_id BIGINT NOT NULL, purpose VARCHAR(200), status VARCHAR(20) NOT NULL, FOREIGN KEY (user_id) REFERENCES app_user(id), FOREIGN KEY (time_slot_id) REFERENCES time_slot(id)) COMMENT='预约记录';`),{id:`flow-login`,kind:`flowchart`,name:`用户登录`,description:`账号验证与失败回环`,source:`@title 用户登录流程
@direction TB
1-开始-
2-输入-输入账号和密码
3-处理-提交登录请求
4-判断-凭证是否正确？
  是->5
  否->6
5-处理-进入系统首页
7-结束-
6-异常-提示错误信息->2`},{id:`flow-order`,kind:`flowchart`,name:`商城下单`,description:`库存、支付与发货主流程`,source:`@title 商城下单流程
@direction TB
1-开始-
2-输入-确认商品与地址
3-处理-提交订单
4-判断-库存是否充足？
  是->5
  否->9
5-处理-创建待支付订单
6-判断-支付是否成功？
  是->7
  否->10
7-处理-通知仓库发货
8-结束-
9-异常-提示库存不足->8
10-处理-取消超时订单->8`},{id:`flow-library`,kind:`flowchart`,name:`图书借阅`,description:`借阅资格与库存校验`,source:`@title 图书借阅流程
@direction LR
1-开始-
2-输入-扫描借阅证与图书
3-判断-读者状态正常？
  是->4
  否->8
4-判断-图书是否可借？
  是->5
  否->9
5-处理-生成借阅记录
6-输出-打印借阅凭条
7-结束-
8-异常-提示读者状态异常->7
9-异常-提示库存不足->7`},{id:`flow-repair`,kind:`flowchart`,name:`宿舍报修`,description:`报修、派单、维修和评价`,source:`@title 宿舍报修处理
@direction TB
1-开始-
2-输入-学生提交报修
3-处理-管理员审核工单
4-判断-信息是否完整？
  是->5
  否->9
5-处理-分派维修人员
6-处理-现场维修并反馈
7-输出-学生确认与评价
8-结束-
9-处理-退回补充信息->2`},{id:`flow-booking`,kind:`flowchart`,name:`场馆预约`,description:`时段选择与冲突处理`,source:`@title 场馆预约流程
@direction TB
1-开始-
2-输入-选择场馆和时段
3-判断-时段是否可用？
  是->4
  否->7
4-处理-提交预约申请
5-处理-系统锁定时段
6-输出-发送预约凭证
8-结束-
7-异常-提示选择其他时段->2`},{id:`arch-student`,kind:`architecture`,name:`学生管理系统`,description:`Vue + Spring Boot 完整八层架构`,source:`@title 学生信息管理系统架构
用户层 — Multi Client
  学生端
    选课 / 成绩 / 课表
  教师端
    教学任务 / 成绩录入
  管理端
    学籍 / 权限 / 数据字典
表现层 — Vue 3 + TypeScript
  学生门户
    响应式布局 / 状态管理
  教师工作台
    表格编辑 / 批量导入
  管理后台
    动态菜单 / 数据看板
接入层 — Nginx + Gateway
  API 网关
    路由 / 限流 / 鉴权
  OpenAPI 文档
    Knife4j / 错误码
接口层 — Spring Boot REST
  用户接口
    登录 / 资料 / 权限
  教务接口
    课程 / 选课 / 成绩
业务逻辑层 — Domain Service
  学籍服务
    学生档案 / 班级专业
  教务服务
    课程计划 / 选课成绩
  权限服务
    RBAC / 数据权限
  通知服务
    站内信 / 邮件
持久层 — MyBatis-Plus
  仓储适配
    Mapper / 事务
  缓存策略
    Redis / 本地缓存
  文件存储
    MinIO / 访问签名
数据层 — Data Platform
  MySQL 集群
    学籍 / 教务 / 权限库
  Redis
    会话 / 热点 / 锁
  对象存储
    头像 / 成绩附件
运行环境 — Platform
  Linux 服务器
    JDK 17 / Node 20
  容器运行时
    Docker / Nginx
  构建流水线
    测试 / 构建 / 发布
横切关注点
  安全与权限
    JWT / RBAC / 脱敏
  全局异常与审计
    错误码 / TraceId
  消息与任务
    定时任务 / 重试
  可观测性
    指标 / 日志 / 告警`},{id:`arch-shop`,kind:`architecture`,name:`校园商城`,description:`前后端分离商城架构`,source:`@title 校园商城系统架构
客户端层 — Vue 3
  用户商城
    商品浏览 / 购物车 / 订单
  商家中心
    商品库存 / 订单履约
接入层 — Nginx
  API 网关
    路由 / 限流 / 静态资源
应用层 — Spring Boot
  用户服务
    认证 / 地址 / 会员
  商品服务
    SPU / SKU / 库存
  交易服务
    订单 / 支付 / 售后
数据层 — Persistence
  MySQL
    业务主数据
  Redis
    缓存 / 分布式锁
横切关注点
  系统安全
    JWT / 幂等 / 风控`},{id:`arch-library`,kind:`architecture`,name:`智慧图书馆`,description:`Web 与扫码终端协同`,source:`@title 智慧图书馆架构
终端层 — Multi Client
  读者端
    检索 / 预约 / 借阅记录
  馆员端
    编目 / 借还 / 盘点
  扫码终端
    条码识别 / 身份验证
服务层 — Spring Boot
  馆藏服务
    图书 / 分类 / 库存
  流通服务
    借阅 / 归还 / 逾期
  通知服务
    邮件 / 站内消息
数据层 — Data
  MySQL
    图书与流通数据
  Elasticsearch
    全文检索索引
横切关注点
  运维能力
    审计 / 备份 / 监控`},{id:`arch-repair`,kind:`architecture`,name:`宿舍报修`,description:`移动端工单闭环`,source:`@title 宿舍报修平台架构
用户层 — Responsive Web
  学生端
    报修 / 进度 / 评价
  维修端
    接单 / 处理 / 完工
  管理端
    派单 / 统计 / 配置
接口层 — REST API
  工单接口
    校验 / 上传 / 状态机
业务层 — Services
  工单中心
    创建 / 派发 / 催办
  维修中心
    排班 / 接单 / 质检
  消息中心
    微信 / 短信 / 站内信
数据层 — Storage
  MySQL
    工单与用户数据
  Object Storage
    故障与完工图片
横切关注点
  可靠性
    超时任务 / 幂等 / 日志`},{id:`arch-booking`,kind:`architecture`,name:`场馆预约`,description:`高并发时段预约`,source:`@title 场馆预约系统架构
展示层 — Web + H5
  预约门户
    场馆日历 / 时段选择
  运营后台
    场馆配置 / 预约审核
网关层 — API Gateway
  流量入口
    登录校验 / 限流 / 防重
业务层 — Spring Boot
  场馆服务
    场馆 / 规则 / 开放时段
  预约服务
    锁定 / 确认 / 取消
  核销服务
    二维码 / 到场核验
数据层 — MySQL + Redis
  MySQL
    场馆与预约记录
  Redis
    时段库存 / 分布式锁
横切关注点
  可观测性
    指标 / 链路 / 告警`}];function U(e){return[...H,...B(H.filter(e=>e.kind===`er`))].filter(t=>t.kind===e)}function W(e){return U(e)[0]}export{N as a,L as c,F as i,U as n,P as o,I as r,M as s,W as t};