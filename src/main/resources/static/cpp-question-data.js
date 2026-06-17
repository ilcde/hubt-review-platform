window.CPP_QUESTION_DATA = {
  "subject": {
    "id": "cpp",
    "title": "Lập trình C++",
    "shortTitle": "C++",
    "mark": "C++",
    "subtitle": "Lập trình C++ HUBT",
    "source": "C++(DA).pdf + C++(KHONG_DA).pdf",
    "accent": "#2563eb",
    "heroEyebrow": "Môn mới · Lập trình C++",
    "heroTitle": "Ôn đúng bộ 200 câu C++: cú pháp, mảng, con trỏ, file, OOP, template và ngoại lệ.",
    "heroDescription": "Ngân hàng câu hỏi được trích từ hai file C++ có/không đáp án, giữ riêng với môn Cơ sở dữ liệu để bạn chuyển môn mà không mất dữ liệu cũ."
  },
  "topics": [
    {
      "id": "cpp-basics",
      "title": "C++ cơ bản",
      "name": "Cú pháp, kiểu dữ liệu, nhập xuất và toán tử",
      "color": "#0f766e",
      "source": "C++(DA).pdf · Câu 1-40",
      "focus": [
        "Chú thích, từ khóa, khai báo biến/hằng và lỗi cú pháp cơ bản.",
        "cin/cout, iomanip, định dạng xuất dữ liệu và ép kiểu.",
        "Toán tử số học, logic, tăng giảm, if/else, for, while, do-while và switch."
      ],
      "knowledge": [
        {
          "title": "Cú pháp nền tảng",
          "body": "Câu lệnh C++ kết thúc bằng dấu chấm phẩy. Chú thích một dòng bắt đầu bằng //. Tên biến không được bắt đầu bằng chữ số và từ khóa như int là tên dành riêng."
        },
        {
          "title": "Nhập xuất và định dạng",
          "body": "cout dùng toán tử << để xuất dữ liệu. cin dùng >> để nhập. Thư viện iomanip hỗ trợ setw, setfill, fixed và setprecision để căn lề hoặc định dạng số."
        },
        {
          "title": "Toán tử và điều kiện",
          "body": "Phép chia hai số nguyên cho kết quả nguyên. Toán tử % chỉ dùng với kiểu nguyên. Điều kiện logic thường kết hợp bằng && hoặc ||."
        }
      ]
    },
    {
      "id": "cpp-control-arrays-pointers",
      "title": "Điều khiển, mảng & con trỏ",
      "name": "Vòng lặp, mảng, chuỗi C, string và con trỏ",
      "color": "#2563eb",
      "source": "C++(DA).pdf · Câu 41-80",
      "focus": [
        "break, continue, vòng lặp lồng nhau và xử lý chữ số của số nguyên.",
        "Mảng một chiều, hai chiều, C-string, getline và kích thước vùng nhớ.",
        "Con trỏ, toán tử &, *, cấp phát động, delete và duyệt mảng bằng địa chỉ."
      ],
      "knowledge": [
        {
          "title": "Mảng và chuỗi",
          "body": "Mảng lưu các phần tử liên tiếp trong bộ nhớ. C-string cần kí tự kết thúc \\0, vì vậy chuỗi \"Hello\" cần mảng có ít nhất 6 phần tử."
        },
        {
          "title": "Con trỏ",
          "body": "Toán tử & lấy địa chỉ biến, * truy cập giá trị tại địa chỉ. Sau delete, truy cập lại con trỏ cũ là hành vi không xác định."
        },
        {
          "title": "Duyệt mảng hai chiều",
          "body": "Các phần tử mảng tĩnh hai chiều thường liên tiếp theo hàng trong bộ nhớ, nên có thể duyệt từ &a[0][0] nếu hiểu đúng kích thước."
        }
      ]
    },
    {
      "id": "cpp-functions-struct-files",
      "title": "Hàm, struct & file",
      "name": "Hàm, tham số, đệ quy, struct/union/enum và xử lý tệp",
      "color": "#7c3aed",
      "source": "C++(DA).pdf · Câu 81-128",
      "focus": [
        "Tham số mặc định, truyền trị/tham chiếu/con trỏ và overload hàm.",
        "struct, union, enum, mảng struct và truy cập thành viên lồng nhau.",
        "fstream, tệp văn bản/nhị phân, seekg, tellg, read/write."
      ],
      "knowledge": [
        {
          "title": "Hàm",
          "body": "Tham số mặc định phải đứng sau các tham số không mặc định. Truyền tham chiếu và truyền con trỏ cho phép thay đổi dữ liệu gốc."
        },
        {
          "title": "struct, union, enum",
          "body": "struct nhóm nhiều trường dữ liệu, union dùng chung vùng nhớ cho các thành viên, enum gán giá trị nguyên bắt đầu từ 0 nếu không chỉ định."
        },
        {
          "title": "Tệp",
          "body": "ofstream mặc định ghi mới và có thể xóa nội dung cũ. seekg/seekp dịch chuyển con trỏ đọc/ghi theo ios::beg, ios::cur hoặc ios::end."
        }
      ]
    },
    {
      "id": "cpp-oop",
      "title": "OOP C++",
      "name": "Lớp, constructor, static, friend, nạp chồng, kế thừa và đa hình",
      "color": "#b45309",
      "source": "C++(DA).pdf · Câu 129-184",
      "focus": [
        "Class mặc định private, constructor/destructor, this, static và const member.",
        "Friend function/class, nạp chồng toán tử, mảng đối tượng và con trỏ đối tượng.",
        "Kế thừa, virtual, pure virtual, abstract class và đa hình động."
      ],
      "knowledge": [
        {
          "title": "Class và constructor",
          "body": "Nếu class không khai báo phạm vi truy xuất thì mặc định là private. Constructor lớp cơ sở được gọi trước constructor lớp dẫn xuất."
        },
        {
          "title": "static, const, friend",
          "body": "static member dùng chung cho mọi đối tượng. const member phải được khởi tạo khi tạo đối tượng. Friend cho phép truy cập private/protected của lớp cấp quyền."
        },
        {
          "title": "Đa hình",
          "body": "virtual cho phép gọi hàm đúng theo kiểu đối tượng thật qua con trỏ/tham chiếu lớp cơ sở. Hàm thuần ảo có dạng virtual void f() = 0;."
        }
      ]
    },
    {
      "id": "cpp-templates-exceptions",
      "title": "Template & ngoại lệ",
      "name": "Template, đa hình compile-time và exception handling",
      "color": "#15803d",
      "source": "C++(DA).pdf · Câu 185-200",
      "focus": [
        "Template hàm/lớp và suy diễn kiểu tại thời điểm biên dịch.",
        "throw, catch, catch(...), std::exception và lan truyền ngoại lệ.",
        "Phân biệt lỗi được bắt phù hợp với lỗi gây terminate."
      ],
      "knowledge": [
        {
          "title": "Template",
          "body": "Template sinh mã cho nhiều kiểu dữ liệu từ một định nghĩa chung, nên được xem là đa hình tại thời điểm biên dịch."
        },
        {
          "title": "Exception",
          "body": "Ngoại lệ được phát sinh bằng throw và xử lý bằng catch. Nếu không có catch phù hợp, chương trình có thể gọi std::terminate()."
        },
        {
          "title": "Lan truyền ngoại lệ",
          "body": "Một hàm có thể throw lỗi để hàm gọi bên ngoài xử lý tập trung, giúp tách luồng lỗi khỏi luồng nghiệp vụ chính."
        }
      ]
    }
  ],
  "tips": [
    {
      "title": "Cú pháp nhanh",
      "items": [
        "Dấu ; kết thúc câu lệnh, // là chú thích một dòng.",
        "Tên biến không được bắt đầu bằng số.",
        "Muốn in chuỗi dùng cout << \"chuỗi\"; muốn đọc cả dòng dùng getline."
      ]
    },
    {
      "title": "Toán tử & điều kiện",
      "items": [
        "Chia int/int cho kết quả nguyên.",
        "% chỉ dùng cho kiểu nguyên.",
        "Khoảng [a,b] thường viết x >= a && x <= b."
      ]
    },
    {
      "title": "Mảng & con trỏ",
      "items": [
        "sizeof(mảng int 5 phần tử) thường là 5 * 4 = 20 byte.",
        "Con trỏ NULL/nullptr không trỏ tới vùng nhớ hợp lệ.",
        "Sau delete không được dereference con trỏ cũ."
      ]
    },
    {
      "title": "File",
      "items": [
        "write/read dùng cho tệp nhị phân.",
        "ios::end tính từ cuối tệp, ios::cur tính từ vị trí hiện tại.",
        "ofstream mặc định có thể ghi đè nội dung cũ nếu không mở append."
      ]
    },
    {
      "title": "OOP & ngoại lệ",
      "items": [
        "Class mặc định private; struct mặc định public.",
        "Hàm thuần ảo chuẩn: virtual void f() = 0;.",
        "throw phát sinh ngoại lệ, catch xử lý ngoại lệ."
      ]
    }
  ],
  "questions": [
    {
      "id": "cpp-q-1",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Phát biểu nào đúng về chú thích một dòng lệnh trong C++?",
      "options": [
        "Bắt đầu bằng /*",
        "Đặt trong dấu {}",
        "Bắt đầu bằng #",
        "Bắt đầu bằng //"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Bắt đầu bằng // (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 1 · C++ cơ bản"
    },
    {
      "id": "cpp-q-2",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Lỗi đầu tiên của chương trình sau xuất hiện ở dòng nào?\n#include <iostream>\nusing namespace std;\nint main() {\nint 1x = 5;\ncout << 1x;\nreturn 0;\n}",
      "options": [
        "cout << 1x;",
        "return 0;",
        "int 1x = 5;",
        "using namespace std;"
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: int 1x = 5; (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 2 · C++ cơ bản"
    },
    {
      "id": "cpp-q-3",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Dòng lệnh nào sau đây dùng để xuất chuỗi “Vu Thi Vui”?",
      "options": [
        "cin >> \"Vu Thi Vui\";",
        "cout << \"Vu Thi Vui\";",
        "print(\"Vu Thi Vui\");",
        "output << Vu Thi Vui;"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: cout << \"Vu Thi Vui\"; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 3 · C++ cơ bản"
    },
    {
      "id": "cpp-q-4",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Kí tự nào dùng để kết thúc một câu lệnh?",
      "options": [
        ":",
        ".",
        ",",
        ";"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: ; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 4 · C++ cơ bản"
    },
    {
      "id": "cpp-q-5",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Đâu là từ khóa của C++?",
      "options": [
        "int",
        "number",
        "value",
        "input"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: int (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 5 · C++ cơ bản"
    },
    {
      "id": "cpp-q-6",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Kết quả của đoạn chương trình sau là gì?\n#include <iostream>\nusing namespace std;\nint main() {\n\nint x = 10;\nint y = 3;\ncout << x / y;\nreturn 0;\n}",
      "options": [
        "3",
        "3.33",
        "10",
        "0"
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: 3 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 6 · C++ cơ bản"
    },
    {
      "id": "cpp-q-7",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Mục đích của bước biên dịch chương trình là gì?",
      "options": [
        "Chạy trực tiếp chương trình.",
        "Nhập dữ liệu cho chương trình.",
        "Chuyển mã nguồn thành mã máy.",
        "In kết quả ra màn hình."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Chuyển mã nguồn thành mã máy. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 7 · C++ cơ bản"
    },
    {
      "id": "cpp-q-8",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Kết quả của chương trình sau là gì?\n#include <iostream>\nusing namespace std;\nint main() {\nchar c = 'A';\ncout << c;\nreturn 0;\n}",
      "options": [
        "65",
        "'A'",
        "A",
        "Báo lỗi."
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: A (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 8 · C++ cơ bản"
    },
    {
      "id": "cpp-q-9",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Để xuất dữ liệu với 2 chữ số sau dấu phẩy trong C++, cần sử dụng thư viện nào?",
      "options": [
        "cmath",
        "string",
        "fstream",
        "iomanip"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: iomanip (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 9 · C++ cơ bản"
    },
    {
      "id": "cpp-q-10",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Đoạn mã sau thực hiện công việc gì?\n#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() {\ncout << setw(5) << 12;\nreturn 0;\n}",
      "options": [
        "In ra 512.",
        "Báo lỗi.",
        "In 12 năm lần.",
        "In số 12 trong vùng rộng 5 kí tự."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: In số 12 trong vùng rộng 5 kí tự. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 10 · C++ cơ bản"
    },
    {
      "id": "cpp-q-11",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Kết quả của chương trình sau là gì?\n#include <iostream>\nusing namespace std;\nint main() {\nchar ch = 66;\ncout << ch;\nreturn 0;\n}",
      "options": [
        "66",
        "B",
        "b",
        "Báo lỗi"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: B (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 11 · C++ cơ bản"
    },
    {
      "id": "cpp-q-12",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Kết quả hiển thị trên màn hình của đoạn chương trình sau là gì?\n#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() {\ncout << setfill('*') << setw(5) << 9;\nreturn 0;\n}",
      "options": [
        "99999",
        "****9",
        "9****",
        "*9*9*"
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: ****9 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 12 · C++ cơ bản"
    },
    {
      "id": "cpp-q-13",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Đoạn chương trình sau thực hiện công việc gì?\n#include <iostream>\nusing namespace std;\nint main() {\nint a = 7, b = 11, t;\nt = a;\na = b;\nb = t;\ncout << a << \"-\" << b;\nreturn 0;\n}",
      "options": [
        "Hoán đổi giá trị của hai biến a và b.",
        "Tính tổng hai biến.",
        "Sắp xếp tăng dần hai số.",
        "Nhập hai số từ bàn phím."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Hoán đổi giá trị của hai biến a và b. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 13 · C++ cơ bản"
    },
    {
      "id": "cpp-q-14",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Đoạn chương trình sau thực hiện công việc gì?",
      "options": [
        "Chỉ nhập mã sinh viên.",
        "Nhập và xuất thông tin sinh viên theo dạng cột có định dạng.",
        "Tính điểm trung bình của sinh viên.",
        "Kiểm tra mã sinh viên hợp lệ."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Nhập và xuất thông tin sinh viên theo dạng cột có định dạng. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 14 · C++ cơ bản"
    },
    {
      "id": "cpp-q-15",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Kết quả hiển thị của đoạn chương trình sau là gì nếu nhập:\nSV01\nNguyen Hai Anh\n8.456\nChương trình:",
      "options": [
        "SV01 - Nguyen Hai Anh - 8.456",
        "SV01 Nguyen Hai Anh 8",
        "SV01 - Nguyen Hai Anh - 8.5",
        "SV01 - Nguyen Hai Anh - 9"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: SV01 - Nguyen Hai Anh - 8.5 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 15 · C++ cơ bản"
    },
    {
      "id": "cpp-q-16",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Cho đoạn chương trình sau:\n\n#include <iostream>\nusing namespace std;\nint main() {\nstring maNV, hoTen;\nfloat luong;\ncin >> maNV;cin.ignore();\ngetline(cin, hoTen);\ncin >> luong;\ncout << maNV << \" \" << hoten << \" \" << luong;\nreturn 0;\n}\nChương trình báo lỗi dòng nào?",
      "options": [
        "Dòng cin >> maNV;",
        "Dòng float luong;",
        "Dòng int main()",
        "Dòng cout << maNV << \" \" << hoten << \" \" << luong;"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Dòng cout << maNV << \" \" << hoten << \" \" << luong; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 16 · C++ cơ bản"
    },
    {
      "id": "cpp-q-17",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Khai báo hằng số đúng là?",
      "options": [
        "const int a = 5;",
        "int const a;",
        "int a = const 5;",
        "constant int a = 5;"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: const int a = 5; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 17 · C++ cơ bản"
    },
    {
      "id": "cpp-q-18",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Dòng khai báo biến nào sau đây đúng?",
      "options": [
        "int a = 10;",
        "integer a = 10;",
        "var a = 10;",
        "number a = 10;"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: int a = 10; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 18 · C++ cơ bản"
    },
    {
      "id": "cpp-q-19",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Biểu thức ép kiểu int(5.9) cho kết quả là gì?",
      "options": [
        "6",
        "5.9",
        "0",
        "5"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 5 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 19 · C++ cơ bản"
    },
    {
      "id": "cpp-q-20",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Biểu thức nào sau đây là biểu thức logic?",
      "options": [
        "a + b",
        "a * b",
        "a / b",
        "a > b"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: a > b (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 20 · C++ cơ bản"
    },
    {
      "id": "cpp-q-21",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Trong C++, chuỗi kí tự (string literal) được đặt trong cặp dấu nào?",
      "options": [
        "' '",
        "\" \"",
        "{ }",
        "[ ]"
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: \" \" (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 21 · C++ cơ bản"
    },
    {
      "id": "cpp-q-22",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Kiểu dữ liệu nào phù hợp nhất để lưu điểm trung bình (có phần thập phân)?",
      "options": [
        "int",
        "float",
        "char",
        "bool"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: float (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 22 · C++ cơ bản"
    },
    {
      "id": "cpp-q-23",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Trong C++, giá trị logic của biểu thức sau là gì?\n(5 > 3) && (2 < 1)",
      "options": [
        "true",
        "Biểu thức bị lỗi.",
        "false",
        "Không xác định."
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: false (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 23 · C++ cơ bản"
    },
    {
      "id": "cpp-q-24",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Kết quả của chương trình là bao nhiêu?\nfloat a = 7.2;\ncout << a % 2;",
      "options": [
        "1",
        "1.2",
        "Chương trình báo lỗi.",
        "3"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Chương trình báo lỗi. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 24 · C++ cơ bản"
    },
    {
      "id": "cpp-q-25",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Đoạn mã dưới đây sẽ in ra giá trị nào?\nint x = 4;\nint y = x++;\ncout << y;",
      "options": [
        "4",
        "5",
        "6",
        "3"
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: 4 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 25 · C++ cơ bản"
    },
    {
      "id": "cpp-q-26",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Biểu thức nào dùng để kiểm tra biến x thuộc [10,20]?",
      "options": [
        "(x >= 10) && (x <= 20)",
        "(x > 10) || (x < 20)",
        "(x == 10) && (x == 20)",
        "(x <= 10) && (x >= 20)"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: (x >= 10) && (x <= 20) (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 26 · C++ cơ bản"
    },
    {
      "id": "cpp-q-27",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Giá trị của biểu thức (int)pow(3, 3) - 10 / 4 là bao nhiêu?",
      "options": [
        "25",
        "26",
        "24",
        "23"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 25 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 27 · C++ cơ bản"
    },
    {
      "id": "cpp-q-28",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Giá trị của đoạn chương trình là bao nhiêu?\nint x = 6;\nint y = --x + 2;\ncout<<y;",
      "options": [
        "8",
        "7",
        "6",
        "9"
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: 7 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 28 · C++ cơ bản"
    },
    {
      "id": "cpp-q-29",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Chương trình sau không biên dịch được. Lỗi nằm ở dòng nào?\n1. #include <iostream>\n2. using namespace std;\n3. int main() {\n4. int x = 5;\n5. x++;\n6. (x+1) = 10;\n7. cout << x;\n8. }",
      "options": [
        "Dòng 4",
        "Dòng 6",
        "Dòng 5",
        "Không sai dòng nào."
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: Dòng 6 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 29 · C++ cơ bản"
    },
    {
      "id": "cpp-q-30",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Đoạn chương trình sau đây sai ở dòng nào?\n1. #include <iostream>\n2. using namespace std;\n3. int main() {\n4. float x = 5.5;\n5. int y = x;\n6. cout << y;\n7. return 0;\n8. }",
      "options": [
        "Dòng 4",
        "Dòng 5",
        "Dòng 6",
        "Không có dòng sai."
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Không có dòng sai. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 30 · C++ cơ bản"
    },
    {
      "id": "cpp-q-31",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Đoạn chương trình sau thực hiện công việc gì?\n\nint a = 4, b = 9;\nint t = (a > b ? b : a);\ncout << t;",
      "options": [
        "In ra số lớn hơn trong 2 số a, b.",
        "In ra giá trị bất kỳ.",
        "Chương trình báo lỗi.",
        "In ra số nhỏ hơn trong 2 số a, b."
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: In ra số nhỏ hơn trong 2 số a, b. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 31 · C++ cơ bản"
    },
    {
      "id": "cpp-q-32",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Xét đoạn chương trình sau:\n#include <iostream>\nusing namespace std;\nint x = 1;\nint main() {\nint x = 2;\n{\nint x = 3;\n}\ncout << x;\nreturn 0;\n}\nKết quả in ra?",
      "options": [
        "2",
        "1",
        "3",
        "Chương trình báo lỗi vì khai báo x quá nhiều lần."
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: 2 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 32 · C++ cơ bản"
    },
    {
      "id": "cpp-q-33",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Cú pháp đúng của cấu trúc if...else là?",
      "options": [
        "if(dieu_kien)\n{\n// lệnh 1\n}\nelse\n{\n// lệnh 2\n}",
        "if(dieu_kien)\nelse\n{\n}",
        "if else(dieu_kien)\n{\n}",
        "if(dieu_kien);\nelse;"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: if(dieu_kien)\n{\n// lệnh 1\n}\nelse\n{\n// lệnh 2\n} (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 33 · C++ cơ bản"
    },
    {
      "id": "cpp-q-34",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Đâu là vòng lặp for đúng cú pháp?",
      "options": [
        "for(int i = 1; i <= 10; i++)\n{\ncout << i;\n}",
        "for(int i = 1, i <= 10, i++)\n{\n}",
        "for(i <= 10)\n{\n}",
        "for(int i = 1; i <= 10)\n{\n}"
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: for(int i = 1; i <= 10; i++)\n{\ncout << i;\n} (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 34 · C++ cơ bản"
    },
    {
      "id": "cpp-q-35",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Kiểu dữ liệu nào sau đây có thể dùng trong biểu thức của switch?",
      "options": [
        "Kiểu số nguyên (int, char, enum).",
        "float.",
        "double.",
        "string."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Kiểu số nguyên (int, char, enum). (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 35 · C++ cơ bản"
    },
    {
      "id": "cpp-q-36",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Trong cấu trúc:\ndo\n{\n\n// lệnh\n}\nwhile(dieu_kien);\nKhối lệnh được thực hiện tối thiểu bao nhiêu lần?",
      "options": [
        "1 lần.",
        "0 lần.",
        "2 lần.",
        "Không xác định."
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: 1 lần. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 36 · C++ cơ bản"
    },
    {
      "id": "cpp-q-37",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Khi gặp lệnh break trong vòng lặp, chương trình sẽ?",
      "options": [
        "Bắt đầu lại vòng lặp.",
        "Bỏ qua lần lặp hiện tại.",
        "Thoát ngay khỏi vòng lặp.",
        "Dừng toàn bộ chương trình."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Thoát ngay khỏi vòng lặp. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 37 · C++ cơ bản"
    },
    {
      "id": "cpp-q-38",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Ý nghĩa của vòng lặp while là gì?",
      "options": [
        "Lặp đúng một lần.",
        "Lặp không cần điều kiện.",
        "Lặp khi điều kiện còn đúng.",
        "Lặp theo số lần cố định."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Lặp khi điều kiện còn đúng. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 38 · C++ cơ bản"
    },
    {
      "id": "cpp-q-39",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Cho đoạn chương trình sau, hãy cho biết khi chương trình thực thi, kết quả in ra là gì?\nint sum = 0;\nfor (int i = 1; i <= 10; i++)\nsum += i;\ncout << sum;",
      "options": [
        "10",
        "0",
        "55",
        "12345678910"
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: 55 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 39 · C++ cơ bản"
    },
    {
      "id": "cpp-q-40",
      "topic": "cpp-basics",
      "level": "Cơ bản",
      "prompt": "Cho đoạn chương trình sau, nếu nhập diem = 8.3 thì chương trình sẽ in ra gì?\nfloat diem;\ncout << \"Nhap diem: \";\ncin >> diem;\nif (diem >= 8)\ncout << \"Gioi\";\nelse if (diem >= 5)\ncout << \"Trung binh\";\n\nelse\ncout << \"Yeu\";",
      "options": [
        "Trung binh",
        "Yeu",
        "Gioi",
        "Không in gì."
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: Gioi (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 40 · C++ cơ bản"
    },
    {
      "id": "cpp-q-41",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Hãy cho biết kết quả của đoạn chương trình sau là gì?",
      "options": [
        "3.33333.",
        "Khong hop le",
        "3",
        "13"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 3.33333. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 41 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-42",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Cho đoạn chương trình sau, hãy cho biết vòng lặp do …while sẽ kết thúc khi nào?",
      "options": [
        "Khi người dùng nhập n<0",
        "Khi người dùng nhập n>0",
        "Khi người dùng nhập n=0",
        "Vòng lặp vô hạn."
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: Khi người dùng nhập n>0 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 42 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-43",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Cho đoạn chương trình sau, nếu người dùng nhập lần lượt các giá trị: 0, -4, 7 thì kết quả\ncuối cùng in ra là gì?",
      "options": [
        "Ban da nhap: 0",
        "Ban da nhap: -4",
        "Vòng lặp vô hạn.",
        "Ban da nhap: 7"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Ban da nhap: 7 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 43 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-44",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Đoạn mã sau cho kết quả bao nhiêu?\n#include <iostream>\nusing namespace std;\nint main() {\nint count = 0;\nfor(int i = 0; i < 10; ) {\ni += 2;\ncount++;\n\nif(i == 6) break;\n}\ncout << count;\n}",
      "options": [
        "2",
        "4",
        "5",
        "3"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: 3 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 44 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-45",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình dưới đây thực hiện điều gì?\n#include <iostream>\nusing namespace std;\nint main() {\nint n = 1234, count = 0;\nwhile(n > 0) {\ncount++;\nn /= 10;\n}\ncout << count;\n}",
      "options": [
        "Tính tổng các chữ số.",
        "Đảo ngược số nguyên.",
        "Đếm số chữ số của một số nguyên.",
        "Kiểm tra số nguyên tố."
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: Đếm số chữ số của một số nguyên. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 45 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-46",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình sau lỗi ở dòng bao nhiêu?\n1. #include <iostream>\n2. using namespace std;\n3. int main() {\n4. int x = 1;\n5. switch(x) {\n6. case 1:\n7. int y = 5;\n8. case 2:\n9. cout << y;\n10. }\n11. }",
      "options": [
        "Dòng 9",
        "Dòng 7",
        "Chương trình không có lỗi.",
        "Dòng 8"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Dòng 8 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 46 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-47",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Chương trình sau in ra bao nhiêu kí tự #?\n\n#include <iostream>\nusing namespace std;\nint main() {\nfor(int i = 0; i < 3; i++) {\nfor(int j = 0; j < 4; j++) {\nif(j == 2) continue;\ncout << \"#\";\n}\n}\n}",
      "options": [
        "12",
        "9",
        "6",
        "8"
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: 9 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 47 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-48",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Ý nghĩa của đoạn chương trình sau là gì?\n#include <iostream>\nusing namespace std;\nint main() {\nint n = 13579;\nwhile(n > 0) {\nif((n % 10) % 2 == 0) {\ncout << \"YES\";\nreturn 0;\n}\nn /= 10;\n}\ncout << \"NO\";\n}",
      "options": [
        "Kiểm tra số toàn chữ số lẻ.",
        "Kiểm tra số có chứa ít nhất một chữ số chẵn.",
        "Đếm số chữ số lẻ.",
        "Kiểm tra số nguyên tố."
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: Kiểm tra số có chứa ít nhất một chữ số chẵn. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 48 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-49",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Phát biểu nào đúng về cách lưu trữ phần tử mảng?",
      "options": [
        "Các phần tử được lưu ngẫu nhiên.",
        "Mỗi phần tử lưu ở một file riêng.",
        "Các phần tử được lưu liên tiếp trong bộ nhớ.",
        "Mỗi phần tử có kiểu dữ liệu khác nhau."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Các phần tử được lưu liên tiếp trong bộ nhớ. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 49 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-50",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Cho khai báo:\nint a[] = {1,2,3,4};\nSố lượng phần tử của mảng được xác định như thế nào?",
      "options": [
        "Ngẫu nhiên bởi trình biên dịch.",
        "Bằng 0.",
        "Dựa vào số lượng phần tử trong cặp dấu ngoặc nhọn khởi tạo.",
        "Phải nhập từ bàn phím."
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: Dựa vào số lượng phần tử trong cặp dấu ngoặc nhọn khởi tạo. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 50 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-51",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Mảng hai chiều thường được sử dụng để biểu diễn?",
      "options": [
        "Một kí tự đơn.",
        "Một giá trị số nguyên.",
        "Một hàm toán học.",
        "Dữ liệu dạng bảng gồm hàng và cột."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Dữ liệu dạng bảng gồm hàng và cột. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 51 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-52",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Trong khai báo:\nint a[2][5];\nMảng a có số hàng là bao nhiêu?",
      "options": [
        "2",
        "5",
        "7",
        "10"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 2 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 52 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-53",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Hàm getline(cin, s) khác cin >> s ở điểm nào?",
      "options": [
        "getline() chỉ đọc một kí tự.",
        "cin >> s đọc được cả dòng.",
        "Hai cách hoàn toàn giống nhau.",
        "getline() đọc được cả khoảng trắng."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: getline() đọc được cả khoảng trắng. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 53 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-54",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Phát biểu nào đúng về kí tự kết thúc xâu trong C-string?",
      "options": [
        "Là kí tự '\\0'",
        "Là kí tự '0'",
        "Là kí tự xuống dòng.",
        "Không có kí tự kết thúc."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Là kí tự '\\0' (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 54 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-55",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Hãy xem đoạn code bên dưới và cho biết kết quả in ra là gì?\nint a[3] = {2,4,6};\nint s = 0;\nfor(int i = 0; i < 3; i++)\ns += a[i];\ncout << s;",
      "options": [
        "12",
        "8",
        "6",
        "0"
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: 12 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 55 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-56",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình trả về kết quả bao nhiêu (giả định kiểu int chiếm 4 byte trong bộ\nnhớ)?\n\nint a[5] = {1,2,3,4,5};\ncout << sizeof(a);",
      "options": [
        "5",
        "4",
        "20",
        "25"
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: 20 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 56 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-57",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình sau thực hiện công việc gì?\nint a[5] = {5,4,3,2,1};\nint t = a[0];\nfor(int i = 1; i < 5; i++)\nif(a[i] < t)\nt = a[i];\ncout << t;",
      "options": [
        "In ra phần tử lớn nhất của mảng.",
        "In dãy số 54321",
        "Chương trình báo lỗi.",
        "In ra phần tử nhỏ nhất của mảng."
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: In ra phần tử nhỏ nhất của mảng. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 57 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-58",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Kết quả in ra của đoạn chương trình sau là gì?\nint a[2][2] = {{1,2},{3,4}};\nint s=0;\nfor(int i = 0; i < 2; i++)\nfor(int j = 0; j < 2; j++)\n{\nif(a[i][j]%2 == 0)\ns+= a[i][j];\n}\ncout << s;",
      "options": [
        "10",
        "6",
        "4",
        "1234"
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: 6 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 58 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-59",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Cho đoạn code bên dưới, khi biên dịch chương trình sẽ cho kết quả là bao nhiêu?\nint a[3] = {1,2,3};\nfor(int i = 0; i < 3; i++)\na[i] = a[i] + i;\n\ncout << a[2];",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: 5 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 59 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-60",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Kết quả in ra của đoạn chương trình sau là gì?\nint a[2][2] = {{1,2},{3,4}};\nint t = a[0][0];\nfor(int i = 0; i < 2; i++)\nfor(int j = 0 ; j < 2; j++)\n{\nif(t > a[i][j])\nt= a[i][j];\n}\ncout << t;",
      "options": [
        "4",
        "10",
        "1234",
        "1"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: 1 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 60 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-61",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình sau thực hiện công việc gì?",
      "options": [
        "Sắp xếp các phần tử trên dòng thứ 2 của mảng theo thứ tự giảm dần.",
        "Sắp xếp các phần tử trên dòng thứ 2 của mảng theo thứ tự tăng dần.",
        "Sắp xếp các phần tử trên cột thứ 2 của mảng theo thứ tự tăng dần.",
        "Sắp xếp toàn bộ các dòng của mảng theo thứ tự tăng dần."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Sắp xếp các phần tử trên dòng thứ 2 của mảng theo thứ tự tăng dần. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 61 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-62",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình C++ sau bị lỗi biên dịch. Dòng nào là nguyên nhân chính gây ra lỗi?\n1. #include <iostream>\n2. using namespace std;\n3. int main() {\n4. int a[2][3] = {{1,2,3},{4,5,6}};\n5. for(int i = 0; i <= 2; i++);\n6. {\n7. for(int j = 0; j < 3; j++) {\n8. cout << a[i][j] << \" \";\n9. }\n10. cout << endl;\n11. }\n12. return 0;\n13. }",
      "options": [
        "Dòng 8",
        "Dòng 10",
        "Dòng 4",
        "Dòng 5"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Dòng 5 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 62 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-63",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Hãy cho biết đoạn chương trình sau bị lỗi ở dòng nào?\nchar s[5] = \"Hello\";\ncout << s;",
      "options": [
        "Dòng cout << s;",
        "Không có lỗi.",
        "Thiếu thư viện.",
        "Dòng char s[5] = \"Hello\";"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Dòng char s[5] = \"Hello\"; (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 63 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-64",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Kết quả sau khi chạy đoạn chương trình sau là?",
      "options": [
        "Tran Thu Phuong",
        "Tran Thi Thu Phuong",
        "TraN Thi Thu PHUonG",
        "tran thi thu phuong"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Tran Thi Thu Phuong (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 64 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-65",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Trong C++, phát biểu nào đúng về con trỏ NULL hoặc nullptr?",
      "options": [
        "Là con trỏ luôn trỏ đến biến đầu tiên.",
        "Là con trỏ chỉ dùng trong mảng.",
        "Là con trỏ không trỏ đến vùng nhớ hợp lệ nào.",
        "Là con trỏ bắt buộc phải cấp phát bằng new."
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: Là con trỏ không trỏ đến vùng nhớ hợp lệ nào. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 65 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-66",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Trong lập trình hướng đối tượng C++, con trỏ thường được sử dụng chủ yếu để làm gì?",
      "options": [
        "Thực thi trực tiếp hàm main() của chương trình.",
        "Thay đổi cấu trúc và định nghĩa của một lớp đã khai báo.",
        "Tự động thực hiện cơ chế kế thừa giữa các lớp.",
        "Quản lý và truy cập các đối tượng được cấp phát động trên heap."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Quản lý và truy cập các đối tượng được cấp phát động trên heap. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 66 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-67",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Khi nào nên sử dụng con trỏ để truyền đối tượng vào hàm trong C++?",
      "options": [
        "Khi muốn thay đổi trực tiếp giá trị của đối tượng gốc trong hàm.",
        "Khi chỉ cần sao chép toàn bộ đối tượng vào hàm.",
        "Khi muốn ép đối tượng trở thành hằng số trong hàm.",
        "Khi không cần quan tâm đến địa chỉ của đối tượng."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Khi muốn thay đổi trực tiếp giá trị của đối tượng gốc trong hàm. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 67 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-68",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Trong C++, ký hiệu nào được sử dụng để lấy địa chỉ của một biến trong bộ nhớ?",
      "options": [
        "&",
        "*",
        "#",
        "%"
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: & (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 68 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-69",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Khai báo nào sau đây là đúng để tạo một con trỏ kiểu float?",
      "options": [
        "float *p;",
        "float p*;",
        "*float p;",
        "pointer float p;"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: float *p; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 69 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-70",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Cho đoạn chương trình sau:\nint x = 8;\nint *p = &x;\ncout << p;\nKhi thực thi lệnh cout << p;, kết quả in ra là gì?",
      "options": [
        "Địa chỉ của biến x.",
        "Giá trị 8",
        "Giá trị không xác định (rác bộ nhớ).",
        "Lỗi cú pháp."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Địa chỉ của biến x. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 70 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-71",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Cho đoạn chương trình sau:\nint a = 5;\nint *p;\n\np = a;\ncout << *p;\nDòng lệnh nào gây lỗi?",
      "options": [
        "int *p;",
        "p = a;",
        "cout << *p;",
        "Không có lỗi."
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: p = a; (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 71 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-72",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Kết quả được in ra màn hình là gì?\nint* p = new int(25);\ndelete p;\ncout << *p;",
      "options": [
        "25",
        "Hành vi không xác định (Undefined behavior / Có thể gây lỗi runtime hoặc in ra giá trị rác).",
        "0",
        "Lỗi biên dịch."
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: Hành vi không xác định (Undefined behavior / Có thể gây lỗi runtime hoặc in ra giá trị rác). (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 72 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-73",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Ý nghĩa của đoạn chương trình sau là gì?\nint x = 10;\nint *p = &x;\n*p = *p + 2;",
      "options": [
        "Tăng địa chỉ của biến x lên 2.",
        "Khởi tạo một con trỏ mới.",
        "Tăng giá trị của biến x lên 2.",
        "Xóa biến x khỏi bộ nhớ."
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: Tăng giá trị của biến x lên 2. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 73 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-74",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Kết quả được in ra là gì?\nint a = 5, b = 10;\nint* p = &a;\n*p = *p + 5;\np = &b;\n*p = *p + 2;\ncout << a << \" \" << b;",
      "options": [
        "5 12",
        "10 10",
        "12 12",
        "10 12"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: 10 12 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 74 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-75",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Kết quả được in ra màn hình là gì?\nint arr[] = {10, 20, 30};\nint* p = arr;\ncout << *(p++);\ncout << *p;",
      "options": [
        "2020",
        "1010",
        "1020",
        "3030"
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: 1020 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 75 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-76",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Kết quả được in ra màn hình là gì?\n#include <iostream>\nusing namespace std;\nint main() {\nchar str[] = \"Cat\";\nchar *p = str;\n*p = 'B';\ncout << str;\n}",
      "options": [
        "Cat",
        "B",
        "Lỗi biên dịch.",
        "Bat"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Bat (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 76 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-77",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Kết quả được in ra là gì?\nint* p = new int;\n*p = 99;\ndelete p;\np = NULL;\ncout << (p == NULL);",
      "options": [
        "1",
        "0",
        "99",
        "Lỗi runtime."
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: 1 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 77 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-78",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Kết quả được in ra là gì?",
      "options": [
        "0 1 2 3 4",
        "1 1 1 1 1",
        "1 2 3 4 5",
        "Lỗi chương trình."
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: 1 2 3 4 5 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 78 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-79",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Xét đoạn chương trình sau:\n#include <cstring>\nint main() {\nchar *s1;\nchar s2[] = \"Hello\";\nstrcpy(s1, s2);\n}\nNguyên nhân nào khiến chương trình có thể gây lỗi khi chạy (runtime error/undefined behavior)?",
      "options": [
        "Hàm strcpy không thể sử dụng với chuỗi kí tự trong C++.",
        "Mảng s2 khai báo sai cú pháp.",
        "Thiếu thư viện iostream.",
        "Con trỏ s1 chưa được cấp phát bộ nhớ hợp lệ trước khi sử dụng strcpy."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Con trỏ s1 chưa được cấp phát bộ nhớ hợp lệ trước khi sử dụng strcpy. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 79 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-80",
      "topic": "cpp-control-arrays-pointers",
      "level": "Vận dụng",
      "prompt": "Ý nghĩa của đoạn chương trình sau là gì?\nint a[2][3] = {{1,2,3},{4,5,6}};\nint *p = &a[0][0];\nfor(int i = 0; i < 6; i++)\ncout << *(p + i) << \" \";",
      "options": [
        "Duyệt theo cột của mảng.",
        "Chỉ duyệt hàng đầu tiên.",
        "Lỗi chương trình.",
        "Duyệt toàn bộ mảng 2 chiều như một mảng 1 chiều liên tiếp trong bộ nhớ."
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Duyệt toàn bộ mảng 2 chiều như một mảng 1 chiều liên tiếp trong bộ nhớ. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 80 · Điều khiển, mảng & con trỏ"
    },
    {
      "id": "cpp-q-81",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Lời gọi hàm nào SAI với hàm void test (int a, int b = 10, int c = 20);?",
      "options": [
        "test(5, , 30);",
        "test(5);",
        "test(5, 15);",
        "test(1, 2, 3);"
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: test(5, , 30); (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 81 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-82",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Với mảng hai chiều int arr[5][10], cách khai báo tham số hàm nào sau đây là đúng?",
      "options": [
        "void nhap(int a[5][]);",
        "void nhap(int **a);",
        "void nhap(int a[5]);",
        "void nhap(int a[][10]);"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: void nhap(int a[][10]); (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 82 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-83",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Phát biểu nào sau đây là đúng?\nvoid hienThi (string s = \"Khoa CNTT\", int n)\n{\nfor(int i=0; i<n; i++)\ncout << s;\n}",
      "options": [
        "Hàm chạy bình thường.",
        "Hàm lỗi vì tham số mặc định s phải đứng sau tham số không mặc định n.",
        "Hàm in xâu kí tự \"Khoa CNTT\" n lần.",
        "n tự động nhận giá trị mặc định là 0."
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: Hàm lỗi vì tham số mặc định s phải đứng sau tham số không mặc định n. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 83 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-84",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Lợi ích lớn nhất của việc sử dụng hàm trong chương trình là gì?",
      "options": [
        "Làm chương trình chạy nhanh hơn trong mọi trường hợp.",
        "Giảm hoàn toàn lỗi cú pháp.",
        "Không cần dùng biến trong chương trình.",
        "Giúp tái sử dụng mã lệnh và chia nhỏ bài toán."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Giúp tái sử dụng mã lệnh và chia nhỏ bài toán. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 84 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-85",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Vị trí hợp lệ của khai báo hàm trong chương trình là?",
      "options": [
        "Chỉ được đặt trong main()",
        "Chỉ đặt sau main()",
        "Trước main() hoặc trong file header.",
        "Chỉ đặt trong vòng lặp."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Trước main() hoặc trong file header. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 85 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-86",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Đặc điểm của hàm sau là?\nint f(int x){\nreturn f(x-1);\n}",
      "options": [
        "Chạy bình thường.",
        "Không hợp lệ.",
        "Đệ quy vô hạn.",
        "Trả về 0"
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: Đệ quy vô hạn. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 86 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-87",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Phát biểu nào sau đây là đúng về đoạn chương trình sau?\nint getArea(int w, int h) {\nfloat s = w * h;\nreturn s;\n}\nint main() {\ncout << getArea(5, 4.1);\nreturn 0;\n}",
      "options": [
        "Đối số 4.1 (kiểu double) khi truyền vào tham số h (kiểu int) sẽ bị ép kiểu ngầm định cắt bỏ phần\nthập phân thành số nguyên 4, kết quả in ra màn hình là 20.",
        "Chương trình bị lỗi biên dịch vì hàm yêu cầu tham số kiểu int nhưng giá trị truyền vào lại là 4.1.",
        "Kết quả in ra màn hình là 20.5 vì biến s trong hàm được khai báo là kiểu float.",
        "Chương trình bị lỗi runtime do kiểu dữ liệu trả về của hàm không đồng nhất với kiểu của biến s."
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: Đối số 4.1 (kiểu double) khi truyền vào tham số h (kiểu int) sẽ bị ép kiểu ngầm định cắt bỏ phần\nthập phân thành số nguyên 4, kết quả in ra màn hình là 20. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 87 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-88",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Kết quả của đoạn mã sau là gì?\n#include <iostream>\n#include <cstring>\nusing namespace std;\nbool compare(char a, char b) {\nreturn a>b;\n}\nbool compare(char s1[], char s2[]) {\nreturn strcmp(s1, s2) > 0;\n}\nint main() {\ncout << compare(\"Ninh Binh\",\"Ha Noi\");\nreturn 0;\n}",
      "options": [
        "1",
        "0",
        "-1",
        "Chương trình báo lỗi biên dịch do trùng tên hàm."
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: 1 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 88 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-89",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Đoạn mã sau in ra kết quả gì?\nvoid test (int x, int &y, int *z) {\nx++;\ny++;\n(*z)++;\n}\nint main() {\nint a = 1, b = 1, c = 1;\ntest(a, b, &c);\ncout << a << b << c;\nreturn 0;\n}",
      "options": [
        "222",
        "111",
        "121",
        "122"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 122 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 89 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-90",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Hàm sau thực hiện công việc gì?\nvoid print(int n) {\nif (n > 0) {\nprint(--n);\ncout << n << \" \";\n}\n}",
      "options": [
        "In các số từ 1 đến n theo thứ tự tăng dần.",
        "In các số từ n đến 0 theo thứ tự giảm dần.",
        "In các số từ 0 đến n theo thứ tự tăng dần.",
        "In các số từ 0 đến n-1 theo thứ tự tăng dần."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: In các số từ 0 đến n-1 theo thứ tự tăng dần. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 90 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-91",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình sau in kết quả bao nhiêu?",
      "options": [
        "1 2 3 100 4 5",
        "100 1 2 3 4 5",
        "1 2 100 3 4 5",
        "1 100 2 3 4 5"
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: 1 2 100 3 4 5 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 91 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-92",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Cho đoạn chương trình sau\n\nChương trình trên sai ở dòng nào?",
      "options": [
        "Dòng 6.",
        "Dòng 20.",
        "Dòng 11.",
        "Dòng 3."
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: Dòng 20. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 92 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-93",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Kết quả thực hiện đoạn chương trình sau là bao nhiêu?",
      "options": [
        "5",
        "3",
        "-1",
        "2"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 2 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 93 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-94",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình sau dùng để?\nvoid sumRows(int a[2][2]) {\nfor (int i = 0; i < 2; i++) {\nint s = 0;\nfor (int j = 0; j < 2; j++) {\ns += a[i][j];\n}\ncout << s << \" \";\n}\n}",
      "options": [
        "Tính và in tổng từng dòng của mảng.",
        "Tính và in tổng từng cột của mảng.",
        "Tính và in tổng các phần tử của mảng.",
        "Đếm số phần tử trên từng dòng."
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: Tính và in tổng từng dòng của mảng. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 94 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-95",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Cho hàm sau:\nbool isTxtFile(string filename) {\nif (filename.length() < 4)\nreturn false;\n\nreturn filename.substr(filename.length() - 4) == \".txt\";\n}\nHàm trên có lỗi gì?",
      "options": [
        "Không có lỗi.",
        "Hàm substr() không dùng được với kiểu string.",
        "length() trả về kiểu char nên bị sai.",
        "Không thể so sánh chuỗi bằng =="
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: Không có lỗi. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 95 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-96",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Kết quả của chương trình là gì?\n#include <iostream>\nusing namespace std;\nstring getFirstName(string s){\nreturn s.substr(0,s.find(' '));\n}\nint main(){\nstring s = \"Dinh Thi Thu Trang\";\ncout << getFirstName(s);\nreturn 0;\n}",
      "options": [
        "Thi",
        "Dinh",
        "Thu Trang",
        "Dinh Thi"
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: Dinh (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 96 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-97",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Cho cấu trúc\nstruct Diem {\nint x, y;\n};\nKhai báo đúng mảng gồm 5 phần tử kiểu Diem là?",
      "options": [
        "struct p Diem[5];",
        "p Diem[5];",
        "Diem[5] p;",
        "Diem p[5];"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Diem p[5]; (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 97 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-98",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Phát biểu nào sau đây là đúng về struct, union và enum?",
      "options": [
        "Kích thước của union luôn bằng tổng kích thước của tất cả các thành viên.",
        "Các thành viên của enum được lưu trữ ở các vùng nhớ riêng biệt giống như các thành viên của\nstruct.",
        "Trong union, tất cả các thành viên dùng chung một vùng nhớ, nên tại một thời điểm chỉ có thể lưu\ntrữ hợp lệ một giá trị thành viên.",
        "Trong struct, tất cả các thành viên đều dùng chung một vùng nhớ giống như union."
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: Trong union, tất cả các thành viên dùng chung một vùng nhớ, nên tại một thời điểm chỉ có thể lưu\ntrữ hợp lệ một giá trị thành viên. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 98 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-99",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Đặc điểm đúng của union là gì?",
      "options": [
        "Các thành viên dùng chung một vùng nhớ.",
        "Mỗi thành viên có vùng nhớ riêng.",
        "Không thể chứa kiểu số nguyên.",
        "Không thể khai báo biến."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Các thành viên dùng chung một vùng nhớ. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 99 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-100",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Cho khai báo union\nunion DuLieu{\nint i;\nfloat f;\n};\nKích thước của union DuLieu phụ thuộc vào yếu tố nào?",
      "options": [
        "Tổng kích thước các thành viên.",
        "Thành viên đầu tiên.",
        "Thành viên cuối cùng.",
        "Thành viên có kích thước lớn nhất."
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Thành viên có kích thước lớn nhất. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 100 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-101",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Xét khai báo enum sau:\nenum Level {VERY_EASY , EASY , MEDIUM, HARD, VERY_HARD};\nGiá trị của MEDIUM là bao nhiêu?",
      "options": [
        "1",
        "4",
        "2",
        "3"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: 2 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 101 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-102",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "struct trong C++ là gì?",
      "options": [
        "Một kiểu dữ liệu chỉ lưu số nguyên.",
        "Một hàm đặc biệt trong C++.",
        "Một cấu trúc điều khiển chương trình.",
        "Một kiểu dữ liệu do người dùng định nghĩa, dùng để nhóm nhiều biến có thể khác kiểu dữ liệu\nthành một thực thể."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Một kiểu dữ liệu do người dùng định nghĩa, dùng để nhóm nhiều biến có thể khác kiểu dữ liệu\nthành một thực thể. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 102 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-103",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Kết quả đoạn chương trình sau là bao nhiêu?\n#include <iostream>\nusing namespace std;\nstruct Sach {\nstring tieuDe;\nint gia;\n\n};\nint main()\n{\nSach b = {\"C++\", 50};\nSach *p = &b;\ncout << p->tieuDe;\n}",
      "options": [
        "C++",
        "50",
        "tieuDe",
        "Lỗi"
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: C++ (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 103 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-104",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình sai dòng lệnh thứ bao nhiêu?",
      "options": [
        "Dòng 16",
        "Dòng 10, 11, 12",
        "Dòng 9",
        "Không báo lỗi."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Không báo lỗi. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 104 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-105",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Xét đoạn chương trình sau:\n\nĐể biết sinh viên đó thuộc phường nào ta viết lệnh?",
      "options": [
        "cout << sv.phuong_Xa;",
        "cout << SinhVien.diaChi.phuong_Xa;",
        "cout << diaChi.phuong_Xa;",
        "cout << sv.diaChi.phuong_Xa;"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: cout << sv.diaChi.phuong_Xa; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 105 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-106",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Kết quả đoạn chương trình sau in ra là gì?\n#include <iostream>\nusing namespace std;\nunion Log {\nfloat temperature;\nint status;\n};\nint main() {\nLog log;\nlog.temperature = 36.5f;\nlog.status = 1;\ncout << log.temperature;\n}",
      "options": [
        "36.5",
        "1",
        "Lỗi biên dịch.",
        "Giá trị không xác định."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Giá trị không xác định. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 106 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-107",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Chương trình sau thực hiện công việc gì?\n#include <iostream>\nusing namespace std;\nstruct SoNguyen {\nint x;\n};\nint main() {\nSoNguyen a[4] = {{1},{2},{3},{4}};\n\nfor (int i = 3; i >= 0; i--)\ncout << a[i].x << \" \";\n}",
      "options": [
        "In các phần tử của mảng theo thứ tự ban đầu.",
        "In các phần tử của mảng theo thứ tự ngược lại.",
        "Tính tổng các phần tử của mảng.",
        "Tìm phần tử lớn nhất trong mảng."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: In các phần tử của mảng theo thứ tự ngược lại. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 107 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-108",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Đoạn chương trình trên thực hiện chức năng gì?",
      "options": [
        "Khởi tạo điểm bằng 1 cho tất cả các sinh viên có điểm nhỏ hơn 8.",
        "Xóa điểm của sinh viên.",
        "Giữ nguyên điểm tất cả sinh viên.",
        "Tăng điểm thêm 1 cho các sinh viên có điểm dưới 8."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Tăng điểm thêm 1 cho các sinh viên có điểm dưới 8. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 108 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-109",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Cho đoạn chương trình sau:\n\nKết quả chương trình trên in ra bao nhiêu?",
      "options": [
        "7.4",
        "2",
        "7.5",
        "7"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: 7.5 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 109 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-110",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Kết quả thực hiện đoạn chương trình là bao nhiêu?\n\nKết quả là?",
      "options": [
        "2",
        "1",
        "3",
        "0"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 2 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 110 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-111",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Cho đoạn chương trình\n\nChương trình in ra kết quả gì?",
      "options": [
        "Struct Cay",
        "Bien Mang",
        "Cay",
        "Struct"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Cay (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 111 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-112",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Cho đoạn chương trình:\n\nĐoạn chương trình sau bị lỗi ở dòng nào?",
      "options": [
        "Dòng 4, 5, 6",
        "Không sai dòng nào.",
        "Dòng 11",
        "Dòng 15, 16, 17"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Dòng 15, 16, 17 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 112 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-113",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Trong tệp nhị phân, hàm nào được dùng để ghi một khối dữ liệu từ bộ nhớ vào tệp?",
      "options": [
        "write()",
        "print()",
        "save()",
        "read()"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: write() (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 113 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-114",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Sự khác biệt cơ bản nhất giữa tệp văn bản và tệp nhị phân là gì?",
      "options": [
        "Tệp văn bản chỉ lưu được số.",
        "Tệp văn bản lưu kí tự (ASCII/ Unicode), tệp nhị phân lưu dữ liệu dưới dạng chuỗi byte nguyên\nbản.",
        "Tệp văn bản luôn có kích thước lớn hơn.",
        "Tệp văn bản không cần đóng tệp (close())."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Tệp văn bản lưu kí tự (ASCII/ Unicode), tệp nhị phân lưu dữ liệu dưới dạng chuỗi byte nguyên\nbản. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 114 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-115",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Mốc dịch chuyển ios::end trong hàm seekg() hoặc seekp() có ý nghĩa là gì?",
      "options": [
        "Tính từ vị trí đầu tệp.",
        "Tính từ vị trí hiện tại của con trỏ.",
        "Không di chuyển con trỏ.",
        "Tính từ vị trí cuối tệp."
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Tính từ vị trí cuối tệp. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 115 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-116",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Lệnh f.seekg(10, ios::cur); thực hiện công việc gì?",
      "options": [
        "Di chuyển con trỏ đến byte thứ 10 tính từ đầu tệp.",
        "Di chuyển con trỏ lùi 10 byte từ cuối tệp.",
        "Di chuyển con trỏ ghi của tệp.",
        "Di chuyển con trỏ đọc tiến 10 byte từ vị trí hiện tại."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Di chuyển con trỏ đọc tiến 10 byte từ vị trí hiện tại. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 116 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-117",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Khi mở tệp bằng ofstream mà không chỉ định chế độ, nếu tệp đã tồn tại thì tệp sẽ được\nxử lý như thế nào?",
      "options": [
        "Báo lỗi.",
        "Xóa toàn bộ nội dung cũ và ghi mới.",
        "Ghi nối tiếp vào cuối tệp.",
        "Chỉ cho phép đọc."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Xóa toàn bộ nội dung cũ và ghi mới. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 117 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-118",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Để mở tệp tin songuyen.txt nằm trong thư mục baitap để đọc dữ liệu, lệnh nào sau đây\nlà đúng?",
      "options": [
        "fstream myFile(\"baitap/songuyen.txt\", ios::out);",
        "fstream myFile(\"baitap\\songuyen.txt\", ios::out);",
        "fstream myFile(\"baitap\\\\songuyen.txt\", ios::in);",
        "fstream myFile(\"baitap\\\\songuyen.txt\", ios::out);"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: fstream myFile(\"baitap\\\\songuyen.txt\", ios::in); (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 118 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-119",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Xét đoạn chương trình sau (giả sử tệp vidu.txt có đủ kí tự):\nifstream myFile(\"vidu.txt\", ios::in);\nif (myFile) {\nmyFile.seekg(sizeof(char)*5, ios::beg);\nmyFile.seekg(sizeof(char)*5, ios::cur);\ncout<<myFile.tellg();\n}\nChương trình sẽ in ra màn hình kết quả nào?",
      "options": [
        "5",
        "0",
        "80",
        "10"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: 10 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 119 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-120",
      "topic": "cpp-functions-struct-files",
      "level": "Vận dụng",
      "prompt": "Đoạn mã sau đây thực hiện công việc gì?\nifstream file(\"test.txt\");\nfile.seekg(0, ios::end);\n\nint size = file.tellg();\nfile.seekg(0, ios::beg);\ncout << \"File size: \" << size << \" bytes\";",
      "options": [
        "In kích thước tệp tính bằng byte.",
        "In vị trí con trỏ hiện tại là 0.",
        "Lỗi biên dịch do tellg không dùng được với ifstream.",
        "In số dòng của tệp."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: In kích thước tệp tính bằng byte. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 120 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-121",
      "topic": "cpp-functions-struct-files",
      "level": "Khó",
      "prompt": "Cho nội dung tệp songuyen.txt:\n2 5 8 1 4\nSau khi thực hiện chương trình, dòng đầu tiên trong ketqua.txt là?\nifstream f(\"songuyen.txt\");\nint x, tong = 0;\nwhile(f >> x)\ntong += x;\nofstream g(\"ketqua.txt\");\ng << tong;",
      "options": [
        "28514",
        "8",
        "2 8 4",
        "20"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 20 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 121 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-122",
      "topic": "cpp-functions-struct-files",
      "level": "Khó",
      "prompt": "Xét đoạn mã sau:\nwhile (f >> x)\n{\ntong += x;\nif (x > maxx)\nmaxx = x;\n}\nĐiều kiện biểu thức (f >> x) trả về trạng thái tương đương false khi nào?",
      "options": [
        "Đã đọc hết dữ liệu tệp (EOF) hoặc gặp dữ liệu lỗi không thể chuyển đổi sang kiểu dữ liệu của x.",
        "Gặp số âm.",
        "Gặp số chẵn.",
        "Giá trị của x bằng 0."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Đã đọc hết dữ liệu tệp (EOF) hoặc gặp dữ liệu lỗi không thể chuyển đổi sang kiểu dữ liệu của x. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 122 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-123",
      "topic": "cpp-functions-struct-files",
      "level": "Khó",
      "prompt": "Cho tệp input.txt có nội dung:\nVan 20\nHuyen 21\nVui 22\nĐoạn mã sau đây thực hiện công việc gì?\n\nifstream file(\"input.txt\");\nstring name;\nint age;\nwhile (file >> name) {\nfile >> age;\ncout << name << \" \";\n}",
      "options": [
        "In ra màn hình toàn bộ nội dung tệp bao gồm cả tên và tuổi của từng người.",
        "In tuổi của từng người.",
        "In ra tên của từng người phân tách bằng khoảng trắng.",
        "Gây ra lỗi lặp vô hạn do toán tử >> không thể tự động xuống dòng dữ liệu."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: In ra tên của từng người phân tách bằng khoảng trắng. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 123 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-124",
      "topic": "cpp-functions-struct-files",
      "level": "Khó",
      "prompt": "Cho hàm ghi file sau:\nvoid ghiFile(char tenFile[], NhanVien ds[], int n) {\nofstream f(tenFile, ios::binary);\nif (!f) {\ncout << \"Khong mo duoc file!\\n\";\nreturn;\n}\nf.write((char*)&n, sizeof(int));\nf.write((char*)ds, n * sizeof(NhanVien));\nf.close();\n}\nDòng lệnh f.write((char*)ds, n * sizeof(NhanVien)); có ý nghĩa gì?",
      "options": [
        "Ghi từng nhân viên bằng cách sử dụng vòng lặp ngầm định.",
        "Chỉ ghi thông tin của nhân viên đầu tiên.",
        "Chỉ ghi địa chỉ vùng nhớ của mảng.",
        "Ghi trực tiếp toàn bộ mảng vùng nhớ chứa n nhân viên xuống tệp nhị phân một cách nhanh chóng."
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Ghi trực tiếp toàn bộ mảng vùng nhớ chứa n nhân viên xuống tệp nhị phân một cách nhanh chóng. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 124 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-125",
      "topic": "cpp-functions-struct-files",
      "level": "Khó",
      "prompt": "Cho đoạn chương trình\nvoid tachPhongBan(NhanVien ds[], int n) {\nfor (int i = 0; i < n; i++) {\nchar tenFile[50];\nstrcpy(tenFile, ds[i].phongBan);\nstrcat(tenFile, \".dat\");\n\nofstream f(tenFile, ios::binary | ios::app);\nf.write((char*)&ds[i], sizeof(NhanVien));\nf.close();\n}\n}\nNếu có 3 nhân viên thuộc 3 phòng ban khác nhau, số file được tạo là?",
      "options": [
        "1 file.",
        "0 file.",
        "2 file.",
        "3 file khác nhau."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 3 file khác nhau. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 125 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-126",
      "topic": "cpp-functions-struct-files",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\nfloat maxLuong = tinhLuong(ds[0]);\nfor (int i = 1; i < n; i++) {\nif (tinhLuong(ds[i]) > maxLuong) {\nmaxLuong = tinhLuong(ds[i]);\n}\n}\nofstream f(\"LuongMax.dat\", ios::binary);\n// VỊ TRÍ X\nfor (int i = 0; i < n; i++) {\nif (tinhLuong(ds[i]) == maxLuong) {\nf.write((char*)&ds[i], sizeof(NhanVien));\n}\n}\nf.close();\nĐể tránh lỗi nghiêm trọng khi ghi file hoặc lỗi crash bộ nhớ trong trường hợp không mở được file (v í\ndụ ổ đĩa đầy hoặc không có quyền ghi), ta cần chèn đoạn mã kiểm tra if (!f) { ... } vào vị trí nào tốt\nnhất?",
      "options": [
        "Ngay sau dòng lệnh tạo đối tượng: ofstream f(\"LuongMax.dat\", ios::binary);",
        "Cho vào bên trong vòng lặp for kiểm tra lương.",
        "Ngay trước dòng lệnh f.close();",
        "Không cần kiểm tra vì C++ tự xử lý lỗi này."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Ngay sau dòng lệnh tạo đối tượng: ofstream f(\"LuongMax.dat\", ios::binary); (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 126 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-127",
      "topic": "cpp-functions-struct-files",
      "level": "Khó",
      "prompt": "Cho tệp nhị phân NhanVien.dat được ghi theo cấu trúc:\n Đầu tệp lưu số nguyên n\n\n Tiếp theo là n đối tượng kiểu NhanVien\nXét đoạn chương trình sau:\nifstream f(\"NhanVien.dat\", ios::binary);\nint n;\nf.read((char*)&n, sizeof(int));\nNhanVien nv;\nf.seekg(4 * sizeof(NhanVien), ios::cur);\nf.read((char*)&nv, sizeof(NhanVien));\ncout << nv.maNV;\nĐoạn chương trình trên thực hiện chức năng nào sau đây?",
      "options": [
        "Đọc và hiển thị mã của nhân viên thứ 5 trong tệp.",
        "Đọc và hiển thị mã của nhân viên thứ 4 trong tệp.",
        "Đọc và hiển thị mã của nhân viên thứ 6 trong tệp.",
        "Chương trình báo lỗi truy cập vùng nhớ."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Đọc và hiển thị mã của nhân viên thứ 5 trong tệp. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 127 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-128",
      "topic": "cpp-functions-struct-files",
      "level": "Khó",
      "prompt": "Cho đoạn chương trình:\n\nKết quả dữ liệu được lưu trữ trong file DuLieu.txt là?",
      "options": [
        "2, 5, 8, 11, 14, 17, 19, 20, 23, 25",
        "2, 8, 14, 20",
        "Chương trình báo lỗi.",
        "2 5 11 17 19 23"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: 2 5 11 17 19 23 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 128 · Hàm, struct & file"
    },
    {
      "id": "cpp-q-129",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "So với Procedural Programming ( lập trình hướng thủ tục), ưu điểm nổi bật của\nObject-Oriented Programming (lập trình hướng đối tượng) là gì?",
      "options": [
        "Chỉ phù hợp để triển khai các chương trình có quy mô nhỏ.",
        "Dễ mở rộng và tái sử dụng mã nguồn thông qua lớp và cơ chế kế thừa.",
        "Không cần quản lý dữ liệu và bộ nhớ trong chương trình.",
        "Không hỗ trợ chia nhỏ chương trình thành các phần độc lập."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Dễ mở rộng và tái sử dụng mã nguồn thông qua lớp và cơ chế kế thừa. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 129 · OOP C++"
    },
    {
      "id": "cpp-q-130",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Nếu không khai báo phạm vi truy xuất trong lớp của C++, mặc định sẽ là gì?",
      "options": [
        "public",
        "protected",
        "private",
        "static"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: private (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 130 · OOP C++"
    },
    {
      "id": "cpp-q-131",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Câu lệnh nào khai báo mảng đối tượng kiểu SinhVien đúng?",
      "options": [
        "array SinhVien[10];",
        "object ds = new SinhVien[10];",
        "SinhVien = ds[10];",
        "SinhVien ds[10];"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: SinhVien ds[10]; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 131 · OOP C++"
    },
    {
      "id": "cpp-q-132",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau\n#include <iostream>\nusing namespace std;\nclass MayIn {\npublic:\nMayIn()\n{\ncout << \"ON\"; }\n};\nint main() {\nMayIn m1, m2;\n}\nKết quả thực hiện là?",
      "options": [
        "ON",
        "0",
        "Lỗi.",
        "ONON"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: ONON (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 132 · OOP C++"
    },
    {
      "id": "cpp-q-133",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Ý nghĩa của toán tử phạm vi :: trong C++ là gì?",
      "options": [
        "Dùng để truy cập con trỏ đối tượng.",
        "Dùng để truy cập thành viên thuộc phạm vi lớp hoặc namespace.",
        "Dùng để khai báo mảng.",
        "Dùng để cấp phát bộ nhớ."
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: Dùng để truy cập thành viên thuộc phạm vi lớp hoặc namespace. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 133 · OOP C++"
    },
    {
      "id": "cpp-q-134",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Phát biểu nào đúng nhất về hàm tạo mặc định do trình biên dịch sinh ra?",
      "options": [
        "Hàm tạo mặc định chỉ được sinh khi lớp chưa tự định nghĩa bất kỳ hàm tạo nào.",
        "Hàm tạo mặc định luôn được sinh dù lớp đã có hàm tạo khác.",
        "Hàm tạo mặc định do trình biên dịch sinh ra luôn khởi tạo mọi thuộc tính về 0.",
        "Hàm tạo mặc định là hàm hủy đặc biệt."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Hàm tạo mặc định chỉ được sinh khi lớp chưa tự định nghĩa bất kỳ hàm tạo nào. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 134 · OOP C++"
    },
    {
      "id": "cpp-q-135",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n#include <iostream>\nusing namespace std;\nclass NhanVien {\nprivate:\nfloat luong;\npublic:\nNhanVien(float l = 10000) {\nluong = l;\n}\nvoid tangLuong() { luong += 5000; }\nfloat getLuong() { return luong; }\n};\nint main() {\nNhanVien ds[2] = { NhanVien(20000), NhanVien() };\nNhanVien *p = ds;\np->tangLuong();\ncout << p->getLuong();\n}\nKết quả thực hiện là?",
      "options": [
        "20000",
        "15000",
        "30000",
        "25000"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: 25000 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 135 · OOP C++"
    },
    {
      "id": "cpp-q-136",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nKết quả in ra là bao nhiêu?",
      "options": [
        "2",
        "3",
        "0",
        "1"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: 1 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 136 · OOP C++"
    },
    {
      "id": "cpp-q-137",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\nclass SinhVienCNTT {\nstring hoTen;\npublic:\nvoid setName(string hoTen){ this->hoTen = hoTen; }\n};\nCâu lệnh đúng để gán tên là “Pham Thi Thuy Van”?",
      "options": [
        "setName(\"Pham Thi Thuy Van \");",
        "SinhVienCNTT.setName(\"Pham Thi Thuy Van \");",
        "SinhVienCNTT sv; sv.setName(\"Pham Thi Thuy Van\");",
        "sv->setName(Pham Thi Thuy Van);"
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: SinhVienCNTT sv; sv.setName(\"Pham Thi Thuy Van\"); (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 137 · OOP C++"
    },
    {
      "id": "cpp-q-138",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Kết quả thực hiện đoạn chương trình là?",
      "options": [
        "5/6",
        "2/5",
        "1/6",
        "3/5"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: 3/5 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 138 · OOP C++"
    },
    {
      "id": "cpp-q-139",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nChương trình bị lỗi dòng nào?",
      "options": [
        "Dòng 17 – lỗi gán đối tượng.",
        "Dòng 15 – lỗi hàm main.",
        "Dòng 16 – lỗi không có constructor mặc định.",
        "Không có lỗi."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Dòng 16 – lỗi không có constructor mặc định. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 139 · OOP C++"
    },
    {
      "id": "cpp-q-140",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Đoạn chương trình sau thực hiện công việc gì?",
      "options": [
        "Tìm điểm thấp nhất trong danh sách học sinh.",
        "Tìm điểm cao nhất trong danh sách học sinh.",
        "Đưa ra danh sách các học sinh có điểm cao nhất.",
        "Đếm học sinh đạt điểm cao nhất."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Đưa ra danh sách các học sinh có điểm cao nhất. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 140 · OOP C++"
    },
    {
      "id": "cpp-q-141",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Đoạn chương trình sau thực hiện công việc gì?",
      "options": [
        "Tìm sinh viên đầu tiên có điểm ≥ 7",
        "Đếm sinh viên đạt điểm ≥ 7",
        "Tìm sinh viên cuối cùng có điểm ≥ 7",
        "Sắp xếp sinh viên theo điểm"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Tìm sinh viên đầu tiên có điểm ≥ 7 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 141 · OOP C++"
    },
    {
      "id": "cpp-q-142",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nKết quả in ra là bao nhiêu?",
      "options": [
        "700",
        "500",
        "-1",
        "800"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 700 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 142 · OOP C++"
    },
    {
      "id": "cpp-q-143",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nKết quả in ra là bao nhiêu?",
      "options": [
        "Banh socola---Keo lac---Hop mau",
        "Hop mau---Keo lac---Banh socola",
        "Keo lac---Hop mau---Banh socola---",
        "Keo lac---Banh socola---Hop mau"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Keo lac---Hop mau---Banh socola--- (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 143 · OOP C++"
    },
    {
      "id": "cpp-q-144",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Anh (Chị) hãy cho biết đoạn chương trình sau bị lỗi biên dịch ở dòng nào và do nguyên\nnhân gì?\n1. class CRect {\n2. int *height, *width;\n3. public:\n4. CRect (int, int);\n5. ~CRect ();\n6. int DT (void) { return (height * width); }\n7. };\n8. CRect::CRect (int a, int b) {\n9. height = new int;\n10. width = new int;\n11. *height = a;\n12. *width = b;\n\n13. }\n14. CRect::~CRect() {\n15. delete height;\n16. delete width;\n17. }\n18. int main() {\n19. CRect cn1 (3, 4);\n20. cout << cn1.DT();\n21. return 0;\n22. }",
      "options": [
        "Dòng 9, 10 – Lỗi cấp phát động trong hàm tạo (constructor).",
        "Dòng 15, 16 – Lỗi giải phóng bộ nhớ trong hàm hủy (destructor).",
        "Dòng 6 – Lỗi do thực hiện phép nhân trực tiếp hai con trỏ thay vì nhân giá trị mà chúng trỏ tới.",
        "Chương trình hoàn toàn không có lỗi."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Dòng 6 – Lỗi do thực hiện phép nhân trực tiếp hai con trỏ thay vì nhân giá trị mà chúng trỏ tới. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 144 · OOP C++"
    },
    {
      "id": "cpp-q-145",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Trong C++, nếu một hàm được khai báo friend trong nhiều lớp khác nhau thì điều gì\nđúng?",
      "options": [
        "Hàm đó có thể truy cập thành phần private/ protected của tất cả các lớp đã khai báo friend.",
        "Hàm đó trở thành thành viên chung của các lớp.",
        "Hàm chỉ truy cập được lớp khai báo friend đầu tiên.",
        "Hàm bắt buộc phải được định nghĩa bên trong lớp."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Hàm đó có thể truy cập thành phần private/ protected của tất cả các lớp đã khai báo friend. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 145 · OOP C++"
    },
    {
      "id": "cpp-q-146",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Phát biểu nào đúng về lớp bạn (friend class)?",
      "options": [
        "Chỉ các hàm public của lớp bạn mới được truy cập.",
        "Quan hệ friend có tính kế thừa tự động.",
        "Một lớp chỉ được khai báo tối đa một lớp bạn.",
        "Tất cả thành viên của lớp bạn đều có quyền truy cập private/protected của lớp cấp quyền."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Tất cả thành viên của lớp bạn đều có quyền truy cập private/protected của lớp cấp quyền. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 146 · OOP C++"
    },
    {
      "id": "cpp-q-147",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Trong C++, thành viên hằng (const member) của lớp có đặc điểm gì?",
      "options": [
        "Có thể gán giá trị nhiều lần trong hàm thành viên.",
        "Tự động nhận giá trị 0.",
        "Chỉ dùng được trong lớp abstract.",
        "Phải được khởi tạo ngay khi tạo đối tượng và không thể thay đổi sau đó."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Phải được khởi tạo ngay khi tạo đối tượng và không thể thay đổi sau đó. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 147 · OOP C++"
    },
    {
      "id": "cpp-q-148",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Nếu thay đổi giá trị của một biến thành viên tĩnh thông qua một đối tượng thì điều gì\nxảy ra?",
      "options": [
        "Giá trị thay đổi ảnh hưởng đến mọi đối tượng của lớp.",
        "Chỉ đối tượng đó thay đổi.",
        "Các đối tượng khác nhận bản sao mới.",
        "Chương trình báo lỗi runtime."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Giá trị thay đổi ảnh hưởng đến mọi đối tượng của lớp. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 148 · OOP C++"
    },
    {
      "id": "cpp-q-149",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Cho đoạn chương trình sau:\n\n#include <string>\nusing namespace std;\nclass TaiKhoanNganHang {\nprivate:\nstring soTaiKhoan;\nstring chuTaiKhoan;\ndouble soDu;\n\npublic:\nTaiKhoanNganHang(string stk, string ten, double tien)\n: soTaiKhoan(stk), chuTaiKhoan(ten), soDu(tien) {}\nfriend class NhanVienNganHang;\n};\nclass NhanVienNganHang {\npublic:\nvoid dieuChinhSoDu(TaiKhoanNganHang &tk) {\ntk.soDu = 1000000;\n}\n};\nTrong đoạn chương trình trên, phát biểu nào đúng?",
      "options": [
        "Chỉ các phương thức của lớp TaiKhoanNganHang mới có thể thay đổi soDu.",
        "friend class NhanVienNganHang chỉ cho phép truy cập soTaiKhoan.",
        "Chương trình lỗi biên dịch vì tham số truyền vào hàm là theo tham chiếu.",
        "Hàm dieuChinhSoDu truy cập được soDu vì toàn bộ lớp NhanVienNganHan g là friend của\nTaiKhoanNganHang."
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Hàm dieuChinhSoDu truy cập được soDu vì toàn bộ lớp NhanVienNganHan g là friend của\nTaiKhoanNganHang. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 149 · OOP C++"
    },
    {
      "id": "cpp-q-150",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Cho đoạn chương trình sau:\n#include <iostream>\n#include <string>\nusing namespace std;\nclass TaiKhoanNganHang {\nprivate:\nstring soTaiKhoan;\ndouble soDu;\npublic:\nTaiKhoanNganHang(string stk, double tien) : soTaiKhoan(stk), soDu(tien) {}\nvoid hienThiThongTin() const {\ncout << \"Thong tin tai khoan\";\n}\n};\nHàm hienThiThongTin()?",
      "options": [
        "Là hàm tĩnh (static function).",
        "Là hàm bạn (friend function).",
        "Không thể được gọi thông qua đối tượng.",
        "Không được phép thay đổi dữ liệu thành viên của đối tượng."
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Không được phép thay đổi dữ liệu thành viên của đối tượng. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 150 · OOP C++"
    },
    {
      "id": "cpp-q-151",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Cho đoạn chương trình sau:\n#include <iostream>\n#include <string>\nusing namespace std;\nclass TaiKhoanNganHang {\nprivate:\nstring soTaiKhoan;\nstring chuTaiKhoan;\ndouble soDu;\npublic:\nTaiKhoanNganHang(string stk = \"0000\", string ten = \"KhachHang\", double tien = 5)\n: soTaiKhoan(stk), chuTaiKhoan(ten), soDu(tien) {}\nfriend void dieuChinhSoDu(TaiKhoanNganHang&);\n};\nvoid dieuChinhSoDu(TaiKhoanNganHang &tk) {\ntk.soDu = 20;\n}\nSau khi thực hiện:\nTaiKhoanNganHang tk(\"123456\", \"Nguyen Van A\", 5);\ndieuChinhSoDu(tk);\nGiá trị của soDu là?",
      "options": [
        "5",
        "123456",
        "Lỗi.",
        "20"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: 20 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 151 · OOP C++"
    },
    {
      "id": "cpp-q-152",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Cho đoạn mã:\n#include <iostream>\nusing namespace std;\nclass NhanVien {\nprivate:\nstring maNV, hoTen, phongBan;\nstatic int dem;\npublic:\nNhanVien() { dem++; }\nstatic int getDem() { return dem; }\n\n};\nint NhanVien::dem = 0;\nint main() {\nNhanVien a, b, c;\ncout << NhanVien::getDem();\n}\nKết quả là?",
      "options": [
        "0",
        "3",
        "1",
        "Lỗi."
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: 3 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 152 · OOP C++"
    },
    {
      "id": "cpp-q-153",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Cho đoạn chương trình:\n\nKết quả của chương trình là?",
      "options": [
        "(5, 10)",
        "(7, 12)",
        "(6, 11)",
        "Lỗi biên dịch."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: (7, 12) (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 153 · OOP C++"
    },
    {
      "id": "cpp-q-154",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nĐoạn chương trình trên thực hiện chức năng gì?",
      "options": [
        "Nạp chồng toán tử >> để nhập dữ liệu cho đối tượng NhanVien từ bàn phím.",
        "Xây dựng hàm so sánh hai đối tượng NhanVien dựa trên thuộc tính lương.",
        "Nạp chồng toán tử << để xuất thông tin của đối tượng NhanVien ra màn hình hoặc luồng dữ liệu.",
        "Cập nhật và tăng lương cho nhân viên thông qua toán tử xuất dữ liệu."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Nạp chồng toán tử << để xuất thông tin của đối tượng NhanVien ra màn hình hoặc luồng dữ liệu. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 154 · OOP C++"
    },
    {
      "id": "cpp-q-155",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Cho đoạn chương trình sau:\n\nKết quả thực hiện chương trình là?",
      "options": [
        "2/1",
        "3/2",
        "2/3",
        "Lỗi biên dịch."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: 3/2 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 155 · OOP C++"
    },
    {
      "id": "cpp-q-156",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Cho đoạn chương trình:\n\nChương trình sai ở dòng nào?",
      "options": [
        "Dòng 26",
        "Dòng 19",
        "Dòng 28",
        "Không có lỗi."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Dòng 26 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 156 · OOP C++"
    },
    {
      "id": "cpp-q-157",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Từ khóa dùng để kế thừa lớp là?",
      "options": [
        ":",
        "extends",
        "inherit",
        "super"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: : (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 157 · OOP C++"
    },
    {
      "id": "cpp-q-158",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Trong C++, nếu lớp dẫn xuất không chỉ rõ kiểu kế thừa khi dùng class thì mặc định là?",
      "options": [
        "private",
        "public",
        "protected",
        "virtual"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: private (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 158 · OOP C++"
    },
    {
      "id": "cpp-q-159",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Trong thiết kế hệ thống lớn, lợi ích nổi bật của kế thừa là?",
      "options": [
        "Dễ mở rộng và bảo trì mã nguồn.",
        "Loại bỏ hoàn toàn lỗi runtime.",
        "Tăng tốc độ CPU.",
        "Không cần kiểm thử chương trình."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Dễ mở rộng và bảo trì mã nguồn. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 159 · OOP C++"
    },
    {
      "id": "cpp-q-160",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Trong C++, khi lớp SinhVien kế thừa public từ lớp Nguoi, điều nào sau đây đúng?",
      "options": [
        "SinhVien có thể sử dụng các thành viên public/ protected của Nguoi theo quyền phù hợp.",
        "SinhVien truy cập trực tiếp được mọi thành viên private của Nguoi",
        "Nguoi trở thành lớp dẫn xuất của SinhVien",
        "SinhVien không thể khai báo thêm thuộc tính mới."
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: SinhVien có thể sử dụng các thành viên public/ protected của Nguoi theo quyền phù hợp. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 160 · OOP C++"
    },
    {
      "id": "cpp-q-161",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Khi tạo đối tượng lớp dẫn xuất, thứ tự gọi constructor là?",
      "options": [
        "Constructor lớp dẫn xuất trước, sau đó đến lớp cơ sở.",
        "Gọi đồng thời cả hai constructor.",
        "Constructor lớp cơ sở trước, sau đó đến constructor lớp dẫn xuất.",
        "Tùy trình biên dịch quyết định."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Constructor lớp cơ sở trước, sau đó đến constructor lớp dẫn xuất. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 161 · OOP C++"
    },
    {
      "id": "cpp-q-162",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Khai báo nào đúng về lớp cơ sở ảo?",
      "options": [
        "class B : public virtual {};",
        "class B virtual : public A {};",
        "class B : virtual public A {};",
        "class B : A virtual public {};"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: class B : virtual public A {}; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 162 · OOP C++"
    },
    {
      "id": "cpp-q-163",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Trong hệ thống quản lý xe:\nclass PhuongTien {\npublic:\nstring maPT;\nint namSX;\n};\nclass OTo : private PhuongTien {\npublic:\nstring hangXe;\n};\nPhát biểu nào sau đây là đúng?",
      "options": [
        "maPT vẫn là public trong OTo",
        "OTo không kế thừa PhuongTien",
        "namSX trở thành protected trong main()",
        "Không thể truy cập trực tiếp maPT qua đối tượng OTo"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Không thể truy cập trực tiếp maPT qua đối tượng OTo (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 163 · OOP C++"
    },
    {
      "id": "cpp-q-164",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Trong hệ thống bán hàng:\nclass SanPham {\nprotected:\nstring maSP;\ndouble gia;\n\n};\nclass DienThoai : public SanPham {\npublic:\nvoid set(){\nmaSP = \"DT01\";\n}\n};\nPhát biểu nào sau đây là đúng?",
      "options": [
        "maSP chỉ dùng trong main()",
        "DienThoai truy cập được maSP trong hàm thành viên.",
        "maSP là private trong DienThoai",
        "Không thể kế thừa SanPham"
      ],
      "answer": 1,
      "answerSource": "highlight",
      "explanation": "Đáp án B: DienThoai truy cập được maSP trong hàm thành viên. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 164 · OOP C++"
    },
    {
      "id": "cpp-q-165",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Đoạn chương trình sau thực hiện chức năng gì?",
      "options": [
        "Tìm kiếm đơn hàng theo tên khách hàng trong danh sách.",
        "Thêm đơn hàng mới vào danh sách.",
        "Tính tổng tiền tất cả đơn hàng.",
        "Tìm kiếm đơn hàng theo mã đơn trong danh sách."
      ],
      "answer": 2,
      "answerSource": "highlight",
      "explanation": "Đáp án C: Tính tổng tiền tất cả đơn hàng. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 165 · OOP C++"
    },
    {
      "id": "cpp-q-166",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Đoạn chương trình sau thực hiện chức năng gì?",
      "options": [
        "Tính tổng số tiền của tất cả các đơn hàng.",
        "Lọc và đếm riêng các đơn hàng thuộc loại Online.",
        "Đếm tổng số lượng đơn hàng hiện có bên trong danh sách.",
        "Sắp xếp các đơn hàng trong danh sách."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Lọc và đếm riêng các đơn hàng thuộc loại Online. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 166 · OOP C++"
    },
    {
      "id": "cpp-q-167",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Chương trình sau in ra kết quả gì?",
      "options": [
        "DH01-An-500000- HN-GHTK-Dang giao",
        "HN-GHTK-Dang giao",
        "DH01-An-500000",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: DH01-An-500000- HN-GHTK-Dang giao (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 167 · OOP C++"
    },
    {
      "id": "cpp-q-168",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nĐoạn chương trình trên báo lỗi ở dòng nào?",
      "options": [
        "Dòng 6",
        "Dòng 21",
        "Dòng 13",
        "Dòng 15"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Dòng 13 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 168 · OOP C++"
    },
    {
      "id": "cpp-q-169",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nKết quả thực hiện đoạn chương trình là?",
      "options": [
        "Huy Don HangHuy Offline",
        "Huy Don Hang",
        "Huy OfflineHuy Don Hang",
        "Huy Offline"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Huy Don HangHuy Offline (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 169 · OOP C++"
    },
    {
      "id": "cpp-q-170",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nNguyên nhân khiến chương trình không gọi được hàm của lớp dẫn xuất là?",
      "options": [
        "Dòng 24",
        "Dòng 12",
        "Dòng 30",
        "Dòng 1"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Dòng 24 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 170 · OOP C++"
    },
    {
      "id": "cpp-q-171",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nChương trình báo lỗi dòng nào?",
      "options": [
        "Dòng 12",
        "Dòng 23",
        "Dòng 24",
        "Dòng 25"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Dòng 24 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 171 · OOP C++"
    },
    {
      "id": "cpp-q-172",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nKết quả thực hiện chương trình là?",
      "options": [
        "Lỗi mơ hồ (ambiguous call).",
        "A",
        "B",
        "AB"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Lỗi mơ hồ (ambiguous call). (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 172 · OOP C++"
    },
    {
      "id": "cpp-q-173",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Đa hình trong lập trình hướng đối tượng là gì?",
      "options": [
        "Khả năng đóng gói dữ liệu.",
        "Khả năng kế thừa dữ liệu.",
        "Khả năng cùng một lời gọi hàm có thể thực hiện các hành động khác nhau.",
        "Khả năng bảo vệ dữ liệu."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Khả năng cùng một lời gọi hàm có thể thực hiện các hành động khác nhau. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 173 · OOP C++"
    },
    {
      "id": "cpp-q-174",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Ý nghĩa quan trọng nhất của lớp trừu tượng trong thiết kế phần mềm là gì?",
      "options": [
        "Giảm kích thước chương trình thực thi.",
        "Cho phép truy cập trực tiếp dữ liệu của lớp dẫn xuất.",
        "Xây dựng khuôn mẫu chung bắt buộc các lớp dẫn xuất phải tuân theo.",
        "Tăng tốc độ biên dịch chương trình."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Xây dựng khuôn mẫu chung bắt buộc các lớp dẫn xuất phải tuân theo. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 174 · OOP C++"
    },
    {
      "id": "cpp-q-175",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Một lớp cơ sở khai báo hàm draw() là hàm ảo. Nhiều lớp dẫn xuất cài đặt lại hàm này.\nNếu bỏ từ khóa virtual khỏi lớp cơ sở, ảnh hưởng lớn nhất là gì?",
      "options": [
        "Các lớp dẫn xuất không thể ghi đè hàm draw()",
        "Đa hình động không còn hoạt động khi gọi qua con trỏ hoặc tham chiếu lớp cơ sở.",
        "Chương trình không thể biên dịch.",
        "Hàm draw() trở thành hàm thuần ảo."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Đa hình động không còn hoạt động khi gọi qua con trỏ hoặc tham chiếu lớp cơ sở. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 175 · OOP C++"
    },
    {
      "id": "cpp-q-176",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Cú pháp nào khai báo đúng một hàm thuần ảo?",
      "options": [
        "virtual void show() = 0;",
        "virtual void show() = NULL;",
        "void show() = 0;",
        "virtual = 0 void show();"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: virtual void show() = 0; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 176 · OOP C++"
    },
    {
      "id": "cpp-q-177",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n#include <iostream>\nusing namespace std;\nclass DongVat {\npublic:\nvirtual void tiengKeu(){\ncout<<\"Khong ro\";\n}\n};\nclass Meo : public DongVat {\n\npublic:\nvoid tiengKeu(){\ncout<<\"Meo meo\";\n}\n};\nint main()\n{\nDongVat *p = new Meo();\np->tiengKeu();\n}\nKết quả chạy đoạn chương trình là?",
      "options": [
        "Khong ro",
        "DongVat",
        "Meo meo",
        "Lỗi biên dịch."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Meo meo (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 177 · OOP C++"
    },
    {
      "id": "cpp-q-178",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\nclass Product{\npublic:\nvirtual double price() = 0;\n};\nclass Laptop : public Product{\npublic:\ndouble price(){\nreturn 1500;\n}\n};\nPhát biểu nào đúng?",
      "options": [
        "Có thể tạo đối tượng Laptop.",
        "Không thể tạo đối tượng Laptop.",
        "Product không phải lớp trừu tượng.",
        "price() không phải hàm thuần ảo."
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: Có thể tạo đối tượng Laptop. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 178 · OOP C++"
    },
    {
      "id": "cpp-q-179",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n#include <iostream>\nusing namespace std;\nclass Hinh{\npublic:\nvirtual int tinhDienTich(){\n\nreturn 0;\n}\n};\nclass HinhVuong : public Hinh{\nint a;\npublic:\nint tinhDienTich(){\nreturn a*a;\n}\n};\nint main()\n{\nHinhVuong s;\nHinh obj = s;\ncout << obj.tinhDienTich();\n}\nKết quả khi chạy chương trình là?",
      "options": [
        "0",
        "25",
        "Lỗi",
        "Không xác định."
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: 0 (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 179 · OOP C++"
    },
    {
      "id": "cpp-q-180",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\nclass Animal{\npublic:\nvirtual void sound() = 0;\n};\n\nclass Dog : public Animal{\n};\nDòng lệnh nào gây lỗi nếu chạy từ hàm main()?",
      "options": [
        "Animal *p;",
        "Dog *p;",
        "Animal *q = NULL;",
        "Dog d;"
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Dog d; (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 180 · OOP C++"
    },
    {
      "id": "cpp-q-181",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nKết quả hiển thị là gì?",
      "options": [
        "D",
        "A",
        "H",
        "Lỗi"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: A (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 181 · OOP C++"
    },
    {
      "id": "cpp-q-182",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\nclass Hinh{\npublic:\nvirtual float tinhDienTich() = 0;\n};\nclass HinhVuong : public Hinh{\nfloat a;\npublic:\nfloat tinhDienTich(){\nreturn a*a;\n}\n};\nint main(){\nHinh h; // (1)\nHinhVuong hv;\nHinh *p = &hv;\ncout << p->tinhDienTich(); // (2)\n}\nDòng lệnh nào báo lỗi?",
      "options": [
        "(1)",
        "(2)",
        "Không có lỗi.",
        "Cả (1) và (2)"
      ],
      "answer": 0,
      "answerSource": "highlight",
      "explanation": "Đáp án A: (1) (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 182 · OOP C++"
    },
    {
      "id": "cpp-q-183",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nÝ nghĩa của chương trình là?",
      "options": [
        "Tính tổng tốc độ của các phương tiện.",
        "Tìm tốc độ trung bình của các phương tiền.",
        "Sắp xếp phương tiện tăng dần theo tốc độ.",
        "Đếm số phương tiện có tốc độ lớn hơn 100."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Đếm số phương tiện có tốc độ lớn hơn 100. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 183 · OOP C++"
    },
    {
      "id": "cpp-q-184",
      "topic": "cpp-oop",
      "level": "Khó",
      "prompt": "Đoạn chương trình sau bị lỗi biên dịch ở dòng nào?\n#include <iostream>\n#include <vector>\nusing namespace std;\nclass SanPham{\npublic:\nvirtual int tinhDoanhThu(){\nreturn 0;\n}\n};\n\nclass Sach : public SanPham{\npublic:\nint tinhDoanhThu(){\nreturn 100;\n}\n};\nint main(){\nvector<SanPham*> ds;\nds.push_back(new Sach()); // (1)\nds.push_back(Sach()); // (2)\nfor(auto p : ds)\ncout << p->tinhDoanhThu(); // (3)\n}",
      "options": [
        "Dòng (1)",
        "Dòng (2)",
        "Dòng (3)",
        "Chương trình không có lỗi."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Dòng (2) (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 184 · OOP C++"
    },
    {
      "id": "cpp-q-185",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Trong C++, vì sao template được coi là cơ chế đa hình tại thời điểm biên dịch\n“compile-time polymorphism”?",
      "options": [
        "Vì template chạy đa hình tại thời gian chạy giống virtual function.",
        "Vì template chỉ hoạt động với kiểu int và float.",
        "Vì template làm giảm kích thước chương trình.",
        "Vì trình biên dịch sinh ra các phiên bản hàm/ lớp cụ thể cho từng kiểu dữ liệu khi biên dịch."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Vì trình biên dịch sinh ra các phiên bản hàm/ lớp cụ thể cho từng kiểu dữ liệu khi biên dịch. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 185 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-186",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Sự khác nhau quan trọng nhất giữa template và nạp chồng hàm (function overloading)\nlà gì?",
      "options": [
        "Template cho p hép sinh mã tự động cho nhiều kiểu dữ liệu từ một định nghĩa chung, còn\noverloading phải định nghĩa nhiều hàm với tham số khác nhau.",
        "Overloading luôn nhanh hơn template vì không sinh mã bổ sung.",
        "Template chỉ dùng cho lớp, còn overloading chỉ dùng cho hàm.",
        "Template và overloading hoàn toàn không có sự khác biệt."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Template cho p hép sinh mã tự động cho nhiều kiểu dữ liệu từ một định nghĩa chung, còn\noverloading phải định nghĩa nhiều hàm với tham số khác nhau. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 186 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-187",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Điều gì xảy ra khi một ngoại lệ (exception) được throw nhưng không có khối catch nào\nxử lý phù hợp?",
      "options": [
        "Chương trình gọi std::terminate() và kết thúc.",
        "Ngoại lệ tự động bị bỏ qua và chương trình tiếp tục chạy.",
        "Chương trình tiếp tục chạy bình thường sau khi bỏ qua lỗi.",
        "Ngoại lệ được chuyển thành cảnh báo (warning)."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Chương trình gọi std::terminate() và kết thúc. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 187 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-188",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Điều nào đúng nhất về cơ chế exception handling trong C++?",
      "options": [
        "Exception thay thế hoàn toàn các câu lệnh điều kiện if.",
        "Exception chỉ được sử dụng để xử lý lỗi logic trong chương trình.",
        "Exception không liên quan đến quá trình thực thi (runtime) của chương trình.",
        "Exception cho phép tách biệt luồng xử lý lỗi khỏi luồng logic chính, giúp chương trình xử lý lỗi có\ncấu trúc và rõ ràng hơn."
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Exception cho phép tách biệt luồng xử lý lỗi khỏi luồng logic chính, giúp chương trình xử lý lỗi có\ncấu trúc và rõ ràng hơn. (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 188 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-189",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Cơ chế xử lý ngoại lệ (exception handling) trong thuộc loại nào?",
      "options": [
        "Cơ chế tại thời điểm biên dịch (compile-time).",
        "Macro tiền xử lý (macro).",
        "Cơ chế tại thời điểm chạy chương trình (runtime).",
        "Bộ tiền xử lý (preprocessor)."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Cơ chế tại thời điểm chạy chương trình (runtime). (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 189 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-190",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\ntry {\nthrow 10.5;\n} catch (int e) {\ncout << \"Int: \" << e;\n} catch (...) {\ncout << \"Error occurred\";\n}\nKết quả in ra màn hình là gì?",
      "options": [
        "Int: 10",
        "Int: 11",
        "Int: 12",
        "Error occurred"
      ],
      "answer": 3,
      "answerSource": "highlight",
      "explanation": "Đáp án D: Error occurred (theo đáp án tô vàng trong C++(DA).pdf).",
      "tag": "Câu 190 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-191",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n#include <iostream>\nusing namespace std;\ntemplate <typename T>\nT func(T a, T b){\nreturn a > b ? a : b;\n}\n\nint main(){\ncout << func(2, 3.5);\n}\nKết quả khi biên dịch chương trình là gì?",
      "options": [
        "Lỗi vì không thể suy diễn được một kiểu dữ liệu T thống nhất cho cả hai tham số.",
        "3.5",
        "3",
        "2"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Lỗi vì không thể suy diễn được một kiểu dữ liệu T thống nhất cho cả hai tham số. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 191 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-192",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n#include <iostream>\nusing namespace std;\ntemplate<typename T, int size>\nclass MyArray {\nT arr[size];\npublic:\nint getSize() {\nreturn size;\n}\n};\nint main() {\nMyArray<int, 10> a;\ncout << a.getSize();\n}\nKết quả in ra màn hình là gì?",
      "options": [
        "10",
        "Lỗi biên dịch.",
        "Không in ra gì.",
        "Giá trị không xác định."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: 10 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 192 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-193",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n#include <iostream>\nusing namespace std;\nint main() {\ndouble soDu = 900000;\ndouble soTienRut = 950000;\ntry {\nif(soTienRut > soDu)\nthrow soTienRut;\n\nsoDu -= soTienRut;\ncout << soDu;\n}\ncatch(int x) {\n\ncout << \"Loi\";\n}\n}\nKết quả khi chạy chương trình là gì?",
      "options": [
        "Loi",
        "terminate called after throwing an instance of ‘double’",
        "-50000",
        "900000"
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: terminate called after throwing an instance of ‘double’ (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 193 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-194",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n#include <iostream>\nusing namespace std;\nvoid kiemTraRutTien(double soTienRut){\ntry{\nif((int)soTienRut % 50000 != 0)\nthrow \"Sai menh gia\";\n}\ncatch(const char* loi){\ncout << loi;\nthrow;\n}\n}\nint main() {\ntry{\nkiemTraRutTien(125000);\n}\ncatch(const char* loi){\ncout << \" - Giao dich that bai\";\n}\n}\nKết quả in ra màn hình là gì?",
      "options": [
        "Sai menh gia - Giao dich that bai",
        "Giao dich that bai",
        "Sai menh gia",
        "Lỗi biên dịch."
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Sai menh gia - Giao dich that bai (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 194 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-195",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n1. #include <iostream>\n2. using namespace std;\n3.\n4. int main() {\n5. double soTienRut = 125000;\n6.\n\n7. try {\n8. if((int)soTienRut % 50000 != 0)\n9. throw \"Sai menh gia\";\n10.\n11. cout << \"Hop le\";\n12. }\n13. catch(const char* loi) {\n14. cout << loi;\n15. }\n16. }\nĐoạn chương trình trên sai ở dòng nào?",
      "options": [
        "Dòng 13",
        "Dòng 8",
        "Dòng 11",
        "Không sai dòng nào."
      ],
      "answer": 3,
      "answerSource": "inferred",
      "explanation": "Đáp án D: Không sai dòng nào. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 195 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-196",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nKết quả của chương trình là?",
      "options": [
        "Loi so: -1",
        "0",
        "Loi khong xac dinh",
        "Khong tim thay"
      ],
      "answer": 0,
      "answerSource": "inferred",
      "explanation": "Đáp án A: Loi so: -1 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 196 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-197",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n#include <iostream>\n#include <stdexcept>\nusing namespace std;\nvoid ketNoiCSDL() {\nthrow runtime_error(\"Khong the ket noi CSDL\");\n}\nvoid chuyenTien() {\nketNoiCSDL();\ncout << \"Chuyen tien thanh cong\\n\";\n}\nint main() {\ntry {\nchuyenTien();\n}\ncatch (const exception& e) {\ncout << \"Ghi log loi: \" << e.what() << endl;\n}\n}\nPhát biểu nào giải thích đúng nhất lý do sử dụng cơ chế throw và try-catch trong trường hợp này?",
      "options": [
        "Có thể thay thế hoàn toàn throw và try-catch bằng vòng lặp while để chương trình tự xử lý mọi lỗi\nphát sinh.",
        "Khi lỗi xảy ra trong ketNoiCSDL(), ngoại lệ được lan truyền lên main() để xử lý tập trung, giúp các\nhàm trung gian không cần kiểm tra và trả về mã lỗi thủ công.",
        "Có thể thay thế hoàn toàn throw bằng nhiều câu lệnh if mà khô ng ảnh hưởng đến thiết kế hoặc\nluồng xử lý của chương trình.",
        "Cơ chế try-catch chủ yếu được sử dụng để tăng tốc độ thực thi của chương trình."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Khi lỗi xảy ra trong ketNoiCSDL(), ngoại lệ được lan truyền lên main() để xử lý tập trung, giúp các\nhàm trung gian không cần kiểm tra và trả về mã lỗi thủ công. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 197 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-198",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nKết quả của chương trình là?",
      "options": [
        "E999",
        "E0",
        "E-1",
        "OTHER"
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: E-1 (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 198 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-199",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Xét đoạn chương trình sau:\n\nÝ nghĩa của đoạn chương trình là?",
      "options": [
        "Luôn báo lỗi EMPTY.",
        "Không tìm được phần tử 7.",
        "Tìm phần tử trong mảng và có xử lý ngoại lệ khi mảng rỗng hoặc không tìm thấy phần tử .",
        "Chỉ hoạt động với mảng rỗng."
      ],
      "answer": 2,
      "answerSource": "inferred",
      "explanation": "Đáp án C: Tìm phần tử trong mảng và có xử lý ngoại lệ khi mảng rỗng hoặc không tìm thấy phần tử . (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 199 · Template & ngoại lệ"
    },
    {
      "id": "cpp-q-200",
      "topic": "cpp-templates-exceptions",
      "level": "Khó",
      "prompt": "Đoạn phát biểu nào dưới đây mô tả đúng cơ chế xử lý ngoại lệ (exception handling)\ntrong C++?",
      "options": [
        "Ngoại lệ được phát sinh bằng catch và được xử lý bởi throw.",
        "Ngoại lệ được phát sinh bằng throw và được xử lý bởi khối catch.",
        "Template chỉ được sử dụng trong xử lý ngoại lệ.",
        "Một chương trình C++ không thể có nhiều khối catch."
      ],
      "answer": 1,
      "answerSource": "inferred",
      "explanation": "Đáp án B: Ngoại lệ được phát sinh bằng throw và được xử lý bởi khối catch. (suy luận theo cú pháp và luồng chạy C++ từ file ôn tập).",
      "tag": "Câu 200 · Template & ngoại lệ"
    }
  ],
  "meta": {
    "source": [
      "C++(DA).pdf",
      "C++(KHONG_DA).pdf"
    ],
    "count": 200,
    "highlightedAnswers": 81,
    "inferredAnswers": 119,
    "note": "Một phần đáp án được lấy từ vùng tô vàng trong PDF có đáp án; phần còn lại được suy luận theo nội dung C++ vì PDF không tô đủ 200 câu."
  }
};
