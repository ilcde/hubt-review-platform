"use strict";

const csdlQuestionData = window.CSDL_QUESTION_DATA || null;
const cppQuestionData = window.CPP_QUESTION_DATA || null;
const pythonQuestionData = window.PYTHON_QUESTION_DATA || null;
const tin2QuestionData = window.TIN2_QUESTION_DATA || null;

const defaultTopics = [
  {
    id: "erm",
    title: "ERM",
    name: "Mô hình Thực thể - Liên kết",
    color: "#0f766e",
    source: "Dạng 1 trong PDF",
    focus: [
      "Xác định tập thực thể, thuộc tính và khóa.",
      "Nhận diện mối liên kết và bản số 1-1, 1-n, n-n.",
      "Chuyển mô hình ER sang lược đồ quan hệ."
    ],
    knowledge: [
      {
        title: "Cách bắt đầu bài ERM",
        body: "Gạch chân danh từ quan trọng để tìm thực thể, động từ để tìm liên kết, tính chất mô tả để tìm thuộc tính.",
        bullets: ["Thực thể thường có nhiều bản ghi.", "Khóa phải phân biệt được từng bản thể.", "Liên kết n-n thường thành bảng riêng khi chuyển sang quan hệ."]
      },
      {
        title: "Chuyển ER sang bảng",
        body: "Mỗi tập thực thể mạnh thành một bảng. Quan hệ 1-n đưa khóa chính phía 1 sang phía n làm khóa ngoại. Quan hệ n-n tạo bảng trung gian.",
        formula: "A(MaA, ...) ; B(MaB, MaA FK, ...) ; A_B(MaA FK, MaB FK, ThuocTinhLienKet)"
      }
    ]
  },
  {
    id: "ra",
    title: "Đại số quan hệ",
    name: "Relational Algebra",
    color: "#2563eb",
    source: "Dạng 2 trong PDF",
    focus: [
      "Phép chọn σ, phép chiếu π, phép kết ⋈.",
      "Hợp, giao, hiệu, tích Descartes.",
      "Phép chia ÷ cho câu hỏi kiểu tất cả."
    ],
    knowledge: [
      {
        title: "Nhóm phép hay gặp",
        body: "Chọn lọc dòng dùng σ, chọn cột dùng π, ghép bảng theo cột chung dùng ⋈. Câu có chữ 'tất cả' thường nghĩ đến phép chia.",
        formula: "π_HoTen(σ_GioiTinh='Nam' ∧ DiaChi='TP.HCM'(HOCVIEN))"
      },
      {
        title: "Điều kiện dùng phép tập hợp",
        body: "Hợp, giao, hiệu chỉ áp dụng trực tiếp khi hai quan hệ khả hợp: cùng số thuộc tính và miền giá trị tương ứng."
      }
    ]
  },
  {
    id: "sql",
    title: "SQL",
    name: "Ngôn ngữ truy vấn SQL",
    color: "#b45309",
    source: "Dạng 3 trong PDF",
    focus: [
      "DDL: CREATE TABLE kèm PK, FK, CHECK, DEFAULT.",
      "SELECT, WHERE, ORDER BY, GROUP BY, HAVING, subquery.",
      "DML: INSERT, UPDATE, DELETE."
    ],
    knowledge: [
      {
        title: "Thứ tự viết SELECT",
        body: "SELECT cột, FROM bảng, JOIN nếu cần, WHERE lọc dòng, GROUP BY gom nhóm, HAVING lọc nhóm, ORDER BY sắp xếp.",
        formula: "SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ..."
      },
      {
        title: "DDL và DML",
        body: "DDL định nghĩa cấu trúc bảng và ràng buộc. DML thao tác dữ liệu đang có trong bảng.",
        bullets: ["CREATE TABLE thuộc DDL.", "INSERT, UPDATE, DELETE thuộc DML.", "FOREIGN KEY đảm bảo tham chiếu hợp lệ."]
      }
    ]
  },
  {
    id: "rbtv",
    title: "RBTV",
    name: "Ràng buộc toàn vẹn",
    color: "#7c3aed",
    source: "Dạng 4 trong PDF",
    focus: [
      "Phân loại miền giá trị, liên bộ, liên thuộc tính, tham chiếu, liên quan hệ.",
      "Mô tả đủ điều kiện, bối cảnh, bảng tầm ảnh hưởng, hành động.",
      "Lập ma trận tác động thêm, xóa, sửa."
    ],
    knowledge: [
      {
        title: "4 phần khi mô tả RBTV",
        body: "Một ràng buộc tốt phải nêu điều kiện, bối cảnh, bảng tầm ảnh hưởng và hành động khi vi phạm.",
        bullets: ["Điều kiện: quy tắc cần luôn đúng.", "Bối cảnh: bảng hoặc nhóm bảng liên quan.", "Hành động: thường là từ chối cập nhật."]
      },
      {
        title: "Nhận diện nhanh loại RBTV",
        body: "Một cột có miền giá trị là miền giá trị; so sánh nhiều cột cùng dòng là liên thuộc tính; tham chiếu giữa bảng là tham chiếu."
      }
    ]
  },
  {
    id: "design",
    title: "Thiết kế CSDL",
    name: "Lý thuyết thiết kế CSDL",
    color: "#15803d",
    source: "Dạng 5 trong PDF",
    focus: [
      "Bao đóng X+, chứng minh phụ thuộc hàm.",
      "Phủ tối thiểu, khóa dự tuyển.",
      "Dạng chuẩn 1NF, 2NF, 3NF, BCNF và tách không mất mát."
    ],
    knowledge: [
      {
        title: "Tính bao đóng X+",
        body: "Bắt đầu với X, lặp qua các phụ thuộc hàm. Nếu vế trái nằm trong bao đóng thì thêm vế phải. Dừng khi không thêm được thuộc tính mới.",
        formula: "X+ = X; nếu Y ⊆ X+ và Y → Z thì X+ = X+ ∪ Z"
      },
      {
        title: "Dạng chuẩn",
        body: "2NF loại phụ thuộc bộ phận vào một phần khóa. 3NF kiểm soát phụ thuộc bắc cầu. BCNF yêu cầu vế trái của mọi phụ thuộc hàm không tầm thường là siêu khóa."
      }
    ]
  }
];

let topics = [];

const defaultTips = [
  {
    title: "ERM",
    items: [
      "Danh từ nhiều lần xuất hiện trong đề thường là thực thể: Sinh viên, Môn học, Phiếu mượn, Khách hàng.",
      "Thuộc tính khóa nên ổn định và duy nhất: MaSV, MaMH, MaKH tốt hơn HoTen.",
      "Quan hệ n-n gần như luôn tạo bảng trung gian khi chuyển sang lược đồ quan hệ."
    ]
  },
  {
    title: "Đại số quan hệ",
    items: [
      "Câu có 'thỏa mãn điều kiện' nghĩ đến σ trước.",
      "Câu có 'liệt kê tên/mã/cột' nghĩ đến π sau cùng để lấy đúng cột.",
      "Câu có 'tất cả các' là tín hiệu mạnh của phép chia ÷."
    ]
  },
  {
    title: "SQL",
    items: [
      "WHERE lọc từng dòng trước khi gom nhóm; HAVING lọc kết quả sau GROUP BY.",
      "Khóa ngoại phải tham chiếu tới khóa chính hoặc khóa duy nhất của bảng khác.",
      "UPDATE và DELETE trong bài thi nên luôn kiểm tra điều kiện WHERE."
    ]
  },
  {
    title: "RBTV",
    items: [
      "Miền giá trị chỉ nhìn một thuộc tính; liên thuộc tính nhìn nhiều thuộc tính trong cùng một dòng.",
      "Ràng buộc tham chiếu liên quan tới tồn tại bản ghi ở bảng được tham chiếu.",
      "Bảng tầm ảnh hưởng thường xét thao tác Thêm, Xóa, Sửa trên mọi bảng có liên quan."
    ]
  },
  {
    title: "Thiết kế CSDL",
    items: [
      "Tính khóa: thuộc tính không xuất hiện ở vế phải thường phải có mặt trong khóa.",
      "Phủ tối thiểu: tách vế phải đơn thuộc tính, rút vế trái, bỏ phụ thuộc dư.",
      "Tách bảng phải kiểm tra không mất mát và ưu tiên bảo toàn phụ thuộc."
    ]
  }
];

let tips = [];

const iconPaths = {
  "layout-dashboard": '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  timer: '<path d="M10 2h4"/><path d="M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
  "list-checks": '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  "book-open": '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  sparkles: '<path d="m12 3-1.9 5.8L4 11l6.1 2.2L12 19l1.9-5.8L20 11l-6.1-2.2z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/>',
  chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
  trophy: '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0z"/><path d="M5 5H3v3a4 4 0 0 0 4 4"/><path d="M19 5h2v3a4 4 0 0 1-4 4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 7.3A9 9 0 1 1 12 3z"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.check}</svg>`;
}

function q(topic, level, prompt, options, answer, explanation, tag = "") {
  const idNumber = questionSeed++;
  const shift = idNumber % options.length;
  const rotatedOptions = options.map((_, index) => options[(index - shift + options.length) % options.length]);
  return {
    id: `${topic}-${idNumber}`,
    topic,
    level,
    prompt,
    options: rotatedOptions,
    answer: (answer + shift) % options.length,
    explanation,
    tag
  };
}

let questionSeed = 1;

function buildQuestions() {
  const bank = [];
  const add = (...args) => bank.push(q(...args));

  const erScenarios = [
    {
      domain: "quản lý thư viện",
      entities: "DOCGIA, SACH, PHIEUMUON",
      keyEntity: "DOCGIA",
      key: "MaDocGia",
      rel: "DOCGIA - PHIEUMUON",
      card: "1-n",
      mn: "PHIEUMUON - SACH",
      bridge: "CT_PHIEUMUON"
    },
    {
      domain: "quản lý khách sạn",
      entities: "KHACHHANG, PHONG, PHIEUDAT",
      keyEntity: "PHONG",
      key: "MaPhong",
      rel: "KHACHHANG - PHIEUDAT",
      card: "1-n",
      mn: "PHIEUDAT - PHONG",
      bridge: "CT_DATPHONG"
    },
    {
      domain: "quản lý bán hàng",
      entities: "KHACHHANG, HOADON, SANPHAM",
      keyEntity: "HOADON",
      key: "MaHD",
      rel: "KHACHHANG - HOADON",
      card: "1-n",
      mn: "HOADON - SANPHAM",
      bridge: "CT_HOADON"
    },
    {
      domain: "đăng ký học phần",
      entities: "SINHVIEN, MONHOC, DANGKY",
      keyEntity: "SINHVIEN",
      key: "MaSV",
      rel: "SINHVIEN - DANGKY",
      card: "1-n",
      mn: "SINHVIEN - MONHOC",
      bridge: "DANGKY"
    },
    {
      domain: "quản lý phòng khám",
      entities: "BENHNHAN, BACSI, PHIEUKHAM",
      keyEntity: "BENHNHAN",
      key: "MaBN",
      rel: "BENHNHAN - PHIEUKHAM",
      card: "1-n",
      mn: "BACSI - BENHNHAN",
      bridge: "PHIEUKHAM"
    },
    {
      domain: "quản lý kho hàng",
      entities: "NHACUNGCAP, PHIEUNHAP, VATTU",
      keyEntity: "VATTU",
      key: "MaVT",
      rel: "NHACUNGCAP - PHIEUNHAP",
      card: "1-n",
      mn: "PHIEUNHAP - VATTU",
      bridge: "CT_PHIEUNHAP"
    }
  ];

  erScenarios.forEach((s) => {
    add("erm", "Cơ bản", `Trong bài toán ${s.domain}, tập thực thể hợp lý nhất là gì?`, [
      s.entities,
      "Ma, Ten, DiaChi",
      "Them, Xoa, Sua",
      "TongTien, SoLuong, NgayLap"
    ], 0, "Tập thực thể là các đối tượng có nhiều bản thể cần quản lý, không phải thao tác hay thuộc tính đơn lẻ.", "thực thể");

    add("erm", "Cơ bản", `Với thực thể ${s.keyEntity}, thuộc tính nào phù hợp nhất để làm khóa chính?`, [
      s.key,
      "HoTen",
      "DiaChi",
      "GhiChu"
    ], 0, "Khóa chính cần định danh duy nhất và ổn định cho từng bản ghi.", "khóa");

    add("erm", "Vận dụng", `Mối liên kết ${s.rel} trong bài toán ${s.domain} thường có bản số nào?`, [
      s.card,
      "n-n",
      "1-1",
      "0-0"
    ], 0, "Một bản ghi phía trước có thể phát sinh nhiều bản ghi nghiệp vụ phía sau, còn mỗi phiếu thường thuộc về một chủ thể.", "bản số");

    add("erm", "Vận dụng", `Khi chuyển liên kết n-n ${s.mn} sang lược đồ quan hệ, cách làm đúng là gì?`, [
      `Tạo bảng trung gian ${s.bridge} chứa khóa của hai phía và thuộc tính liên kết nếu có`,
      "Gộp toàn bộ thuộc tính vào một bảng duy nhất",
      "Bỏ một trong hai khóa chính",
      "Chỉ vẽ liên kết, không cần tạo bảng"
    ], 0, "Liên kết n-n phải chuyển thành bảng quan hệ riêng để biểu diễn nhiều bản ghi ghép giữa hai phía.", "chuyển đổi");
  });

  [
    ["Cơ bản", "Thuộc tính đa trị trong ERM nên chuyển sang quan hệ như thế nào?", ["Tạo bảng riêng gồm khóa của thực thể chủ và giá trị thuộc tính đa trị", "Để nhiều giá trị trong một ô", "Xóa thuộc tính đó", "Biến thành khóa ngoại của mọi bảng"], 0, "Một ô trong mô hình quan hệ nên chứa giá trị nguyên tử, nên thuộc tính đa trị cần tách bảng."],
    ["Cơ bản", "Trong sơ đồ ER, hình thoi thường biểu diễn thành phần nào?", ["Mối liên kết", "Tập thực thể", "Thuộc tính", "Khóa chính"], 0, "Theo ký pháp ER truyền thống, quan hệ/liên kết được biểu diễn bằng hình thoi."],
    ["Cơ bản", "Thuộc tính khóa trong ERM có vai trò gì?", ["Phân biệt duy nhất các bản thể của một tập thực thể", "Mô tả giao diện nhập liệu", "Tạo màu cho sơ đồ", "Thay thế mọi thuộc tính khác"], 0, "Khóa giúp nhận diện duy nhất từng bản thể."],
    ["Vận dụng", "Quan hệ 1-n khi chuyển sang bảng thường đặt khóa ngoại ở đâu?", ["Ở bảng phía n", "Ở bảng phía 1", "Ở cả hai bảng nhưng không ràng buộc", "Không cần khóa ngoại"], 0, "Bảng phía n có nhiều dòng tham chiếu tới một dòng phía 1."],
    ["Vận dụng", "Quan hệ 1-1 bắt buộc cả hai phía có thể chuyển như thế nào?", ["Gộp hai bảng nếu chúng có cùng vòng đời dữ liệu", "Luôn tạo bảng trung gian n-n", "Luôn xóa một bảng", "Không được dùng khóa ngoại"], 0, "Với 1-1, có thể gộp hoặc đặt khóa ngoại tùy tính bắt buộc và vòng đời dữ liệu."],
    ["Khó", "Thực thể yếu thường được nhận diện bởi dấu hiệu nào?", ["Không tự định danh đầy đủ nếu thiếu thực thể chủ", "Có quá nhiều thuộc tính mô tả", "Luôn có khóa chính là số tự tăng", "Không được tham gia liên kết"], 0, "Thực thể yếu phụ thuộc định danh hoặc tồn tại vào thực thể chủ."],
    ["Khó", "Nếu liên kết có thuộc tính riêng như SoLuong trong HOADON - SANPHAM, thuộc tính đó nên đặt ở đâu khi chuyển bảng?", ["Bảng trung gian chi tiết hóa đơn", "Bảng SANPHAM", "Bảng HOADON", "Bảng KHACHHANG"], 0, "Thuộc tính của liên kết n-n thuộc về bảng trung gian."],
    ["Cơ bản", "Trong mô tả nghiệp vụ, 'mỗi sinh viên có một mã sinh viên duy nhất' giúp xác định gì?", ["Khóa của thực thể SINHVIEN", "Bản số của mọi quan hệ", "Thuộc tính đa trị", "Phép chiếu"], 0, "Cụm 'duy nhất' thường chỉ khóa hoặc ràng buộc duy nhất."],
    ["Vận dụng", "Một phiếu mượn có nhiều sách và một sách xuất hiện trên nhiều phiếu mượn. Quan hệ này là gì?", ["n-n", "1-1", "1-n từ sách sang phiếu", "Không có quan hệ"], 0, "Hai phía đều có thể xuất hiện nhiều lần nên là n-n."],
    ["Cơ bản", "Kết quả cuối của bước chuyển ER sang mô hình quan hệ là gì?", ["Các lược đồ bảng cùng khóa chính, khóa ngoại", "Một đoạn văn nghiệp vụ", "Một danh sách phép chọn σ", "Một câu lệnh UPDATE"], 0, "Chuyển ER sang quan hệ nhằm tạo các bảng tương ứng."],
    ["Khó", "Trong bài ERM, bản số tối thiểu 0 thể hiện ý nghĩa gì?", ["Sự tham gia là không bắt buộc", "Quan hệ luôn sai", "Không tồn tại thực thể", "Thuộc tính là khóa"], 0, "Bản số tối thiểu 0 cho biết một bản thể có thể chưa tham gia liên kết."],
    ["Vận dụng", "Nếu GIANGVIEN quản lý duy nhất một KHOA và mỗi KHOA có một trưởng khoa, bản số phù hợp nhất là gì?", ["1-1", "1-n", "n-n", "Không xác định được vì thiếu thuộc tính"], 0, "Mỗi phía liên hệ tối đa một bản thể phía kia nên là 1-1."],
    ["Cơ bản", "Đâu là ví dụ thuộc tính của thực thể SINHVIEN?", ["HoTen", "DANGKY", "MONHOC", "HOC"], 0, "HoTen mô tả sinh viên; các lựa chọn còn lại là thực thể hoặc liên kết."],
    ["Vận dụng", "Trong mô hình bán hàng, HOADON và SANPHAM tạo bảng CT_HOADON. Khóa chính hợp lý của CT_HOADON là gì?", ["(MaHD, MaSP)", "MaKH", "TenSP", "NgayLap"], 0, "Bảng trung gian thường lấy tổ hợp khóa của hai bảng cha làm khóa chính."],
    ["Khó", "Khi một thuộc tính có thể tách thành Ho, TenDem, Ten, nó được gọi là gì trong ERM?", ["Thuộc tính phức hợp", "Thuộc tính khóa ngoại", "Thuộc tính dẫn xuất", "Tập thực thể yếu"], 0, "Thuộc tính phức hợp có thể phân rã thành các thuộc tính con."]
  ].forEach((item) => add("erm", ...item, "ERM"));

  const algebraQs = [
    ["Cơ bản", "Phép σ trong đại số quan hệ dùng để làm gì?", ["Lọc các dòng thỏa mãn điều kiện", "Lấy ra một số cột", "Gộp hai quan hệ theo khóa", "Đổi tên bảng"], 0, "σ là phép chọn, tác động lên các bộ/dòng."],
    ["Cơ bản", "Phép π trong đại số quan hệ dùng để làm gì?", ["Lấy ra các thuộc tính/cột cần thiết", "Lọc dòng theo điều kiện", "Tạo tích Descartes", "Kiểm tra khóa ngoại"], 0, "π là phép chiếu, chọn các cột."],
    ["Cơ bản", "Biểu thức nào lấy các học viên Nam ở TP.HCM từ HOCVIEN?", ["σ_GioiTinh='Nam' ∧ DiaChi='TP.HCM'(HOCVIEN)", "π_GioiTinh='Nam'(HOCVIEN)", "HOCVIEN ÷ TP.HCM", "HOCVIEN ∪ TP.HCM"], 0, "Điều kiện lọc dòng đặt trong phép chọn σ."],
    ["Cơ bản", "Biểu thức nào chỉ lấy MaSV và HoTen từ SINHVIEN?", ["π_MaSV,HoTen(SINHVIEN)", "σ_MaSV,HoTen(SINHVIEN)", "SINHVIEN ⋈ HoTen", "SINHVIEN - HoTen"], 0, "Lấy cột dùng phép chiếu π."],
    ["Vận dụng", "Muốn lấy tên sinh viên đã đăng ký môn CSDL, thứ tự tư duy hợp lý là gì?", ["Kết SINHVIEN với DANGKY/MONHOC, chọn TenMH='CSDL', chiếu HoTen", "Chỉ chiếu HoTen từ SINHVIEN", "Lấy SINHVIEN ∪ MONHOC", "Dùng phép chia với HOADON"], 0, "Cần ghép bảng để biết sinh viên gắn với môn nào, sau đó lọc và chiếu."],
    ["Cơ bản", "Điều kiện để dùng trực tiếp phép hợp ∪ giữa hai quan hệ là gì?", ["Hai quan hệ khả hợp", "Hai quan hệ phải có cùng khóa ngoại", "Hai quan hệ phải khác tên thuộc tính hoàn toàn", "Một quan hệ phải rỗng"], 0, "Phép tập hợp yêu cầu cùng số thuộc tính và miền giá trị tương ứng."],
    ["Vận dụng", "SINHVIEN - π_MaSV(DANGKY) diễn đạt gần nhất điều gì nếu hai quan hệ cùng thuộc tính MaSV?", ["Sinh viên chưa đăng ký", "Sinh viên đăng ký tất cả môn", "Mọi sinh viên và mọi môn", "Sinh viên có điểm cao nhất"], 0, "Hiệu lấy phần thuộc quan hệ đầu nhưng không thuộc quan hệ sau."],
    ["Cơ bản", "Phép ⋈ thường dùng khi nào?", ["Kết hợp dữ liệu từ hai bảng dựa trên thuộc tính chung", "Xóa bộ trùng lặp trong phép chiếu", "Lọc các dòng có điều kiện số học", "Tạo ràng buộc CHECK"], 0, "Join ghép quan hệ theo điều kiện hoặc thuộc tính chung."],
    ["Khó", "Câu 'tìm sinh viên học tất cả các môn bắt buộc' thường dùng phép nào?", ["Phép chia ÷", "Phép chọn σ", "Tích Descartes ×", "Đổi tên ρ"], 0, "Từ khóa 'tất cả' là dấu hiệu điển hình của phép chia."],
    ["Vận dụng", "π_HoTen(SINHVIEN ⋈ DANGKY) có thể gây vấn đề gì nếu thiếu điều kiện join rõ ràng?", ["Có thể ghép sai hoặc thành tích Descartes nếu không có thuộc tính chung/điều kiện", "Luôn trả về bảng rỗng", "Luôn là phép chia", "Không thể chiếu sau join"], 0, "Join cần thuộc tính chung hoặc điều kiện nối đúng nghĩa nghiệp vụ."],
    ["Cơ bản", "Phép giao ∩ trả về kết quả nào?", ["Các bộ có mặt trong cả hai quan hệ", "Các bộ chỉ có ở quan hệ thứ nhất", "Tất cả cặp kết hợp giữa hai quan hệ", "Các cột được chọn"], 0, "Giao là phần chung của hai quan hệ khả hợp."],
    ["Cơ bản", "Phép tích Descartes × tạo ra gì?", ["Mọi cặp kết hợp giữa bộ của hai quan hệ", "Các bộ thỏa điều kiện WHERE", "Danh sách thuộc tính khóa", "Một bảng trung gian bắt buộc"], 0, "Tích Descartes ghép mọi dòng của quan hệ A với mọi dòng của quan hệ B."],
    ["Vận dụng", "Biểu thức σ_Diem>=8(DANGKY) rồi π_MaSV cho biết gì?", ["Mã sinh viên có điểm từ 8 trở lên", "Môn học có số tín chỉ từ 8", "Sinh viên học tất cả môn", "Danh sách điểm bị xóa"], 0, "Chọn dòng có điểm đạt điều kiện rồi chiếu mã sinh viên."],
    ["Khó", "Cho R(A,B) và S(B,C), R ⋈ S theo B có thuộc tính kết quả nào?", ["A, B, C", "A, B, B, C luôn giữ hai cột B", "Chỉ B", "A và C nhưng mất B"], 0, "Natural join theo B giữ một cột B chung trong kết quả."],
    ["Vận dụng", "Tìm sách chưa từng được mượn nên dùng ý tưởng nào?", ["Lấy tất cả sách trừ sách xuất hiện trong chi tiết mượn", "Lấy sách hợp với độc giả", "Dùng phép chia sách cho độc giả", "Chỉ chiếu ngày mượn"], 0, "Dạng 'chưa từng' thường dùng hiệu giữa tập đầy đủ và tập đã phát sinh."],
    ["Khó", "Với DANGKY(MaSV, MaMH) ÷ MON_BATBUOC(MaMH), kết quả là gì?", ["MaSV của sinh viên đăng ký tất cả môn bắt buộc", "MaMH chưa có sinh viên đăng ký", "Tất cả cặp MaSV, MaMH", "Sinh viên không đăng ký môn nào"], 0, "Phép chia trả về đối tượng ở vế còn lại thỏa tất cả phần tử của quan hệ chia."],
    ["Vận dụng", "Biểu thức π_MaSV(σ_MaMH='CSDL'(DANGKY)) ∩ π_MaSV(σ_MaMH='SQL'(DANGKY)) tìm gì?", ["Sinh viên học cả CSDL và SQL", "Sinh viên học CSDL hoặc SQL", "Sinh viên không học hai môn đó", "Môn học của mọi sinh viên"], 0, "Giao hai tập mã sinh viên cho biết sinh viên xuất hiện ở cả hai điều kiện."],
    ["Cơ bản", "Ký hiệu − trong đại số quan hệ là gì?", ["Hiệu", "Giao", "Kết", "Chiếu"], 0, "Dấu trừ biểu diễn phép hiệu giữa hai quan hệ khả hợp."],
    ["Khó", "Tại sao thường đặt π ở cuối biểu thức truy vấn?", ["Để giữ đủ thuộc tính cho các phép chọn/kết trước khi rút cột kết quả", "Vì π chỉ chạy sau ORDER BY", "Vì π tự tạo khóa ngoại", "Vì π thay thế được mọi phép toán"], 0, "Nếu chiếu quá sớm có thể mất thuộc tính cần cho điều kiện hoặc join."],
    ["Vận dụng", "Tìm khách hàng có hóa đơn trong năm 2026 cần phép nào là chính?", ["σ trên HOADON theo năm, ⋈ với KHACHHANG, π thông tin khách hàng", "Chỉ dùng phép chia", "Chỉ dùng tích Descartes", "Dùng CHECK"], 0, "Đây là dạng lọc hóa đơn rồi kết để lấy thông tin khách hàng."],
    ["Khó", "Nếu đề yêu cầu 'môn học không sinh viên nào đăng ký', biểu thức hướng đúng là gì?", ["MONHOC trừ các môn xuất hiện trong DANGKY", "MONHOC chia DANGKY", "DANGKY hợp MONHOC", "Chiếu MaSV từ MONHOC"], 0, "Không có ai đăng ký nghĩa là loại khỏi tập tất cả môn các môn đã xuất hiện trong đăng ký."],
    ["Cơ bản", "Phép chọn σ làm thay đổi điều gì của quan hệ?", ["Số dòng có thể giảm, số cột giữ nguyên", "Số cột giảm, số dòng giữ nguyên", "Luôn tăng cả dòng và cột", "Luôn tạo bảng mới có một cột"], 0, "σ lọc bộ nên chỉ ảnh hưởng đến số dòng."],
    ["Cơ bản", "Phép chiếu π làm thay đổi điều gì của quan hệ?", ["Số cột giảm, bản sao trùng có thể bị loại", "Số dòng luôn tăng", "Không thể loại cột", "Luôn cần điều kiện so sánh"], 0, "π chọn thuộc tính và quan hệ là tập nên các bộ trùng có thể bị loại."],
    ["Vận dụng", "Muốn đổi tên thuộc tính trước khi hợp hai quan hệ thường dùng phép nào?", ["ρ", "σ", "÷", "×"], 0, "ρ là phép đổi tên, hữu ích khi cần thống nhất lược đồ."],
    ["Khó", "Join có thể xem là phép nào kết hợp với phép chọn?", ["Tích Descartes rồi chọn theo điều kiện nối", "Hợp rồi chiếu", "Chia rồi giao", "Hiệu rồi đổi tên"], 0, "Theta join tương đương tích Descartes sau đó chọn các cặp thỏa điều kiện."],
    ["Vận dụng", "Biểu thức π_TenMH(MONHOC) - π_TenMH(σ_HocKy=1(MONHOC)) trả về gì?", ["Tên môn không thuộc học kỳ 1", "Tên môn thuộc học kỳ 1", "Mọi học kỳ", "Mã sinh viên học kỳ 1"], 0, "Hiệu loại bỏ những tên môn thỏa điều kiện học kỳ 1."],
    ["Cơ bản", "Trong đại số quan hệ, toán hạng chính là gì?", ["Quan hệ", "Tệp ảnh", "Biểu mẫu HTML", "Con trỏ bộ nhớ"], 0, "Đại số quan hệ thao tác trên các quan hệ/bảng."],
    ["Khó", "Khi hai bảng có thuộc tính cùng tên nhưng khác nghĩa, nên làm gì trước khi natural join?", ["Đổi tên hoặc dùng điều kiện join rõ ràng", "Cứ natural join vì cùng tên là đủ", "Dùng phép chia", "Xóa một bảng"], 0, "Natural join theo tên thuộc tính chung, nên cùng tên khác nghĩa có thể nối sai."],
    ["Vận dụng", "Tìm sinh viên có điểm cao hơn 8 ở ít nhất một môn là dạng nào?", ["Chọn DANGKY theo Diem>8 rồi chiếu MaSV", "Chia DANGKY cho MONHOC", "Lấy SINHVIEN - DANGKY", "Giao MONHOC với LOP"], 0, "Ít nhất một điều kiện tồn tại có thể lọc trực tiếp các bản ghi đăng ký phù hợp."],
    ["Khó", "Câu hỏi nào phù hợp nhất với phép chia?", ["Tìm nhà cung cấp cung cấp tất cả vật tư trong danh mục bắt buộc", "Tìm hóa đơn có tổng tiền lớn hơn 1 triệu", "Liệt kê tên khách hàng ở Hà Nội", "Sắp xếp môn học theo số tín chỉ"], 0, "Phép chia dùng cho yêu cầu một đối tượng liên hệ với mọi phần tử của tập khác."]
  ];
  algebraQs.forEach((item) => add("ra", ...item, "ĐSQH"));

  const sqlQs = [
    ["Cơ bản", "Lệnh nào thuộc nhóm DDL?", ["CREATE TABLE", "INSERT", "UPDATE", "DELETE"], 0, "DDL dùng để định nghĩa cấu trúc dữ liệu."],
    ["Cơ bản", "Ràng buộc PRIMARY KEY đảm bảo điều gì?", ["Giá trị khóa chính duy nhất và không NULL", "Mọi cột đều có giá trị mặc định", "Tự động xóa bảng con", "Chỉ cho phép số dương"], 0, "Khóa chính định danh từng dòng nên phải duy nhất và không rỗng."],
    ["Cơ bản", "FOREIGN KEY dùng để làm gì?", ["Đảm bảo giá trị tham chiếu tồn tại ở bảng cha", "Sắp xếp kết quả", "Tạo chỉ số màu", "Tự động nhóm dữ liệu"], 0, "Khóa ngoại là ràng buộc tham chiếu giữa các bảng."],
    ["Cơ bản", "CHECK (Diem BETWEEN 0 AND 10) là ràng buộc gì?", ["Miền giá trị", "Khóa ngoại", "Khóa chính", "Sắp xếp"], 0, "CHECK giới hạn giá trị hợp lệ của thuộc tính Diem."],
    ["Vận dụng", "Câu SQL nào lấy sinh viên lớp CNTT1?", ["SELECT * FROM SinhVien WHERE Lop = 'CNTT1';", "SELECT * FROM SinhVien ORDER BY Lop = 'CNTT1';", "DELETE FROM SinhVien WHERE Lop = 'CNTT1';", "CREATE TABLE SinhVien WHERE Lop = 'CNTT1';"], 0, "WHERE dùng để lọc dòng theo điều kiện."],
    ["Cơ bản", "ORDER BY dùng để làm gì?", ["Sắp xếp kết quả truy vấn", "Gom nhóm dữ liệu", "Tạo khóa chính", "Xóa dữ liệu trùng"], 0, "ORDER BY sắp xếp kết quả theo một hoặc nhiều cột."],
    ["Vận dụng", "Muốn đếm số sinh viên theo lớp, câu nào đúng nhất?", ["SELECT Lop, COUNT(*) FROM SinhVien GROUP BY Lop;", "SELECT Lop, COUNT(*) FROM SinhVien WHERE Lop;", "SELECT Lop FROM SinhVien HAVING COUNT(*);", "UPDATE SinhVien SET COUNT(*) = Lop;"], 0, "GROUP BY gom các dòng theo lớp rồi COUNT đếm từng nhóm."],
    ["Vận dụng", "HAVING khác WHERE ở điểm nào?", ["HAVING lọc sau GROUP BY, WHERE lọc dòng trước khi gom nhóm", "HAVING chỉ dùng trong DELETE", "WHERE chỉ dùng với khóa ngoại", "Hai mệnh đề luôn thay thế được nhau"], 0, "HAVING xử lý điều kiện trên nhóm hoặc hàm tổng hợp."],
    ["Cơ bản", "Lệnh nào thêm một bản ghi mới?", ["INSERT INTO", "ALTER DROP", "SELECT FROM", "ORDER BY"], 0, "INSERT dùng để thêm dữ liệu."],
    ["Cơ bản", "Lệnh UPDATE dùng để làm gì?", ["Sửa dữ liệu trong các bản ghi đã có", "Tạo bảng mới", "Tạo khóa chính", "Lấy danh sách không đổi"], 0, "UPDATE thay đổi giá trị dữ liệu của dòng thỏa điều kiện."],
    ["Cơ bản", "Lệnh DELETE dùng để làm gì?", ["Xóa bản ghi khỏi bảng", "Xóa cột khỏi kết quả SELECT", "Tạo ràng buộc DEFAULT", "Đổi tên cơ sở dữ liệu"], 0, "DELETE xóa dòng dữ liệu."],
    ["Vận dụng", "Câu nào cập nhật điểm môn CSDL của sinh viên SV01 thành 9?", ["UPDATE DangKy SET Diem = 9 WHERE MaSV = 'SV01' AND MaMH = 'CSDL';", "INSERT DangKy SET Diem = 9 WHERE MaSV = 'SV01';", "DELETE DangKy SET Diem = 9;", "SELECT Diem = 9 FROM DangKy;"], 0, "UPDATE cần SET giá trị mới và WHERE xác định đúng bản ghi."],
    ["Vận dụng", "Câu nào xóa đăng ký có điểm NULL?", ["DELETE FROM DangKy WHERE Diem IS NULL;", "DELETE Diem FROM DangKy = NULL;", "UPDATE DangKy WHERE Diem NULL;", "SELECT DELETE FROM DangKy WHERE Diem IS NULL;"], 0, "So sánh NULL dùng IS NULL, không dùng = NULL."],
    ["Khó", "Để lấy sinh viên chưa đăng ký môn nào, cách SQL thường dùng là gì?", ["LEFT JOIN DANGKY rồi lọc DANGKY.MaSV IS NULL", "INNER JOIN rồi lọc DANGKY.MaSV IS NOT NULL", "GROUP BY mọi cột trong SINHVIEN", "ORDER BY MaSV DESC"], 0, "LEFT JOIN giữ sinh viên không có dòng đăng ký, phần bảng DANGKY sẽ NULL."],
    ["Vận dụng", "Subquery nào tìm sinh viên có điểm cao hơn điểm trung bình?", ["SELECT * FROM DangKy WHERE Diem > (SELECT AVG(Diem) FROM DangKy);", "SELECT * FROM DangKy WHERE Diem > AVG(Diem);", "SELECT AVG(Diem > Diem) FROM DangKy;", "DELETE FROM DangKy WHERE Diem > AVG(Diem);"], 0, "Hàm tổng hợp trong điều kiện toàn bảng thường đặt trong truy vấn con."],
    ["Khó", "Câu nào liệt kê môn có từ 30 sinh viên đăng ký trở lên?", ["SELECT MaMH, COUNT(*) FROM DangKy GROUP BY MaMH HAVING COUNT(*) >= 30;", "SELECT MaMH FROM DangKy WHERE COUNT(*) >= 30;", "SELECT MaMH, COUNT(*) FROM DangKy ORDER BY COUNT(*) >= 30;", "UPDATE DangKy SET COUNT(*) = 30;"], 0, "Điều kiện trên số lượng của nhóm phải dùng HAVING."],
    ["Cơ bản", "DEFAULT trong CREATE TABLE có tác dụng gì?", ["Gán giá trị mặc định khi INSERT không cung cấp giá trị", "Bắt buộc cột là khóa chính", "Tự động join bảng", "Xóa giá trị NULL"], 0, "DEFAULT cấp giá trị mặc định cho cột."],
    ["Khó", "Trong CREATE TABLE DangKy, khóa chính phù hợp nếu mỗi sinh viên chỉ đăng ký một môn một lần là gì?", ["PRIMARY KEY (MaSV, MaMH)", "PRIMARY KEY (Diem)", "PRIMARY KEY (NgayDK)", "Không cần khóa chính"], 0, "Một đăng ký được định danh bởi cặp sinh viên và môn học."],
    ["Vận dụng", "Câu SQL nào lấy tên sinh viên và tên môn đã đăng ký?", ["SELECT sv.HoTen, mh.TenMH FROM SinhVien sv JOIN DangKy dk ON sv.MaSV=dk.MaSV JOIN MonHoc mh ON dk.MaMH=mh.MaMH;", "SELECT HoTen, TenMH FROM SinhVien, MonHoc;", "SELECT HoTen FROM SinhVien WHERE TenMH IS NOT NULL;", "JOIN SinhVien WITH MonHoc;"], 0, "Cần join qua bảng đăng ký để nối sinh viên với môn học."],
    ["Cơ bản", "SELECT DISTINCT dùng để làm gì?", ["Loại bỏ dòng kết quả trùng nhau", "Bắt buộc khóa chính", "Tạo bảng tạm", "Đổi kiểu dữ liệu"], 0, "DISTINCT loại các bộ trùng trong kết quả."],
    ["Vận dụng", "Muốn lấy 5 môn có số tín chỉ cao nhất trong SQL Server thường dùng gì?", ["SELECT TOP 5 ... ORDER BY SoTC DESC", "SELECT LAST 5 ... GROUP BY SoTC", "DELETE TOP 5 ...", "CREATE TOP 5 TABLE"], 0, "SQL Server dùng TOP kết hợp ORDER BY để lấy những dòng đầu."],
    ["Khó", "Điểm khác nhau giữa COUNT(*) và COUNT(Diem) là gì?", ["COUNT(Diem) không đếm giá trị NULL, COUNT(*) đếm số dòng", "COUNT(*) chỉ đếm khóa chính", "COUNT(Diem) luôn lớn hơn COUNT(*)", "Không có khác biệt trong mọi trường hợp"], 0, "COUNT(cột) bỏ qua NULL, COUNT(*) đếm dòng."],
    ["Vận dụng", "Câu nào tạo bảng MonHoc có số tín chỉ mặc định là 3 và phải dương?", ["CREATE TABLE MonHoc(MaMH char(10) PRIMARY KEY, TenMH nvarchar(100), SoTC int DEFAULT 3 CHECK (SoTC > 0));", "CREATE MonHoc DEFAULT SoTC=3 WHERE SoTC>0;", "INSERT TABLE MonHoc CHECK SoTC;", "SELECT TABLE MonHoc PRIMARY KEY SoTC;"], 0, "Cú pháp CREATE TABLE khai báo cột, DEFAULT và CHECK trong định nghĩa bảng."],
    ["Cơ bản", "Mệnh đề WHERE MaSV IN (SELECT MaSV FROM DangKy) diễn đạt gì?", ["MaSV thuộc kết quả của truy vấn con", "MaSV luôn khác NULL", "MaSV là khóa chính tự động", "MaSV được sắp xếp tăng dần"], 0, "IN kiểm tra một giá trị có thuộc tập kết quả con hay không."],
    ["Khó", "Tìm môn có điểm trung bình cao nhất có thể dùng hướng nào?", ["GROUP BY MaMH, tính AVG(Diem), sắp xếp giảm và lấy dòng đầu", "WHERE AVG(Diem) MAX", "DELETE điểm thấp trước", "CHECK AVG(Diem)"], 0, "Cần gom theo môn và dùng hàm AVG, sau đó chọn nhóm đứng đầu."],
    ["Vận dụng", "Câu nào thêm sinh viên SV01 tên An vào lớp CNTT1?", ["INSERT INTO SinhVien(MaSV, HoTen, Lop) VALUES ('SV01', N'An', 'CNTT1');", "UPDATE INTO SinhVien VALUES ('SV01', N'An');", "CREATE SinhVien VALUES SV01;", "SELECT INTO SinhVien('SV01', N'An');"], 0, "INSERT INTO ... VALUES là mẫu thêm bản ghi."],
    ["Cơ bản", "Dữ liệu kiểu ngày trong điều kiện SQL nên được so sánh với gì?", ["Giá trị ngày đúng định dạng của hệ quản trị", "Tên bảng", "Khóa ngoại", "Tên cột không có dấu nháy"], 0, "So sánh ngày cần literal ngày hợp lệ tùy DBMS."],
    ["Khó", "Khi dùng JOIN nhiều bảng, vì sao nên đặt alias?", ["Câu lệnh ngắn hơn và tránh mơ hồ tên cột", "Để bỏ qua khóa ngoại", "Để WHERE chạy sau HAVING", "Để tự tạo dữ liệu mẫu"], 0, "Alias như sv, dk, mh giúp tham chiếu cột rõ ràng."],
    ["Vận dụng", "Tìm khách hàng có tổng tiền mua lớn hơn 10 triệu dùng mệnh đề nào cho điều kiện tổng tiền?", ["HAVING SUM(TongTien) > 10000000", "WHERE SUM(TongTien) > 10000000", "ORDER BY SUM(TongTien) > 10000000", "CHECK SUM(TongTien)"], 0, "Điều kiện trên hàm tổng hợp của nhóm dùng HAVING."],
    ["Cơ bản", "NOT NULL là ràng buộc gì?", ["Không cho phép cột nhận giá trị rỗng", "Không cho phép bảng có khóa ngoại", "Không cho phép SELECT", "Không cho phép ORDER BY"], 0, "NOT NULL bắt buộc phải có giá trị ở cột đó."],
    ["Khó", "Câu nào an toàn hơn khi xóa một sinh viên cụ thể?", ["DELETE FROM SinhVien WHERE MaSV = 'SV01';", "DELETE FROM SinhVien;", "DELETE MaSV='SV01' FROM SinhVien;", "DROP TABLE SinhVien WHERE MaSV='SV01';"], 0, "DELETE cần WHERE để tránh xóa toàn bộ bảng."],
    ["Vận dụng", "Nếu cần chỉ hiển thị các lớp có hơn 20 sinh viên, câu nào đúng?", ["SELECT Lop, COUNT(*) FROM SinhVien GROUP BY Lop HAVING COUNT(*) > 20;", "SELECT Lop FROM SinhVien WHERE COUNT(*) > 20;", "SELECT Lop, COUNT(*) FROM SinhVien HAVING Lop > 20;", "UPDATE SinhVien GROUP BY Lop;"], 0, "Lọc nhóm theo COUNT dùng HAVING."],
    ["Cơ bản", "UNIQUE khác PRIMARY KEY ở điểm nào thường gặp?", ["UNIQUE đảm bảo duy nhất nhưng không phải khóa chính của bảng", "UNIQUE luôn cho phép trùng", "UNIQUE chỉ dùng trong SELECT", "PRIMARY KEY cho phép NULL nhiều lần"], 0, "UNIQUE là ràng buộc duy nhất, còn PRIMARY KEY là định danh chính và không NULL."],
    ["Khó", "Trong SQL, điều kiện 'không tồn tại' thường viết bằng toán tử nào?", ["NOT EXISTS", "BETWEEN ONLY", "GROUP NONE", "ORDER NOT"], 0, "NOT EXISTS dùng với truy vấn con để kiểm tra không có dòng thỏa điều kiện."],
    ["Vận dụng", "Tìm sinh viên đã học tất cả môn bắt buộc trong SQL thường dùng hướng nào?", ["NOT EXISTS lồng nhau hoặc chia quan hệ mô phỏng", "Chỉ ORDER BY TenMH", "DELETE các môn chưa học", "CHECK tất cả bảng"], 0, "Yêu cầu 'tất cả' trong SQL thường giải bằng NOT EXISTS kép hoặc nhóm đếm đủ tập bắt buộc."]
  ];
  sqlQs.forEach((item) => add("sql", ...item, "SQL"));

  const rbtvQs = [
    ["Cơ bản", "Quy tắc 'Diem phải từ 0 đến 10' thuộc loại RBTV nào?", ["Miền giá trị", "Tham chiếu", "Liên quan hệ", "Liên bộ"], 0, "Ràng buộc chỉ giới hạn giá trị của một thuộc tính."],
    ["Cơ bản", "Quy tắc 'NgayTra phải lớn hơn hoặc bằng NgayMuon' thuộc loại nào?", ["Liên thuộc tính", "Miền giá trị", "Tham chiếu", "Khóa ngoại"], 0, "Nó so sánh hai thuộc tính trên cùng một dòng."],
    ["Cơ bản", "Quy tắc 'MaLop của SINHVIEN phải tồn tại trong LOP' thuộc loại nào?", ["Tham chiếu", "Miền giá trị", "Liên bộ", "Liên thuộc tính"], 0, "Đây là khóa ngoại tham chiếu sang bảng LOP."],
    ["Vận dụng", "Quy tắc 'mỗi lớp có tối đa 60 sinh viên' thuộc loại nào?", ["Liên quan hệ", "Miền giá trị", "Liên thuộc tính", "Một thuộc tính khóa"], 0, "Cần đếm nhiều dòng SinhVien theo lớp, nên liên quan tới tập bộ/quan hệ."],
    ["Cơ bản", "Khi mô tả chi tiết RBTV, tài liệu yêu cầu đủ mấy yếu tố chính?", ["4", "2", "3", "5"], 0, "PDF nêu điều kiện, bối cảnh, bảng tầm ảnh hưởng và hành động."],
    ["Cơ bản", "Yếu tố 'bối cảnh' trong mô tả RBTV cho biết gì?", ["Ràng buộc nằm ở bảng nào hoặc nhóm bảng nào", "Màu sắc trong sơ đồ ER", "Thứ tự ORDER BY", "Tên người ra đề"], 0, "Bối cảnh xác định phạm vi bảng chịu ràng buộc."],
    ["Cơ bản", "Hành động thường gặp khi vi phạm RBTV là gì?", ["Từ chối cập nhật", "Tự động bỏ qua lỗi", "Tự đổi đề thi", "Sắp xếp lại bảng"], 0, "Hệ thống thường không cho phép thao tác làm dữ liệu sai."],
    ["Vận dụng", "Với ràng buộc khóa ngoại DangKy.MaSV tham chiếu SinhVien.MaSV, thao tác nào cần kiểm tra?", ["Thêm/Sửa DangKy.MaSV và Xóa/Sửa SinhVien.MaSV", "Chỉ SELECT SinhVien", "Chỉ ORDER BY DangKy", "Không thao tác nào"], 0, "Thao tác ở bảng con có thể tạo tham chiếu sai, thao tác ở bảng cha có thể làm mất bản ghi được tham chiếu."],
    ["Cơ bản", "Bảng tầm ảnh hưởng dùng ký hiệu (+) thường để chỉ gì?", ["Thao tác thêm có thể làm phát sinh kiểm tra", "Dòng đã đúng tuyệt đối", "Khóa chính đã được tạo", "Cột được chiếu"], 0, "Trong ma trận ảnh hưởng, (+) thường biểu diễn thao tác thêm."],
    ["Cơ bản", "Bảng tầm ảnh hưởng dùng ký hiệu (-) thường để chỉ gì?", ["Thao tác xóa có thể làm phát sinh kiểm tra", "Không có lỗi nào", "Tăng số lượng dòng", "Dữ liệu mặc định"], 0, "(-) biểu diễn thao tác xóa trong bảng ảnh hưởng."],
    ["Vận dụng", "Quy tắc 'lương nhân viên không được nhỏ hơn lương tối thiểu của chức vụ' thường là loại nào nếu lương tối thiểu nằm ở bảng CHUCVU?", ["Liên quan hệ", "Miền giá trị đơn giản", "Chỉ khóa chính", "Thuộc tính dẫn xuất"], 0, "Cần so sánh dữ liệu giữa NHANVIEN và CHUCVU nên liên quan nhiều quan hệ."],
    ["Cơ bản", "Quy tắc 'GioiTinh chỉ nhận Nam, Nu, Khac' thuộc loại nào?", ["Miền giá trị", "Liên bộ", "Tham chiếu", "Liên quan hệ"], 0, "Một thuộc tính bị giới hạn trong một tập giá trị."],
    ["Vận dụng", "Quy tắc 'trong một hóa đơn, SoLuong * DonGia phải bằng ThanhTien' thuộc loại nào?", ["Liên thuộc tính", "Tham chiếu", "Miền giá trị", "Liên quan hệ"], 0, "Điều kiện liên hệ nhiều thuộc tính cùng dòng chi tiết hóa đơn."],
    ["Khó", "Quy tắc 'mỗi sinh viên trong một học kỳ chỉ được đăng ký tối đa 24 tín chỉ' thuộc loại nào?", ["Liên quan hệ", "Miền giá trị", "Liên thuộc tính đơn dòng", "Tham chiếu đơn giản"], 0, "Cần cộng số tín chỉ qua nhiều dòng đăng ký và bảng môn học."],
    ["Cơ bản", "Ràng buộc khóa chính MaSV duy nhất thuộc nhóm nào gần nhất?", ["Liên bộ", "Miền giá trị", "Tham chiếu", "Liên thuộc tính"], 0, "Tính duy nhất so sánh giữa nhiều bộ trong cùng quan hệ."],
    ["Vận dụng", "Nếu quy tắc chỉ liên quan tới một dòng của một bảng nhưng nhiều cột, đó là loại nào?", ["Liên thuộc tính", "Liên quan hệ", "Tham chiếu", "Phép chia"], 0, "Nhiều cột trong cùng một bộ là liên thuộc tính."],
    ["Khó", "Với RBTV 'sĩ số lớp bằng số sinh viên thuộc lớp đó', bối cảnh hợp lý nhất là gì?", ["LOP và SINHVIEN", "Chỉ MONHOC", "Chỉ DANGKY", "ORDER BY"], 0, "Sĩ số lớp phụ thuộc số dòng sinh viên theo lớp."],
    ["Vận dụng", "Khi thêm một dòng SINHVIEN có MaLop mới, ràng buộc tham chiếu cần làm gì?", ["Kiểm tra MaLop đó đã tồn tại trong LOP", "Tự tạo môn học mới", "Xóa lớp cũ", "Bỏ qua vì thêm luôn hợp lệ"], 0, "Khóa ngoại ở bảng con phải tham chiếu tới bản ghi cha tồn tại."],
    ["Cơ bản", "Quy tắc 'NgaySinh không được lớn hơn ngày hiện tại' thuộc loại nào?", ["Miền giá trị", "Liên bộ", "Tham chiếu", "Liên quan hệ"], 0, "Nó giới hạn miền hợp lệ của một thuộc tính ngày sinh."],
    ["Khó", "Quy tắc 'một phòng không được có hai lịch đặt trùng thời gian' thuộc loại nào?", ["Liên bộ", "Miền giá trị", "Tham chiếu", "DDL"], 0, "Cần so sánh nhiều dòng đặt phòng trong cùng bảng."],
    ["Vận dụng", "Trong bảng ảnh hưởng của ràng buộc 'mỗi lớp tối đa 60 sinh viên', thao tác nào chắc chắn cần xét?", ["Thêm sinh viên hoặc sửa MaLop của sinh viên", "SELECT sinh viên", "ORDER BY lớp", "Chiếu HoTen"], 0, "Thêm hoặc chuyển lớp có thể làm số lượng vượt 60."],
    ["Cơ bản", "Điều kiện trong mô tả RBTV nên viết như thế nào?", ["Rõ ràng bằng tự nhiên hoặc toán học để kiểm tra được", "Chỉ viết tên bảng", "Chỉ viết tên người dùng", "Không cần viết"], 0, "Điều kiện là phần cốt lõi để hệ thống biết quy tắc đúng sai."],
    ["Vận dụng", "Ràng buộc 'MaMH trong DANGKY phải tồn tại ở MONHOC' khi xóa MONHOC cần kiểm tra vì sao?", ["Có thể làm các dòng DANGKY đang tham chiếu trở nên mồ côi", "Có thể làm điểm âm", "Có thể đổi tên sinh viên", "Có thể tạo thêm khóa chính"], 0, "Xóa bảng cha có thể phá vỡ tham chiếu từ bảng con."],
    ["Khó", "Quy tắc 'tổng tiền hóa đơn bằng tổng thành tiền các dòng chi tiết' thuộc loại nào?", ["Liên quan hệ", "Miền giá trị", "Tham chiếu đơn", "Liên thuộc tính trong một dòng duy nhất"], 0, "Nó liên hệ HOADON với nhiều dòng CT_HOADON."],
    ["Cơ bản", "Ràng buộc nào có thể cài trực tiếp bằng CHECK đơn giản?", ["SoLuong > 0", "MaSV phải tồn tại trong SINHVIEN", "Tổng tín chỉ học kỳ <= 24", "Mỗi lớp tối đa 60 sinh viên"], 0, "CHECK đơn giản phù hợp với điều kiện trên một dòng."],
    ["Khó", "Ràng buộc nào thường cần trigger hoặc logic ứng dụng nếu DBMS không hỗ trợ assertion?", ["Mỗi sinh viên đăng ký tối đa 24 tín chỉ mỗi học kỳ", "Diem BETWEEN 0 AND 10", "HoTen NOT NULL", "SoLuong DEFAULT 1"], 0, "Ràng buộc tổng hợp qua nhiều dòng/bảng thường cần cơ chế phức tạp hơn CHECK."],
    ["Vận dụng", "Quy tắc 'Ngày kết thúc hợp đồng phải sau ngày bắt đầu' nên kiểm tra khi nào?", ["Thêm hợp đồng hoặc sửa NgayBatDau/NgayKetThuc", "Chỉ khi SELECT", "Chỉ khi ORDER BY", "Chỉ khi tạo view"], 0, "Các thao tác làm thay đổi cặp ngày có thể vi phạm quy tắc."],
    ["Cơ bản", "RBTV giúp đạt mục tiêu nào?", ["Dữ liệu luôn hợp lệ theo quy tắc nghiệp vụ", "Giao diện đẹp hơn", "Tăng cỡ chữ", "Bỏ nhu cầu thiết kế ER"], 0, "Ràng buộc toàn vẹn bảo vệ tính đúng đắn của dữ liệu."],
    ["Khó", "Khi lập bảng tầm ảnh hưởng, cột Sửa thường nên ghi chi tiết điều gì?", ["Sửa thuộc tính nào có thể ảnh hưởng tới ràng buộc", "Tên người sửa giao diện", "Màu của bảng", "Số câu trắc nghiệm"], 0, "Không phải mọi cột sửa đều liên quan, nên cần nêu rõ thuộc tính tác động."]
  ];
  rbtvQs.forEach((item) => add("rbtv", ...item, "RBTV"));

  const designQs = [
    ["Cơ bản", "Bao đóng X+ của tập thuộc tính X dùng để làm gì?", ["Xác định các thuộc tính suy ra được từ X theo phụ thuộc hàm", "Đếm số dòng của bảng", "Vẽ hình thoi ER", "Tạo câu lệnh DELETE"], 0, "Bao đóng cho biết X quyết định được những thuộc tính nào."],
    ["Cơ bản", "Bước đầu tiên khi tính X+ là gì?", ["Khởi tạo X+ = X", "Xóa mọi phụ thuộc hàm", "Chọn khóa ngoại", "ORDER BY X"], 0, "Thuật toán bao đóng bắt đầu từ chính tập thuộc tính đã có."],
    ["Vận dụng", "Cho F={A→B, B→C}. A+ là gì?", ["ABC", "AB", "AC", "A"], 0, "A suy ra B, có B lại suy ra C, nên A+ = ABC."],
    ["Vận dụng", "Cho F={AB→C, C→D}. (AB)+ là gì?", ["ABCD", "ABC", "ABD", "AB"], 0, "AB suy ra C, sau đó C suy ra D."],
    ["Khó", "Cho R(A,B,C,D), F={A→B, B→C, C→D}. Khóa dự tuyển là gì?", ["A", "B", "C", "D"], 0, "A+ = ABCD, còn B+, C+, D+ không suy ra được A."],
    ["Cơ bản", "Hệ tiên đề Armstrong dùng để làm gì?", ["Suy diễn và chứng minh phụ thuộc hàm", "Tạo bảng HTML", "Sắp xếp câu hỏi", "Xóa dữ liệu"], 0, "Armstrong gồm các luật suy diễn như phản xạ, tăng trưởng, bắc cầu."],
    ["Cơ bản", "Luật bắc cầu của Armstrong là gì?", ["Nếu X→Y và Y→Z thì X→Z", "Nếu X→Y thì Y→X", "Nếu X→Y thì X là khóa chính", "Nếu X là rỗng thì mọi bảng đúng"], 0, "Bắc cầu cho phép nối chuỗi suy diễn phụ thuộc hàm."],
    ["Vận dụng", "Phủ tối thiểu yêu cầu vế phải của mỗi phụ thuộc hàm như thế nào?", ["Một thuộc tính", "Ít nhất hai thuộc tính", "Luôn là toàn bộ R", "Không được có thuộc tính"], 0, "Khi tìm phủ tối thiểu, thường tách vế phải thành đơn thuộc tính."],
    ["Vận dụng", "Trong tìm phủ tối thiểu, việc rút gọn vế trái nhằm mục tiêu gì?", ["Loại thuộc tính dư ở vế trái", "Tăng số phụ thuộc hàm", "Tạo thêm khóa ngoại", "Đổi tên mọi thuộc tính"], 0, "Nếu bỏ một thuộc tính khỏi vế trái mà vẫn suy ra vế phải, thuộc tính đó dư."],
    ["Khó", "Cho F={A→B, A→C}. Dạng tương đương trong phủ tối thiểu có thể viết là gì?", ["A→B và A→C", "A→BC là bắt buộc duy nhất", "B→A và C→A", "AB→C"], 0, "Phủ tối thiểu giữ vế phải đơn thuộc tính, nên hai phụ thuộc riêng là phù hợp."],
    ["Cơ bản", "Khóa dự tuyển là gì?", ["Tập thuộc tính tối thiểu xác định được toàn bộ thuộc tính của quan hệ", "Mọi thuộc tính xuất hiện ở vế phải", "Một cột bất kỳ có kiểu số", "Tên bảng trung gian"], 0, "Khóa phải là siêu khóa và tối thiểu."],
    ["Vận dụng", "Thuộc tính không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào thường có đặc điểm gì khi tìm khóa?", ["Thường phải có trong mọi khóa", "Luôn bị loại khỏi khóa", "Luôn là thuộc tính dư", "Không liên quan tới khóa"], 0, "Nếu không thuộc tính nào suy ra nó, khóa phải chứa nó để bao phủ toàn bộ R."],
    ["Cơ bản", "1NF yêu cầu điều gì?", ["Các giá trị thuộc tính là nguyên tử", "Không có phụ thuộc hàm nào", "Mọi bảng chỉ có một cột", "Mọi bảng phải có đúng 10 dòng"], 0, "1NF loại bỏ nhóm lặp và giá trị đa trị trong một ô."],
    ["Cơ bản", "2NF tập trung loại bỏ loại phụ thuộc nào?", ["Phụ thuộc bộ phận vào một phần khóa", "Phụ thuộc khóa ngoại", "Phụ thuộc tham chiếu", "Phụ thuộc giao diện"], 0, "2NF áp dụng rõ nhất khi khóa là tổ hợp."],
    ["Cơ bản", "3NF chủ yếu kiểm soát vấn đề nào?", ["Phụ thuộc bắc cầu của thuộc tính không khóa", "Giá trị NULL trong mọi bảng", "Tên cột quá dài", "Số lượng câu SELECT"], 0, "3NF giảm phụ thuộc bắc cầu gây dư thừa."],
    ["Khó", "BCNF yêu cầu gì với mọi phụ thuộc hàm không tầm thường X→Y?", ["X phải là siêu khóa", "Y phải là khóa ngoại", "X phải có một thuộc tính", "Y không được xuất hiện trong R"], 0, "BCNF mạnh hơn 3NF ở điều kiện vế trái là siêu khóa."],
    ["Vận dụng", "R(A,B,C), F={A→B, B→C}. R vi phạm BCNF vì sao?", ["B→C có B không phải siêu khóa", "A→B có A là khóa", "Không có phụ thuộc hàm", "C là thuộc tính cuối"], 0, "A là khóa vì A+ = ABC, nhưng B+ = BC nên B không phải siêu khóa."],
    ["Khó", "Tách R(A,B,C) theo phụ thuộc A→B thành R1(A,B), R2(A,C) có không mất mát không?", ["Có, vì giao R1∩R2 = A và A→B", "Không bao giờ không mất mát", "Chỉ khi C→A", "Chỉ khi B→A"], 0, "Giao là A, A xác định toàn bộ R1 nên phép tách không mất mát."],
    ["Cơ bản", "Chuẩn hóa bảng nhằm mục tiêu chính nào?", ["Giảm dư thừa và hạn chế bất thường thêm/sửa/xóa", "Tăng số bảng vô hạn", "Bỏ mọi khóa chính", "Thay SQL bằng ER"], 0, "Chuẩn hóa tối ưu cấu trúc để giảm lỗi dữ liệu."],
    ["Vận dụng", "Bất thường cập nhật xuất hiện khi nào?", ["Một thông tin lặp lại nhiều nơi nên sửa thiếu sẽ mâu thuẫn", "Bảng có khóa chính", "Có câu SELECT", "Có nhiều người dùng đăng nhập"], 0, "Dư thừa dữ liệu làm cập nhật không đồng bộ."],
    ["Khó", "Khi kiểm tra bảo toàn thông tin bằng ma trận, mục tiêu là gì?", ["Xem phép tách có tái kết tự nhiên về quan hệ ban đầu không mất dữ liệu", "Đếm số màu trong bảng", "Kiểm tra ORDER BY", "Tạo khóa ngoại mặc định"], 0, "Kiểm tra không mất mát đảm bảo join các bảng tách không sinh sai/mất thông tin."],
    ["Vận dụng", "Cho R(A,B,C,D), F={A→B, CD→A}. Thuộc tính nào chắc chắn cần xem xét trong khóa vì không xuất hiện vế phải?", ["C và D", "A và B", "Chỉ A", "Chỉ B"], 0, "C và D không được suy ra bởi phụ thuộc nào nên thường phải có trong khóa."],
    ["Khó", "Cho R(A,B,C,D), F={A→B, B→A, C→D}. Một khóa dự tuyển là gì?", ["AC", "A", "C", "BD"], 0, "AC suy ra B từ A và D từ C, nên AC+ = ABCD; A hoặc C riêng lẻ không đủ."],
    ["Vận dụng", "Nếu quan hệ có khóa tổ hợp (MaSV, MaMH) và TenSV phụ thuộc vào MaSV, vi phạm dạng chuẩn nào?", ["2NF", "1NF", "Không vi phạm gì", "Chỉ vi phạm vì thiếu ORDER BY"], 0, "TenSV phụ thuộc vào một phần của khóa tổ hợp nên vi phạm 2NF."],
    ["Vận dụng", "Nếu MaSV→MaLop và MaLop→TenLop trong bảng SINHVIEN(MaSV, MaLop, TenLop), vấn đề là gì?", ["Phụ thuộc bắc cầu MaSV→TenLop", "Thuộc tính đa trị", "Không có khóa", "Vi phạm phép chiếu"], 0, "MaSV xác định MaLop, MaLop xác định TenLop nên có phụ thuộc bắc cầu."],
    ["Cơ bản", "Phụ thuộc hàm X→Y có nghĩa là gì?", ["Hai bộ giống nhau trên X thì phải giống nhau trên Y", "Y luôn lớn hơn X", "X và Y luôn là số", "X là khóa ngoại của Y"], 0, "Đó là định nghĩa ngữ nghĩa của phụ thuộc hàm."],
    ["Khó", "Phụ thuộc hàm tầm thường là phụ thuộc nào?", ["X→Y với Y là tập con của X", "X→Y với X rỗng", "X→Y với Y không thuộc R", "Mọi phụ thuộc có khóa ngoại"], 0, "Theo luật phản xạ, nếu Y nằm trong X thì X→Y luôn đúng."],
    ["Vận dụng", "Khi tách về 3NF, điều gì nên cố gắng bảo toàn ngoài không mất mát?", ["Bảo toàn phụ thuộc hàm", "Bảo toàn thứ tự nhập dữ liệu", "Bảo toàn màu giao diện", "Bảo toàn câu hỏi trắc nghiệm"], 0, "Thiết kế tốt nên vừa không mất mát vừa bảo toàn phụ thuộc để kiểm tra ràng buộc dễ hơn."],
    ["Khó", "Nếu mọi phụ thuộc hàm có vế trái là siêu khóa, quan hệ đạt ít nhất dạng chuẩn nào trong nhóm 3NF/BCNF?", ["BCNF", "Chỉ 1NF", "Chỉ 2NF", "Không đạt dạng chuẩn nào"], 0, "Đây chính là điều kiện BCNF cho phụ thuộc không tầm thường."],
    ["Vận dụng", "Cho F={AB→C, A→C}. Trong AB→C, thuộc tính nào ở vế trái là dư?", ["B", "A", "C", "Không thuộc tính nào"], 0, "Vì A một mình đã suy ra C, B là dư trong AB→C."],
    ["Khó", "Cho F={A→B, B→C, A→C}. Phụ thuộc nào có thể dư trong phủ tối thiểu?", ["A→C", "A→B", "B→C", "Không phụ thuộc nào dư"], 0, "A→C suy ra được qua A→B và B→C nên dư."],
    ["Cơ bản", "Bảng chưa đạt 1NF thường có dấu hiệu gì?", ["Một ô chứa danh sách nhiều giá trị", "Có khóa chính", "Có khóa ngoại", "Có CHECK"], 0, "1NF yêu cầu giá trị nguyên tử, không chứa danh sách trong một ô."],
    ["Vận dụng", "Quan hệ R(A,B,C) với khóa A và phụ thuộc A→B, A→C đạt BCNF không?", ["Có, vì vế trái A là khóa", "Không, vì có hai phụ thuộc", "Không, vì thiếu khóa ngoại", "Chỉ đạt 1NF"], 0, "Mọi phụ thuộc không tầm thường có vế trái là khóa A."],
    ["Khó", "Tách R(A,B,C) thành R1(A,B) và R2(B,C) không mất mát khi điều kiện nào đúng?", ["B→A hoặc B→C", "A→C duy nhất", "C→A duy nhất", "Không cần phụ thuộc hàm"], 0, "Giao là B; nếu B xác định toàn bộ một trong hai quan hệ thì tách không mất mát."],
    ["Vận dụng", "Khi tìm khóa, vì sao cần kiểm tra tính tối thiểu?", ["Để loại siêu khóa còn chứa thuộc tính dư", "Để thêm mọi thuộc tính vào khóa", "Để bỏ toàn bộ phụ thuộc hàm", "Để chuyển sang SQL"], 0, "Khóa dự tuyển không được chứa thuộc tính thừa."],
    ["Cơ bản", "Phụ thuộc hàm thuộc phần nào của dạng bài trong PDF?", ["Lý thuyết thiết kế CSDL", "Ràng buộc tầm ảnh hưởng", "DML", "Thiết kế giao diện"], 0, "PDF xếp phụ thuộc hàm, bao đóng, khóa, chuẩn hóa vào Dạng 5."]
  ];
  designQs.forEach((item) => add("design", ...item, "Thiết kế"));

  return bank;
}

const subjectDefinitions = [
  {
    id: "csdl",
    title: "Cơ sở dữ liệu",
    shortTitle: "CSDL",
    mark: "DB",
    subtitle: "Cơ sở dữ liệu HUBT",
    source: "cau_hoi_on_tap_moi.docx",
    accent: "#0f766e",
    heroEyebrow: "4 nhóm trọng tâm",
    heroTitle: "Ôn đúng bộ 60 câu: CSDL & mô hình, RBTV, phụ thuộc hàm Armstrong, EER/UML.",
    heroDescription: "Ngân hàng câu hỏi lấy từ file mới, có đáp án và giải thích để luyện trước khi vào phòng thi.",
    data: csdlQuestionData,
    presets: {
      balanced: { count: 40, minutes: 45, infinite: false, difficulty: "all", topics: "all" },
      focus: { count: 35, minutes: 40, infinite: false, difficulty: "all", topics: ["rbtv", "intro-models"] },
      theory: { count: 20, minutes: 35, infinite: false, difficulty: "all", topics: ["fd-armstrong", "eer-uml"] }
    },
    presetLabels: [
      ["balanced", "Đề cân bằng", "40 câu · 45 phút · đủ 4 nhóm"],
      ["focus", "Tăng tốc RBTV", "35 câu · 40 phút · RBTV + CSDL"],
      ["theory", "PTH & mô hình hóa", "20 câu · 35 phút · Armstrong + EER/UML"]
    ],
    searchPlaceholder: "Tìm theo RBTV, DBMS, Armstrong, UML..."
  },
  {
    id: "cpp",
    title: "Lập trình C++",
    shortTitle: "C++",
    mark: "C++",
    subtitle: "Lập trình C++ HUBT",
    source: "C++(DA).pdf + C++(KHONG_DA).pdf",
    accent: "#2563eb",
    heroEyebrow: "Môn mới · Lập trình C++",
    heroTitle: "Ôn đúng bộ 200 câu C++: cú pháp, mảng, con trỏ, file, OOP, template và ngoại lệ.",
    heroDescription: "Ngân hàng câu hỏi được trích từ hai file C++ có/không đáp án, giữ riêng với môn Cơ sở dữ liệu để bạn chuyển môn mà không mất dữ liệu cũ.",
    data: cppQuestionData,
    presets: {
      balanced: { count: 50, minutes: 60, infinite: false, difficulty: "all", topics: "all" },
      focus: { count: 45, minutes: 55, infinite: false, difficulty: "all", topics: ["cpp-control-arrays-pointers", "cpp-functions-struct-files"] },
      theory: { count: 40, minutes: 50, infinite: false, difficulty: "all", topics: ["cpp-oop", "cpp-templates-exceptions"] }
    },
    presetLabels: [
      ["balanced", "Đề C++ cân bằng", "50 câu · 60 phút · đủ 5 nhóm"],
      ["focus", "Code & bộ nhớ", "45 câu · mảng, con trỏ, hàm, file"],
      ["theory", "OOP nâng cao", "40 câu · class, đa hình, template"]
    ],
    searchPlaceholder: "Tìm theo con trỏ, mảng, file, OOP, template..."
  },
  {
    id: "python",
    title: "Python",
    shortTitle: "Python",
    mark: "PY",
    subtitle: "Python 4 tín HUBT",
    source: "On_tap_Python_4tin.pdf",
    accent: "#2563eb",
    heroEyebrow: "Môn mới · Python",
    heroTitle: "Ôn Python HUBT với 150 câu về cú pháp, kiểu dữ liệu, OOP, thư viện dữ liệu và bài code có hình.",
    heroDescription: "Ngân hàng câu hỏi được trích từ file Python 4 tín, có ảnh minh họa cho các câu đọc code trong PDF.",
    data: pythonQuestionData,
    presets: {
      balanced: { count: 50, minutes: 60, infinite: false, difficulty: "all", topics: "all" },
      focus: { count: 45, minutes: 55, infinite: false, difficulty: "all", topics: ["python-syntax-flow", "python-oop-functions"] },
      theory: { count: 35, minutes: 45, infinite: false, difficulty: "all", topics: ["python-data-libs", "python-pandas-viz"] }
    },
    presetLabels: [
      ["balanced", "Đề Python cân bằng", "50 câu · 60 phút · đủ 5 nhóm"],
      ["focus", "Code & OOP", "45 câu · cú pháp, scope, class"],
      ["theory", "Dữ liệu & thư viện", "35 câu · kiểu dữ liệu, Pandas, biểu đồ"]
    ],
    searchPlaceholder: "Tìm theo list, tuple, OOP, pandas, matplotlib..."
  },
  {
    id: "tin2",
    title: "Trí tuệ nhân tạo",
    shortTitle: "AI",
    mark: "AI",
    subtitle: "Trí tuệ nhân tạo HUBT",
    source: "Tin2CN Full.exe",
    accent: "#0f766e",
    heroEyebrow: "Môn thay thế · Trí tuệ nhân tạo",
    heroTitle: "Ôn Trí tuệ nhân tạo HUBT với 155 câu đã sửa font từ Tin2CN Full.exe.",
    heroDescription: "Bộ câu hỏi được trích từ app VB6 cũ, chuyển mã .VnTime/TCVN3 sang Unicode và kèm ảnh đề lấy trực tiếp từ EXE.",
    data: tin2QuestionData,
    presets: {
      balanced: { count: 60, minutes: 60, infinite: false, difficulty: "all", topics: "all" },
      focus: { count: 55, minutes: 60, infinite: false, difficulty: "all", topics: ["ai-neural-vision", "ai-ml-data"] },
      theory: { count: 45, minutes: 50, infinite: false, difficulty: "all", topics: ["ai-foundations", "ai-ethics-security"] }
    },
    presetLabels: [
      ["balanced", "Đề AI cân bằng", "60 câu · 60 phút · đủ 5 nhóm"],
      ["focus", "Mạng nơ-ron & dữ liệu", "55 câu · ANN/CNN/RNN, dữ liệu"],
      ["theory", "Khái niệm & đạo đức", "45 câu · nền tảng, trách nhiệm"]
    ],
    searchPlaceholder: "Tìm theo AI, Machine Learning, CNN, Prompt, Copilot..."
  }
].filter((subject) => subject.data);

let subjects = subjectDefinitions.length ? subjectDefinitions : [{
  id: "empty",
  title: "Ôn tập",
  shortTitle: "Ôn tập",
  mark: "H",
  subtitle: "HUBT",
  source: "Chưa có dữ liệu",
  accent: "#0f766e",
  heroEyebrow: "Chưa có dữ liệu",
  heroTitle: "Chưa tải được dữ liệu ôn tập.",
  heroDescription: "Hãy kiểm tra lại các file dữ liệu câu hỏi.",
  data: { topics: [], tips: [], questions: [] },
  presets: {},
  presetLabels: [],
  searchPlaceholder: "Tìm câu hỏi..."
}];
let activeSubject = subjects[0];
let activeSubjectId = activeSubject.id;
let questions = [];
let topicById = {};
const letters = ["A", "B", "C", "D"];

let activeView = "dashboard";
let selectedKnowledge = "";
let activeExam = null;
let timerId = null;

const activeSubjectKey = "hubt-active-subject-v1";
const progressKey = "hubt-rdbms-progress-v1";
const musicKey = "hubt-rdbms-music-v1";
const playerNameKey = "hubt-rdbms-player-name-v1";
const leaderboardEndpoint = "/api/leaderboard";
const progress = loadProgress();
const musicState = loadMusicState();
let leaderboardEntries = sortLeaderboard(getLocalLeaderboard());
let leaderboardMode = "local";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

document.addEventListener("DOMContentLoaded", () => {
  injectIcons();
  initializeTheme();
  setActiveSubject(getSavedSubjectId(), { rerender: false, persist: false });
  renderSubjectSwitch();
  renderSubjectHeader();
  renderStaticSections();
  bindEvents();
  syncTimeMode();
  renderMusicState();
  loadOnlineLeaderboard();
  renderView("dashboard");
});

function injectIcons() {
  $$("[data-icon]").forEach((node) => {
    node.innerHTML = icon(node.dataset.icon);
  });
}

function initializeTheme() {
  const savedTheme = localStorage.getItem("hubt-rdbms-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
  updateThemeIcon();
}

function getSavedSubjectId() {
  try {
    return localStorage.getItem(activeSubjectKey) || subjects[0].id;
  } catch {
    return subjects[0].id;
  }
}

function setActiveSubject(subjectId, options = {}) {
  const { rerender = true, persist = true } = options;
  activeSubject = subjects.find((subject) => subject.id === subjectId) || subjects[0];
  activeSubjectId = activeSubject.id;
  topics = activeSubject.data?.topics || [];
  tips = activeSubject.data?.tips || [];
  questions = activeSubject.data?.questions || [];
  topicById = Object.fromEntries(topics.map((topic) => [topic.id, topic]));
  selectedKnowledge = topics[0]?.id || "";

  if (persist) {
    try {
      localStorage.setItem(activeSubjectKey, activeSubjectId);
    } catch {
      // Local storage can be unavailable in strict browser modes.
    }
  }

  if (rerender) {
    resetExamPanels();
    renderSubjectSwitch();
    renderSubjectHeader();
    renderStaticSections();
    renderView(activeView);
  }
}

function renderSubjectSwitch() {
  const container = $("#subjectSwitch");
  if (!container) return;
  container.innerHTML = subjects.map((subject) => `
    <button class="subject-btn ${subject.id === activeSubjectId ? "active" : ""}" data-subject="${subject.id}" type="button">
      <span>${escapeHTML(subject.shortTitle)}</span>
      <strong>${escapeHTML(subject.title)}</strong>
    </button>
  `).join("");
}

function renderSubjectHeader() {
  $("#brandMark").textContent = activeSubject.mark;
  $("#subjectSubtitle").textContent = activeSubject.subtitle;
  $("#sourceFooter").textContent = `Biên soạn từ ${activeSubject.source}`;
  $("#heroEyebrow").textContent = activeSubject.heroEyebrow;
  $("#heroTitle").textContent = activeSubject.heroTitle;
  $("#heroDescription").textContent = activeSubject.heroDescription;
  document.documentElement.style.setProperty("--primary", activeSubject.accent);
  const search = $("#questionSearch");
  if (search) search.placeholder = activeSubject.searchPlaceholder;
}

function resetExamPanels() {
  clearInterval(timerId);
  activeExam = null;
  $("#examRunner")?.classList.add("hidden");
  $("#resultsPanel")?.classList.add("hidden");
  $("#examSetup")?.classList.remove("hidden");
}

function updateThemeIcon() {
  const toggle = $("#themeToggle span");
  if (toggle) toggle.innerHTML = icon(document.body.classList.contains("dark") ? "moon" : "sun");
}

function bindEvents() {
  $("#subjectSwitch")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-subject]");
    if (!button || button.dataset.subject === activeSubjectId) return;
    setActiveSubject(button.dataset.subject);
  });

  $("#mainNav").addEventListener("click", (event) => {
    const button = event.target.closest("[data-view]");
    if (!button) return;
    renderView(button.dataset.view);
  });

  $$("[data-jump]").forEach((button) => {
    button.addEventListener("click", () => renderView(button.dataset.jump));
  });

  $("#quickExamBtn").addEventListener("click", () => renderView("exam"));

  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("hubt-rdbms-theme", document.body.classList.contains("dark") ? "dark" : "light");
    updateThemeIcon();
  });

  $("#examForm").addEventListener("submit", (event) => {
    event.preventDefault();
    startExam();
  });

  $(".recommend-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-preset]");
    if (!button) return;
    applyPreset(button.dataset.preset);
  });

  $("#infiniteTime").addEventListener("change", syncTimeMode);
  $("#loadMusicBtn").addEventListener("click", playYoutubeMusic);
  $("#stopMusicBtn").addEventListener("click", stopYoutubeMusic);
  $("#pauseExamBtn").addEventListener("click", togglePauseExam);
  $("#submitExamBtn").addEventListener("click", () => finishExam(false));
  $("#questionSearch").addEventListener("input", renderQuestionBank);
  $("#practiceTopic").addEventListener("change", renderQuestionBank);
  $("#practiceDifficulty").addEventListener("change", renderQuestionBank);
  $("#resetProgressBtn").addEventListener("click", resetProgress);
  $("#resetLeaderboardBtn").addEventListener("click", resetLeaderboard);
  $("#refreshLeaderboardBtn").addEventListener("click", loadOnlineLeaderboard);
  $("#saveLeaderboardNameBtn").addEventListener("click", saveLeaderboardName);
  $("#leaderboardNameInput").addEventListener("input", syncLeaderboardNameStatus);
}

function renderStaticSections() {
  renderStats();
  renderTopicOverview();
  renderExamControls();
  renderQuestionBank();
  renderKnowledgeTabs();
  renderKnowledge();
  renderTips();
  renderProgress();
  renderLeaderboardView();
}

function renderView(view) {
  activeView = view;
  $$(".view").forEach((section) => section.classList.toggle("active", section.id === `${view}View`));
  $$(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  const section = $(`#${view}View`);
  $("#viewTitle").textContent = section?.dataset.title || "Ôn tập";
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (view === "progress") renderProgress();
  if (view === "leaderboard") renderLeaderboardView(true);
}

function renderStats() {
  const levels = [...new Set(questions.map((question) => question.level).filter(Boolean))];
  const history = getSubjectHistory();
  const stats = [
    ["Câu hỏi", questions.length, "Có đáp án và giải thích"],
    ["Dạng bài", topics.length, `Bám sát ${activeSubject.shortTitle}`],
    ["Mức độ", levels.length || 0, levels.join(" · ") || "Chưa có dữ liệu"],
    ["Lần thi", history.length, "Lưu theo từng môn"]
  ];
  $("#statsGrid").innerHTML = stats.map(([label, value, note]) => `
    <article class="stat-card">
      <p class="eyebrow">${label}</p>
      <div class="stat-value">${value}</div>
      <div class="muted">${note}</div>
    </article>
  `).join("");
}

function renderMusicState() {
  $("#youtubeInput").value = musicState.input || "";
  $("#musicStatus").textContent = musicState.input ? "Đã lưu nhạc, bấm Phát để nghe." : "Chưa chọn nhạc";
  $("#musicFrameWrap").classList.add("hidden");
  $("#youtubePlayer").removeAttribute("src");
}

function playYoutubeMusic() {
  const input = $("#youtubeInput").value.trim();
  const embed = parseYoutubeEmbed(input);
  if (!embed) {
    $("#musicStatus").textContent = "Link YouTube hoặc video ID chưa hợp lệ.";
    return;
  }

  musicState.input = input;
  musicState.embedSrc = embed.src;
  saveMusicState();
  $("#youtubePlayer").src = embed.src;
  $("#musicFrameWrap").classList.remove("hidden");
  $("#musicStatus").textContent = embed.type === "playlist" ? "Đang phát playlist YouTube." : "Đang phát video YouTube.";
}

function stopYoutubeMusic() {
  $("#youtubePlayer").removeAttribute("src");
  $("#musicFrameWrap").classList.add("hidden");
  $("#musicStatus").textContent = musicState.input ? "Đã dừng nhạc. Bấm Phát để nghe lại." : "Chưa chọn nhạc";
}

function parseYoutubeEmbed(rawInput) {
  const input = rawInput.trim();
  if (!input) return null;
  const directId = cleanYoutubeId(input);
  if (directId && directId.length === 11) {
    return {
      type: "video",
      id: directId,
      src: `https://www.youtube.com/embed/${directId}?autoplay=1&rel=0`
    };
  }

  try {
    const url = new URL(input);
    const host = url.hostname.replace(/^www\./, "");
    if (!host.includes("youtube.com") && host !== "youtu.be") return null;

    const listId = cleanYoutubeListId(url.searchParams.get("list") || "");
    const videoId = cleanYoutubeId(
      host === "youtu.be"
        ? url.pathname.split("/").filter(Boolean)[0] || ""
        : url.searchParams.get("v") || getYoutubePathId(url.pathname)
    );

    if (videoId && videoId.length === 11) {
      const listParam = listId ? `&list=${listId}` : "";
      return {
        type: "video",
        id: videoId,
        src: `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0${listParam}`
      };
    }

    if (listId) {
      return {
        type: "playlist",
        id: listId,
        src: `https://www.youtube.com/embed/videoseries?list=${listId}&autoplay=1&rel=0`
      };
    }
  } catch {
    return null;
  }

  return null;
}

function getYoutubePathId(pathname) {
  const parts = pathname.split("/").filter(Boolean);
  const index = parts.findIndex((part) => ["embed", "shorts", "live"].includes(part));
  return index >= 0 ? parts[index + 1] || "" : "";
}

function cleanYoutubeId(value) {
  const id = String(value || "").trim();
  return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
}

function cleanYoutubeListId(value) {
  const id = String(value || "").trim();
  return /^[A-Za-z0-9_-]{10,80}$/.test(id) ? id : "";
}

function renderTopicOverview() {
  $("#topicOverview").innerHTML = topics.map((topic) => {
    const count = questions.filter((question) => question.topic === topic.id).length;
    return `
      <article class="topic-card" style="border-top: 4px solid ${topic.color}">
        <div class="topic-head">
          <div>
            <p class="eyebrow">${escapeHTML(topic.source)}</p>
            <h3>${escapeHTML(topic.name)}</h3>
          </div>
          <span class="topic-badge">${count} câu</span>
        </div>
        <ul class="topic-list">
          ${topic.focus.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
      </article>
    `;
  }).join("");
}

function renderExamControls() {
  const countOptions = [10, 20, 30, 40, 50, 60, 80, 100, questions.length]
    .filter((value, index, array) => value <= questions.length && array.indexOf(value) === index);
  const levels = [...new Set(questions.map((question) => question.level).filter(Boolean))];
  const difficultyOptions = levels.map((level) => `<option value="${level}">${level}</option>`).join("");
  const defaultCount = countOptions.includes(40) ? 40 : countOptions[countOptions.length - 1] || 0;
  $("#questionCount").innerHTML = countOptions.map((value) => `<option value="${value}" ${value === defaultCount ? "selected" : ""}>${value} câu</option>`).join("");
  $("#difficultyFilter").innerHTML = `<option value="all">Tất cả</option>${difficultyOptions}`;
  $("#topicPicker").innerHTML = `<legend>Dạng bài</legend>` + topics.map((topic) => `
    <label class="topic-chip">
      <input type="checkbox" value="${topic.id}" checked />
      ${escapeHTML(topic.title)}
    </label>
  `).join("");
  $("#practiceTopic").innerHTML = `<option value="all">Tất cả dạng bài</option>` + topics.map((topic) => `<option value="${topic.id}">${escapeHTML(topic.title)}</option>`).join("");
  $("#practiceDifficulty").innerHTML = `<option value="all">Tất cả mức độ</option>${difficultyOptions}`;
  renderPresetButtons();
}

function renderPresetButtons() {
  const container = $(".recommend-list");
  if (!container) return;
  container.innerHTML = (activeSubject.presetLabels || []).map(([id, title, description]) => `
    <button class="preset-btn" data-preset="${id}" type="button">
      <strong>${escapeHTML(title)}</strong>
      <span>${escapeHTML(description)}</span>
    </button>
  `).join("");
}

function applyPreset(name) {
  const presets = activeSubject.presets || {};
  const preset = presets[name] || presets.balanced || { count: questions.length, minutes: 45, infinite: false, difficulty: "all", topics: "all" };
  const selectedTopics = preset.topics === "all" ? topics.map((topic) => topic.id) : preset.topics;
  $("#questionCount").value = String(Math.min(preset.count, questions.length));
  $("#examMinutes").value = preset.minutes;
  $("#infiniteTime").checked = preset.infinite;
  $("#difficultyFilter").value = preset.difficulty;
  $$("#topicPicker input").forEach((input) => {
    input.checked = selectedTopics.includes(input.value);
  });
  syncTimeMode();
}

function syncTimeMode() {
  const infinite = $("#infiniteTime").checked;
  $("#examMinutes").disabled = infinite;
}

function getExamPool() {
  const selectedTopics = $$("#topicPicker input:checked").map((input) => input.value);
  const difficulty = $("#difficultyFilter").value;
  return questions.filter((question) => {
    const topicMatch = selectedTopics.includes(question.topic);
    const difficultyMatch = difficulty === "all" || question.level === difficulty;
    return topicMatch && difficultyMatch;
  });
}

function startExam() {
  const pool = getExamPool();
  if (!pool.length) {
    alert("Bạn hãy chọn ít nhất một dạng bài có câu hỏi phù hợp.");
    return;
  }
  const count = Math.min(Number($("#questionCount").value), pool.length);
  const infinite = $("#infiniteTime").checked;
  const instantFeedback = $("#instantFeedback").checked;
  const minutes = Math.max(5, Math.min(180, Number($("#examMinutes").value) || 45));
  activeExam = {
    questions: shuffle(pool).slice(0, count),
    answers: Array(count).fill(null),
    current: 0,
    timeLeft: infinite ? null : minutes * 60,
    totalTime: infinite ? null : minutes * 60,
    infinite,
    instantFeedback,
    paused: false,
    startedAt: new Date()
  };

  $("#examSetup").classList.add("hidden");
  $("#resultsPanel").classList.add("hidden");
  $("#examRunner").classList.remove("hidden");
  $("#pauseExamBtn").classList.toggle("hidden", infinite);
  renderExamQuestion();
  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  renderTimer();
  if (!activeExam || activeExam.infinite) return;
  timerId = setInterval(() => {
    if (!activeExam || activeExam.paused) return;
    activeExam.timeLeft -= 1;
    renderTimer();
    if (activeExam.timeLeft <= 0) finishExam(true);
  }, 1000);
}

function renderTimer() {
  if (!activeExam) return;
  if (activeExam.infinite) {
    $("#timerDisplay").textContent = "∞";
    return;
  }
  const minutes = Math.floor(activeExam.timeLeft / 60);
  const seconds = activeExam.timeLeft % 60;
  $("#timerDisplay").textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function togglePauseExam() {
  if (!activeExam) return;
  activeExam.paused = !activeExam.paused;
  $("#pauseExamBtn").innerHTML = `${icon(activeExam.paused ? "play" : "pause")} ${activeExam.paused ? "Tiếp tục" : "Tạm dừng"}`;
}

function renderQuestionMedia(question) {
  const images = Array.isArray(question.images) ? question.images : question.image ? [question.image] : [];
  if (!images.length) return "";
  const alt = question.imageAlt || "Hình minh họa câu hỏi";
  return `
    <div class="question-media">
      ${images.map((src, index) => `
        <figure>
          <img src="${escapeHTML(src)}" alt="${escapeHTML(images.length > 1 ? `${alt} ${index + 1}` : alt)}" loading="lazy" />
        </figure>
      `).join("")}
    </div>
  `;
}

function renderExamQuestion() {
  if (!activeExam) return;
  const question = activeExam.questions[activeExam.current];
  const selected = activeExam.answers[activeExam.current];
  const topic = topicById[question.topic] || { title: question.topic };
  const locked = activeExam.instantFeedback && selected !== null;
  const selectedCorrect = selected === question.answer;
  $("#examProgressTitle").textContent = `Câu ${activeExam.current + 1}/${activeExam.questions.length}`;
  $("#currentQuestion").innerHTML = `
    <div class="question-meta">
      <span class="topic-badge">${escapeHTML(topic.title)}</span>
      <span class="difficulty-badge">${escapeHTML(question.level)}</span>
      <span class="difficulty-badge">${escapeHTML(question.tag)}</span>
    </div>
    <p class="question-text">${escapeHTML(question.prompt)}</p>
    ${renderQuestionMedia(question)}
    <div class="answer-list">
      ${question.options.map((option, index) => {
        const answerClass = locked && index === question.answer ? "correct" : locked && selected === index ? "wrong" : selected === index ? "selected" : "";
        return `
        <button class="answer-option ${answerClass}" data-answer="${index}" type="button" ${locked ? "disabled" : ""}>
          <span class="option-key">${letters[index]}</span>
          <span>${escapeHTML(option)}</span>
        </button>
      `;
      }).join("")}
    </div>
    ${locked ? `
      <div class="instant-feedback ${selectedCorrect ? "correct" : "wrong"}">
        <strong>${selectedCorrect ? "Đúng rồi" : "Chưa đúng"} · Đáp án ${letters[question.answer]}: ${escapeHTML(question.options[question.answer])}</strong>
        <p>${escapeHTML(question.explanation)}</p>
      </div>
    ` : ""}
    <div class="question-nav-actions">
      <button class="secondary-btn" id="prevQuestionBtn" type="button">Câu trước</button>
      <button class="primary-btn" id="nextQuestionBtn" type="button">Câu sau ${icon("chevron")}</button>
    </div>
  `;

  $$(".answer-option").forEach((button) => {
    button.addEventListener("click", () => {
      if (activeExam.instantFeedback && activeExam.answers[activeExam.current] !== null) return;
      activeExam.answers[activeExam.current] = Number(button.dataset.answer);
      renderExamQuestion();
    });
  });
  $("#prevQuestionBtn").addEventListener("click", () => moveQuestion(-1));
  $("#nextQuestionBtn").addEventListener("click", () => moveQuestion(1));
  $("#prevQuestionBtn").disabled = activeExam.current === 0;
  $("#nextQuestionBtn").disabled = activeExam.current === activeExam.questions.length - 1;
  renderQuestionMap();
}

function renderQuestionMap() {
  $("#questionMap").innerHTML = activeExam.questions.map((_, index) => `
    <button class="map-btn ${index === activeExam.current ? "active" : ""} ${activeExam.answers[index] !== null ? "answered" : ""}" data-index="${index}" type="button">${index + 1}</button>
  `).join("");
  $$("#questionMap .map-btn").forEach((button) => {
    button.addEventListener("click", () => {
      activeExam.current = Number(button.dataset.index);
      renderExamQuestion();
    });
  });
}

function moveQuestion(delta) {
  if (!activeExam) return;
  activeExam.current = Math.max(0, Math.min(activeExam.questions.length - 1, activeExam.current + delta));
  renderExamQuestion();
}

function finishExam(timeout) {
  if (!activeExam) return;
  clearInterval(timerId);
  const answered = activeExam.answers.filter((answer) => answer !== null).length;
  if (!timeout && answered < activeExam.questions.length) {
    const ok = confirm(`Bạn còn ${activeExam.questions.length - answered} câu chưa trả lời. Nộp bài ngay?`);
    if (!ok) {
      startTimer();
      return;
    }
  }

  const correct = activeExam.questions.reduce((sum, question, index) => sum + (activeExam.answers[index] === question.answer ? 1 : 0), 0);
  const percent = Math.round((correct / activeExam.questions.length) * 100);
  const elapsedSeconds = Math.max(1, Math.round((Date.now() - activeExam.startedAt.getTime()) / 1000));
  const topicBreakdown = {};
  activeExam.questions.forEach((question, index) => {
    if (!topicBreakdown[question.topic]) topicBreakdown[question.topic] = { total: 0, correct: 0 };
    topicBreakdown[question.topic].total += 1;
    if (activeExam.answers[index] === question.answer) topicBreakdown[question.topic].correct += 1;
  });
  const record = {
    id: `attempt-${Date.now()}`,
    subjectId: activeSubjectId,
    subjectTitle: activeSubject.title,
    date: new Date().toISOString(),
    correct,
    total: activeExam.questions.length,
    percent,
    timeout,
    infinite: activeExam.infinite,
    elapsedSeconds,
    topicBreakdown
  };
  progress.history.unshift(record);
  progress.history = progress.history.slice(0, 20);
  saveProgress();
  renderStats();

  $("#examRunner").classList.add("hidden");
  $("#resultsPanel").classList.remove("hidden");
  $("#resultsPanel").innerHTML = `
    <div class="result-score">
      <p class="eyebrow">${timeout ? "Hết giờ" : "Đã nộp bài"}</p>
      <div class="score-number">${correct}/${activeExam.questions.length}</div>
      <div class="bar"><span style="width:${percent}%"></span></div>
      <p class="muted">Điểm quy đổi: ${(percent / 10).toFixed(1)}/10 · Đúng ${percent}% · Đã trả lời ${answered}/${activeExam.questions.length} câu</p>
      <div class="hero-actions">
        <button class="primary-btn" id="retryExamBtn" type="button">${icon("timer")} Thi lại</button>
        <button class="secondary-btn" id="backSetupBtn" type="button">${icon("layout-dashboard")} Tùy chỉnh đề</button>
      </div>
      <div class="leaderboard-submit">
        <label class="field">
          <span>Tên trên leaderboard</span>
          <input id="playerName" maxlength="32" value="${escapeHTML(getLastPlayerName())}" placeholder="Nhập tên của bạn" />
        </label>
        <button class="primary-btn" id="saveScoreBtn" type="button">${icon("check")} Lưu điểm</button>
      </div>
      <p class="leaderboard-status" id="scoreSaveHint">Nhập tên rồi bấm Lưu điểm để xuất hiện trên bảng xếp hạng online.</p>
      <div class="leaderboard-preview" id="resultLeaderboard">
        ${renderLeaderboardRows(5)}
      </div>
    </div>
    ${activeExam.questions.map((question, index) => renderResultQuestion(question, activeExam.answers[index], index)).join("")}
  `;
  $("#retryExamBtn").addEventListener("click", startExam);
  $("#backSetupBtn").addEventListener("click", () => {
    activeExam = null;
    $("#resultsPanel").classList.add("hidden");
    $("#examSetup").classList.remove("hidden");
  });
  $("#saveScoreBtn").addEventListener("click", () => saveLeaderboardScore(record));
  $("#playerName").addEventListener("input", syncResultSaveButton);
  syncResultSaveButton();
}

function renderResultQuestion(question, selected, index) {
  const topic = topicById[question.topic] || { title: question.topic };
  return `
    <article class="result-card">
      <div class="question-meta">
        <span class="topic-badge">Câu ${index + 1}</span>
        <span class="topic-badge">${escapeHTML(topic.title)}</span>
        <span class="difficulty-badge">${escapeHTML(question.level)}</span>
      </div>
      <h3>${escapeHTML(question.prompt)}</h3>
      ${renderQuestionMedia(question)}
      <div class="answer-list">
        ${question.options.map((option, optionIndex) => {
          const className = optionIndex === question.answer ? "correct" : selected === optionIndex ? "wrong" : "";
          return `<div class="answer-option ${className}"><span class="option-key">${letters[optionIndex]}</span><span>${escapeHTML(option)}</span></div>`;
        }).join("")}
      </div>
      <p class="muted"><strong>Giải thích:</strong> ${escapeHTML(question.explanation)}</p>
    </article>
  `;
}

function renderQuestionBank() {
  const search = ($("#questionSearch")?.value || "").trim().toLowerCase();
  const topic = $("#practiceTopic")?.value || "all";
  const difficulty = $("#practiceDifficulty")?.value || "all";
  const filtered = questions.filter((question) => {
    const topicName = topicById[question.topic]?.name || "";
    const text = `${question.prompt} ${question.options.join(" ")} ${question.explanation} ${topicName}`.toLowerCase();
    return (topic === "all" || question.topic === topic)
      && (difficulty === "all" || question.level === difficulty)
      && (!search || text.includes(search));
  });

  $("#questionBank").innerHTML = filtered.length ? filtered.map((question, index) => `
    <article class="question-card">
      <div class="question-meta">
        <span class="topic-badge">${escapeHTML(topicById[question.topic]?.title || question.topic)}</span>
        <span class="difficulty-badge">${escapeHTML(question.level)}</span>
        <span class="difficulty-badge">#${index + 1}</span>
      </div>
      <h3>${escapeHTML(question.prompt)}</h3>
      ${renderQuestionMedia(question)}
      <div class="answer-list">
        ${question.options.map((option, optionIndex) => `
          <div class="answer-option">
            <span class="option-key">${letters[optionIndex]}</span>
            <span>${escapeHTML(option)}</span>
          </div>
        `).join("")}
      </div>
      <button class="secondary-btn reveal-btn" type="button">${icon("check")} Xem đáp án</button>
      <div class="practice-answer">
        <strong>Đáp án ${letters[question.answer]}:</strong> ${escapeHTML(question.options[question.answer])}<br />
        <span>${escapeHTML(question.explanation)}</span>
      </div>
    </article>
  `).join("") : `<div class="empty-state">Không có câu hỏi phù hợp với bộ lọc hiện tại.</div>`;

  $$(".reveal-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const answer = button.nextElementSibling;
      answer.classList.toggle("open");
      button.innerHTML = `${icon(answer.classList.contains("open") ? "chevron" : "check")} ${answer.classList.contains("open") ? "Ẩn đáp án" : "Xem đáp án"}`;
    });
  });
}

function renderKnowledgeTabs() {
  $("#knowledgeTabs").innerHTML = topics.map((topic) => `
    <button class="tab-btn ${topic.id === selectedKnowledge ? "active" : ""}" data-topic="${topic.id}" type="button">${escapeHTML(topic.title)}</button>
  `).join("");
  $$("#knowledgeTabs .tab-btn").forEach((button) => {
    button.addEventListener("click", () => {
      selectedKnowledge = button.dataset.topic;
      renderKnowledgeTabs();
      renderKnowledge();
    });
  });
}

function renderKnowledge() {
  const topic = topicById[selectedKnowledge];
  if (!topic) {
    $("#knowledgeContent").innerHTML = `<div class="empty-state">Chưa tải được dữ liệu ôn tập mới.</div>`;
    return;
  }
  $("#knowledgeContent").innerHTML = `
    <article class="knowledge-card" style="border-top: 4px solid ${topic.color}">
      <p class="eyebrow">${escapeHTML(topic.source)}</p>
      <h3>${escapeHTML(topic.name)}</h3>
      <ul class="knowledge-list">
        ${topic.focus.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
      </ul>
    </article>
    ${topic.knowledge.map((item) => `
      <article class="knowledge-card">
        <h3>${escapeHTML(item.title)}</h3>
        <p class="muted">${escapeHTML(item.body)}</p>
        ${item.formula ? `<code class="formula">${escapeHTML(item.formula)}</code>` : ""}
        ${item.bullets ? `<ul class="knowledge-list">${item.bullets.map((bullet) => `<li>${escapeHTML(bullet)}</li>`).join("")}</ul>` : ""}
      </article>
    `).join("")}
    <article class="knowledge-card">
      <h3>Câu nên luyện</h3>
      <ul class="knowledge-list">
        ${questions.filter((question) => question.topic === topic.id).slice(0, 8).map((question) => `<li>${escapeHTML(question.prompt)}</li>`).join("")}
      </ul>
    </article>
  `;
}

function renderTips() {
  $("#tipsContent").innerHTML = tips.map((group) => `
    <article class="tip-card">
      <h3>${escapeHTML(group.title)}</h3>
      <ul class="tip-list">
        ${group.items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function renderProgress() {
  const history = getSubjectHistory();
  updateLeaderboardStatus();
  $("#historyList").innerHTML = history.length ? history.map((item) => {
    const date = new Date(item.date).toLocaleString("vi-VN");
    return `
      <div class="history-item">
        <strong>${item.correct}/${item.total} câu · ${item.percent}%</strong>
        <div class="bar"><span style="width:${item.percent}%"></span></div>
        <span class="muted">${escapeHTML(item.subjectTitle || activeSubject.title)} · ${date}${item.timeout ? " · Hết giờ" : ""}</span>
      </div>
    `;
  }).join("") : `<div class="empty-state">Chưa có lần thi thử nào.</div>`;

  const totals = {};
  history.forEach((record) => {
    Object.entries(record.topicBreakdown || {}).forEach(([topicId, value]) => {
      if (!totals[topicId]) totals[topicId] = { total: 0, correct: 0 };
      totals[topicId].total += value.total;
      totals[topicId].correct += value.correct;
    });
  });

  $("#topicProgress").innerHTML = topics.map((topic) => {
    const value = totals[topic.id] || { total: 0, correct: 0 };
    const percent = value.total ? Math.round((value.correct / value.total) * 100) : 0;
    return `
      <div class="topic-progress-row">
        <strong>${escapeHTML(topic.title)}</strong>
        <div class="bar"><span style="width:${percent}%; background:${topic.color}"></span></div>
        <span class="muted">${value.correct}/${value.total} câu đúng · ${percent}%</span>
      </div>
    `;
  }).join("");
  $("#leaderboardList").innerHTML = renderLeaderboardRows(10);
}

function renderLeaderboardView(shouldFocusName = false) {
  const input = $("#leaderboardNameInput");
  if (input) {
    input.value = getLastPlayerName();
  }

  syncLeaderboardNameStatus();
  updateLeaderboardStatus();
  $("#leaderboardListMain").innerHTML = renderLeaderboardRows(15);

  if (shouldFocusName && !getLastPlayerName() && input) {
    input.focus();
  }
}

function resetProgress() {
  const ok = confirm(`Xóa lịch sử thi thử môn ${activeSubject.title} trên trình duyệt này?`);
  if (!ok) return;
  progress.history = progress.history.filter((record) => getRecordSubjectId(record) !== activeSubjectId);
  saveProgress();
  renderStats();
  renderProgress();
}

function saveLeaderboardName() {
  const input = $("#leaderboardNameInput");
  const name = normalizePlayerName(input?.value || "");
  if (!name) {
    syncLeaderboardNameStatus("Bạn cần nhập tên trước khi lưu điểm lên bảng xếp hạng.");
    input?.focus();
    return;
  }

  localStorage.setItem(playerNameKey, name);
  syncLeaderboardNameStatus("Đã lưu tên. Sau khi nộp bài, dùng tên này để lên BXH.");

  const resultName = $("#playerName");
  if (resultName && !normalizePlayerName(resultName.value)) {
    resultName.value = name;
    syncResultSaveButton();
  }
}

function syncResultSaveButton(message = "") {
  const input = $("#playerName");
  const button = $("#saveScoreBtn");
  const hint = $("#scoreSaveHint");
  const name = normalizePlayerName(input?.value || "");

  if (button) button.disabled = !name;
  if (!hint) return;

  if (message) {
    hint.textContent = message;
  } else {
    hint.textContent = name
      ? "Tên đã sẵn sàng. Bấm Lưu điểm để đưa kết quả lên BXH online."
      : "Bạn cần nhập tên trước khi lưu điểm lên bảng xếp hạng online.";
  }
}

function syncLeaderboardNameStatus(message = "") {
  const input = $("#leaderboardNameInput");
  const status = $("#leaderboardNameStatus");
  const button = $("#saveLeaderboardNameBtn");
  const name = normalizePlayerName(input?.value || "");

  if (button) button.disabled = !name;
  if (!status) return;

  if (message) {
    status.textContent = message;
  } else if (getLastPlayerName()) {
    status.textContent = `Tên đang dùng: ${getLastPlayerName()}`;
  } else {
    status.textContent = "Chưa có tên. Sau khi thi xong, bạn cần nhập tên để lên bảng.";
  }
}

async function saveLeaderboardScore(record) {
  if (record.savedToLeaderboard) return;
  const name = normalizePlayerName($("#playerName").value);
  if (!name) {
    syncResultSaveButton("Bạn cần nhập tên trước khi lưu điểm lên bảng xếp hạng online.");
    $("#playerName").focus();
    return;
  }

  const entry = {
    id: `rank-${Date.now()}`,
    subjectId: record.subjectId || activeSubjectId,
    subjectTitle: record.subjectTitle || activeSubject.title,
    name,
    date: record.date,
    correct: record.correct,
    total: record.total,
    percent: record.percent,
    timeout: record.timeout,
    infinite: record.infinite,
    elapsedSeconds: record.elapsedSeconds
  };

  const button = $("#saveScoreBtn");
  button.disabled = true;
  button.innerHTML = `${icon("timer")} Đang lưu`;

  try {
    const remoteBoard = await postLeaderboardEntry(entry);
    setLeaderboardEntries(remoteBoard, "online");
  } catch {
    const fallbackBoard = sortLeaderboard([...getLocalLeaderboard(), entry]).slice(0, 30);
    setLeaderboardEntries(fallbackBoard, "local");
  }

  localStorage.setItem(playerNameKey, name);
  record.savedToLeaderboard = true;
  saveProgress();

  button.innerHTML = `${icon("check")} Đã lưu`;
  button.disabled = true;
  const hint = $("#scoreSaveHint");
  if (hint) hint.textContent = "Đã lưu điểm lên bảng xếp hạng.";
  $("#resultLeaderboard").innerHTML = renderLeaderboardRows(5);
  if (activeView === "progress") renderProgress();
  if (activeView === "leaderboard") renderLeaderboardView();
}

function renderLeaderboardRows(limit) {
  const board = sortLeaderboard(getVisibleLeaderboard()).slice(0, limit);
  if (!board.length) {
    return `<div class="empty-state">Chưa có điểm nào trên leaderboard môn ${escapeHTML(activeSubject.shortTitle)}.</div>`;
  }

  return board.map((entry, index) => `
    <div class="leaderboard-row">
      <span class="rank-badge">${index + 1}</span>
      <div>
        <strong>${escapeHTML(entry.name)}</strong>
        <div class="leaderboard-meta">${escapeHTML(entry.subjectTitle || activeSubject.title)} · ${formatDuration(entry.elapsedSeconds)} · ${new Date(entry.date).toLocaleDateString("vi-VN")}${entry.infinite ? " · vô hạn" : ""}</div>
      </div>
      <span class="leaderboard-score">${entry.correct}/${entry.total}</span>
    </div>
  `).join("");
}

function sortLeaderboard(board) {
  return [...board].sort((a, b) => {
    if (b.percent !== a.percent) return b.percent - a.percent;
    if (b.correct !== a.correct) return b.correct - a.correct;
    if (b.total !== a.total) return b.total - a.total;
    return (a.elapsedSeconds || 999999) - (b.elapsedSeconds || 999999);
  });
}

async function resetLeaderboard() {
  if (leaderboardMode === "online") {
    alert("Leaderboard online là dữ liệu chung, nên không xóa từ giao diện công khai. Nếu cần xóa toàn bộ, hãy đặt LEADERBOARD_ADMIN_TOKEN và gọi API quản trị.");
    return;
  }

  const ok = confirm(`Xóa leaderboard local môn ${activeSubject.title} trên trình duyệt này?`);
  if (!ok) return;

  setLeaderboardEntries(leaderboardEntries.filter((entry) => getRecordSubjectId(entry) !== activeSubjectId), "local");
  saveProgress();
  renderProgress();
}

async function loadOnlineLeaderboard() {
  try {
    const response = await fetch(leaderboardEndpoint, {
      headers: { accept: "application/json" },
      cache: "no-store"
    });
    if (!response.ok) throw new Error("Leaderboard API unavailable");
    const data = await response.json();
    setLeaderboardEntries(Array.isArray(data.leaderboard) ? data.leaderboard : [], "online");
  } catch {
    setLeaderboardEntries(getLocalLeaderboard(), "local");
  }
  if (activeView === "progress") renderProgress();
}

async function postLeaderboardEntry(entry) {
  const response = await fetch(leaderboardEndpoint, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json"
    },
    body: JSON.stringify(entry)
  });
  if (!response.ok) throw new Error("Could not save leaderboard score");
  const data = await response.json();
  return Array.isArray(data.leaderboard) ? data.leaderboard : [];
}

function setLeaderboardEntries(entries, mode) {
  leaderboardEntries = sortLeaderboard(Array.isArray(entries) ? entries : []).slice(0, 30);
  leaderboardMode = mode;
  progress.leaderboard = leaderboardEntries;
  saveProgress();
  updateLeaderboardStatus();

  const resultLeaderboard = $("#resultLeaderboard");
  if (resultLeaderboard) {
    resultLeaderboard.innerHTML = renderLeaderboardRows(5);
  }

  const leaderboardList = $("#leaderboardList");
  if (leaderboardList) {
    leaderboardList.innerHTML = renderLeaderboardRows(10);
  }

  const leaderboardListMain = $("#leaderboardListMain");
  if (leaderboardListMain) {
    leaderboardListMain.innerHTML = renderLeaderboardRows(15);
  }
}

function updateLeaderboardStatus() {
  const text = leaderboardMode === "online"
    ? `Online: BXH đang lọc điểm môn ${activeSubject.shortTitle} trên Netlify.`
    : `Fallback local: BXH môn ${activeSubject.shortTitle} đang chạy trên trình duyệt.`;
  ["#leaderboardStatus", "#leaderboardStatusMain"].forEach((selector) => {
    const status = $(selector);
    if (status) status.textContent = text;
  });
}

function normalizePlayerName(value) {
  const name = String(value || "").trim().replace(/\s+/g, " ").slice(0, 32);
  return name;
}

function getLastPlayerName() {
  try {
    const stored = localStorage.getItem(playerNameKey) || "";
    return stored === "Bạn" ? "" : stored;
  } catch {
    return "";
  }
}

function formatDuration(seconds) {
  if (!seconds) return "Chưa rõ thời gian";
  const minutes = Math.floor(seconds / 60);
  const remain = seconds % 60;
  return `${minutes}:${String(remain).padStart(2, "0")}`;
}

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(progressKey)) || {};
    return {
      history: Array.isArray(stored.history) ? stored.history : [],
      leaderboard: Array.isArray(stored.leaderboard) ? stored.leaderboard : []
    };
  } catch {
    return { history: [], leaderboard: [] };
  }
}

function saveProgress() {
  localStorage.setItem(progressKey, JSON.stringify(progress));
}

function getRecordSubjectId(record) {
  return record?.subjectId || "csdl";
}

function getSubjectHistory() {
  return (progress.history || []).filter((record) => getRecordSubjectId(record) === activeSubjectId);
}

function getVisibleLeaderboard() {
  return (leaderboardEntries || []).filter((entry) => getRecordSubjectId(entry) === activeSubjectId);
}

function getLocalLeaderboard() {
  if (!Array.isArray(progress.leaderboard)) progress.leaderboard = [];
  return progress.leaderboard;
}

function loadMusicState() {
  try {
    const stored = JSON.parse(localStorage.getItem(musicKey)) || {};
    return {
      input: typeof stored.input === "string" ? stored.input : "",
      embedSrc: typeof stored.embedSrc === "string" ? stored.embedSrc : ""
    };
  } catch {
    return { input: "", embedSrc: "" };
  }
}

function saveMusicState() {
  localStorage.setItem(musicKey, JSON.stringify(musicState));
}

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function shuffle(items) {
  return [...items]
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
}
