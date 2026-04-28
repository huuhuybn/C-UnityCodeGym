const questions = [
    // --- Nhập môn tư duy lập trình (4 câu) ---
    {
        id: 1, topic: "Nhập môn tư duy lập trình", difficulty: "Dễ", type: "mcq",
        question: "Đâu là định nghĩa chính xác nhất về thuật toán (Algorithm)?",
        options: [
            "Một ngôn ngữ lập trình dùng để viết ứng dụng web.",
            "Một tập hợp hữu hạn các chỉ thị rõ ràng để giải quyết một bài toán.",
            "Một phần mềm hệ thống giúp máy tính hoạt động.",
            "Một kiểu dữ liệu lưu trữ các con số."
        ],
        correctAnswer: 1
    },
    {
        id: 2, topic: "Nhập môn tư duy lập trình", difficulty: "Dễ", type: "tf",
        question: "Mã giả (Pseudocode) là một ngôn ngữ lập trình có thể biên dịch trực tiếp thành mã máy.",
        options: ["Đúng", "Sai"],
        correctAnswer: 1
    },
    {
        id: 3, topic: "Nhập môn tư duy lập trình", difficulty: "Khó", type: "mcq",
        question: "Trong sơ đồ khối (Flowchart), hình thoi đại diện cho điều gì?",
        options: [
            "Bắt đầu hoặc kết thúc",
            "Thao tác xử lý tính toán",
            "Cấu trúc rẽ nhánh, kiểm tra điều kiện",
            "Nhập hoặc xuất dữ liệu"
        ],
        correctAnswer: 2
    },
    {
        id: 4, topic: "Nhập môn tư duy lập trình", difficulty: "Khó", type: "mcq",
        question: "Một thuật toán tốt KHÔNG cần thiết phải có tính chất nào sau đây?",
        options: ["Tính hữu hạn", "Tính chính xác", "Được viết bằng ngôn ngữ C#", "Tính hiệu quả"],
        correctAnswer: 2
    },

    // --- Quản lý mã nguồn với Git (4 câu) ---
    {
        id: 5, topic: "Quản lý mã nguồn với Git", difficulty: "Dễ", type: "mcq",
        question: "Lệnh nào dùng để khởi tạo một repository Git mới trong thư mục hiện tại?",
        options: ["git start", "git init", "git new", "git create"],
        correctAnswer: 1
    },
    {
        id: 6, topic: "Quản lý mã nguồn với Git", difficulty: "Dễ", type: "mcq",
        question: "Lệnh nào dùng để đưa các thay đổi vào Staging Area?",
        options: ["git commit", "git push", "git add", "git status"],
        correctAnswer: 2
    },
    {
        id: 7, topic: "Quản lý mã nguồn với Git", difficulty: "Khó", type: "mcq",
        question: "Làm thế nào để xem lịch sử các lần commit chi tiết trên 1 dòng duy nhất?",
        options: ["git log --oneline", "git status --short", "git commit --history", "git log --inline"],
        correctAnswer: 0
    },
    {
        id: 8, topic: "Quản lý mã nguồn với Git", difficulty: "Khó", type: "tf",
        question: "Git là hệ thống quản lý phiên bản tập trung (Centralized Version Control System).",
        options: ["Đúng", "Sai"],
        correctAnswer: 1
    },

    // --- C# căn bản - Biến, kiểu dữ liệu và toán tử (5 câu) ---
    {
        id: 9, topic: "C# căn bản", difficulty: "Dễ", type: "mcq",
        question: "Kiểu dữ liệu nào sau đây được dùng để lưu trữ một chuỗi ký tự trong C#?",
        options: ["char", "string", "int", "float"],
        correctAnswer: 1
    },
    {
        id: 10, topic: "C# căn bản", difficulty: "Dễ", type: "mcq",
        question: "Quy tắc đặt tên biến nào sau đây HỢP LỆ trong C#?",
        options: ["1stNumber", "my-Name", "student_Age", "class"],
        correctAnswer: 2
    },
    {
        id: 11, topic: "C# căn bản", difficulty: "Dễ", type: "mcq",
        question: "Kết quả của phép toán `10 % 3` trong C# là bao nhiêu?",
        options: ["3", "1", "3.333", "0"],
        correctAnswer: 1
    },
    {
        id: 12, topic: "C# căn bản", difficulty: "Khó", type: "mcq",
        question: "Sự khác biệt giữa `++x` và `x++` là gì?",
        options: [
            "Không có sự khác biệt, đều tăng x lên 1.",
            "`++x` tăng giá trị trước rồi mới trả về giá trị, `x++` trả về giá trị trước rồi mới tăng.",
            "`++x` tăng giá trị lên 2, `x++` tăng giá trị lên 1.",
            "`++x` dùng cho số thực, `x++` dùng cho số nguyên."
        ],
        correctAnswer: 1
    },
    {
        id: 13, topic: "C# căn bản", difficulty: "Khó", type: "tf",
        question: "Trong C#, từ khóa 'var' có nghĩa là biến có kiểu dữ liệu động, có thể thay đổi sang kiểu khác sau khi được khởi tạo (như Javascript).",
        options: ["Đúng", "Sai"],
        correctAnswer: 1
    },

    // --- Câu lệnh điều kiện (4 câu) ---
    {
        id: 14, topic: "Câu lệnh điều kiện", difficulty: "Dễ", type: "mcq",
        question: "Câu lệnh nào dùng để kiểm tra nhiều điều kiện độc lập nối tiếp nhau?",
        options: ["if...else", "if...else if...else", "switch...case", "for...loop"],
        correctAnswer: 1
    },
    {
        id: 15, topic: "Câu lệnh điều kiện", difficulty: "Dễ", type: "tf",
        question: "Trong câu lệnh switch-case của C#, từ khóa `break` là bắt buộc ở cuối mỗi block case (nếu block đó có chứa lệnh).",
        options: ["Đúng", "Sai"],
        correctAnswer: 0
    },
    {
        id: 16, topic: "Câu lệnh điều kiện", difficulty: "Khó", type: "mcq",
        question: "Toán tử ba ngôi (Ternary operator) có cú pháp như thế nào?",
        options: ["condition ? expression_if_true : expression_if_false", "condition : expression_if_true ? expression_if_false", "condition -> expression_if_true | expression_if_false", "if (condition) ? true : false"],
        correctAnswer: 0
    },
    {
        id: 17, topic: "Câu lệnh điều kiện", difficulty: "Khó", type: "mcq",
        question: "Đoạn code sau xuất ra kết quả gì: `int a=5; if (a>5) Console.Write(\"A\"); else if (a==5) Console.Write(\"B\"); else Console.Write(\"C\");`",
        options: ["A", "B", "C", "Lỗi cú pháp"],
        correctAnswer: 1
    },

    // --- Thực hành - Câu lệnh điều kiện (4 câu) ---
    {
        id: 18, topic: "Thực hành - Câu lệnh điều kiện", difficulty: "Dễ", type: "mcq",
        question: "Để kiểm tra một số `x` là số chẵn, ta dùng điều kiện nào?",
        options: ["x / 2 == 0", "x % 2 == 0", "x % 2 != 0", "x / 2 == 1"],
        correctAnswer: 1
    },
    {
        id: 19, topic: "Thực hành - Câu lệnh điều kiện", difficulty: "Dễ", type: "mcq",
        question: "Để kiểm tra năm `y` là năm nhuận (chia hết cho 4 nhưng không chia hết cho 100, hoặc chia hết cho 400), điều kiện nào đúng?",
        options: ["y % 4 == 0", "(y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)", "(y % 4 == 0 || y % 100 != 0) && y % 400 == 0", "y % 400 == 0"],
        correctAnswer: 1
    },
    {
        id: 20, topic: "Thực hành - Câu lệnh điều kiện", difficulty: "Khó", type: "tf",
        question: "Khi sử dụng toán tử logic `&&` (AND), nếu biểu thức bên trái là `false`, C# sẽ KHÔNG tính toán biểu thức bên phải (Short-circuit evaluation).",
        options: ["Đúng", "Sai"],
        correctAnswer: 0
    },
    {
        id: 21, topic: "Thực hành - Câu lệnh điều kiện", difficulty: "Khó", type: "mcq",
        question: "Đoạn code sau in ra gì: `bool flag = true; string msg = flag ? \"Yes\" : \"No\"; Console.Write(msg);`",
        options: ["Yes", "No", "true", "Lỗi cú pháp"],
        correctAnswer: 0
    },

    // --- Câu lệnh lặp (1) (4 câu) ---
    {
        id: 22, topic: "Câu lệnh lặp (1)", difficulty: "Dễ", type: "mcq",
        question: "Vòng lặp nào CHẮC CHẮN sẽ thực thi ít nhất 1 lần bất kể điều kiện?",
        options: ["for", "while", "do...while", "foreach"],
        correctAnswer: 2
    },
    {
        id: 23, topic: "Câu lệnh lặp (1)", difficulty: "Dễ", type: "mcq",
        question: "Thành phần thứ hai trong phần khai báo của vòng lặp `for (int i=0; i<10; i++)` là gì?",
        options: ["Khởi tạo", "Điều kiện lặp", "Bước nhảy", "Thân vòng lặp"],
        correctAnswer: 1
    },
    {
        id: 24, topic: "Câu lệnh lặp (1)", difficulty: "Khó", type: "mcq",
        question: "Lệnh nào dùng để thoát hoàn toàn khỏi vòng lặp ngay lập tức?",
        options: ["continue", "exit", "return", "break"],
        correctAnswer: 3
    },
    {
        id: 25, topic: "Câu lệnh lặp (1)", difficulty: "Khó", type: "tf",
        question: "Vòng lặp `while (true)` là một vòng lặp vô tận (infinite loop).",
        options: ["Đúng", "Sai"],
        correctAnswer: 0
    },

    // --- Câu lệnh lặp (2) (4 câu) ---
    {
        id: 26, topic: "Câu lệnh lặp (2)", difficulty: "Dễ", type: "mcq",
        question: "Từ khóa `continue` có tác dụng gì trong vòng lặp?",
        options: ["Thoát khỏi vòng lặp", "Bỏ qua phần còn lại của lần lặp hiện tại và chuyển sang lần lặp tiếp theo", "Khởi động lại chương trình", "Tạm dừng chương trình"],
        correctAnswer: 1
    },
    {
        id: 27, topic: "Câu lệnh lặp (2)", difficulty: "Dễ", type: "mcq",
        question: "Vòng lặp nào phù hợp nhất để duyệt qua từng phần tử của một mảng hoặc collection?",
        options: ["while", "do...while", "foreach", "for"],
        correctAnswer: 2
    },
    {
        id: 28, topic: "Câu lệnh lặp (2)", difficulty: "Khó", type: "mcq",
        question: "Đoạn code: `for(int i=0; i<5; i++){ if(i==2) continue; Console.Write(i); }` in ra gì?",
        options: ["01234", "0134", "01", "234"],
        correctAnswer: 1
    },
    {
        id: 29, topic: "Câu lệnh lặp (2)", difficulty: "Khó", type: "tf",
        question: "Trong C#, ta không thể lồng một vòng lặp `while` bên trong một vòng lặp `for`.",
        options: ["Đúng", "Sai"],
        correctAnswer: 1
    },

    // --- Mảng trong C# - Mảng 1 chiều (5 câu) ---
    {
        id: 30, topic: "Mảng 1 chiều", difficulty: "Dễ", type: "mcq",
        question: "Cách khai báo một mảng số nguyên 1 chiều gồm 5 phần tử trong C#?",
        options: ["int[] arr = new int(5);", "int arr[] = new int[5];", "int[] arr = new int[5];", "array int arr = 5;"],
        correctAnswer: 2
    },
    {
        id: 31, topic: "Mảng 1 chiều", difficulty: "Dễ", type: "mcq",
        question: "Chỉ số (index) của phần tử đầu tiên trong mảng C# là bao nhiêu?",
        options: ["1", "0", "-1", "Tùy ý"],
        correctAnswer: 1
    },
    {
        id: 32, topic: "Mảng 1 chiều", difficulty: "Dễ", type: "mcq",
        question: "Thuộc tính nào dùng để lấy số lượng phần tử của mảng trong C#?",
        options: ["Length", "Size", "Count", "Capacity"],
        correctAnswer: 0
    },
    {
        id: 33, topic: "Mảng 1 chiều", difficulty: "Khó", type: "tf",
        question: "Kích thước của một mảng thông thường (Array) trong C# có thể thay đổi một cách linh hoạt sau khi khởi tạo.",
        options: ["Đúng", "Sai"],
        correctAnswer: 1
    },
    {
        id: 34, topic: "Mảng 1 chiều", difficulty: "Khó", type: "mcq",
        question: "Điều gì xảy ra nếu bạn cố gắng truy cập phần tử `arr[5]` trong mảng được khai báo `int[] arr = new int[5];`?",
        options: ["Trả về giá trị 0", "Ném ra ngoại lệ IndexOutOfRangeException", "Tự động mở rộng mảng", "Trả về null"],
        correctAnswer: 1
    },

    // --- Mảng trong C# - Mảng đa chiều (4 câu) ---
    {
        id: 35, topic: "Mảng đa chiều", difficulty: "Dễ", type: "mcq",
        question: "Cách khai báo một mảng 2 chiều (rectangular array) trong C# là?",
        options: ["int[][] arr;", "int[,] arr;", "int arr[][];", "int[2] arr;"],
        correctAnswer: 1
    },
    {
        id: 36, topic: "Mảng đa chiều", difficulty: "Dễ", type: "mcq",
        question: "Mảng Jagged Array (mảng của các mảng) được khai báo bằng cú pháp nào?",
        options: ["int[,] arr;", "int[][] arr;", "int arr[,];", "JaggedArray arr;"],
        correctAnswer: 1
    },
    {
        id: 37, topic: "Mảng đa chiều", difficulty: "Khó", type: "tf",
        question: "Trong mảng Rectangular (VD: `int[,]`), số lượng phần tử ở mỗi hàng phải luôn bằng nhau.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0
    },
    {
        id: 38, topic: "Mảng đa chiều", difficulty: "Khó", type: "mcq",
        question: "Phương thức `GetLength(0)` trên mảng 2 chiều sẽ trả về điều gì?",
        options: ["Tổng số phần tử của mảng", "Số cột", "Số hàng", "Kích thước byte của mảng"],
        correctAnswer: 2
    },

    // --- Hàm và Phương thức trong C# (1) (4 câu) ---
    {
        id: 39, topic: "Hàm và Phương thức (1)", difficulty: "Dễ", type: "mcq",
        question: "Từ khóa nào được sử dụng để chỉ định một phương thức không trả về bất kỳ giá trị nào?",
        options: ["null", "empty", "void", "none"],
        correctAnswer: 2
    },
    {
        id: 40, topic: "Hàm và Phương thức (1)", difficulty: "Dễ", type: "mcq",
        question: "Lệnh nào được dùng để trả về một giá trị từ bên trong phương thức?",
        options: ["return", "get", "send", "yield"],
        correctAnswer: 0
    },
    {
        id: 41, topic: "Hàm và Phương thức (1)", difficulty: "Khó", type: "mcq",
        question: "Khi truyền tham số kiểu giá trị (value type) vào phương thức mà KHÔNG dùng từ khóa ref/out, điều gì sẽ xảy ra?",
        options: [
            "Lỗi biên dịch.",
            "Giá trị gốc bên ngoài bị thay đổi.",
            "Phương thức tạo một bản sao của biến đó để làm việc.",
            "Biến sẽ trở thành hằng số."
        ],
        correctAnswer: 2
    },
    {
        id: 42, topic: "Hàm và Phương thức (1)", difficulty: "Khó", type: "tf",
        question: "Một phương thức trong C# bắt buộc phải có ít nhất 1 tham số truyền vào.",
        options: ["Đúng", "Sai"],
        correctAnswer: 1
    },

    // --- Hàm và Phương thức trong C# (2) (4 câu) ---
    {
        id: 43, topic: "Hàm và Phương thức (2)", difficulty: "Dễ", type: "mcq",
        question: "Khái niệm Method Overloading (Nạp chồng phương thức) là gì?",
        options: [
            "Các phương thức cùng tên nhưng khác nhau về tham số.",
            "Ghi đè phương thức của lớp cha.",
            "Phương thức gọi lại chính nó.",
            "Phương thức không có nội dung."
        ],
        correctAnswer: 0
    },
    {
        id: 44, topic: "Hàm và Phương thức (2)", difficulty: "Dễ", type: "mcq",
        question: "Khái niệm Recursive (Đệ quy) trong lập trình là gì?",
        options: ["Gọi nhiều phương thức cùng lúc.", "Phương thức gọi lại chính nó.", "Kế thừa từ lớp khác.", "Xóa bộ nhớ đệm."],
        correctAnswer: 1
    },
    {
        id: 45, topic: "Hàm và Phương thức (2)", difficulty: "Khó", type: "mcq",
        question: "Sự khác biệt giữa từ khóa `ref` và `out` là gì?",
        options: [
            "Không có khác biệt.",
            "`ref` yêu cầu biến phải được khởi tạo trước khi truyền vào, `out` thì không bắt buộc khởi tạo trước.",
            "`out` dùng cho kiểu số nguyên, `ref` dùng cho chuỗi.",
            "`out` truyền tham chiếu, `ref` truyền tham trị."
        ],
        correctAnswer: 1
    },
    {
        id: 46, topic: "Hàm và Phương thức (2)", difficulty: "Khó", type: "tf",
        question: "Tham số tùy chọn (Optional parameters) phải được đặt trước các tham số bắt buộc trong danh sách tham số.",
        options: ["Đúng", "Sai"],
        correctAnswer: 1
    },

    // --- Lớp và Đối tượng (4 câu) ---
    {
        id: 47, topic: "Lớp và Đối tượng", difficulty: "Dễ", type: "mcq",
        question: "Lớp (Class) đóng vai trò gì trong Lập trình hướng đối tượng?",
        options: ["Một biến lưu trữ dữ liệu.", "Một bản thiết kế (blueprint) để tạo ra các đối tượng.", "Một hàm tính toán.", "Một cơ sở dữ liệu."],
        correctAnswer: 1
    },
    {
        id: 48, topic: "Lớp và Đối tượng", difficulty: "Dễ", type: "mcq",
        question: "Từ khóa nào dùng để tạo một đối tượng (Object) mới từ một Lớp trong C#?",
        options: ["create", "object", "new", "init"],
        correctAnswer: 2
    },
    {
        id: 49, topic: "Lớp và Đối tượng", difficulty: "Khó", type: "mcq",
        question: "Tính chất Encapsulation (Đóng gói) được thể hiện chủ yếu qua từ khóa nào?",
        options: ["Access Modifiers (public, private, ...)", "if, else", "for, while", "static"],
        correctAnswer: 0
    },
    {
        id: 50, topic: "Lớp và Đối tượng", difficulty: "Khó", type: "tf",
        question: "Constructor (Hàm khởi tạo) là một phương thức đặc biệt có tên giống với tên lớp và không có kiểu trả về.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0
    }
];
