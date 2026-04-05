# 待办事项管理系统 (Work_five)

这是一个基于 **Node.js Express** 后端和 **原生 JavaScript** 前端的全栈 Web 应用示例。项目实现了基本的 CRUD（增删改查）功能，展示了前后端分离的开发模式。

## 🚀 项目启动步骤

1. **安装依赖**：
   ```bash
   npm install
   ```

2. **启动服务器**：
   ```bash
   node server.js
   ```

3. **访问应用**：
   在浏览器中打开 [http://localhost:3000](http://localhost:3000)

---

## 🛠️ 技术栈

- **后端**: Node.js, Express, CORS
- **前端**: HTML5, CSS3, JavaScript (Fetch API)
- **存储**: 内存存储（重启服务器后数据会重置）

---

## 核心代码解析

### 1. 后端 API 设计 (`server.js`)
后端使用 Express 框架处理路由，并提供 RESTful 接口。

```javascript
// GET: 获取所有任务
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// POST: 添加新任务
app.post('/api/tasks', (req, res) => {
    const newTask = {
        id: Date.now(),
        text: req.body.text,
        completed: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT: 更新任务完成状态
app.put('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        res.json(task);
    }
});

// DELETE: 删除任务
app.delete('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(t => t.id !== id);
    res.status(204).send();
});
```

### 2. 前端异步请求 (`public/script.js`)
前端使用 `fetch` API 与后端进行交互，动态更新 DOM。

```javascript
const API_URL = '/api/tasks';

// 异步获取并显示任务
async function fetchTasks() {
    const response = await fetch(API_URL);
    const tasks = await response.json();
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        li.innerHTML = `
            <span onclick="toggleTask(${task.id})">${task.text}</span>
            <button onclick="deleteTask(${task.id})">删除</button>
        `;
        taskList.appendChild(li);
    });
}

// 提交新任务到后端
async function addTask() {
    const text = document.getElementById('taskInput').value;
    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
    });
    fetchTasks();
}
```

---

## 📂 项目结构

```text
Work_five/
├── server.js            # 后端入口文件，定义 API 和静态资源服务
├── package.json         # 项目配置文件及依赖
└── public/              # 前端静态资源目录
    ├── index.html       # 主页面结构
    ├── style.css        # 页面样式
    └── script.js        # 前端逻辑与 API 交互
```

---

## 📝 接口文档 (API)

| 方法 | 路径 | 说明 |
| :--- | :--- | :--- |
| **GET** | `/api/tasks` | 获取所有待办事项列表 |
| **POST** | `/api/tasks` | 创建新的待办事项，需发送 JSON: `{ "text": "内容" }` |
| **PUT** | `/api/tasks/:id` | 切换指定 ID 任务的完成状态 |
| **DELETE** | `/api/tasks/:id` | 删除指定 ID 的任务 |
