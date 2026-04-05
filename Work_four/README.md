# Spring Boot RESTful API 项目 - 用户管理

这是一个基于 Spring Boot 的简单 RESTful 风格后端项目，实现了对 `User` (用户) 资源的增删改查 (CRUD) 功能。

## 技术栈
- **Java**: 17
- **框架**: Spring Boot 3.2.4 (Spring Web)
- **构建工具**: Maven
- **测试**: JUnit 5, MockMvc

## 项目结构
```text
Work_four/
├── pom.xml
└── src/
    ├── main/
    │   ├── java/com/example/demo/
    │   │   ├── DemoApplication.java      # 启动类
    │   │   ├── model/User.java           # 实体模型
    │   │   └── controller/UserController.java # REST 控制器
    │   └── resources/
    │       └── application.properties    # 配置文件
    └── test/
        └── java/com/example/demo/controller/UserControllerTest.java # 测试类
```

## 关键代码实现

### 1. 实体类 (Model)
`User.java` 定义了用户的基本属性。

```java
public class User {
    private Long id;
    private String name;
    private String email;

    // 构造函数、Getter 和 Setter 略
}
```

### 2. REST 控制器 (Controller)
`UserController.java` 是核心逻辑所在，使用了标准 RESTful 注解。

```java
@RestController
@RequestMapping("/api/users")
public class UserController {
    // 使用线程安全的 Map 模拟数据库
    private final Map<Long, User> users = new ConcurrentHashMap<>();
    private final AtomicLong idCounter = new AtomicLong();

    // GET: 获取所有用户
    @GetMapping
    public List<User> getAllUsers() {
        return new ArrayList<>(users.values());
    }

    // GET: 获取单个用户
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        User user = users.get(id);
        return user != null ? ResponseEntity.ok(user) : ResponseEntity.notFound().build();
    }

    // POST: 创建用户
    @PostMapping
    public User createUser(@RequestBody User user) {
        Long id = idCounter.incrementAndGet();
        user.setId(id);
        users.put(id, user);
        return user;
    }

    // PUT: 更新用户
    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User userDetails) {
        User user = users.get(id);
        if (user != null) {
            user.setName(userDetails.getName());
            user.setEmail(userDetails.getEmail());
            return ResponseEntity.ok(user);
        }
        return ResponseEntity.notFound().build();
    }

    // DELETE: 删除用户
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        return users.remove(id) != null ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}
```

## API 接口测试 (curl)

- **查询所有用户**:
  `curl -X GET http://localhost:8080/api/users`

- **创建新用户**:
  `curl -H "Content-Type: application/json" -X POST -d '{"name":"Alice","email":"alice@example.com"}' http://localhost:8080/api/users`

- **更新用户**:
  `curl -H "Content-Type: application/json" -X PUT -d '{"name":"Alice Updated","email":"alice@example.com"}' http://localhost:8080/api/users/3`

- **删除用户**:
  `curl -X DELETE http://localhost:8080/api/users/1`

## 如何运行
1. 确保安装了 JDK 17 和 Maven。
2. 在根目录执行：`mvn spring-boot:run`
3. 访问 `http://localhost:8080/api/users` 查看初始预置数据。
