window.PYTHON_QUESTION_DATA = {
  "subject": {
    "id": "python",
    "title": "Python",
    "shortTitle": "Python",
    "mark": "PY",
    "subtitle": "Python 4 tín HUBT",
    "source": "On_tap_Python_4tin.pdf",
    "accent": "#2563eb",
    "heroEyebrow": "Môn mới · Python",
    "heroTitle": "Ôn Python HUBT với 150 câu về cú pháp, kiểu dữ liệu, OOP, thư viện dữ liệu và bài code có hình.",
    "heroDescription": "Ngân hàng câu hỏi được trích từ file Python 4 tín, giữ riêng với CSDL và C++ để bạn chuyển môn mà không mất tiến độ cũ."
  },
  "topics": [
    {
      "id": "python-data-libs",
      "title": "Kiểu dữ liệu & thư viện",
      "name": "String, List, Tuple, Dictionary, NumPy, Pandas, Matplotlib",
      "color": "#2563eb",
      "source": "On_tap_Python_4tin.pdf · Câu 1-17, 123-137",
      "focus": [
        "Nhận diện kiểu dữ liệu cơ bản trong Python.",
        "Phân biệt NumPy, Pandas, Matplotlib và nhóm thư viện khoa học dữ liệu.",
        "Nhớ cú pháp đọc/ghi CSV và thao tác DataFrame thường gặp."
      ],
      "knowledge": [
        {
          "title": "Kiểu dữ liệu hay gặp",
          "body": "String lưu chuỗi ký tự, List dùng ngoặc vuông và thay đổi được, Tuple thường dùng ngoặc tròn và không đổi, Dictionary lưu cặp key-value.",
          "bullets": [
            "List thêm cuối bằng append().",
            "Set không lưu phần tử trùng lặp.",
            "Dictionary truy cập dữ liệu theo key."
          ]
        },
        {
          "title": "Thư viện dữ liệu",
          "body": "NumPy mạnh về mảng số, Pandas mạnh về bảng dữ liệu Series/DataFrame, Matplotlib dùng để vẽ biểu đồ.",
          "formula": "pd.read_csv('file.csv') · df.head(5) · df[['Cot1','Cot2']]"
        }
      ]
    },
    {
      "id": "python-ai-ml",
      "title": "AI & Machine Learning",
      "name": "Các mức AI, phân loại Machine Learning và bài toán dữ liệu",
      "color": "#7c3aed",
      "source": "On_tap_Python_4tin.pdf · Câu 18-24",
      "focus": [
        "ANI, AGI, ASI.",
        "Supervised, Unsupervised, Reinforcement Learning.",
        "Regression, Classification, Clustering."
      ],
      "knowledge": [
        {
          "title": "Ba mức AI",
          "body": "ANI xử lý nhiệm vụ cụ thể, AGI hướng tới năng lực tổng quát như con người, ASI vượt năng lực con người."
        },
        {
          "title": "Ba nhóm Machine Learning",
          "body": "Học có giám sát dùng dữ liệu có nhãn, học không giám sát tìm cấu trúc ẩn, học tăng cường học qua thưởng/phạt."
        }
      ]
    },
    {
      "id": "python-syntax-flow",
      "title": "Cú pháp & xử lý code",
      "name": "Toán tử, chuỗi, hàm, module, scope và bài đọc kết quả code",
      "color": "#b45309",
      "source": "On_tap_Python_4tin.pdf · Câu 25-56, 73-107, 138-148",
      "focus": [
        "Toán tử //, %, !=, and/or và phép gán tăng giảm.",
        "Hàm def, return, tham số mặc định, *args, scope global/nonlocal.",
        "Đọc kết quả code chuỗi, list, set, đệ quy, map, lambda."
      ],
      "knowledge": [
        {
          "title": "Toán tử cần nhớ",
          "body": "// chia lấy phần nguyên, % chia lấy dư, ** lũy thừa, == so sánh bằng nhau, != so sánh khác nhau."
        },
        {
          "title": "Hàm và scope",
          "body": "Hàm không return trả None. Gán vào biến cục bộ trùng tên biến ngoài có thể gây lỗi nếu đọc trước khi gán.",
          "formula": "def f(x, y=2): return x + y"
        }
      ]
    },
    {
      "id": "python-oop-functions",
      "title": "OOP Python",
      "name": "Class, object, constructor, kế thừa, phạm vi thuộc tính và đa hình",
      "color": "#0f766e",
      "source": "On_tap_Python_4tin.pdf · Câu 28-42, 57-72, 108-122, 149-150",
      "focus": [
        "Class/object, __init__, __del__, method và constructor.",
        "Public/protected/private theo quy ước name, _name, __name.",
        "Kế thừa, ghi đè phương thức, super(), issubclass(), isinstance()."
      ],
      "knowledge": [
        {
          "title": "Quy ước phạm vi thuộc tính",
          "body": "name thường hiểu là public, _name là protected theo quy ước, __name kích hoạt name mangling và được xem là private hơn."
        },
        {
          "title": "Kế thừa và ghi đè",
          "body": "Lớp con kế thừa lớp cha, có thể ghi đè method; super().__init__() gọi constructor lớp cha."
        }
      ]
    },
    {
      "id": "python-pandas-viz",
      "title": "Pandas & biểu đồ",
      "name": "CSV, DataFrame, sắp xếp, thêm/xóa dòng và Matplotlib",
      "color": "#15803d",
      "source": "On_tap_Python_4tin.pdf · Câu 123-137",
      "focus": [
        "read_csv, to_csv, info, head, iloc.",
        "Chọn cột, sort_values, append/drop.",
        "Vẽ histogram và đặt title trong Matplotlib."
      ],
      "knowledge": [
        {
          "title": "Pandas nhanh",
          "body": "Đọc CSV bằng read_csv, xem 5 dòng đầu bằng head(5), chọn nhiều cột bằng df[[...]], cắt dòng bằng iloc[start:end]."
        },
        {
          "title": "Matplotlib",
          "body": "Histogram dùng hist(), tiêu đề biểu đồ dùng title(). Một số loại như bar, scatter, line là dạng biểu đồ phổ biến."
        }
      ]
    }
  ],
  "tips": [
    {
      "title": "Mẹo làm Python",
      "items": [
        "Gặp câu đọc code, xác định trước biến được gán lại ở đâu rồi mới tính kết quả.",
        "Câu OOP có __name cần nhớ name mangling: truy cập trực tiếp từ ngoài lớp thường không như thuộc tính public.",
        "Với List/Set/Dict, chú ý List giữ thứ tự và cho trùng, Set không cho trùng, Dict lưu key-value."
      ]
    },
    {
      "title": "Mẹo nhớ thư viện",
      "items": [
        "NumPy = số/mảng; Pandas = bảng dữ liệu; Matplotlib = biểu đồ.",
        "read_csv dùng ngoặc tròn và tên file trong dấu nháy.",
        "df.iloc[5:10] là cắt theo vị trí dòng, df[[...]] là chọn nhiều cột."
      ]
    }
  ],
  "questions": [
    {
      "id": "python-q-001",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Khi một lớp con kế thừa lớp trừu tượng có phương thức @abstractmethod, lớp\ncon cần làm gì để có thể khởi tạo?",
      "options": [
        "Không cần làm gì, có thể khởi tạo luôn",
        "Cài đặt (implement) tất cả các phương thức trừu tượng",
        "Đổi tên lớp",
        "Chỉ cần kế thừa từ object"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Cài đặt (implement) tất cả các phương thức trừu tượng",
      "tag": "Câu 1 · Python"
    },
    {
      "id": "python-q-002",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Kiểu String là?",
      "options": [
        "Dữ liệu kiểu số",
        "Một trong các kiểu phổ biến nhất trong Python dùng lưu trữ chuỗi ký tự. Python coi các lệnh trích dẫn đơn và kép là như nhau",
        "Lưu trữ dưới dạng danh sách",
        "Một khối dữ liệu, được bao quanh bởi dấu ngoặc móc đơn { }"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Một trong các kiểu phổ biến nhất trong Python dùng lưu trữ chuỗi ký tự. Python coi các lệnh trích dẫn đơn và kép là như nhau",
      "tag": "Câu 2 · Python"
    },
    {
      "id": "python-q-003",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Kiểu List là?",
      "options": [
        "Lưu trữ dữ liệu dạng danh sách. Một List trong Python được bao xung quanh bởi dấu ngoặc vuông []",
        "Lưu trữ dữ liệu dạng danh sách. Một List trong Python được bao xung quanh bởi dấu ngoặc tròn ( )",
        "Lưu trữ dữ liệu dạng danh sách. Một List trong Python được bao xung quanh bởi dấu ngoặc nhọn { }",
        "Lưu trữ dữ liệu số"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Lưu trữ dữ liệu dạng danh sách. Một List trong Python được bao xung quanh bởi dấu ngoặc vuông []",
      "tag": "Câu 3 · Python"
    },
    {
      "id": "python-q-004",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Kiểu Tuple là?",
      "options": [
        "Lưu trữ dữ liệu dạng danh sách ( tương tự như List) nhưng tuple sử dụng ngoặc đơn. Các đối tượng trong tuple được phân biệt dấu phẩy.",
        "Lưu trữ dữ liệu dạng danh sách ( tương tự như List) nhưng tuple sử dụng ngoặc nhọn. Các đối tượng trong tuple được phân biệt dấu phẩy.",
        "Là tập hợp các cặp key và value không có thứ tự. Nó là 1 khối dữ liệu được bao quanh bởi các dấu ngoặc đơn",
        "Lưu trữ dữ liệu kiểu số"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Lưu trữ dữ liệu dạng danh sách ( tương tự như List) nhưng tuple sử dụng ngoặc đơn. Các đối tượng trong tuple được phân biệt dấu phẩy.",
      "tag": "Câu 4 · Python"
    },
    {
      "id": "python-q-005",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Kiểu Dictionary là?",
      "options": [
        "Dictionary trong Python là một tập hợp các cặp key và value không có thứ tự. Nó là một khối dữ liệu bao quanh dấu ngoặc đơn",
        "Dictionary trong Python là một tập hợp các cặp key và value không có thứ tự. Nó là một khối dữ liệu bao quanh dấu ngoặc tròn",
        "Dictionary trong Python là một tập hợp các cặp key và value theo thứ tự. Nó là một khối dữ liệu bao quanh dấu ngoặc đơn",
        "Dictionary trong Python là một tập hợp các cặp 2 key không có thứ tự. Na là một khối dữ liệu bao quanh dấu ngoặc đơn"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Dictionary trong Python là một tập hợp các cặp key và value không có thứ tự. Nó là một khối dữ liệu bao quanh dấu ngoặc đơn",
      "tag": "Câu 5 · Python"
    },
    {
      "id": "python-q-006",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Python hỗ trợ 4 kiểu dữ liệu số là",
      "options": [
        "int, long, float, số phức",
        "int, long, float, text",
        "string, long, float, số phức",
        "int, long, float, date"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: int, long, float, số phức",
      "tag": "Câu 6 · Python"
    },
    {
      "id": "python-q-007",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Để ép kiểu dữ liệu số thực trong Python ta sử dụng cú pháp nào dưới đây?",
      "options": [
        "_i = float(input(Nhập giá trị đầu vào: ))",
        "_i = int(input(Nhập giá trị đầu vào: ))",
        "_i = long(input(Nhập giá trị đầu vào: ))",
        "_i = input(Nhập giá trị đầu vào: )"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: _i = float(input(Nhập giá trị đầu vào: ))",
      "tag": "Câu 7 · Python"
    },
    {
      "id": "python-q-008",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Để xuất dữ liệu ra console ta thực hiện dòng lệnh nào dưới đây?",
      "options": [
        "print('Giá trị số thực :', _i)",
        "printf('Giá trị số thực :', _i)",
        "cin('Giá trị số thực :', _i)",
        "input('Giá trị số thực :', _i)"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: print('Giá trị số thực :', _i)",
      "tag": "Câu 8 · Python"
    },
    {
      "id": "python-q-009",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Python hỗ trợ các loại toán tử nào?",
      "options": [
        "Toán tử số học, toán tử quan hệ, toán tử gán, toán tử logic, toán tử thao tác bit",
        "Toán tử cộng, toán tử chuỗi, toán tử gán, toán tử trừ, toán tử bù",
        "Không hỗ trợ bất kỳ loại toán tử nào",
        "Python chỉ hỗ trợ toán tử số học"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Toán tử số học, toán tử quan hệ, toán tử gán, toán tử logic, toán tử thao tác bit",
      "tag": "Câu 9 · Python"
    },
    {
      "id": "python-q-010",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Cho đoạn code nh sau, bạn hãy cho biết kết quả in ra màn hình?\n_a = 14\n_b = 2\n_c =4\nprint(_a %_c)",
      "options": [
        "1",
        "2",
        "3",
        "18"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: 2",
      "tag": "Câu 10 · Python"
    },
    {
      "id": "python-q-011",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "NumPy là viết tắt của từ gì?",
      "options": [
        "Number Python.",
        "Numerical Python.",
        "Number Py.",
        "Không có đáp án đúng."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Numerical Python.",
      "tag": "Câu 11 · Python"
    },
    {
      "id": "python-q-012",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "NumPy, Pandas, Matplotlib, Seaborn, Scikit learning, .. là các thư viện trong\nPython để hỗ trợ?",
      "options": [
        "Khoa học dữ liệu.",
        "Trí tuệ nhân tạo AI.",
        "Internet kết nối vạn vật IoT.",
        "Không có đáp án đúng."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Khoa học dữ liệu.",
      "tag": "Câu 12 · Python"
    },
    {
      "id": "python-q-013",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Thư viện nào trong Python dùng để thao tác và phân tích dữ liệu như mã\nnguồn mở, xử lý tập dữ liệu có định dạng khác nhau, import từ nhiều nguồn khác\nnhau, …vv?",
      "options": [
        "NumPy.",
        "Pandas.",
        "Matplotlib.",
        "Không có đáp án đúng."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Pandas.",
      "tag": "Câu 13 · Python"
    },
    {
      "id": "python-q-014",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Thư viện nào trong Python dùng sử dụng trong các tập lệnh, trình bao, máy\nchủ ứng dụng web và các bộ công cụ GUI khác hoặc vẽ đồ thị?",
      "options": [
        "NumPy.",
        "Pandas.",
        "Matplotlib.",
        "Không có đáp án đúng."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Matplotlib.",
      "tag": "Câu 14 · Python"
    },
    {
      "id": "python-q-015",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Các hàm: around, floor, ceil, real, amin, amax, ... là hàm thuộc thư viện nào?",
      "options": [
        "NumPy.",
        "Pandas.",
        "Matplotlib.",
        "Không có đáp án đúng."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: NumPy.",
      "tag": "Câu 15 · Python"
    },
    {
      "id": "python-q-016",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Hàm Pyplot là hàm thuộc thư viện nào?",
      "options": [
        "NumPy.",
        "Pandas.",
        "Matplotlib.",
        "Không có đáp án đúng."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Matplotlib.",
      "tag": "Câu 16 · Python"
    },
    {
      "id": "python-q-017",
      "topic": "python-data-libs",
      "level": "Cơ bản",
      "prompt": "Thư viện Pandas làm việc với kiểu cấu trúc dữ liệu nào?",
      "options": [
        "(1) Series.",
        "(2) DataFrame.",
        "(3) Panel.",
        "(1) (2) (3) đều đúng."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: (1) (2) (3) đều đúng.",
      "tag": "Câu 17 · Python"
    },
    {
      "id": "python-q-018",
      "topic": "python-ai-ml",
      "level": "Cơ bản",
      "prompt": "Có mấy giai đoạn tiến hóa cho AI?",
      "options": [
        "1.",
        "2.",
        "3.",
        "4."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: 3.",
      "tag": "Câu 18 · Python"
    },
    {
      "id": "python-q-019",
      "topic": "python-ai-ml",
      "level": "Cơ bản",
      "prompt": "Có mấy giai đoạn tiến hóa cho AI?",
      "options": [
        "1.",
        "2.",
        "3.",
        "4."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: 3.",
      "tag": "Câu 19 · Python"
    },
    {
      "id": "python-q-020",
      "topic": "python-ai-ml",
      "level": "Cơ bản",
      "prompt": "Phân loại Machine Learning gồm?",
      "options": [
        "(1) Supervised Learning.",
        "(2) UnSupervised Learning.",
        "(3) Reinforcement Learning.",
        "(1) (2) (3) đều đúng."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: (1) (2) (3) đều đúng.",
      "tag": "Câu 20 · Python"
    },
    {
      "id": "python-q-021",
      "topic": "python-ai-ml",
      "level": "Cơ bản",
      "prompt": "Artificial Narrow Intelligence chỉ áp dụng AI cho?",
      "options": [
        "Các nhiệm vụ cụ thể.",
        "Thực hiện bất kỳ nhiệm vụ nào mà con người có thể thực hiện được.",
        "Khả năng của máy tính sẽ vượt qua con người.",
        "Không có đáp án đúng."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Các nhiệm vụ cụ thể.",
      "tag": "Câu 21 · Python"
    },
    {
      "id": "python-q-022",
      "topic": "python-ai-ml",
      "level": "Cơ bản",
      "prompt": "Artificial General Intelligence chỉ áp dụng AI cho?",
      "options": [
        "Các nhiệm vụ cụ thể.",
        "Thực hiện bất kỳ nhiệm vụ nào mà con người có thể thực hiện được.",
        "Khả năng của máy tính sẽ vượt qua con người.",
        "Không có đáp án đúng."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Thực hiện bất kỳ nhiệm vụ nào mà con người có thể thực hiện được.",
      "tag": "Câu 22 · Python"
    },
    {
      "id": "python-q-023",
      "topic": "python-ai-ml",
      "level": "Cơ bản",
      "prompt": "Artificial Super Intelligence chỉ áp dụng AI cho?",
      "options": [
        "Các nhiệm vụ cụ thể.",
        "Thực hiện bất kỳ nhiệm vụ nào mà con người có thể thực hiện được.",
        "Khả năng của máy tính sẽ vượt qua con người.",
        "Không có đáp án đúng."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Khả năng của máy tính sẽ vượt qua con người.",
      "tag": "Câu 23 · Python"
    },
    {
      "id": "python-q-024",
      "topic": "python-ai-ml",
      "level": "Cơ bản",
      "prompt": "Bài toán nào sau đây có thể sử dụng Machine Learning?",
      "options": [
        "(1) Regression (Hồi quy).",
        "(2) Classification (Phân loại).",
        "(3) Clustering (Phân cụm).",
        "(1) (2) (3) đều đúng."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: (1) (2) (3) đều đúng.",
      "tag": "Câu 24 · Python"
    },
    {
      "id": "python-q-025",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Hãy cho biết kết quả của đoạn code sau?\nfor i in range(10):\nprint(i, end= )",
      "options": [
        "In ra các số từ 1 đến 10 theo hàng",
        "In ra các số từ 0 đến 9 theo hàng",
        "In ra các số từ 1 đến 10 theo cột",
        "In ra các số từ 0 đến 9 theo cột"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: In ra các số từ 0 đến 9 theo hàng",
      "tag": "Câu 25 · Python"
    },
    {
      "id": "python-q-026",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Hàm List insert() dùng để làm gì?",
      "options": [
        "Thêm một phần tử vào vị trí đầu tiên",
        "Thêm một phần tử vào vị trí bất kì",
        "Thêm một phần tử vào sau vị trí được chỉ định sẵn",
        "Thêm một phần tử vào vị trí được chỉ định sẵn"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Thêm một phần tử vào vị trí được chỉ định sẵn",
      "tag": "Câu 26 · Python"
    },
    {
      "id": "python-q-027",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Hàm Set add() dùng để làm gì?",
      "options": [
        "Thêm một phần tử , nếu phần tử này đã tồn tại thì nó không làm gì?",
        "Thêm một phần tử , nếu phần tử này đã tồn tại thì nó xóa phần tử đã tồn tại",
        "Thêm một số phần tử, nếu phần tử này đã tồn tại thì vẫn thêm phần tử mới",
        "Không có đáp án đúng"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Thêm một phần tử , nếu phần tử này đã tồn tại thì nó không làm gì?",
      "tag": "Câu 27 · Python"
    },
    {
      "id": "python-q-028",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Anh chị hãy cho biết phương thức dưới đây thuộc loại phương thức nào?",
      "options": [
        "Phương thức khởi tạo.",
        "Phương thức hủy",
        "Phương thức thành viên.",
        "Phương thức main ."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Phương thức khởi tạo.",
      "tag": "Câu 28 · Python"
    },
    {
      "id": "python-q-029",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Tính chất cơ bản của OOP (Object-Oriented Programing)?",
      "options": [
        "Kế thừa, đóng gói, trừu tượng, đa hình.",
        "Thuộc tính,phương thức, khởi tạo, hủy",
        "Kế thừa, đóng gói, đa hình.",
        "Đóng gói, đa kế thừa, đa hình, trừu tượng ."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Kế thừa, đóng gói, trừu tượng, đa hình.",
      "tag": "Câu 29 · Python"
    },
    {
      "id": "python-q-030",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Constructor được sử dụng để tạo ra?",
      "options": [
        "Một đối tượng.",
        "Một class",
        "Một Attribute.",
        "Một method."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Một đối tượng.",
      "tag": "Câu 30 · Python"
    },
    {
      "id": "python-q-031",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Một class có mấy phương thức khởi tạo?",
      "options": [
        "1.",
        "2.",
        "3.",
        "4."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 1.",
      "tag": "Câu 31 · Python"
    },
    {
      "id": "python-q-032",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Nếu class không được địnhưnghĩa constructor, Python mặc định hiểu\nconstructor là?",
      "options": [
        "_ _init_ _(self).",
        "__init__()",
        "init(self).",
        "constructor()."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: _ _init_ _(self).",
      "tag": "Câu 32 · Python"
    },
    {
      "id": "python-q-033",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Chọn đáp án đúng?",
      "options": [
        "Constructor gán giá trị từ tham số vào thuộc tính của đối tượng.",
        "Constructor gán giá trị từ tham số vào tham số của đối tượng",
        "Constructor gán giá trị từ thuộc vào thuộc tính của đối tượng",
        "Constructor gán giá trị từ thuộc tính vào tham của đối tượng."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Constructor gán giá trị từ tham số vào thuộc tính của đối tượng.",
      "tag": "Câu 33 · Python"
    },
    {
      "id": "python-q-034",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Biến __name thuộc phạm vi nào?",
      "options": [
        "Private.",
        "Public",
        "Protected",
        "Local."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Private.",
      "tag": "Câu 34 · Python"
    },
    {
      "id": "python-q-035",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Biến _name thuộc phạm vi nào?",
      "options": [
        "Protected.",
        "Public",
        "Private",
        "Local."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Protected.",
      "tag": "Câu 35 · Python"
    },
    {
      "id": "python-q-036",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Biến name thuộc phạm vi nào?",
      "options": [
        "Public.",
        "Protected",
        "Private",
        "Local."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Public.",
      "tag": "Câu 36 · Python"
    },
    {
      "id": "python-q-037",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Đâu là kết quả của đoạn code dưới đây?",
      "options": [
        "1 1.",
        "0 0",
        "None None",
        "x y."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 1 1.",
      "tag": "Câu 37 · Python",
      "images": [
        "assets/question-images/python/python-img-001.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 37 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-038",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Một lớp được thừa hưởng thuộc tính từ 2 lớp khác nhau được gọi là?",
      "options": [
        "Đa kế thừa(Multilple inheritance).",
        "Kế thừa (Multilple inheritance)",
        "Kế thừa phân cấp (Hierarchical Inheritance)",
        "Kế thừa đa cấp (Multilevel inheritance)."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Đa kế thừa(Multilple inheritance).",
      "tag": "Câu 38 · Python"
    },
    {
      "id": "python-q-039",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Kết quả của chương trình dưới đây là?",
      "options": [
        "7 9.",
        "4 6",
        "1 1",
        "0 0."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 7 9.",
      "tag": "Câu 39 · Python",
      "images": [
        "assets/question-images/python/python-img-002.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 39 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-040",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Khẳng định nào đúng về chương trình dưới đây?",
      "options": [
        "Chương trình chạy bình thường và kết quả được in ra là 45",
        "Chương trình có lỗi vì a là thuộc tính private, không thể truy cập từ bên ngoài lớp",
        "Chương trình có lỗi vì __b là thuộc tính private, không thể truy cập từ bên ngoài lớp.",
        "Chương trình chạy bình thường và kết quả được in ra là 1."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Chương trình chạy bình thường và kết quả được in ra là 45",
      "tag": "Câu 40 · Python",
      "images": [
        "assets/question-images/python/python-img-003.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 40 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-041",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Khẳng định nào đúng về chương trình dưới đây?",
      "options": [
        "Chương trình có lỗi vì ' __b' là thuộc tính private, không thể truy cập từ bên ngoài lớp",
        "Chương trình có lỗi vì 'a' là thuộc tính private, không thể truy cập từ bên ngoài lớp",
        "Chương trình chạy bình thường và kết quả được in ra là 45",
        "Chương trình chạy bình thường và kết quả được in ra là 1."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Chương trình chạy bình thường và kết quả được in ra là 45",
      "tag": "Câu 41 · Python",
      "images": [
        "assets/question-images/python/python-img-004.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 41 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-042",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Khẳng định nào đúng về chương trình dưới đây?",
      "options": [
        "Chương trình có lỗi vì '__a' là thuộc tính private, không thể truy cập từ bên ngoài lớp.",
        "Chương trình có lỗi vì ' __b' là thuộc tính private, không thể truy cập từ bên ngoài lớp",
        "Chương trình chạy bình thường và kết quả được in ra là 45",
        "Chương trình chạy bình thường và kết quả được in ra là 1"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Chương trình chạy bình thường và kết quả được in ra là 45",
      "tag": "Câu 42 · Python",
      "images": [
        "assets/question-images/python/python-img-005.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 42 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-043",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Trong Python, string được đặt trong cặp dấu nào?",
      "options": [
        "( )",
        "{ }",
        "hoặc ''",
        "[ ]"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: hoặc ''",
      "tag": "Câu 43 · Python"
    },
    {
      "id": "python-q-044",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Cho đoạn code dưới đây:\ns = 'Hello'\nprint(s.upper())",
      "options": [
        "hello",
        "Hello",
        "HELLO",
        "Lỗi"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: HELLO",
      "tag": "Câu 44 · Python"
    },
    {
      "id": "python-q-045",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Hàm nào dùng để chuyển chuỗi thành chuỗi in thường?",
      "options": [
        "lower()",
        "upper()",
        "title()",
        "case()"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: lower()",
      "tag": "Câu 45 · Python"
    },
    {
      "id": "python-q-046",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Cho đoạn code:\ns = 'Python'\nprint('Py' in s)\nKết quả là gì?",
      "options": [
        "KeyError",
        "NameError",
        "False",
        "True"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: True",
      "tag": "Câu 46 · Python"
    },
    {
      "id": "python-q-047",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Cho đoạn lệnh:\ns = 'HUBT'\nprint(s * 4)\nKết quả là gì?",
      "options": [
        "2 HUBT",
        "HUBTHUBTHUBTHUBT",
        "hubthubthubthubt",
        "Lỗi"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: HUBTHUBTHUBTHUBT",
      "tag": "Câu 47 · Python"
    },
    {
      "id": "python-q-048",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Kiểu dữ liệu nào sau đây không cho phép thay đổi phần tử sau khi tạo?",
      "options": [
        "List",
        "Dictionary",
        "Set",
        "Tuple"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Tuple",
      "tag": "Câu 48 · Python"
    },
    {
      "id": "python-q-049",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Phương thức nào dùng để thêm phần tử vào cuối List?",
      "options": [
        "add",
        "insert",
        "append",
        "push"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: append",
      "tag": "Câu 49 · Python"
    },
    {
      "id": "python-q-050",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Kiểu dữ liệu nào không cho phép các phần tử trùng lặp nhau?",
      "options": [
        "Set",
        "List",
        "Tuple",
        "String"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Set",
      "tag": "Câu 50 · Python"
    },
    {
      "id": "python-q-051",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Dictionary trong Python lưu trữ dữ liệu dưới dạng nào?",
      "options": [
        "Index",
        "Giá trị đơn",
        "Danh sách",
        "Key - value"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Key - value",
      "tag": "Câu 51 · Python"
    },
    {
      "id": "python-q-052",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Cú pháp khai báo hàm?",
      "options": [
        "def myFunc",
        "function myFunc()",
        "def myFunc():",
        "define myFunc():"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: def myFunc():",
      "tag": "Câu 52 · Python"
    },
    {
      "id": "python-q-053",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Chức năng của hàm trong lập trình là gì?",
      "options": [
        "Tăng tốc máy tính",
        "Tái sử dụng đoạn chương trình",
        "Xóa dữ liệu",
        "Nhập/xuất dữ liệu"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Tái sử dụng đoạn chương trình",
      "tag": "Câu 53 · Python"
    },
    {
      "id": "python-q-054",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Từ khóa nào dùng để trả về giá trị từ hàm?",
      "options": [
        "print",
        "break",
        "return",
        "Không có đáp án đúng"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: return",
      "tag": "Câu 54 · Python"
    },
    {
      "id": "python-q-055",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Tham số trong hàm là gì?",
      "options": [
        "Giá trị trả về",
        "Biến nhận dữ liệu khi gọi hàm",
        "Lệnh nhập dữ liệu",
        "Biến toàn cục"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Biến nhận dữ liệu khi gọi hàm",
      "tag": "Câu 55 · Python"
    },
    {
      "id": "python-q-056",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Một hàm không có return, Python sẽ trả về giá trị gì?",
      "options": [
        "0",
        "False",
        "Lỗi",
        "None"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: None",
      "tag": "Câu 56 · Python"
    },
    {
      "id": "python-q-057",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Lập trình hướng đối tượng trong Python dựa trên khái niệm nào?",
      "options": [
        "Hàm",
        "Biến",
        "Vòng lặp",
        "Lớp và đối tượng"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Lớp và đối tượng",
      "tag": "Câu 57 · Python"
    },
    {
      "id": "python-q-058",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Từ khóa nào dùng để khai báo lớp trong Python?",
      "options": [
        "class",
        "object",
        "define",
        "struct"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: class",
      "tag": "Câu 58 · Python"
    },
    {
      "id": "python-q-059",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Hiện tượng lớp con ghi đè Phương thức của lớp cha được gọi là gì?",
      "options": [
        "Overloading",
        "Overriding",
        "Encapsulation",
        "Constructor"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Overriding",
      "tag": "Câu 59 · Python"
    },
    {
      "id": "python-q-060",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Một lớp có thể có bao nhiêu phương thức?",
      "options": [
        "1",
        "3",
        "Nhiều Phương thức",
        "Không có Phương thức nào"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Nhiều Phương thức",
      "tag": "Câu 60 · Python"
    },
    {
      "id": "python-q-061",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Tính chất đa hình trong OOP là gì?",
      "options": [
        "Một lớp có nhiều biến",
        "Một Phương thức có nhiều cách thực hiện",
        "Cả hai đều sai",
        "Cả hai đều đúng"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Một Phương thức có nhiều cách thực hiện",
      "tag": "Câu 61 · Python"
    },
    {
      "id": "python-q-062",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Tính chất nào cho phép lớp con kế thừa lớp cha?",
      "options": [
        "Encapsulation",
        "Abstraction",
        "Polymorphism",
        "Inheritance"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Inheritance",
      "tag": "Câu 62 · Python"
    },
    {
      "id": "python-q-063",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Python là ngôn ngữ lập trình?",
      "options": [
        "Bậc thấp",
        "Bậc cao",
        "Ngụn ngữ máy",
        "Hợp ngữ"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Bậc cao",
      "tag": "Câu 63 · Python"
    },
    {
      "id": "python-q-064",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Python được tạo ra bởi ai?",
      "options": [
        "Guido van Rossum",
        "James Gosling",
        "Bill Gates",
        "Dennis Ritchie"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Guido van Rossum",
      "tag": "Câu 64 · Python"
    },
    {
      "id": "python-q-065",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Python là ngôn ngữ?",
      "options": [
        "Biên dịch",
        "Hợp ngữ",
        "Nhị phân",
        "Thông dịch"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Thông dịch",
      "tag": "Câu 65 · Python"
    },
    {
      "id": "python-q-066",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Phần mở rộng của file Python là?",
      "options": [
        "cpp",
        "java",
        "py",
        "pt"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: py",
      "tag": "Câu 66 · Python"
    },
    {
      "id": "python-q-067",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Đặc điểm nổi bật của Python là?",
      "options": [
        "Dễ học, dễ dọc",
        "Cú pháp khó",
        "Cú pháp khó, khó học",
        "Không đa nền tảng"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Dễ học, dễ dọc",
      "tag": "Câu 67 · Python"
    },
    {
      "id": "python-q-068",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Python hỗ trợ lập trình?",
      "options": [
        "Hướng đối tượng",
        "Hướng thủ tục",
        "Hàm",
        "Tất cả các ý trên"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Tất cả các ý trên",
      "tag": "Câu 68 · Python"
    },
    {
      "id": "python-q-069",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Python chạy trên nền tảng nào?",
      "options": [
        "Windows",
        "Linux",
        "macOS",
        "Tất cả các nền tảng trên"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Tất cả các nền tảng trên",
      "tag": "Câu 69 · Python"
    },
    {
      "id": "python-q-070",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Python là ngôn ngữ mã nguồn?",
      "options": [
        "Mở",
        "Đóng",
        "Không xác định",
        "Cú pháp"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Mở",
      "tag": "Câu 70 · Python"
    },
    {
      "id": "python-q-071",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Python là ngôn ngữ không cần khai báo kiểu biến tường minh?",
      "options": [
        "Biến",
        "Trình thông dịch",
        "Cú pháp",
        "Từ khóa"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Biến",
      "tag": "Câu 71 · Python"
    },
    {
      "id": "python-q-072",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Python thường dựng trong lĩnh vực nào?",
      "options": [
        "Khoa học dữ liệu",
        "AI",
        "Web",
        "Tất cả cỏc ý trên"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Tất cả cỏc ý trên",
      "tag": "Câu 72 · Python"
    },
    {
      "id": "python-q-073",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Tóan tử chia lấy phần nguyên là?",
      "options": [
        "/",
        "%",
        "//",
        "**"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: //",
      "tag": "Câu 73 · Python"
    },
    {
      "id": "python-q-074",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Kết quả của phép toán 9//2 là?",
      "options": [
        "4",
        "4.5",
        "5",
        "2"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 4",
      "tag": "Câu 74 · Python"
    },
    {
      "id": "python-q-075",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Toán tử chia lấy dư là?",
      "options": [
        ":",
        "/",
        "%",
        "**"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: %",
      "tag": "Câu 75 · Python"
    },
    {
      "id": "python-q-076",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Kết quả của phép toán 9%2 là?",
      "options": [
        "4.5",
        "4",
        "5",
        "1"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 1",
      "tag": "Câu 76 · Python"
    },
    {
      "id": "python-q-077",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Toán tử so sánh bằng nhau là?",
      "options": [
        "=",
        "==",
        "<>",
        "==="
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: ==",
      "tag": "Câu 77 · Python"
    },
    {
      "id": "python-q-078",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Kết quả của biểu thức: 7!=6 là?",
      "options": [
        "True",
        "False",
        "7",
        "6"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: True",
      "tag": "Câu 78 · Python"
    },
    {
      "id": "python-q-079",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Kết quả của biểu thức: True and False là?",
      "options": [
        "True",
        "False",
        "None",
        "Lỗi"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: False",
      "tag": "Câu 79 · Python"
    },
    {
      "id": "python-q-080",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "x +=3 tương đương với?",
      "options": [
        "x=3",
        "x=x-3",
        "x=3+x",
        "x=x+3"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: x=x+3",
      "tag": "Câu 80 · Python"
    },
    {
      "id": "python-q-081",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "x -=1 tương đương với?",
      "options": [
        "x=x*1",
        "x=1-x",
        "x=x-1",
        "x=1"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: x=x-1",
      "tag": "Câu 81 · Python"
    },
    {
      "id": "python-q-082",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Kết quả của 10 > 5 or 3 < 1 là?",
      "options": [
        "True",
        "False",
        "TRUE",
        "FALSE"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: True",
      "tag": "Câu 82 · Python"
    },
    {
      "id": "python-q-083",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Từ khóa nào dùng để địnhưnghĩa hàm trong Python?",
      "options": [
        "function",
        "define",
        "def",
        "func"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: def",
      "tag": "Câu 83 · Python"
    },
    {
      "id": "python-q-084",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Hàm không có câu lệnh return sẽ trả về giá trị gì?",
      "options": [
        "0",
        "False",
        "None",
        "Lỗi"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: None",
      "tag": "Câu 84 · Python"
    },
    {
      "id": "python-q-085",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Tham số trong hàm là gì?",
      "options": [
        "Giá trị trị về của hàm",
        "Biến được truyền vào hàm",
        "Tên hàm",
        "Lệnh gọi hàm"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Biến được truyền vào hàm",
      "tag": "Câu 85 · Python"
    },
    {
      "id": "python-q-086",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Module trong Python là gì?",
      "options": [
        "Một hàm đặc biệt",
        "Một file chứa code Python",
        "Một biến toàn cục",
        "Một kiểu dữ liệu"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Một file chứa code Python",
      "tag": "Câu 86 · Python"
    },
    {
      "id": "python-q-087",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Cách import module math đúng là gì?",
      "options": [
        "include math",
        "using math",
        "import math",
        "import module math"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: import math",
      "tag": "Câu 87 · Python"
    },
    {
      "id": "python-q-088",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Module __name__ == __main__ dùng để làm gì?",
      "options": [
        "Kiểm tra lỗi code",
        "Chạy file nh chương trình chính",
        "Import module",
        "Tạo biến toàn cục"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Chạy file nh chương trình chính",
      "tag": "Câu 88 · Python"
    },
    {
      "id": "python-q-089",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Kết qủa đoạn code\nx = 5\ndef test():\nx = x + 1\nreturn x\nprint(test())",
      "options": [
        "6",
        "5",
        "Lỗi",
        "None"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Lỗi",
      "tag": "Câu 89 · Python"
    },
    {
      "id": "python-q-090",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Từ khóa nào dùng để thay đổi biến ở scope bên ngoài (không phải global)?",
      "options": [
        "global",
        "nonlocal",
        "static",
        "outer"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: nonlocal",
      "tag": "Câu 90 · Python"
    },
    {
      "id": "python-q-091",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Kết qủa đoạn code sau\ndef f(x, y=2, z=3):\nreturn x + y + z\nprint(f(1, z=5))",
      "options": [
        "5",
        "6",
        "8",
        "Lỗi"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: 8",
      "tag": "Câu 91 · Python"
    },
    {
      "id": "python-q-092",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Kết qủa đoạn code sau\ndef f(*args):\nreturn sum(args)\nprint(f(1, 2, 3))",
      "options": [
        "(1,2,3)",
        "123",
        "6",
        "Lỗi"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: 6",
      "tag": "Câu 92 · Python"
    },
    {
      "id": "python-q-093",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Kết quả đoạn code sau là gì?\nD = {1: 'one', 2: 'two'}\nD.clear()\nprint('D =', D)",
      "options": [
        "D = { }",
        "D = { 1 }",
        "D = { one}",
        "D = 2"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: D = { }",
      "tag": "Câu 93 · Python"
    },
    {
      "id": "python-q-094",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Kết quả của đoạn code sau?\nn = [5.5, 3, 4, -5]\nnSum = sum(n, 10)\nprint(nSum)",
      "options": [
        "5.5",
        "7.5",
        "10.5",
        "17.5"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 17.5",
      "tag": "Câu 94 · Python"
    },
    {
      "id": "python-q-095",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Lỗi ở dòng nào?\n1. person = {'name': 'Phill', 'age': 32}\n2. print('Name: ', person.get('name'))\n3. print('Age: ', person.get('age'))\n4. print('Salary: ', person.get('salary', 10.000.000))",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 4",
      "tag": "Câu 95 · Python"
    },
    {
      "id": "python-q-096",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Chương trình sau cho kết quả là gì?\nL = ['C++', 'OOP', 'JAVA', 'PHP']\nL.insert(2, 'PYTHON')\nprint('Updated List: ', L)",
      "options": [
        "Updated List: ['C++', 'OOP', 'JAVA', 'PHP', 'PYTHON']",
        "Updated List: ['C++', 'PYTHON', 'OOP', 'JAVA', 'PHP']",
        "Updated List: ['C++', 'OOP', 'JAVA','PYTHON ', 'PHP']",
        "Updated List: ['C++', 'OOP', 'PYTHON', 'JAVA', 'PHP']"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Updated List: ['C++', 'OOP', 'PYTHON', 'JAVA', 'PHP']",
      "tag": "Câu 96 · Python"
    },
    {
      "id": "python-q-097",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Chương trình sau cho kết quả là gì?\nL = {'C++', 'PYTHON', 'PHP', 'JAVA'}\nL.add('PYTHON')\nprint('Ket qua:', L)",
      "options": [
        "Updated List : {'PYTHON', 'JAVA', 'PHP', 'PYTHON'}",
        "Updated List : { 'JAVA', 'PHP', 'C++'}",
        "Updated List : {'PYTHON', 'PYTHON,'JAVA', 'PHP', 'C++'}",
        "Updated List : {'PYTHON', 'JAVA', 'PHP', 'C++'}"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Updated List : {'PYTHON', 'JAVA', 'PHP', 'C++'}",
      "tag": "Câu 97 · Python"
    },
    {
      "id": "python-q-098",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Chương trình sau thực hiện công việc gì?\nn = int(input(Nhap vao so nguyen bat ky))\ns = 0\nfor i in range(2, n, 2):\ns += i\nprint(s)",
      "options": [
        "Tính tổng từ 1 đến n",
        "Tính tổng chẵn đến n",
        "Tính tổng lẻ đến n",
        "Tính tổng chẵn nhỏ hn n"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Tính tổng chẵn nhỏ hn n",
      "tag": "Câu 98 · Python"
    },
    {
      "id": "python-q-099",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình sau cho kết quả là bao nhiêu?\nn = int(input(Nhap vao so nguyen bat ky))\ns = 0\nfor i in range(2, n, 2):\ns += i\nprint(s)",
      "options": [
        "80",
        "90",
        "100",
        "120"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: 90",
      "tag": "Câu 99 · Python"
    },
    {
      "id": "python-q-100",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Ch ơnng trình sau thực hiện công việc gì?\nprint(\"In bang so:\")\nfor i in range(0, 10):\nfor j in range(i+1, 101, 10):\nprint({:<3}.format(j), end= )\nprint()",
      "options": [
        "In ra bằng số từ 1 đến 100",
        "In ra bằng số từ 1 đến 101",
        "In ra các số từ 0 đến 99",
        "Không có đáp án đúng"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: In ra bằng số từ 1 đến 100",
      "tag": "Câu 100 · Python"
    },
    {
      "id": "python-q-101",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Trong các lệnh dưới đây lệnh nào là đúng khi thêm thư viện vào trong ứng\ndụng?",
      "options": [
        "import pandas as pd",
        "import matsplotlib.pyplot as plt",
        "import numspy",
        "import pansda as pd."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: import pandas as pd",
      "tag": "Câu 101 · Python"
    },
    {
      "id": "python-q-102",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Để cài đặt thư viện ta dùng lệnh nào dưới đây?",
      "options": [
        "(1) pip install <tên thư viện>",
        "(2) pip install <tên thư viện 1> <tên thư viện 2>",
        "(3) conda install < tên thư viện>"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: (1) pip install <tên thư viện>",
      "tag": "Câu 102 · Python"
    },
    {
      "id": "python-q-103",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Đoạn code sau lỗi ở dòng nào?\n1. person = {'name': 'Phill', 'age': 32}\n2. print('Name: ', person.get('name'))\n3. print('Age: ', person.get('age'))\n4. print('Salary: ', person.get('salary', 10.000.000))",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 4",
      "tag": "Câu 103 · Python"
    },
    {
      "id": "python-q-104",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Chương trình sau cho kết quả là gì?\nL = ['C++', 'OOP', 'JAVA', 'PHP']\nL.insert(2, 'PYTHON')\nprint('Updated List: ', L)",
      "options": [
        "Updated List: ['C++', 'OOP', 'JAVA', 'PHP', 'PYTHON']",
        "Updated List: ['C++', 'PYTHON', 'OOP', 'JAVA', 'PHP']",
        "Updated List: ['C++', 'OOP', 'JAVA','PYTHON ', 'PHP']",
        "Updated List: ['C++', 'OOP', 'PYTHON', 'JAVA', 'PHP']"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Updated List: ['C++', 'OOP', 'PYTHON', 'JAVA', 'PHP']",
      "tag": "Câu 104 · Python"
    },
    {
      "id": "python-q-105",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Chương trình sau cho kết quả là gì?\nL = {'C++', 'PYTHON', 'PHP', 'JAVA'}\nL.add('PYTHON')\nprint('Ket qua:', L)",
      "options": [
        "Updated List : {'PYTHON', 'JAVA', 'PHP', 'PYTHON'}",
        "Updated List : { 'JAVA', 'PHP', 'C++'}",
        "Updated List : {'PYTHON', 'PYTHON,'JAVA', 'PHP', 'C++'}",
        "Updated List : {'PYTHON', 'JAVA', 'PHP', 'C++'}"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Updated List : {'PYTHON', 'JAVA', 'PHP', 'C++'}",
      "tag": "Câu 105 · Python"
    },
    {
      "id": "python-q-106",
      "topic": "python-syntax-flow",
      "level": "Vận dụng",
      "prompt": "Đoạn codee sau thực hiện công việc gì?\ndef ChuanHoa(s):\na = s.strip()\nb = ' '.join(a.split())\nreturn b\ns = input(Nhap chuoi: )\nprint(Chuoi sau khi chuan hoa:, ChuanHoa(s))",
      "options": [
        "Xóa các kí tự trùng nhau",
        "Xóa các kí tự trống thừa ở đầu và cuối của xâu văn bn",
        "Xóa các kí tự trống thừa trong xâu văn bn",
        "Không có đáp án đúng"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Xóa các kí tự trống thừa trong xâu văn bn",
      "tag": "Câu 106 · Python"
    },
    {
      "id": "python-q-107",
      "topic": "python-syntax-flow",
      "level": "Cơ bản",
      "prompt": "Chương trình sau thực hiện công việc gì?\nn = int(input(Nhap vao so nguyen bat ky))\ns = 0\nfor i in range(2, n, 2):\ns += i\nprint(s)",
      "options": [
        "Tính tổng từ 1 đến n",
        "Tính tổng chẵn đến n",
        "Tính tổng lẻ đến n",
        "Tính tổng chẵn nhỏ hn n"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Tính tổng chẵn nhỏ hn n",
      "tag": "Câu 107 · Python"
    },
    {
      "id": "python-q-108",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Đâu là yếu tố được gọi ra khi hàm được khai báo trong một lớp class?",
      "options": [
        "Mudule.",
        "Class.",
        "Method.",
        "Một hàm khác."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Method.",
      "tag": "Câu 108 · Python"
    },
    {
      "id": "python-q-109",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Đâu là Phương thức thành viên trong Python?",
      "options": [
        "def __init__(self) :",
        "def __del__(self) :",
        "def print(self) :",
        "Không có đáp án đúng"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: def print(self) :",
      "tag": "Câu 109 · Python"
    },
    {
      "id": "python-q-110",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Để khởi tạo đối tượng teacher1 trong lớp Teacher ta dùng cú pháp lệnh\nnào?",
      "options": [
        "teacher1.Teacher().",
        "teacher1=Teacher().",
        "teacher1==Teacher().",
        "Không có đáp án đúng ."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: teacher1=Teacher().",
      "tag": "Câu 110 · Python"
    },
    {
      "id": "python-q-111",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Đâu là Phương thức hủy trong Python?",
      "options": [
        "def __init__(self) :",
        "def __del__(self) :",
        "def print(self) :",
        "Không có đáp án đúng"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: def __del__(self) :",
      "tag": "Câu 111 · Python"
    },
    {
      "id": "python-q-112",
      "topic": "python-oop-functions",
      "level": "Vận dụng",
      "prompt": "Đâu là kết quả cho đoạn code dưới đây?",
      "options": [
        "Hello, my name is Nguyen Van A.",
        "Nguyen Van A, 40.",
        "Lỗi, vì không tồn tại đối tượng t1.",
        "Không có đáp án đúng."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Lỗi, vì không tồn tại đối tượng t1.",
      "tag": "Câu 112 · Python",
      "images": [
        "assets/question-images/python/python-img-006.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 112 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-113",
      "topic": "python-oop-functions",
      "level": "Vận dụng",
      "prompt": "Đâu là kết quả cho đoạn code dưới đây?",
      "options": [
        "ID : 10",
        "ID : 10.",
        "Name : Nguyen Van A.",
        "Chương trình báo lỗi."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Chương trình báo lỗi.",
      "tag": "Câu 113 · Python",
      "images": [
        "assets/question-images/python/python-img-007.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 113 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-114",
      "topic": "python-oop-functions",
      "level": "Vận dụng",
      "prompt": "Đâu là kết quả cho đoạn code dưới đây?",
      "options": [
        "(1) Ham khoi tao lop cha.",
        "(2) Ham khoi tao lop con.",
        "Cả 2 đáp án đều đúng.",
        "Cả 2 đáp án đều sai ."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: (2) Ham khoi tao lop con.",
      "tag": "Câu 114 · Python",
      "images": [
        "assets/question-images/python/python-img-008.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 114 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-115",
      "topic": "python-oop-functions",
      "level": "Vận dụng",
      "prompt": "Đâu là kết quả cho đoạn code dưới đây?",
      "options": [
        "Ham khoi tao lop cha.",
        "Ham khoi tao lop con.",
        "Cả 2 đáp án đều đúng.",
        "Cả 2 đáp án đều sai ."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Cả 2 đáp án đều đúng.",
      "tag": "Câu 115 · Python",
      "images": [
        "assets/question-images/python/python-img-009.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 115 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-116",
      "topic": "python-oop-functions",
      "level": "Vận dụng",
      "prompt": "Đâu là kết quả cho đoạn code dưới đây?",
      "options": [
        "5.",
        "True.",
        "False.",
        "Tất cả đều sai."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: False.",
      "tag": "Câu 116 · Python",
      "images": [
        "assets/question-images/python/python-img-010.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 116 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-117",
      "topic": "python-oop-functions",
      "level": "Vận dụng",
      "prompt": "Đâu là kết quả cho đoạn code dưới đây?",
      "options": [
        "5, 2000, 120.",
        "True.",
        "False.",
        "Tất cả đều sai."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: True.",
      "tag": "Câu 117 · Python",
      "images": [
        "assets/question-images/python/python-img-011.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 117 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-118",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Đâu là kết quả cho đoạn code dưới đây?",
      "options": [
        "Python.",
        "line.",
        "Java.",
        "Javaline"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Java.",
      "tag": "Câu 118 · Python",
      "images": [
        "assets/question-images/python/python-img-012.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 118 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-119",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "ý nghĩa của hàm __init__() trong Python là gì?",
      "options": [
        "Khởi tạo một lớp để sử dụng.",
        "Được gọi khi một đối tượng mới được khởi tạo.",
        "Khởi tạo và đưa tất cả các thuộc tính dữ liệu về 0 khi được gọi.",
        "Không có đáp án đúng."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Được gọi khi một đối tượng mới được khởi tạo.",
      "tag": "Câu 119 · Python"
    },
    {
      "id": "python-q-120",
      "topic": "python-oop-functions",
      "level": "Vận dụng",
      "prompt": "Đâu là kết quả cho đoạn code dưới đây?",
      "options": [
        "a=10 a=30.",
        "a=10.",
        "a=20.",
        "a=30 ."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: a=20.",
      "tag": "Câu 120 · Python",
      "images": [
        "assets/question-images/python/python-img-013.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 120 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-121",
      "topic": "python-oop-functions",
      "level": "Vận dụng",
      "prompt": "Khẳng định nào là đúng khi nói về đoạn code sau?",
      "options": [
        "printHello() là một hàm và a là một biến. Cả hai đều không phải đối tượng.",
        "C printHello() và a đều thể hiện chung một đối tượng.",
        "printHello() và a là hai đối tượng khác nhau.",
        "Lỗi cú pháp. Không thể gán hàm cho một biến trong Python."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: printHello() và a là hai đối tượng khác nhau.",
      "tag": "Câu 121 · Python",
      "images": [
        "assets/question-images/python/python-img-014.webp"
      ],
      "imageAlt": "Hình minh họa cho câu 121 trong file On_tap_Python_4tin.pdf"
    },
    {
      "id": "python-q-122",
      "topic": "python-oop-functions",
      "level": "Cơ bản",
      "prompt": "Đoạn code nào sau đây sử dụng tính năng kế thừa của Python?",
      "options": [
        "class Foo",
        "class Foo",
        "class Foo(object)",
        "Không có đáp án chính xác ."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: class Foo(object)",
      "tag": "Câu 122 · Python"
    },
    {
      "id": "python-q-123",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Trong các lệnh dưới đây lệnh nào là sai khi thêm thư viện vào trong ứng\ndụng?",
      "options": [
        "(1) import pandas as pd",
        "(2) import matplotlib.pyplot as plt",
        "(3) import numpy",
        "(1) (2) (3) đều đúng."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: (1) (2) (3) đều đúng.",
      "tag": "Câu 123 · Python"
    },
    {
      "id": "python-q-124",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Để cài đặt thư viện ta dùng lệnh nào dưới đây?",
      "options": [
        "(1) pip install <tên thư viện>",
        "(2) pip install <tên thư viện 1> <tên thư viện 2>",
        "(3) conda install < tên thư viện>"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: (1) pip install <tên thư viện>",
      "tag": "Câu 124 · Python"
    },
    {
      "id": "python-q-125",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Lệnh nào cài đặt thư viện bị sai?",
      "options": [
        "(1) pip install <tên thư viện>",
        "(2) pip install <tên thư viện 1> <tên thư viện 2>",
        "(3) pip install <tên thư viện 1>,<tên thư viện 2>",
        "(1) (2) (3) đều đúng."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: (3) pip install <tên thư viện 1>,<tên thư viện 2>",
      "tag": "Câu 125 · Python"
    },
    {
      "id": "python-q-126",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Để mở file testData.csv ta dùng lệnh nào?",
      "options": [
        "df = pd.read_csv(testData.csv)",
        "df = pd.read_csv('testData.csv')",
        "df = pd.read_csv['testData.csv']",
        "df = pd.read_csv[testData.csv]"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: df = pd.read_csv('testData.csv')",
      "tag": "Câu 126 · Python"
    },
    {
      "id": "python-q-127",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Để lưu dữ liệu vào file abc.csv ta dùng lệnh nào?",
      "options": [
        "df.to_csv(abc.csv)",
        "df.to_csv[abc.csv]",
        "df.to_csv(abc.csv)",
        "df.to_csv[abc.csv]"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: df.to_csv(abc.csv)",
      "tag": "Câu 127 · Python"
    },
    {
      "id": "python-q-128",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Để xem thông tin của file .csv ta dùng lệnh nào?",
      "options": [
        "df.info()",
        "df.info",
        "df.info[]",
        "df.info()"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: df.info()",
      "tag": "Câu 128 · Python"
    },
    {
      "id": "python-q-129",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Khi sử dụng thư viện pandas muốn hiển thị dữ liệu của 5 dòng đầu tiên của\nđối tượng df ta có thể sử dụng câu lệnh",
      "options": [
        "df.head(5)",
        "df.tail(5)",
        "df.shape(5)",
        "df.iloc(5)"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: df.head(5)",
      "tag": "Câu 129 · Python"
    },
    {
      "id": "python-q-130",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Khi sử dụng thư viện pandas muốn hiển thị dữ liệu từ dòng có index 5 đến\ndòng có index 10 của đối tượng df ta có thể sử dụng câu lệnh",
      "options": [
        "df.head(5:10)",
        "df.tail(5:10)",
        "df.shape(5:10)",
        "df.iloc[5:10]"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: df.iloc[5:10]",
      "tag": "Câu 130 · Python"
    },
    {
      "id": "python-q-131",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Khi sử dụng thư viện pandas muốn hiển thị dữ liệu 2 cột Ngành và Điểm của\nđối tượng df ta có thể sử dụng câu lệnh",
      "options": [
        "df.('Nganh','Diem')",
        "df.cols('Nganh','Diem')",
        "df[['Nganh','Diem']]",
        "df['Nganh']['Diem']"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: df[['Nganh','Diem']]",
      "tag": "Câu 131 · Python"
    },
    {
      "id": "python-q-132",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Khi sử dụng thư viện pandas muốn sắp xếp dữ liệu theo 2 cột Ngành và\nĐiểm của đối tượng df ta có thể sử dụng câu lệnh",
      "options": [
        "df['Nganh','Diem'].sort",
        "df.sort_values(by=['Nganh','Diem']",
        "df.sort['Nganh','Diem']",
        "df.sort_by['Nganh','Diem']"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: df.sort_values(by=['Nganh','Diem']",
      "tag": "Câu 132 · Python"
    },
    {
      "id": "python-q-133",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Khi sử dụng thư viện pandas muốn thêm một dòng dữ liệu vào đối tượng df\nta có thể sử dụng câu lệnh",
      "options": [
        "df.add(ten='HUBT')",
        "df.append({'Ten':'HUBT'})",
        "df.insert(Ten) values('HUBT')",
        "df.addrows('HUBT')"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: df.append({'Ten':'HUBT'})",
      "tag": "Câu 133 · Python"
    },
    {
      "id": "python-q-134",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Khi sử dụng thư viện pandas muốn xóa các dòng có giá trị bằng 17 của đối\ntượng df ta có thể sử dụng câu lệnh",
      "options": [
        "df.drop(index=17)",
        "df.del(values=17)",
        "df.del(17)",
        "df.remove(17)"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: df.drop(index=17)",
      "tag": "Câu 134 · Python"
    },
    {
      "id": "python-q-135",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Khi sử dụng thư viện matplotlib để vẽ biểu đồ histogram ta có thể khai báo\nbằng lệnh",
      "options": [
        "plt.hist(dataset['Luong',20)",
        "plt.draw(hist(Luong))",
        "plt.shape(Luong)",
        "plt.show(hist(Luong))"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: plt.hist(dataset['Luong',20)",
      "tag": "Câu 135 · Python"
    },
    {
      "id": "python-q-136",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Khi sử dụng thư viện matplotlib loại biểu đồ nào không thể sử dụng",
      "options": [
        "Bar",
        "Scatter",
        "Lines",
        "Columns"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Columns",
      "tag": "Câu 136 · Python"
    },
    {
      "id": "python-q-137",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Khi sử dụng thư viện matplotlib muốn đặt tiêu đề cho biểu đồ ta gán giá trị\nvào thuộc tính nào?",
      "options": [
        "Label",
        "Title",
        "Legend",
        "Grid"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Title",
      "tag": "Câu 137 · Python"
    },
    {
      "id": "python-q-138",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau:\ns = 'Hello'\nprint(s[1])\nKết quả là gì?",
      "options": [
        "H",
        "e",
        "l",
        "o"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: e",
      "tag": "Câu 138 · Python"
    },
    {
      "id": "python-q-139",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Đoạn lệnh\ns = 'Python'\nprint(len(s))\nKết quả là gì?",
      "options": [
        "5",
        "6",
        "7",
        "Lỗi"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: 6",
      "tag": "Câu 139 · Python"
    },
    {
      "id": "python-q-140",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau\ns = 'Python'\nprint(s[:4])\nKết quả là gì?",
      "options": [
        "Pyth",
        "P",
        "Pytho",
        "Lỗi"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Pyth",
      "tag": "Câu 140 · Python"
    },
    {
      "id": "python-q-141",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Đoạn code sau\ndef f(x):\nreturn x * 2\nprint(f(5))\nKết quả là gì?",
      "options": [
        "5",
        "10",
        "25",
        "Error"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: 10",
      "tag": "Câu 141 · Python"
    },
    {
      "id": "python-q-142",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau\ndef f(x):\nprint(x)\na = f(3)\nprint(a)\nKết quả là gì?",
      "options": [
        "3",
        "None",
        "3 và None",
        "TypeError"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: 3 và None",
      "tag": "Câu 142 · Python"
    },
    {
      "id": "python-q-143",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau\ndef f(x=[]):\nx.append(1)\nreturn x\nprint (f())\nprint (f())\nKết quả là gì?",
      "options": [
        "[1] và [1,1]",
        "[1] và [1]",
        "[1,1] và [1,1]",
        "Lỗi"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: [1] và [1,1]",
      "tag": "Câu 143 · Python"
    },
    {
      "id": "python-q-144",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau\ndef f(lst):\nlst.append(4)\na = [1,2,3]\nf(a)\nprint(a)\nKết quả là gì?",
      "options": [
        "[1,2,3]",
        "[1,2,3,4]",
        "[4]",
        "Lỗi"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: [1,2,3,4]",
      "tag": "Câu 144 · Python"
    },
    {
      "id": "python-q-145",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau\ndef f(x):\nif x==0:\nreturn 0\nreturn x + f(x-1)\nprint(f(3))\nKết quả là gì?",
      "options": [
        "6",
        "7",
        "5",
        "3"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 6",
      "tag": "Câu 145 · Python"
    },
    {
      "id": "python-q-146",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau\ndef f(x):\nreturn x * x\nprint(list(map(f,[1,2,3])))\nKết quả là gì?",
      "options": [
        "[1,2,3]",
        "[2,4,6]",
        "[1,4,9]",
        "[1,4,6]"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: [1,4,9]",
      "tag": "Câu 146 · Python"
    },
    {
      "id": "python-q-147",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau\nf = lambda x: x+3\nprint(f(5))\nKết quả là gì?",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 8",
      "tag": "Câu 147 · Python"
    },
    {
      "id": "python-q-148",
      "topic": "python-pandas-viz",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau\ndef f(x):\nif x>0:\nreturn x\nelse:\nreturn\nprint(f(-1))\nKết quả là gì?",
      "options": [
        "None",
        "1",
        "0",
        "Lỗi"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: None",
      "tag": "Câu 148 · Python"
    },
    {
      "id": "python-q-149",
      "topic": "python-oop-functions",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau\nclass A:\npass\na = A()\nprint(type(a))\nKết quả là gì?",
      "options": [
        "A",
        "object",
        "<class '__main__.A'>",
        "class"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: <class '__main__.A'>",
      "tag": "Câu 149 · Python"
    },
    {
      "id": "python-q-150",
      "topic": "python-oop-functions",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code sau\nclass A:\ndef show(self):\nprint(A)\nclass B(A):\ndef show(self):\nprint(B)\nb = B()\nb.show()\nKết quả là gì?",
      "options": [
        "AB",
        "BA",
        "A",
        "B"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: B",
      "tag": "Câu 150 · Python"
    }
  ],
  "meta": {
    "source": "On_tap_Python_4tin.pdf",
    "questionCount": 150,
    "imageCount": 14,
    "answerPolicy": "Đáp án Python được suy luận từ kiến thức Python vì PDF không đánh dấu đáp án đúng."
  }
};
