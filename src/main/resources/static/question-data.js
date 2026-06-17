window.CSDL_QUESTION_DATA = {
  "topics": [
    {
      "id": "intro-models",
      "title": "CSDL & mô hình",
      "name": "Tổng quan CSDL, DBMS, ER/EER, phân tán và NoSQL",
      "color": "#0f766e",
      "source": "cau_hoi_on_tap_moi.docx · Câu 1-25",
      "focus": [
        "Khái niệm CSDL, hệ quản trị CSDL và phương pháp tiếp cận CSDL.",
        "Kiến trúc Three-Schema, mức ngoài/khái niệm/trong và độc lập dữ liệu.",
        "Mô hình ER/EER, UML, CSDL phân tán và NoSQL."
      ],
      "knowledge": [
        {
          "title": "CSDL và DBMS",
          "body": "CSDL là tập dữ liệu có tổ chức, liên quan logic và được lưu trữ lâu dài. DBMS tạo lập, quản lý, truy xuất và bảo vệ dữ liệu.",
          "bullets": [
            "Phương pháp CSDL giảm dư thừa so với tiếp cận tệp.",
            "Dữ liệu có tổ chức tập trung và có thể chia sẻ.",
            "Khóa chính xác định duy nhất mỗi bộ trong một quan hệ."
          ]
        },
        {
          "title": "Three-Schema",
          "body": "Kiến trúc Three-Schema gồm mức ngoài, mức khái niệm và mức trong, giúp tách cách nhìn của người dùng khỏi tổ chức logic và vật lý của dữ liệu.",
          "formula": "External level · Conceptual level · Internal level"
        },
        {
          "title": "ER, EER, phân tán và NoSQL",
          "body": "ER dùng cho thiết kế khái niệm. EER mở rộng ER với chuyên biệt hóa, tổng quát hóa và kế thừa. CSDL phân tán và NoSQL phù hợp hệ thống lớn, nhiều nút, cần mở rộng linh hoạt."
        }
      ]
    },
    {
      "id": "rbtv",
      "title": "RBTV",
      "name": "Ràng buộc toàn vẹn",
      "color": "#7c3aed",
      "source": "cau_hoi_on_tap_moi.docx · Câu 26-37, 44-53",
      "focus": [
        "4 yếu tố RBTV: điều kiện, bối cảnh, bảng tầm ảnh hưởng, hành động.",
        "Phân loại RBTV: miền giá trị, liên bộ, liên thuộc tính, tham chiếu, liên quan hệ.",
        "Xác định kiểu và bối cảnh ràng buộc trong lược đồ HDBH/Sinh viên."
      ],
      "knowledge": [
        {
          "title": "4 thành phần của RBTV",
          "body": "Điều kiện là nội dung cần kiểm tra. Bối cảnh là quan hệ/thuộc tính áp dụng. Bảng tầm ảnh hưởng nêu thao tác có thể gây vi phạm. Hành động là xử lý khi vi phạm.",
          "bullets": [
            "Miền giá trị: một thuộc tính nhận giá trị trong miền hợp lệ.",
            "Liên bộ: so sánh giữa nhiều bộ trong cùng quan hệ.",
            "Tham chiếu: khóa ngoại phải tồn tại trong quan hệ được tham chiếu."
          ]
        },
        {
          "title": "Nhận diện nhanh",
          "body": "“Mã riêng biệt/không trùng” thường là liên bộ. “Ngày A phải trước/sau ngày B” thường là liên thuộc tính. “Phải thuộc về danh mục/bảng khác” thường là tham chiếu."
        }
      ]
    },
    {
      "id": "fd-armstrong",
      "title": "PTH & Armstrong",
      "name": "Phụ thuộc hàm và hệ tiên đề Armstrong",
      "color": "#2563eb",
      "source": "cau_hoi_on_tap_moi.docx · Câu 38-43",
      "focus": [
        "Phân biệt phụ thuộc hàm sơ cấp, chính quy, trực tiếp và gián tiếp.",
        "Luật phản xạ, tăng trưởng và bắc cầu.",
        "Hiểu cách suy diễn phụ thuộc hàm."
      ],
      "knowledge": [
        {
          "title": "Luật Armstrong cơ bản",
          "body": "Armstrong gồm phản xạ, tăng trưởng và bắc cầu. Đây là nền tảng để chứng minh hoặc suy diễn phụ thuộc hàm.",
          "formula": "Y ⊆ X ⇒ X → Y · X → Y ⇒ XZ → YZ · X → Y, Y → Z ⇒ X → Z"
        },
        {
          "title": "Dấu hiệu trong câu hỏi",
          "body": "Nếu X có một thuộc tính thường hỏi phụ thuộc hàm sơ cấp. Nếu Y có một thuộc tính thường hỏi phụ thuộc hàm chính quy. Nếu X → Y và Y → Z thì X → Z là phụ thuộc gián tiếp/bắc cầu."
        }
      ]
    },
    {
      "id": "eer-uml",
      "title": "EER & UML",
      "name": "EER, UML và thuộc tính mô hình hóa",
      "color": "#b45309",
      "source": "cau_hoi_on_tap_moi.docx · Câu 54-60",
      "focus": [
        "Lớp cha/lớp con, thuộc tính kế thừa và chuyên biệt hóa trong EER.",
        "Thực thể yếu, thuộc tính đa trị và ánh xạ sang quan hệ.",
        "Thành phần lớp UML: thuộc tính, phương thức và trạng thái đối tượng."
      ],
      "knowledge": [
        {
          "title": "EER",
          "body": "EER mở rộng ER bằng kế thừa, chuyên biệt hóa, tổng quát hóa. Lớp con kế thừa thuộc tính của lớp cha và có thể thêm thuộc tính riêng."
        },
        {
          "title": "UML lớp",
          "body": "Biểu đồ lớp UML mô tả lớp, thuộc tính, phương thức và quan hệ giữa các lớp. Thuộc tính thường biểu diễn dữ liệu hoặc trạng thái của đối tượng."
        }
      ]
    }
  ],
  "tips": [
    {
      "title": "CSDL & mô hình",
      "items": [
        "CSDL đúng nghĩa phải có tổ chức, có liên quan logic và được lưu trữ lâu dài.",
        "DBMS không phải phần cứng; vai trò chính là tạo lập, quản lý, truy xuất và bảo vệ dữ liệu.",
        "Three-Schema gồm mức ngoài, mức khái niệm và mức trong.",
        "Thay đổi cách lưu trên đĩa mà không ảnh hưởng chương trình là độc lập dữ liệu vật lý."
      ]
    },
    {
      "title": "RBTV",
      "items": [
        "“Mã riêng biệt/không trùng” là dấu hiệu của ràng buộc liên bộ.",
        "“Lương tối thiểu/tuổi trong khoảng/điểm từ 0 đến 10” là miền giá trị.",
        "“Ngày lập trước ngày xuất”, “ngày xếp lương lớn hơn ngày vào làm” là liên thuộc tính.",
        "“Phải thuộc về danh mục/môn học” là tham chiếu."
      ]
    },
    {
      "title": "Phụ thuộc hàm",
      "items": [
        "X chỉ có một thuộc tính: thường hỏi phụ thuộc hàm sơ cấp.",
        "Y chỉ có một thuộc tính: thường hỏi phụ thuộc hàm chính quy.",
        "X → Y và Y → Z thì X → Z là phụ thuộc gián tiếp/bắc cầu.",
        "Armstrong cơ bản: phản xạ, tăng trưởng, bắc cầu."
      ]
    },
    {
      "title": "EER & UML",
      "items": [
        "Lớp con trong EER kế thừa thuộc tính của lớp cha.",
        "Ràng buộc toàn phần: mỗi thực thể cha phải thuộc ít nhất một lớp con.",
        "Thuộc tính đa trị khi chuyển sang quan hệ nên tách thành quan hệ mới.",
        "Trong biểu đồ lớp, thuộc tính mô tả dữ liệu hoặc trạng thái đối tượng."
      ]
    }
  ],
  "questions": [
    {
      "id": "q-1",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "Khái niệm nào mô tả đúng nhất về cơ sở dữ liệu?",
      "options": [
        "Tập hợp dữ liệu được lưu trữ riêng lẻ, thiếu liên kết logic giữa các dữ liệu.",
        "Tập hợp dữ liệu có tổ chức, liên quan logic và được lưu trữ lâu dài.",
        "Tập hợp các chương trình dùng để xử lý thông tin trong máy tính.",
        "Tập hợp dữ liệu có tổ chức, liên quan logic được lưu trữ tạm thời trong bộ nhớ."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Tập hợp dữ liệu có tổ chức, liên quan logic và được lưu trữ lâu dài.",
      "tag": "Câu 1 · CSDL & mô hình"
    },
    {
      "id": "q-2",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "Hệ quản trị cơ sở dữ liệu có vai trò chính nào sau đây?",
      "options": [
        "Cung cấp môi trường phần cứng cho lưu trữ dữ liệu.",
        "Tạo lập, quản lý, truy xuất và bảo vệ dữ liệu trong CSDL.",
        "Biên dịch các chương trình ứng dụng.",
        "Thiết kế giao diện người dùng cho hệ thống."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Tạo lập, quản lý, truy xuất và bảo vệ dữ liệu trong CSDL.",
      "tag": "Câu 2 · CSDL & mô hình"
    },
    {
      "id": "q-3",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "Đặc trưng quan trọng của phương pháp tiếp cận CSDL là gì?",
      "options": [
        "Mỗi chương trình ứng dụng quản lý dữ liệu riêng biệt.",
        "Dữ liệu được tổ chức tập trung và có thể chia sẻ.",
        "Dữ liệu chỉ phục vụ cho một người dùng.",
        "Dữ liệu được tổ chức tập trung, chỉ phục vụ cho một người dùng."
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Dữ liệu chỉ phục vụ cho một người dùng.",
      "tag": "Câu 3 · CSDL & mô hình"
    },
    {
      "id": "q-4",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "Nguyên nhân chính gây dư thừa dữ liệu trong phương pháp tiếp cận tệp là gì?",
      "options": [
        "Thiếu một hệ quản trị dữ liệu tập trung.",
        "Dữ liệu được lưu trữ lặp lại ở nhiều tệp.",
        "Dung lượng lưu trữ của hệ thống nhỏ.",
        "Tốc độ truy cập dữ liệu thấp."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Dữ liệu được lưu trữ lặp lại ở nhiều tệp.",
      "tag": "Câu 4 · CSDL & mô hình"
    },
    {
      "id": "q-5",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "Kiến trúc Three-Schema được chia thành những mức nào?",
      "options": [
        "Mức vật lý, mức logic và mức chương trình.",
        "Mức ngoài, mức khái niệm và mức trong.",
        "Mức dữ liệu, mức ứng dụng và mức người dùng.",
        "Mức lưu trữ, mức xử lý và mức hiển thị."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Mức ngoài, mức khái niệm và mức trong.",
      "tag": "Câu 5 · CSDL & mô hình"
    },
    {
      "id": "q-6",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "Mức ngoài (External Level) trong Three-Schema dùng để làm gì?",
      "options": [
        "Mô tả cấu trúc vật lý của dữ liệu.",
        "Mô tả cách người dùng nhìn thấy dữ liệu.",
        "Mô tả cấu trúc logic tổng thể của CSDL.",
        "Mô tả cơ chế lưu trữ dữ liệu trên đĩa."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Mô tả cách người dùng nhìn thấy dữ liệu.",
      "tag": "Câu 6 · CSDL & mô hình"
    },
    {
      "id": "q-7",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "Tính độc lập dữ liệu logic cho phép điều gì?",
      "options": [
        "Thay đổi lược đồ khái niệm mà không ảnh hưởng lược đồ ngoài.",
        "Thay đổi cấu trúc vật lý mà không ảnh hưởng logic.",
        "Thay đổi chương trình mà không ảnh hưởng người dùng.",
        "Thay đổi dữ liệu mà không ảnh hưởng truy vấn."
      ],
      "answer": 0,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Thay đổi lược đồ khái niệm mà không ảnh hưởng lược đồ ngoài.",
      "tag": "Câu 7 · CSDL & mô hình"
    },
    {
      "id": "q-8",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "Mô hình ER chủ yếu được sử dụng ở giai đoạn nào?",
      "options": [
        "Thiết kế vật lý cơ sở dữ liệu.",
        "Thiết kế khái niệm cơ sở dữ liệu.",
        "Cài đặt hệ quản trị dữ liệu.",
        "Tối ưu hoá truy vấn dữ liệu."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Thiết kế khái niệm cơ sở dữ liệu.",
      "tag": "Câu 8 · CSDL & mô hình"
    },
    {
      "id": "q-9",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "Quan hệ trong mô hình ER biểu diễn điều gì?",
      "options": [
        "Thuộc tính của một thực thể.",
        "Mối liên kết logic giữa các thực thể.",
        "Tập các giá trị dữ liệu.",
        "Cấu trúc lưu trữ dữ liệu."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Mối liên kết logic giữa các thực thể.",
      "tag": "Câu 9 · CSDL & mô hình"
    },
    {
      "id": "q-10",
      "topic": "rbtv",
      "level": "Cơ bản",
      "prompt": "Khoá chính trong mô hình quan hệ có chức năng gì?",
      "options": [
        "Đảm bảo tính toàn vẹn tham chiếu giữa các bảng.",
        "Xác định duy nhất mỗi bộ trong một quan hệ.",
        "Tăng tốc độ xử lý truy vấn.",
        "Lưu trữ dữ liệu tạm thời."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Xác định duy nhất mỗi bộ trong một quan hệ.",
      "tag": "Câu 10 · RBTV"
    },
    {
      "id": "q-11",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "SQL được sử dụng chủ yếu để làm gì?",
      "options": [
        "Xây dựng cấu trúc phần cứng lưu trữ quan hệ.",
        "Định nghĩa, thao tác và truy vấn dữ liệu quan hệ.",
        "Thiết kế sơ đồ ER.",
        "Xây dựng giao diện ứng dụng."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Định nghĩa, thao tác và truy vấn dữ liệu quan hệ.",
      "tag": "Câu 11 · CSDL & mô hình"
    },
    {
      "id": "q-12",
      "topic": "eer-uml",
      "level": "Cơ bản",
      "prompt": "Điểm khác biệt cơ bản của mô hình EER so với ER là gì?",
      "options": [
        "Hỗ trợ chuyên biệt hoá, tổng quát hoá và kế thừa.",
        "Loại bỏ hoàn toàn khái niệm thực thể.",
        "Chỉ dùng cho hệ cơ sở dữ liệu quan hệ.",
        "Không hỗ trợ khái niệm thiết kế hướng đối tượng."
      ],
      "answer": 0,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào khái niệm EER/UML: Hỗ trợ chuyên biệt hoá, tổng quát hoá và kế thừa.",
      "tag": "Câu 12 · EER & UML"
    },
    {
      "id": "q-13",
      "topic": "eer-uml",
      "level": "Cơ bản",
      "prompt": "Trong mô hình dữ liệu hướng đối tượng, sơ đồ lớp UML dùng để biểu diễn điều gì?",
      "options": [
        "Luồng xử lý dữ liệu trong hệ thống.",
        "Cấu trúc các lớp và mối quan hệ giữa chúng.",
        "Hành vi của đối tượng theo thời gian.",
        "Quá trình giao tiếp giữa các thành phần."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào khái niệm EER/UML: Cấu trúc các lớp và mối quan hệ giữa chúng.",
      "tag": "Câu 13 · EER & UML"
    },
    {
      "id": "q-14",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "CSDL phân tán có đặc điểm nào sau đây?",
      "options": [
        "Dữ liệu được lưu trữ tập trung tại một nút.",
        "Dữ liệu được phân bố trên nhiều nút mạng.",
        "Không cần hệ quản trị dữ liệu.",
        "Chỉ sử dụng cho hệ thống nhỏ."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Dữ liệu được phân bố trên nhiều nút mạng.",
      "tag": "Câu 14 · CSDL & mô hình"
    },
    {
      "id": "q-15",
      "topic": "intro-models",
      "level": "Cơ bản",
      "prompt": "Đặc trưng nổi bật của hệ thống NoSQL là gì?",
      "options": [
        "Dùng lược đồ dữ liệu cố định và lưu trữ dữ liệu chặt chẽ.",
        "Khả năng mở rộng linh hoạt và xử lý dữ liệu lớn phân tán.",
        "Chỉ hỗ trợ truy vấn SQL.",
        "Chỉ lưu trữ dữ liệu dạng bảng."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Khả năng mở rộng linh hoạt và xử lý dữ liệu lớn phân tán.",
      "tag": "Câu 15 · CSDL & mô hình"
    },
    {
      "id": "q-16",
      "topic": "intro-models",
      "level": "Vận dụng",
      "prompt": "Nếu thay đổi cách lưu trữ dữ liệu trên đĩa mà không ảnh hưởng đến chương trình ứng dụng, hệ thống đang đảm bảo loại độc lập nào?",
      "options": [
        "Độc lập dữ liệu logic.",
        "Độc lập dữ liệu vật lý.",
        "Độc lập chương trình.",
        "Độc lập người dùng."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Độc lập dữ liệu vật lý.",
      "tag": "Câu 16 · CSDL & mô hình"
    },
    {
      "id": "q-17",
      "topic": "eer-uml",
      "level": "Vận dụng",
      "prompt": "Khi thiết kế CSDL mức khái niệm, công cụ phù hợp nhất là gì?",
      "options": [
        "Sơ đồ lớp UML.",
        "Mô hình ER hoặc EER.",
        "Lược đồ quan hệ.",
        "Ngôn ngữ SQL."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào khái niệm EER/UML: Mô hình ER hoặc EER.",
      "tag": "Câu 17 · EER & UML"
    },
    {
      "id": "q-18",
      "topic": "intro-models",
      "level": "Vận dụng",
      "prompt": "Một hệ thống web quy mô lớn cần mở rộng nhanh khi số lượng người dùng tăng đột biến, giải pháp phù hợp nhất là gì?",
      "options": [
        "CSDL quan hệ tập trung.",
        "Hệ thống NoSQL phân tán.",
        "Hệ thống tệp truyền thống.",
        "CSDL cá nhân đơn lẻ."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Hệ thống NoSQL phân tán.",
      "tag": "Câu 18 · CSDL & mô hình"
    },
    {
      "id": "q-19",
      "topic": "eer-uml",
      "level": "Vận dụng",
      "prompt": "Trong mô hình EER, khi một thực thể con kế thừa thuộc tính của thực thể cha, điều này thể hiện khái niệm nào?",
      "options": [
        "Kết tập.",
        "Kế thừa.",
        "Liên kết.",
        "Phân mảnh."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào khái niệm EER/UML: Kế thừa.",
      "tag": "Câu 19 · EER & UML"
    },
    {
      "id": "q-20",
      "topic": "intro-models",
      "level": "Vận dụng",
      "prompt": "Nếu người dùng không cần biết dữ liệu được lưu ở nút nào trong CSDL phân tán, hệ thống đã đảm bảo yếu tố nào?",
      "options": [
        "Tính trong suốt truy cập.",
        "Tính trong suốt phân tán.",
        "Tính trong suốt giao dịch.",
        "Tính trong suốt bảo mật."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: Tính trong suốt phân tán.",
      "tag": "Câu 20 · CSDL & mô hình"
    },
    {
      "id": "q-21",
      "topic": "eer-uml",
      "level": "Vận dụng",
      "prompt": "Thuộc tính đa trị trong mô hình ER có đặc điểm nào sau đây?",
      "options": [
        "Mỗi thực thể chỉ có đúng một giá trị cho cùng một thuộc tính.",
        "Một thực thể có thể có nhiều giá trị cho cùng một thuộc tính.",
        "Thuộc tính dùng để định danh thực thể.",
        "Thuộc tính được kế thừa từ thực thể cha."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào khái niệm EER/UML: Một thực thể có thể có nhiều giá trị cho cùng một thuộc tính.",
      "tag": "Câu 21 · EER & UML"
    },
    {
      "id": "q-22",
      "topic": "eer-uml",
      "level": "Vận dụng",
      "prompt": "Thực thể yếu trong mô hình ER được đặc trưng bởi yếu tố nào?",
      "options": [
        "Có khoá chính độc lập với thực thể khác.",
        "Phụ thuộc vào thực thể khác để định danh.",
        "Không có thuộc tính liên kết với thực thể khác.",
        "Là thực thể không tồn tại trong mô hình EER."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào khái niệm EER/UML: Phụ thuộc vào thực thể khác để định danh.",
      "tag": "Câu 22 · EER & UML"
    },
    {
      "id": "q-23",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Ràng buộc toàn vẹn tham chiếu trong mô hình quan hệ nhằm mục đích gì?",
      "options": [
        "Đảm bảo các bộ dữ liệu được sắp xếp duy nhất trong bảng.",
        "Đảm bảo giá trị khoá ngoại tồn tại trong bảng được tham chiếu.",
        "Tăng hiệu năng truy vấn dữ liệu.",
        "Đảm bảo bảng luôn có khoá chính."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Đảm bảo giá trị khoá ngoại tồn tại trong bảng được tham chiếu.",
      "tag": "Câu 23 · RBTV"
    },
    {
      "id": "q-24",
      "topic": "eer-uml",
      "level": "Vận dụng",
      "prompt": "Khi một thuộc tính trong ER có thể nhận nhiều giá trị, cách xử lý phù hợp khi chuyển sang mô hình quan hệ là gì?",
      "options": [
        "Giữ nguyên thuộc tính trong bảng gốc.",
        "Tạo một quan hệ mới chứa thuộc tính đa trị và khoá ngoại tham chiếu.",
        "Giữ lại một giá trị thuộc tính trong mô hình, giá trị này có thể làm khoá.",
        "Gộp thuộc tính vào khoá chính."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào khái niệm EER/UML: Tạo một quan hệ mới chứa thuộc tính đa trị và khoá ngoại tham chiếu.",
      "tag": "Câu 24 · EER & UML"
    },
    {
      "id": "q-25",
      "topic": "intro-models",
      "level": "Vận dụng",
      "prompt": "Trong một hệ thống có yêu cầu truy cập dữ liệu từ nhiều chi nhánh địa lý, giải pháp CSDL nào là hợp lý nhất?",
      "options": [
        "CSDL quan hệ tập trung tại trụ sở chính.",
        "CSDL phân tán trên nhiều nút mạng.",
        "Hệ thống tệp cục bộ truyền thống.",
        "CSDL nhúng trong ứng dụng."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX: CSDL phân tán trên nhiều nút mạng.",
      "tag": "Câu 25 · CSDL & mô hình"
    },
    {
      "id": "q-26",
      "topic": "rbtv",
      "level": "Cơ bản",
      "prompt": "Yếu tố điều kiện của ràng buộc toàn vẹn (RBTV) là gì?",
      "options": [
        "Là phần mô tả hình thức nhằm xác định nội dung cần kiểm tra của RBTV.",
        "Là tập các quan hệ và thuộc tính chịu sự tác động của RBTV.",
        "Là bảng dùng để xác định thao tác nào có thể làm dữ liệu mất nhất quán.",
        "Là cơ chế xử lý dữ liệu sau khi hệ thống phát hiện RBTV bị vi phạm."
      ],
      "answer": 0,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Là phần mô tả hình thức nhằm xác định nội dung cần kiểm tra của RBTV.",
      "tag": "Câu 26 · RBTV"
    },
    {
      "id": "q-27",
      "topic": "rbtv",
      "level": "Cơ bản",
      "prompt": "Yếu tố bối cảnh của ràng buộc toàn vẹn (RBTV) là gì?",
      "options": [
        "Là phần mô tả logic nhằm biểu diễn nội dung của ràng buộc dữ liệu.",
        "Là tập các quan hệ hoặc thuộc tính mà RBTV được xác lập trên đó.",
        "Là bảng liệt kê các khả năng gây ra vi phạm tính toàn vẹn dữ liệu.",
        "Là tập các thao tác xử lý được thực hiện khi RBTV không còn thỏa mãn."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Là tập các quan hệ hoặc thuộc tính mà RBTV được xác lập trên đó.",
      "tag": "Câu 27 · RBTV"
    },
    {
      "id": "q-28",
      "topic": "rbtv",
      "level": "Cơ bản",
      "prompt": "Hành động thích hợp khi phát hiện ra có ràng buộc toàn vẹn bị vi phạm là yếu tố nào?",
      "options": [
        "Là điều kiện dùng để xác định dữ liệu có thỏa mãn RBTV hay không.",
        "Là phạm vi quan hệ và thuộc tính mà RBTV được áp dụng.",
        "Là tập các xử lý hệ thống thực hiện khi phát hiện RBTV bị vi phạm.",
        "Là bảng mô tả những thao tác có nguy cơ làm mất tính toàn vẹn dữ liệu."
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Là tập các xử lý hệ thống thực hiện khi phát hiện RBTV bị vi phạm.",
      "tag": "Câu 28 · RBTV"
    },
    {
      "id": "q-29",
      "topic": "rbtv",
      "level": "Cơ bản",
      "prompt": "Bảng tầm ảnh hưởng của ràng buộc toàn vẹn (RBTV) là gì?",
      "options": [
        "Là tập các quy tắc mô tả ý nghĩa logic của từng ràng buộc toàn vẹn.",
        "Là danh sách các quan hệ và thuộc tính được áp dụng kiểm tra tính toàn vẹn.",
        "Là bảng mô tả các thao tác có thể gây ảnh hưởng đến dữ liệu bị ràng buộc.",
        "Là tập các hành động phục hồi dữ liệu khi hệ thống phát hiện lỗi ràng buộc."
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Là bảng mô tả các thao tác có thể gây ảnh hưởng đến dữ liệu bị ràng buộc.",
      "tag": "Câu 29 · RBTV"
    },
    {
      "id": "q-30",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Xác định kiểu ràng buộc toàn vẹn sau: ‘Mỗi nhân viên có một mã số riêng biệt dùng để phân biệt các nhân viên khác’.",
      "options": [
        "Ràng buộc liên bộ.",
        "Ràng buộc liên thuộc tính.",
        "Ràng buộc miền giá trị.",
        "Ràng buộc liên bộ liên quan hệ."
      ],
      "answer": 0,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Ràng buộc liên bộ.",
      "tag": "Câu 30 · RBTV"
    },
    {
      "id": "q-31",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Xác định kiểu ràng buộc toàn vẹn cho mô tả sau: ‘Lương nhân viên tối thiểu là 2.500.000’.",
      "options": [
        "Ràng buộc liên bộ.",
        "Ràng buộc liên thuộc tính.",
        "Ràng buộc miền giá trị.",
        "Ràng buộc liên bộ liên quan hệ."
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Ràng buộc miền giá trị.",
      "tag": "Câu 31 · RBTV"
    },
    {
      "id": "q-32",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Xác định kiểu ràng buộc toàn vẹn sau: ‘Ngày xếp lương phải lớn hơn ngày vào làm của nhân viên’.",
      "options": [
        "Ràng buộc liên bộ.",
        "Ràng buộc liên thuộc tính.",
        "Ràng buộc miền giá trị.",
        "Ràng buộc liên bộ liên quan hệ."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Ràng buộc liên thuộc tính.",
      "tag": "Câu 32 · RBTV"
    },
    {
      "id": "q-33",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý HDBH, xác định kiểu ràng buộc toàn vẹn sau đây: ‘Mỗi hóa đơn có một số hóa đơn riêng biệt không trùng với hóa đơn khác’.",
      "options": [
        "Ràng buộc liên bộ liên quan hệ.",
        "Ràng buộc liên thuộc tính.",
        "Ràng buộc tham chiếu.",
        "Ràng buộc liên bộ."
      ],
      "answer": 3,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Ràng buộc liên bộ.",
      "tag": "Câu 33 · RBTV"
    },
    {
      "id": "q-34",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý HDBH, xác định kiểu ràng buộc toàn vẹn sau đây: ‘Mỗi bộ của ChiTiet_HD phải có mã hàng thuộc về danh mục hàng’.",
      "options": [
        "Ràng buộc tham chiếu.",
        "Ràng buộc liên bộ.",
        "Ràng buộc liên thuộc tính.",
        "Ràng buộc miền giá trị."
      ],
      "answer": 0,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Ràng buộc tham chiếu.",
      "tag": "Câu 34 · RBTV"
    },
    {
      "id": "q-35",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Xác định kiểu ràng buộc toàn vẹn sau: ‘Các nhân viên có cùng hệ số lương thì có cùng mức lương’.",
      "options": [
        "Ràng buộc tham chiếu.",
        "Ràng buộc liên bộ.",
        "Ràng buộc liên thuộc tính.",
        "Ràng buộc miền giá trị."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Ràng buộc liên bộ.",
      "tag": "Câu 35 · RBTV"
    },
    {
      "id": "q-36",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Xác định kiểu ràng buộc toàn vẹn sau: ‘Ngày lập hóa đơn phải trước hoặc trùng với ngày xuất hàng’.",
      "options": [
        "Ràng buộc tham chiếu.",
        "Ràng buộc liên bộ.",
        "Ràng buộc liên thuộc tính.",
        "Ràng buộc miền giá trị."
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Ràng buộc liên thuộc tính.",
      "tag": "Câu 36 · RBTV"
    },
    {
      "id": "q-37",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Xác định kiểu ràng buộc toàn vẹn sau: ‘Tuổi của nhân viên trong khoảng từ 18 đến 60.",
      "options": [
        "Ràng buộc tham chiếu.",
        "Ràng buộc liên bộ.",
        "Ràng buộc liên thuộc tính.",
        "Ràng buộc miền giá trị."
      ],
      "answer": 3,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Ràng buộc miền giá trị.",
      "tag": "Câu 37 · RBTV"
    },
    {
      "id": "q-38",
      "topic": "fd-armstrong",
      "level": "Vận dụng",
      "prompt": "Cho phụ thuộc hàm X -> Y, trong đó X chỉ có một thuộc tính thì có thể khẳng định đây là phụ thuộc hàm gì?",
      "options": [
        "Phụ thuộc hàm trực tiếp.",
        "Phụ thuộc hàm gián tiếp.",
        "Phụ thuộc hàm sơ cấp.",
        "Phụ thuộc hàm chính quy."
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào định nghĩa phụ thuộc hàm hoặc luật Armstrong: Phụ thuộc hàm sơ cấp.",
      "tag": "Câu 38 · PTH & Armstrong"
    },
    {
      "id": "q-39",
      "topic": "fd-armstrong",
      "level": "Vận dụng",
      "prompt": "Cho phụ thuộc hàm X -> Y, trong đó Y chỉ có một thuộc tính thì có thể khẳng định đây là phụ thuộc hàm gì?",
      "options": [
        "Phụ thuộc hàm trực tiếp.",
        "Phụ thuộc hàm gián tiếp.",
        "Phụ thuộc hàm sơ cấp.",
        "Phụ thuộc hàm chính quy."
      ],
      "answer": 3,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào định nghĩa phụ thuộc hàm hoặc luật Armstrong: Phụ thuộc hàm chính quy.",
      "tag": "Câu 39 · PTH & Armstrong"
    },
    {
      "id": "q-40",
      "topic": "fd-armstrong",
      "level": "Vận dụng",
      "prompt": "Cho phụ thuộc hàm X -> Y và Y -> Z thì X -> Z được gọi là phụ thuộc hàm gì?",
      "options": [
        "Phụ thuộc hàm trực tiếp.",
        "Phụ thuộc hàm gián tiếp.",
        "Phụ thuộc hàm sơ cấp.",
        "Phụ thuộc hàm chính quy."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào định nghĩa phụ thuộc hàm hoặc luật Armstrong: Phụ thuộc hàm gián tiếp.",
      "tag": "Câu 40 · PTH & Armstrong"
    },
    {
      "id": "q-41",
      "topic": "fd-armstrong",
      "level": "Vận dụng",
      "prompt": "Năm 1974, Armstrong đã đưa ra hệ tiên đề cho các phụ thuộc hàm gồm các luật nào?",
      "options": [
        "Luật phản xạ, luật tăng trưởng và luật bắc cầu.",
        "Luật phản xạ, luật tách và luật hợp.",
        "Luật tách, luật hợp và luật bắc cầu.",
        "Luật tăng trưởng, luật bắc cầu và luật giả bắc cầu."
      ],
      "answer": 0,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào định nghĩa phụ thuộc hàm hoặc luật Armstrong: Luật phản xạ, luật tăng trưởng và luật bắc cầu.",
      "tag": "Câu 41 · PTH & Armstrong"
    },
    {
      "id": "q-42",
      "topic": "fd-armstrong",
      "level": "Vận dụng",
      "prompt": "Luật phản xạ trong hệ tiên đề Armstrong được mô tả như thế nào?",
      "options": [
        "Nếu Y ⊆ X thì Y -> X.",
        "Nếu Y ⊆ X thì X -> Y.",
        "Nếu X -> Y thì XZ -> YZ.",
        "Nếu X -> Y thì Y -> X."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào định nghĩa phụ thuộc hàm hoặc luật Armstrong: Nếu Y ⊆ X thì X -> Y.",
      "tag": "Câu 42 · PTH & Armstrong"
    },
    {
      "id": "q-43",
      "topic": "fd-armstrong",
      "level": "Vận dụng",
      "prompt": "Luật tăng trưởng (gia tăng) trong hệ tiên đề Armstrong được mô tả như thế nào?",
      "options": [
        "Nếu XZ -> YZ thì X -> Y.",
        "Nếu X -> Y và Z -> Y thì XZ -> Y.",
        "Nếu X -> Y thì XZ -> YZ.",
        "Nếu XZ -> YZ thì YZ -> XZ."
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào định nghĩa phụ thuộc hàm hoặc luật Armstrong: Nếu X -> Y thì XZ -> YZ.",
      "tag": "Câu 43 · PTH & Armstrong"
    },
    {
      "id": "q-44",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý Sinh Viên, xác định kiểu ràng buộc toàn vẹn sau đây: ‘Mỗi môn học có một mã riêng biệt không trùng với môn học khác’.",
      "options": [
        "Liên bộ.",
        "Tham chiếu.",
        "Liên thuộc tính.",
        "Liên bộ – liên quan hệ."
      ],
      "answer": 0,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Liên bộ.",
      "tag": "Câu 44 · RBTV"
    },
    {
      "id": "q-45",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý Sinh Viên, xác định kiểu ràng buộc toàn vẹn sau đây: ‘Điểm học phần nhận giá trị trong khoảng từ 0 đến 10’.",
      "options": [
        "Liên bộ.",
        "Tham chiếu.",
        "Liên thuộc tính.",
        "Miền giá trị."
      ],
      "answer": 3,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Miền giá trị.",
      "tag": "Câu 45 · RBTV"
    },
    {
      "id": "q-46",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý Sinh Viên, xác định kiểu ràng buộc toàn vẹn sau đây: ‘Điểm học phần lớn hơn hoặc bằng 9 thì xếp loại Xuất sắc’.",
      "options": [
        "Liên bộ.",
        "Tham chiếu.",
        "Liên thuộc tính.",
        "Liên thuộc tính – liên quan hệ."
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Liên thuộc tính.",
      "tag": "Câu 46 · RBTV"
    },
    {
      "id": "q-47",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý Sinh Viên, xác định kiểu ràng buộc toàn vẹn sau đây: ‘Trong quan hệ Môn học, Học kỳ nhận các giá trị từ 1 đến 6’.",
      "options": [
        "Liên bộ.",
        "Liên thuộc tính.",
        "Tham chiếu.",
        "Miền giá trị."
      ],
      "answer": 3,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Miền giá trị.",
      "tag": "Câu 47 · RBTV"
    },
    {
      "id": "q-48",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý Sinh Viên, xác định kiểu ràng buộc toàn vẹn sau đây: ‘Mỗi điểm học phần phải thuộc về một môn học’.",
      "options": [
        "Liên bộ.",
        "Tham chiếu.",
        "Liên thuộc tính.",
        "Miền giá trị."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: Tham chiếu.",
      "tag": "Câu 48 · RBTV"
    },
    {
      "id": "q-49",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý Sinh Viên, xác định bối cảnh của ràng buộc toàn vẹn sau đây: ‘Mỗi môn học có một mã riêng biệt không trùng với môn học khác’.",
      "options": [
        "SinhVien.",
        "MonHoc.",
        "DiemHP.",
        "SinhVien, MonHoc."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: MonHoc.",
      "tag": "Câu 49 · RBTV"
    },
    {
      "id": "q-50",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý Sinh Viên, xác định bối cảnh của ràng buộc toàn vẹn sau đây: ‘Điểm học phần nhận giá trị trong khoảng từ 0 đến 10’.",
      "options": [
        "SinhVien.",
        "MonHoc.",
        "DiemHP.",
        "SinhVien, MonHoc."
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: DiemHP.",
      "tag": "Câu 50 · RBTV"
    },
    {
      "id": "q-51",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý Sinh Viên, xác định bối cảnh của ràng buộc toàn vẹn sau đây: ‘Mỗi điểm học phần phải thuộc về một sinh viên của quan hệ SinhVien’.",
      "options": [
        "SinhVien, MonHoc.",
        "SinhVien, DiemHP.",
        "MonHoc, DiemHP.",
        "SinhVien."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: SinhVien, DiemHP.",
      "tag": "Câu 51 · RBTV"
    },
    {
      "id": "q-52",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý Sinh Viên, xác định bối cảnh của ràng buộc toàn vẹn sau đây: ‘Học kỳ nhận các giá trị từ 1 đến 6’.",
      "options": [
        "SinhVien.",
        "MonHoc, SinhVien.",
        "SinhVien, DiemHP.",
        "MonHoc."
      ],
      "answer": 3,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: MonHoc.",
      "tag": "Câu 52 · RBTV"
    },
    {
      "id": "q-53",
      "topic": "rbtv",
      "level": "Vận dụng",
      "prompt": "Cho lược đồ CSDL Quản lý Sinh Viên, xác định bối cảnh của ràng buộc toàn vẹn sau đây: ‘Mỗi điểm học phần phải thuộc về một môn học của quan hệ MonHoc’.",
      "options": [
        "SinhVien.",
        "MonHoc, SinhVien.",
        "MonHoc, DiemHP.",
        "SinhVien, DiemHP."
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Nhận diện đúng kiểu/bối cảnh RBTV: MonHoc, DiemHP.",
      "tag": "Câu 53 · RBTV"
    },
    {
      "id": "q-54",
      "topic": "fd-armstrong",
      "level": "Vận dụng",
      "prompt": "Một lược đồ quan hệ R ở dạng chuẩn 2NF khi nào?",
      "options": [
        "R ở dạng chuẩn 1NF và mỗi thuộc tính không khóa của R phụ thuộc hàm đầy đủ vào khóa chính.",
        "R ở dạng chuẩn 1NF và các thuộc tính không khóa không phụ thuộc bắc cầu vào khóa chính.",
        "R ở dạng chuẩn 1NF và toàn bộ các miền có mặt trong R đều là giá trị nguyên tố.",
        "R ở dạng chuẩn 1NF và mọi thuộc tính khóa đều phụ thuộc lẫn nhau."
      ],
      "answer": 0,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào định nghĩa phụ thuộc hàm hoặc luật Armstrong: R ở dạng chuẩn 1NF và mỗi thuộc tính không khóa của R phụ thuộc hàm đầy đủ vào khóa chính.",
      "tag": "Câu 54 · PTH & Armstrong"
    },
    {
      "id": "q-55",
      "topic": "fd-armstrong",
      "level": "Vận dụng",
      "prompt": "Một lược đồ quan hệ R ở dạng chuẩn 3NF khi nào?",
      "options": [
        "R ở dạng chuẩn 2NF và toàn bộ các miền có mặt trong R đều là giá trị nguyên tố.",
        "R ở dạng chuẩn 2NF và mỗi thuộc tính không khóa của R không phụ thuộc hàm bắc cầu vào khóa chính.",
        "R ở dạng chuẩn 2NF và mỗi thuộc tính không khóa của R phụ thuộc hàm đầy đủ vào khóa chính.",
        "R ở dạng chuẩn 2NF và mọi thuộc tính đều tham gia vào ít nhất một khóa."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào định nghĩa phụ thuộc hàm hoặc luật Armstrong: R ở dạng chuẩn 2NF và mỗi thuộc tính không khóa của R không phụ thuộc hàm bắc cầu vào khóa chính.",
      "tag": "Câu 55 · PTH & Armstrong"
    },
    {
      "id": "q-56",
      "topic": "fd-armstrong",
      "level": "Vận dụng",
      "prompt": "Một lược đồ quan hệ R ở dạng chuẩn BCNF khi nào?",
      "options": [
        "Với mọi phụ thuộc hàm X -> A thỏa trên R, nếu A thuộc X thì X là một khóa của R.",
        "Với mọi phụ thuộc hàm X -> A thỏa trên R, nếu A không thuộc X thì X là một khóa của R.",
        "Với mọi phụ thuộc hàm X -> A thỏa trên R, nếu A không thuộc X thì X không là một khóa của R.",
        "Với mọi phụ thuộc hàm X -> A thỏa trên R, nếu A thuộc X thì A là khóa của R."
      ],
      "answer": 1,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào định nghĩa phụ thuộc hàm hoặc luật Armstrong: Với mọi phụ thuộc hàm X -> A thỏa trên R, nếu A không thuộc X thì X là một khóa của R.",
      "tag": "Câu 56 · PTH & Armstrong"
    },
    {
      "id": "q-57",
      "topic": "fd-armstrong",
      "level": "Vận dụng",
      "prompt": "Trong một sơ đồ quan hệ, thuộc tính không khóa là các thuộc tính nào trong các phương án sau?",
      "options": [
        "Là các thuộc tính xuất hiện trong ít nhất một khóa của quan hệ.",
        "Là các thuộc tính chỉ xuất hiện ở vế phải của các phụ thuộc hàm.",
        "Là các thuộc tính chỉ xuất hiện ở vế trái của các phụ thuộc hàm.",
        "Là các thuộc tính không tham gia vào bất kỳ khóa nào của quan hệ."
      ],
      "answer": 3,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào định nghĩa phụ thuộc hàm hoặc luật Armstrong: Là các thuộc tính không tham gia vào bất kỳ khóa nào của quan hệ.",
      "tag": "Câu 57 · PTH & Armstrong"
    },
    {
      "id": "q-58",
      "topic": "eer-uml",
      "level": "Vận dụng",
      "prompt": "Trong mô hình CSDL hướng đối tượng, thành phần nào mô tả hành động hoặc chức năng của đối tượng?",
      "options": [
        "Thuộc tính",
        "Định danh",
        "Hành vi",
        "Trạng thái"
      ],
      "answer": 2,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào khái niệm EER/UML: Hành vi",
      "tag": "Câu 58 · EER & UML"
    },
    {
      "id": "q-59",
      "topic": "eer-uml",
      "level": "Vận dụng",
      "prompt": "Khái niệm nào dùng để mô tả một tập hợp các đối tượng có cùng cấu trúc và hành vi?",
      "options": [
        "Lớp",
        "Hàm",
        "Gói",
        "Biến"
      ],
      "answer": 0,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào khái niệm EER/UML: Lớp",
      "tag": "Câu 59 · EER & UML"
    },
    {
      "id": "q-60",
      "topic": "eer-uml",
      "level": "Vận dụng",
      "prompt": "Trong biểu đồ lớp, thành phần nào dùng để mô tả dữ liệu hoặc trạng thái của đối tượng?",
      "options": [
        "Thuộc tính",
        "Thông điệp",
        "Giao diện",
        "Phương thức"
      ],
      "answer": 0,
      "explanation": "Theo đáp án màu đỏ trong file DOCX. Dựa vào khái niệm EER/UML: Thuộc tính",
      "tag": "Câu 60 · EER & UML"
    }
  ],
  "meta": {
    "source": "cau_hoi_on_tap_moi.docx",
    "count": 60,
    "usedBlock": "HA/TA only",
    "ignoredBlocks": [
      "HB/TB"
    ]
  }
};
