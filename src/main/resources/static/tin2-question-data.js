window.TIN2_QUESTION_DATA = {
  "subject": {
    "id": "tin2",
    "title": "Trí tuệ nhân tạo",
    "shortTitle": "AI",
    "mark": "AI",
    "subtitle": "Trí tuệ nhân tạo HUBT",
    "source": "Tin2CN Full.exe",
    "accent": "#0f766e",
    "heroEyebrow": "Môn thay thế · Trí tuệ nhân tạo",
    "heroTitle": "Ôn Trí tuệ nhân tạo HUBT với 155 câu đã sửa font từ Tin2CN Full.exe.",
    "heroDescription": "Bộ câu hỏi được trích từ app VB6 cũ, chuyển mã .VnTime/TCVN3 sang Unicode và kèm ảnh đề đã lấy trực tiếp từ EXE."
  },
  "topics": [
    {
      "id": "ai-foundations",
      "title": "Nền tảng AI",
      "name": "Lịch sử AI, định nghĩa, phân loại AI, Machine Learning và Computer Vision",
      "color": "#0f766e",
      "source": "Tin2CN Full.exe · nhóm khái niệm nền tảng",
      "focus": [
        "AI là khả năng máy tính mô phỏng một số năng lực thông minh của con người.",
        "Học máy, học sâu, thị giác máy tính, AI hẹp, máy phản ứng và AI có bộ nhớ hạn chế.",
        "Các mốc lịch sử: Logic Theorist, Dartmouth 1956, mùa đông AI."
      ],
      "knowledge": [
        {
          "title": "AI và Machine Learning",
          "body": "AI là lĩnh vực rộng về hệ thống có khả năng nhận biết, suy luận, ra quyết định hoặc giao tiếp. Machine Learning là nhánh cho phép hệ thống học từ dữ liệu để cải thiện hiệu suất thay vì chỉ dựa trên luật viết tay."
        },
        {
          "title": "Các loại AI theo năng lực",
          "body": "AI hiện nay chủ yếu là AI hẹp: làm tốt một hoặc một nhóm nhiệm vụ đã được huấn luyện. Máy phản ứng không ghi nhớ quá khứ; AI có bộ nhớ hạn chế dùng dữ liệu quan sát gần đây để ra quyết định."
        },
        {
          "title": "Computer Vision",
          "body": "Thị giác máy tính xử lý ảnh và video để nhận diện, phân tích, trích xuất đặc trưng và đưa ra kết quả như phân loại, phát hiện đối tượng hoặc nhận diện khuôn mặt."
        }
      ]
    },
    {
      "id": "ai-ml-data",
      "title": "Dữ liệu & học máy",
      "name": "Tập dữ liệu, 5V, tiền xử lý, feature engineering, validation/test và rò rỉ dữ liệu",
      "color": "#2563eb",
      "source": "Tin2CN Full.exe · nhóm dữ liệu và huấn luyện",
      "focus": [
        "Phân biệt training, validation, test và serving data.",
        "Làm sạch, chuẩn hóa, mã hóa biến phân loại, chia train/test trước khi chuẩn hóa.",
        "Big Data 5V, xử lý batch/stream, feature store, data warehouse và data lake."
      ],
      "knowledge": [
        {
          "title": "Train, validation, test",
          "body": "Training dùng để học trọng số/quy luật. Validation dùng để chọn mô hình và chỉnh siêu tham số. Test dùng để đánh giá cuối cùng sau khi hoàn tất huấn luyện và tinh chỉnh."
        },
        {
          "title": "Rò rỉ dữ liệu",
          "body": "Rò rỉ dữ liệu xảy ra khi thông tin từ tập kiểm tra hoặc thông tin tương lai lọt vào quá trình huấn luyện, làm kết quả đánh giá đẹp giả tạo nhưng vận hành kém."
        },
        {
          "title": "5V dữ liệu lớn",
          "body": "Volume là dung lượng, Velocity là tốc độ phát sinh, Variety là đa dạng kiểu dữ liệu, Veracity là độ tin cậy, Value là giá trị khai thác được."
        }
      ]
    },
    {
      "id": "ai-neural-vision",
      "title": "Mạng nơ-ron",
      "name": "ANN, CNN, RNN, activation, pooling, BPTT, TensorFlow, PyTorch và bài tính có ảnh",
      "color": "#7c3aed",
      "source": "Tin2CN Full.exe · nhóm ANN/CNN/RNN/framework",
      "focus": [
        "ANN học bằng trọng số và bias; activation tạo phi tuyến.",
        "CNN hợp ảnh/video; RNN hợp dữ liệu tuần tự; LSTM/GRU xử lý ghi nhớ dài hạn.",
        "TensorFlow mạnh triển khai, PyTorch linh hoạt cho nghiên cứu và gỡ lỗi."
      ],
      "knowledge": [
        {
          "title": "ANN",
          "body": "Một nơ-ron nhận đầu vào, tính tổng có trọng số cộng bias, đưa qua hàm kích hoạt và sinh đầu ra. Tri thức của mạng nằm trong các tham số đã học."
        },
        {
          "title": "CNN",
          "body": "CNN thường gồm lớp tích chập, lớp kích hoạt, lớp gộp và lớp kết nối đầy đủ. Lớp tích chập trích xuất đặc trưng cục bộ, pooling giảm kích thước không gian."
        },
        {
          "title": "RNN",
          "body": "RNN xử lý chuỗi bằng cách kết hợp dữ liệu hiện tại với trạng thái trước đó. Huấn luyện RNN thường dùng lan truyền ngược theo thời gian."
        }
      ]
    },
    {
      "id": "ai-prompt-tools",
      "title": "Prompt & công cụ AI",
      "name": "Prompt Engineering, Generative AI, ChatGPT, Gamma, Suno, ElevenLabs và GitHub Copilot",
      "color": "#b45309",
      "source": "Tin2CN Full.exe · nhóm prompt/công cụ/Copilot",
      "focus": [
        "Prompt tốt cần mục tiêu, bối cảnh, dữ liệu, vai trò, ràng buộc và định dạng đầu ra.",
        "Công cụ AI thiên về sử dụng; framework AI thiên về phát triển mô hình.",
        "Copilot hỗ trợ code nhưng phải review, test và bảo mật thông tin nhạy cảm."
      ],
      "knowledge": [
        {
          "title": "Prompt Engineering",
          "body": "Prompt rõ ràng giúp AI hiểu nhiệm vụ, ngữ cảnh, vai trò và đầu ra mong muốn. Prompt mơ hồ thường tạo câu trả lời chung chung."
        },
        {
          "title": "Generative AI",
          "body": "Generative AI tạo nội dung mới như văn bản, hình ảnh, âm thanh, video hoặc mã nguồn dựa trên những mẫu đã học từ dữ liệu."
        },
        {
          "title": "Copilot",
          "body": "Copilot đưa gợi ý mã theo ngữ cảnh file đang mở. Lập trình viên vẫn phải kiểm tra logic, bảo mật, license và viết test phù hợp."
        }
      ]
    },
    {
      "id": "ai-ethics-security",
      "title": "Đạo đức & bảo mật AI",
      "name": "Thiên lệch, minh bạch, riêng tư, trách nhiệm giải trình, giám sát và AI bền vững",
      "color": "#dc2626",
      "source": "Tin2CN Full.exe · nhóm đạo đức, pháp lý và bảo vệ dữ liệu",
      "focus": [
        "Dữ liệu lịch sử thiên lệch có thể làm AI tái tạo bất công ở quy mô lớn.",
        "Minh bạch hình thức không đủ; cần giải thích, kiểm soát, con người can thiệp và trách nhiệm rõ ràng.",
        "Bảo vệ dữ liệu: tối thiểu hóa, giới hạn mục đích, riêng tư, log, dữ liệu sinh trắc học."
      ],
      "knowledge": [
        {
          "title": "Bias và công bằng",
          "body": "AI không tự khách quan tuyệt đối. Nếu dữ liệu huấn luyện lệch hoặc thiếu đa dạng, kết quả có thể bất công với nhóm ít được đại diện."
        },
        {
          "title": "Pháp luật và đạo đức",
          "body": "Pháp luật thường là mức tối thiểu cần tuân thủ, còn đạo đức AI yêu cầu cân nhắc thêm tác động xã hội, quyền riêng tư, công bằng và hậu quả dài hạn."
        },
        {
          "title": "Trách nhiệm",
          "body": "AI không có tư cách pháp lý và trách nhiệm đạo đức độc lập; con người, tổ chức phát triển và triển khai vẫn phải chịu trách nhiệm về rủi ro."
        }
      ]
    }
  ],
  "tips": [
    {
      "title": "Mẹo làm phần khái niệm AI",
      "items": [
        "Gặp “học từ dữ liệu” thì nghĩ đến Machine Learning; gặp “nhiều lớp nơ-ron” thì nghĩ đến Deep Learning.",
        "AI hiện nay đa số là AI hẹp, không phải AI tổng quát hay tự nhận thức.",
        "Computer Vision xử lý ảnh/video; NLP xử lý ngôn ngữ; Generative AI tạo nội dung mới."
      ]
    },
    {
      "title": "Mẹo phần dữ liệu & mô hình",
      "items": [
        "Training để học, validation để chọn/tinh chỉnh, test để đánh giá cuối cùng.",
        "Chuẩn hóa, mã hóa biến phân loại và làm sạch dữ liệu là các bước dễ xuất hiện trong câu tình huống.",
        "Rò rỉ dữ liệu thường liên quan đến dùng thông tin tương lai hoặc dùng tập test trước khi đánh giá."
      ]
    },
    {
      "title": "Mẹo phần mạng nơ-ron",
      "items": [
        "CNN đi với ảnh/video; RNN đi với chuỗi/thời gian; ANN cơ bản đi với đặc trưng số/bảng.",
        "Bias cộng vào tổng có trọng số; activation tạo phi tuyến; pooling giảm kích thước không gian.",
        "Sigmoid cho nhị phân, Softmax cho nhiều lớp, ReLU phổ biến ở lớp ẩn."
      ]
    },
    {
      "title": "Mẹo phần đạo đức AI",
      "items": [
        "Độ chính xác cao chưa đủ: phải xét hậu quả sai sót, công bằng, minh bạch và quyền riêng tư.",
        "Dữ liệu lịch sử thiên lệch có thể làm AI tái tạo bất công.",
        "AI không tự chịu trách nhiệm pháp lý/đạo đức; con người và tổ chức triển khai vẫn phải chịu trách nhiệm."
      ]
    }
  ],
  "questions": [
    {
      "id": "tin2-q-001",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Phát biểu nào mô tả đúng nhất về Thị giác máy tính (Computer Vision)?",
      "options": [
        "Là lĩnh vực nghiên cứu các phương pháp giúp máy tính thu nhận, phân tích và hiểu nội dung từ hình ảnh và video nhằm mô phỏng khả năng nhìn và nhận thức của con người",
        "Chỉ là robot vật lý có hình dáng giống con người",
        "Là phần mềm bảng tính dùng để lưu trữ dữ liệu",
        "Là hệ thống luôn tự nhận thức như con người"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Là lĩnh vực nghiên cứu các phương pháp giúp máy tính thu nhận, phân tích và hiểu nội dung từ hình ảnh và video nhằm mô phỏng khả năng nhìn và nhận thức của con người",
      "tag": "Câu 1 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-002",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Chương trình nào được xem là chương trình Trí tuệ nhân tạo đầu tiên trong lịch sử?",
      "options": [
        "Arthur Samuel với chương trình tự học chơi cờ Caro",
        "Herbert Simon và Allen Newell với chương trình Logic Theorist",
        "Claude Shannon và Alan Turing với ý tưởng máy tính có khả năng suy nghĩ",
        "Warren McCulloch và Walter Pitts với mô hình mạng nơ-ron nhân tạo"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Herbert Simon và Allen Newell với chương trình Logic Theorist",
      "tag": "Câu 2 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-003",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Thuật ngữ Artificial Intelligence được chính thức đề xuất và AI được xác lập như một lĩnh vực nghiên cứu độc lập vào năm nào?",
      "options": [
        "1943",
        "1950",
        "1956",
        "1955"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: 1956",
      "tag": "Câu 3 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-004",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Khoảng thời gian nào thường được gọi là Mùa đông AI lần thứ nhất?",
      "options": [
        "1960-1970",
        "1980-1990",
        "1997-2005",
        "1974-1980"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: 1974-1980",
      "tag": "Câu 4 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-005",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Định nghĩa nào mô tả đúng AI theo nội dung ôn tập?",
      "options": [
        "Là khả năng của máy tính bắt chước trí thông minh của con người để hiểu, nhận biết, ra quyết định và giao tiếp",
        "Chỉ là robot vật lý có hình dáng giống con người",
        "Là phần mềm bảng tính dùng để lưu trữ dữ liệu",
        "Là hệ thống luôn tự nhận thức như con người"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Là khả năng của máy tính bắt chước trí thông minh của con người để hiểu, nhận biết, ra quyết định và giao tiếp",
      "tag": "Câu 5 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-006",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Phát biểu nào mô tả đúng nhất định nghĩa của Học máy (Machine Learning)?",
      "options": [
        "Chỉ là robot vật lý có hình dáng giống con người",
        "Là lĩnh vực của AI cho phép hệ thống tự học từ dữ liệu để thực hiện nhiệm vụ và cải thiện hiệu suất dựa trên kinh nghiệm",
        "Là phần mềm bảng tính dùng để lưu trữ dữ liệu",
        "Là hệ thống luôn tự nhận thức như con người"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Là lĩnh vực của AI cho phép hệ thống tự học từ dữ liệu để thực hiện nhiệm vụ và cải thiện hiệu suất dựa trên kinh nghiệm",
      "tag": "Câu 6 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-007",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Học có giám sát (Supervised Learning) được định nghĩa đúng nhất như thế nào?",
      "options": [
        "Chỉ là robot vật lý có hình dáng giống con người",
        "Là phần mềm bảng tính dùng để lưu trữ dữ liệu",
        "Là phương pháp học máy dùng dữ liệu huấn luyện đã có nhãn để học mối quan hệ giữa đầu vào và nhãn đầu ra",
        "Là hệ thống luôn tự nhận thức như con người"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Là phương pháp học máy dùng dữ liệu huấn luyện đã có nhãn để học mối quan hệ giữa đầu vào và nhãn đầu ra",
      "tag": "Câu 7 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-008",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Trong bài toán lọc trang web theo sở thích người dùng, trình tự nào mô tả đúng quá trình học máy?",
      "options": [
        "Dự đoán -> Huấn luyện -> Đánh giá",
        "Đánh giá -> Huấn luyện -> Dự đoán",
        "Huấn luyện -> Dự đoán -> Đánh giá",
        "Huấn luyện -> Đánh giá -> Dự đoán"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Huấn luyện -> Đánh giá -> Dự đoán",
      "tag": "Câu 8 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-009",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Học bán giám sát (Semi-Supervised Learning) là gì?",
      "options": [
        "Là phương pháp học máy kết hợp dữ liệu có nhãn và dữ liệu không có nhãn để huấn luyện mô hình",
        "Chỉ là robot vật lý có hình dáng giống con người",
        "Là phần mềm bảng tính dùng để lưu trữ dữ liệu",
        "Là hệ thống luôn tự nhận thức như con người"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Là phương pháp học máy kết hợp dữ liệu có nhãn và dữ liệu không có nhãn để huấn luyện mô hình",
      "tag": "Câu 9 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-010",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Học không giám sát (Unsupervised Learning) là gì?",
      "options": [
        "Chỉ là robot vật lý có hình dáng giống con người",
        "Là phương pháp dùng dữ liệu không có nhãn để tìm cấu trúc, quy luật hoặc các nhóm ẩn trong dữ liệu",
        "Là phần mềm bảng tính dùng để lưu trữ dữ liệu",
        "Là hệ thống luôn tự nhận thức như con người"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Là phương pháp dùng dữ liệu không có nhãn để tìm cấu trúc, quy luật hoặc các nhóm ẩn trong dữ liệu",
      "tag": "Câu 10 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-011",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Học tăng cường (Reinforcement Learning) được mô tả đúng nhất như thế nào?",
      "options": [
        "Chỉ là robot vật lý có hình dáng giống con người",
        "Là phần mềm bảng tính dùng để lưu trữ dữ liệu",
        "Tác nhân học qua tương tác thử-sai với môi trường để tối đa hóa tổng phần thưởng tích lũy",
        "Là hệ thống luôn tự nhận thức như con người"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Tác nhân học qua tương tác thử-sai với môi trường để tối đa hóa tổng phần thưởng tích lũy",
      "tag": "Câu 11 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-012",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Dữ liệu kiểm định trong quá trình học máy thường được gọi là gì?",
      "options": [
        "Training data",
        "Serving data",
        "Metadata",
        "Validation data"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Validation data",
      "tag": "Câu 12 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-013",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Đầu vào thực tế khi mô hình được sử dụng trong vận hành được gọi là gì?",
      "options": [
        "Serving data",
        "Training data",
        "Validation data",
        "Metadata"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Serving data",
      "tag": "Câu 13 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-014",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "AI hẹp khác AI tổng quát ở điểm nào?",
      "options": [
        "Chỉ là robot vật lý có hình dáng giống con người",
        "AI hẹp chỉ làm tốt nhiệm vụ trong phạm vi dữ liệu và thuật toán đã huấn luyện, chưa có suy nghĩ tổng quát như con người",
        "Là phần mềm bảng tính dùng để lưu trữ dữ liệu",
        "Là hệ thống luôn tự nhận thức như con người"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: AI hẹp chỉ làm tốt nhiệm vụ trong phạm vi dữ liệu và thuật toán đã huấn luyện, chưa có suy nghĩ tổng quát như con người",
      "tag": "Câu 14 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-015",
      "topic": "ai-foundations",
      "level": "Vận dụng",
      "prompt": "Một máy bán hàng chỉ kiểm tra tiền, so sánh giá và xuất hàng, không ghi nhớ giao dịch trước. Hệ thống này thuộc loại AI nào?",
      "options": [
        "AI có bộ nhớ hạn chế",
        "AI tổng quát",
        "Máy phản ứng",
        "AI tự nhận thức"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Máy phản ứng",
      "tag": "Câu 15 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-016",
      "topic": "ai-foundations",
      "level": "Vận dụng",
      "prompt": "Một xe tự lái dùng dữ liệu camera/cảm biến trong vài giây gần nhất để quyết định giữ khoảng cách. Hệ thống này thuộc loại nào?",
      "options": [
        "Máy phản ứng",
        "AI tổng quát",
        "AI tự nhận thức",
        "AI có bộ nhớ hạn chế"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: AI có bộ nhớ hạn chế",
      "tag": "Câu 16 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-017",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Hai lĩnh vực nào thường đi cùng trong AI hiện đại khi xử lý ảnh và ngôn ngữ?",
      "options": [
        "Thị giác máy tính và xử lý ngôn ngữ tự nhiên",
        "Cơ sở dữ liệu quan hệ và bảng tính",
        "Mã hóa đối xứng và hàm băm",
        "Thiết kế giao diện và in ấn"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Thị giác máy tính và xử lý ngôn ngữ tự nhiên",
      "tag": "Câu 17 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-018",
      "topic": "ai-foundations",
      "level": "Cơ bản",
      "prompt": "Trong ví dụ AI tạo sinh tạo nội dung quảng cáo từ dữ liệu khách hàng, kết luận phù hợp nhất là gì?",
      "options": [
        "Chỉ là robot vật lý có hình dáng giống con người",
        "Hệ thống vẫn thuộc AI hẹp vì hoạt động trong phạm vi dữ liệu và thuật toán đã huấn luyện",
        "Là phần mềm bảng tính dùng để lưu trữ dữ liệu",
        "Là hệ thống luôn tự nhận thức như con người"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Hệ thống vẫn thuộc AI hẹp vì hoạt động trong phạm vi dữ liệu và thuật toán đã huấn luyện",
      "tag": "Câu 18 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-019",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Dữ liệu nào được dùng để huấn luyện mô hình học ra tri thức thống kê?",
      "options": [
        "Dữ liệu kiểm tra",
        "Dữ liệu vận hành",
        "Dữ liệu huấn luyện (training data)",
        "Siêu dữ liệu"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Dữ liệu huấn luyện (training data)",
      "tag": "Câu 19 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-020",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Khác biệt giữa dữ liệu dùng khi huấn luyện và khi vận hành làm giảm độ chính xác mô hình được gọi là gì?",
      "options": [
        "Giảm chiều dữ liệu",
        "Rò rỉ dữ liệu",
        "Cân bằng dữ liệu",
        "Độ lệch huấn luyện - vận hành"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Độ lệch huấn luyện - vận hành",
      "tag": "Câu 20 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-021",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Thông tin mô tả nguồn, thời điểm và cách thu thập dữ liệu được gọi là gì?",
      "options": [
        "Siêu dữ liệu",
        "Hàm mất mát",
        "Tập nhãn",
        "Trọng số mô hình"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Siêu dữ liệu",
      "tag": "Câu 21 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-022",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Trong khung 5V của dữ liệu lớn, chữ V nào biểu thị độ tin cậy của dữ liệu?",
      "options": [
        "Velocity",
        "Veracity",
        "Variety",
        "Value"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Veracity",
      "tag": "Câu 22 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-023",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Nguyên tắc chỉ thu thập và lưu giữ dữ liệu ở mức đủ dùng cho mục tiêu được gọi là gì?",
      "options": [
        "Đặc quyền tối thiểu",
        "Trách nhiệm giải trình",
        "Tối thiểu hóa dữ liệu",
        "Giới hạn mục đích"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Tối thiểu hóa dữ liệu",
      "tag": "Câu 23 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-024",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Kỹ thuật nào thêm nhiễu có kiểm soát vào kết quả thống kê để giảm khả năng suy ra thông tin cá nhân?",
      "options": [
        "Mã hóa đối xứng",
        "Che mặt nạ dữ liệu",
        "Mã hóa đơn vị",
        "Ẩn danh vi sai"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Ẩn danh vi sai",
      "tag": "Câu 24 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-025",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Trong quy trình xử lý dữ liệu cho AI, bước ngay sau nạp dữ liệu thường là gì?",
      "options": [
        "Làm sạch dữ liệu",
        "Kiểm định dữ liệu",
        "Phiên bản hóa dữ liệu",
        "Lưu vết nguồn gốc dữ liệu"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Làm sạch dữ liệu",
      "tag": "Câu 25 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-026",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Kho trung tâm lưu trữ, quản lý, chia sẻ và phục vụ đặc trưng nhất quán giữa huấn luyện và vận hành gọi là gì?",
      "options": [
        "Hồ dữ liệu",
        "Kho đặc trưng",
        "Kho dữ liệu",
        "Ghi nhật kí kiểm toán"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Kho đặc trưng",
      "tag": "Câu 26 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-027",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Tập huấn luyện chủ yếu dùng để làm gì?",
      "options": [
        "Kiểm tra bảo mật hệ thống",
        "Đánh giá cuối cùng mô hình",
        "Điều chỉnh trọng số và học quy luật từ dữ liệu",
        "Lưu dữ liệu thô"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Điều chỉnh trọng số và học quy luật từ dữ liệu",
      "tag": "Câu 27 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-028",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Tập kiểm định chủ yếu dùng để làm gì?",
      "options": [
        "Huấn luyện trực tiếp mô hình",
        "Lưu dữ liệu thô",
        "Mã hóa dữ liệu cá nhân",
        "Điều chỉnh siêu tham số và chọn mô hình"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Điều chỉnh siêu tham số và chọn mô hình",
      "tag": "Câu 28 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-029",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Tập kiểm tra nên được dùng vào thời điểm nào?",
      "options": [
        "Sau khi hoàn tất huấn luyện và tinh chỉnh",
        "Ngay từ đầu để học trọng số",
        "Trong mọi vòng lặp huấn luyện",
        "Trước khi thu thập dữ liệu"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Sau khi hoàn tất huấn luyện và tinh chỉnh",
      "tag": "Câu 29 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-030",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Kỹ thuật chia dữ liệu nào đơn giản, nhanh và phù hợp với tập dữ liệu lớn?",
      "options": [
        "Kiểm định chéo K phần",
        "Chia dữ liệu cố định",
        "Kiểm định chéo phân tầng K phần",
        "Chia dữ liệu theo chuỗi thời gian"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Chia dữ liệu cố định",
      "tag": "Câu 30 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-031",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Kiểm định chéo phân tầng K phần có đặc điểm nổi bật nào?",
      "options": [
        "Tạo mẫu nhân tạo cho lớp thiểu số",
        "Chỉ áp dụng cho dữ liệu ảnh",
        "Giữ nguyên tỷ lệ các lớp trong từng phần dữ liệu",
        "Không xét đến mất cân bằng lớp"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Giữ nguyên tỷ lệ các lớp trong từng phần dữ liệu",
      "tag": "Câu 31 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-032",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "SMOTE là kỹ thuật tăng cường dữ liệu dùng để làm gì?",
      "options": [
        "Giảm số chiều dữ liệu",
        "Mã hóa dữ liệu khi truyền",
        "Kiểm tra bảo mật hệ thống",
        "Tạo mẫu nhân tạo cho lớp thiểu số"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Tạo mẫu nhân tạo cho lớp thiểu số",
      "tag": "Câu 32 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-033",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Dữ liệu nhiễu thường gây tác động rõ nhất nào đến quá trình huấn luyện mô hình AI?",
      "options": [
        "Hàm mất mát dao động mạnh",
        "Mô hình luôn hội tụ nhanh hơn",
        "Số lớp dữ liệu tự động tăng lên",
        "Không cần tiền xử lý nữa"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Hàm mất mát dao động mạnh",
      "tag": "Câu 33 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-034",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Ví dụ nào là phép tăng cường dữ liệu cho ảnh?",
      "options": [
        "Mã hóa đối xứng AES",
        "Lật ảnh hoặc xoay ảnh",
        "Tính hàm băm",
        "Ghi nhật kí kiểm toán"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Lật ảnh hoặc xoay ảnh",
      "tag": "Câu 34 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-035",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Nếu dữ liệu huấn luyện chủ yếu gồm người dùng trẻ, còn người lớn tuổi rất ít, hệ AI dễ gặp rủi ro nào?",
      "options": [
        "Tăng tính đại diện của dữ liệu",
        "Loại bỏ hoàn toàn siêu dữ liệu",
        "Thiên lệch do thiếu đa dạng dữ liệu",
        "Không ảnh hưởng nếu tăng số vòng lặp"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Thiên lệch do thiếu đa dạng dữ liệu",
      "tag": "Câu 35 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-036",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Website thương mại điện tử có click phát sinh liên tục nhấn mạnh thành phần 5V nào nhất?",
      "options": [
        "Volume",
        "Variety",
        "Veracity",
        "Velocity"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Velocity",
      "tag": "Câu 36 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-037",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Hệ thống phát hiện gian lận thanh toán gần thời gian thực nên ưu tiên kiểu xử lý nào?",
      "options": [
        "Xử lý theo dòng",
        "Xử lý theo lô",
        "Bảng tính thủ công",
        "Kiểm định chéo K phần"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Xử lý theo dòng",
      "tag": "Câu 37 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-038",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Bài toán dự đoán tồn kho theo tuần thường phù hợp hơn với cách xử lý nào?",
      "options": [
        "Xử lý theo dòng",
        "Xử lý theo lô",
        "Streaming bắt buộc",
        "Xử lý thời gian thực từng giây"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Xử lý theo lô",
      "tag": "Câu 38 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-039",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Dùng biến trạng thái hoàn tiền để dự đoán khách hàng có hủy đơn hay không dễ gây vấn đề gì?",
      "options": [
        "Tăng cường dữ liệu",
        "Chia dữ liệu phân tầng",
        "Rò rỉ dữ liệu",
        "Mã hóa đối xứng"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Rò rỉ dữ liệu",
      "tag": "Câu 39 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-040",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Hệ thống đổi tên cột từ dob sang birth_date nhưng pipeline không cập nhật. Đây là hiện tượng gì?",
      "options": [
        "Học chưa đủ",
        "Va chạm hàm băm",
        "Tối ưu sai GPU",
        "Độ lệch lược đồ dữ liệu"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Độ lệch lược đồ dữ liệu",
      "tag": "Câu 40 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-041",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Cột chiều cao có nơi ghi 170, có nơi ghi 1,70. Việc cần làm trước khi huấn luyện là gì?",
      "options": [
        "Chuẩn hóa đơn vị đo về cùng một chuẩn",
        "Tăng số vòng lặp huấn luyện",
        "Loại bỏ toàn bộ cột chiều cao",
        "Tăng số lượng lớp dữ liệu"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Chuẩn hóa đơn vị đo về cùng một chuẩn",
      "tag": "Câu 41 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-042",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Hai bản ghi Nguyễn Văn A và Nguyen Van A là cùng một người nhưng bị tính thành hai khách hàng. Rủi ro trực tiếp là gì?",
      "options": [
        "Tăng tính đại diện dữ liệu",
        "Đếm trùng một thực thể",
        "Giảm chi phí gán nhãn",
        "Tăng độ bảo mật"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Đếm trùng một thực thể",
      "tag": "Câu 42 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-043",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Vì sao cần chuẩn hóa hai cột diện tích tính theo m2 và khoảng cách đến trung tâm tính theo m trước khi huấn luyện?",
      "options": [
        "Tăng số vòng lặp huấn luyện là đủ",
        "Bỏ qua bước làm sạch dữ liệu để tiết kiệm thời gian",
        "Để tránh biến có giá trị lớn chi phối quá mức mô hình",
        "Dữ liệu càng nhiều thì luôn càng đúng"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Để tránh biến có giá trị lớn chi phối quá mức mô hình",
      "tag": "Câu 43 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-044",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Cột phương thức thanh toán gồm tiền mặt, thẻ, chuyển khoản cần xử lý thế nào trước khi đưa vào mô hình?",
      "options": [
        "Giữ nguyên chữ vì mô hình tự hiểu",
        "Loại bỏ toàn bộ cột",
        "Chỉ tăng số epoch",
        "Mã hóa biến phân loại thành dạng số"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Mã hóa biến phân loại thành dạng số",
      "tag": "Câu 44 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-045",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Nếu tính trung bình trên toàn bộ dữ liệu rồi mới chia train/test để chuẩn hóa, vấn đề nào xuất hiện?",
      "options": [
        "Rò rỉ thông tin từ tập kiểm tra",
        "Dữ liệu mất cân bằng lớp",
        "Thiếu siêu dữ liệu",
        "Tăng độ lệch khái niệm"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Rò rỉ thông tin từ tập kiểm tra",
      "tag": "Câu 45 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-046",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Đặc trưng số lần gọi hỗ trợ trong 30 ngày thuộc kiểu biến đổi nào?",
      "options": [
        "Mã hóa đối xứng",
        "Tổng hợp theo cửa sổ thời gian",
        "Băm dữ liệu",
        "Chuẩn hóa ảnh"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Tổng hợp theo cửa sổ thời gian",
      "tag": "Câu 46 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-047",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Vì sao đặc trưng tỷ lệ chi tiêu/thu nhập thường hữu ích hơn dùng riêng từng biến trong mô hình tài chính cá nhân?",
      "options": [
        "Vì nó luôn làm dữ liệu cân bằng",
        "Vì nó loại bỏ hoàn toàn nhiễu",
        "Vì đây là đặc trưng miền phản ánh rủi ro rõ hơn",
        "Vì nó không cần kiểm định"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Vì đây là đặc trưng miền phản ánh rủi ro rõ hơn",
      "tag": "Câu 47 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-048",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Hệ thống nhận 2.000 giao dịch/phút, mỗi giao dịch 2 KB. Dung lượng dữ liệu mỗi giờ xấp xỉ bao nhiêu?",
      "options": [
        "120 MB/giờ",
        "480 MB/giờ",
        "2 GB/giờ",
        "240 MB/giờ"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: 240 MB/giờ",
      "tag": "Câu 48 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-049",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Hệ thống nhận 5.500 giao dịch/phút, mỗi giao dịch 2 KB. Dung lượng dữ liệu mỗi giờ xấp xỉ bao nhiêu?",
      "options": [
        "660 MB/giờ",
        "330 MB/giờ",
        "550 MB/giờ",
        "1,2 GB/giờ"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: 660 MB/giờ",
      "tag": "Câu 49 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-050",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Kiến trúc nào phù hợp nhất cho dữ liệu báo cáo, thống kê, dashboard có cấu trúc rõ ràng?",
      "options": [
        "Hồ dữ liệu",
        "Kho dữ liệu (Data Warehouse)",
        "Kho đặc trưng",
        "Mạng nơ-ron hồi quy"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Kho dữ liệu (Data Warehouse)",
      "tag": "Câu 50 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-051",
      "topic": "ai-ml-data",
      "level": "Cơ bản",
      "prompt": "Kiến trúc nào phù hợp nhất để lưu trữ dữ liệu thô như ảnh và log với khối lượng lớn?",
      "options": [
        "Kho dữ liệu quan hệ",
        "Kho đặc trưng",
        "Hồ dữ liệu (Data Lake)",
        "Bảng tính"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Hồ dữ liệu (Data Lake)",
      "tag": "Câu 51 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-052",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Quan sát bảng vector du lịch trong ảnh, dữ liệu này phù hợp nhất với bài toán nào?",
      "options": [
        "Mã hóa mật khẩu người dùng",
        "Tính toán bảng lương văn phòng",
        "Huấn luyện chatbot trả lời tự do",
        "Tư vấn hoặc phân loại điểm du lịch dựa trên đặc trưng chi phí và mức yên tĩnh"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Tư vấn hoặc phân loại điểm du lịch dựa trên đặc trưng chi phí và mức yên tĩnh",
      "tag": "Câu 52 · Trí tuệ nhân tạo",
      "images": [
        "assets/question-images/tin2/ai-travel-vectors.jpg"
      ],
      "imageAlt": "Bảng vector điểm du lịch trích từ Tin2CN Full.exe"
    },
    {
      "id": "tin2-q-053",
      "topic": "ai-ml-data",
      "level": "Vận dụng",
      "prompt": "Quan sát bảng phần thưởng trong ảnh, hành động va chạm chướng ngại bị phạt bao nhiêu?",
      "options": [
        "-10",
        "-1",
        "+20",
        "0"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: -10",
      "tag": "Câu 53 · Trí tuệ nhân tạo",
      "images": [
        "assets/question-images/tin2/ai-reward-table.jpg"
      ],
      "imageAlt": "Bảng phần thưởng học tăng cường trích từ Tin2CN Full.exe"
    },
    {
      "id": "tin2-q-054",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Trong mạng nơ-ron nhân tạo, vai trò của bias b được mô tả đúng nhất thế nào?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Là hằng số cộng vào tổng có trọng số trước hàm kích hoạt, giúp điều chỉnh ngưỡng kích hoạt và tăng tính linh hoạt",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Là hằng số cộng vào tổng có trọng số trước hàm kích hoạt, giúp điều chỉnh ngưỡng kích hoạt và tăng tính linh hoạt",
      "tag": "Câu 54 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-055",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Phát biểu nào mô tả đúng nguyên lý hoạt động của ANN?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "ANN học từ kinh nghiệm qua huấn luyện, lưu tri thức trong tham số và dùng để dự đoán dữ liệu mới",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: ANN học từ kinh nghiệm qua huấn luyện, lưu tri thức trong tham số và dùng để dự đoán dữ liệu mới",
      "tag": "Câu 55 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-056",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "CNN được thiết kế phù hợp nhất cho loại dữ liệu nào?",
      "options": [
        "Dữ liệu dạng bảng gồm đặc trưng số",
        "Dữ liệu chuỗi thời gian liên tục",
        "Dữ liệu mật khẩu đã băm",
        "Dữ liệu hình ảnh và video có cấu trúc không gian"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Dữ liệu hình ảnh và video có cấu trúc không gian",
      "tag": "Câu 56 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-057",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "RNN được thiết kế phù hợp nhất cho loại dữ liệu nào?",
      "options": [
        "Dữ liệu dạng chuỗi thời gian hoặc phụ thuộc theo thời gian",
        "Dữ liệu ảnh tĩnh độc lập",
        "Dữ liệu bảng không có thứ tự",
        "File cấu hình hệ thống"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Dữ liệu dạng chuỗi thời gian hoặc phụ thuộc theo thời gian",
      "tag": "Câu 57 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-058",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Vai trò quan trọng nhất của lớp kích hoạt là gì?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Bổ sung tính phi tuyến để mạng học được các mối quan hệ phức tạp trong dữ liệu",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Bổ sung tính phi tuyến để mạng học được các mối quan hệ phức tạp trong dữ liệu",
      "tag": "Câu 58 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-059",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Vai trò chính của lớp gộp (Pooling Layer) trong CNN là gì?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Giảm kích thước không gian của dữ liệu đặc trưng trong khi vẫn giữ thông tin quan trọng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Giảm kích thước không gian của dữ liệu đặc trưng trong khi vẫn giữ thông tin quan trọng",
      "tag": "Câu 59 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-060",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Vai trò chính của lớp kết nối đầy đủ là gì?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu",
        "Tổng hợp các đặc trưng đã trích xuất để đưa ra quyết định cuối cùng như phân loại hoặc hồi quy"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Tổng hợp các đặc trưng đã trích xuất để đưa ra quyết định cuối cùng như phân loại hoặc hồi quy",
      "tag": "Câu 60 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-061",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Trong CNN, lớp nào có tham số cần học trong quá trình huấn luyện?",
      "options": [
        "Lớp tích chập và lớp kết nối đầy đủ",
        "Lớp gộp và lớp kích hoạt",
        "Lớp hồi quy và lớp chuẩn hóa",
        "Lớp tìm kiếm và lớp phân loại"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Lớp tích chập và lớp kết nối đầy đủ",
      "tag": "Câu 61 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-062",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Trong CNN, lớp nào thường không có tham số cần học?",
      "options": [
        "Lớp tích chập và lớp kết nối đầy đủ",
        "Lớp gộp và lớp kích hoạt",
        "Lớp fully connected và convolution",
        "Lớp đầu vào và lớp suy diễn luật"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Lớp gộp và lớp kích hoạt",
      "tag": "Câu 62 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-063",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Cấu trúc tổng quát của CNN thường gồm các lớp chính nào?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Lớp tích chập, lớp kích hoạt, lớp gộp và lớp kết nối đầy đủ",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Lớp tích chập, lớp kích hoạt, lớp gộp và lớp kết nối đầy đủ",
      "tag": "Câu 63 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-064",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Hàm kích hoạt nào thường dùng cho bài toán phân lớp nhị phân?",
      "options": [
        "ReLU",
        "Tanh",
        "Softmax",
        "Sigmoid"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Sigmoid",
      "tag": "Câu 64 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-065",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Hàm kích hoạt nào được dùng phổ biến trong các lớp ẩn của mạng nơ-ron sâu?",
      "options": [
        "ReLU",
        "Sigmoid",
        "Softmax",
        "Hàm băm"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: ReLU",
      "tag": "Câu 65 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-066",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Hàm kích hoạt nào thường dùng cho bài toán phân lớp nhiều lớp?",
      "options": [
        "ReLU",
        "Softmax",
        "Tanh",
        "Sigmoid"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Softmax",
      "tag": "Câu 66 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-067",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Trong CNN, lớp kết nối đầy đủ thường đặt ở vị trí nào?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Ở giai đoạn cuối của mạng để tổng hợp đặc trưng và đưa ra quyết định",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Ở giai đoạn cuối của mạng để tổng hợp đặc trưng và đưa ra quyết định",
      "tag": "Câu 67 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-068",
      "topic": "ai-neural-vision",
      "level": "Vận dụng",
      "prompt": "Với x1 = 2, x2 = 1, w1 = 1, w2 = 2, bias = -5 và đầu ra Spam nếu tổng >= 0, email được phân loại là gì?",
      "options": [
        "Spam",
        "Không xác định",
        "Cần thêm dữ liệu",
        "Không Spam"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Không Spam",
      "tag": "Câu 68 · Trí tuệ nhân tạo",
      "images": [
        "assets/question-images/tin2/ai-ann-spam.jpg"
      ],
      "imageAlt": "Hình công thức nơ-ron phân loại Spam trích từ Tin2CN Full.exe"
    },
    {
      "id": "tin2-q-069",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Trong CNN, lớp gộp thường được đặt ở vị trí nào?",
      "options": [
        "Sau lớp kích hoạt của lớp tích chập để giảm kích thước không gian dữ liệu đặc trưng",
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Sau lớp kích hoạt của lớp tích chập để giảm kích thước không gian dữ liệu đặc trưng",
      "tag": "Câu 69 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-070",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Trong CNN, lớp tích chập thường được đặt ở vị trí nào?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Sau lớp đầu vào hoặc sau lớp kích hoạt của lớp tích chập trước đó để trích xuất đặc trưng cục bộ",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Sau lớp đầu vào hoặc sau lớp kích hoạt của lớp tích chập trước đó để trích xuất đặc trưng cục bộ",
      "tag": "Câu 70 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-071",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Thứ tự đúng của kiến trúc CNN cơ bản gồm tích chập, kích hoạt, gộp, kết nối đầy đủ là gì?",
      "options": [
        "3 -> 1 -> 2 -> 4",
        "2 -> 1 -> 3 -> 4",
        "1 -> 2 -> 3 -> 4",
        "1 -> 3 -> 2 -> 4"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: 1 -> 2 -> 3 -> 4",
      "tag": "Câu 71 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-072",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Quá trình xử lý dữ liệu của RNN diễn ra theo trình tự nào là đúng?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu",
        "Nhận dữ liệu -> Kết hợp với trạng thái trước -> Cập nhật trạng thái ẩn -> Sinh đầu ra"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Nhận dữ liệu -> Kết hợp với trạng thái trước -> Cập nhật trạng thái ẩn -> Sinh đầu ra",
      "tag": "Câu 72 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-073",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "BPTT trong huấn luyện RNN được mô tả đúng nhất như thế nào?",
      "options": [
        "Sai số được tính trên toàn bộ chuỗi, gradient lan truyền ngược từ thời điểm cuối về trước và trọng số được cập nhật dựa trên toàn bộ chuỗi",
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Sai số được tính trên toàn bộ chuỗi, gradient lan truyền ngược từ thời điểm cuối về trước và trọng số được cập nhật dựa trên toàn bộ chuỗi",
      "tag": "Câu 73 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-074",
      "topic": "ai-neural-vision",
      "level": "Vận dụng",
      "prompt": "Một bộ ảnh mèo/chó bị gán nhầm nhãn khá nhiều. Hậu quả phù hợp nhất là gì?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Mô hình học sai quy luật và khó đạt hiệu năng tốt",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Mô hình học sai quy luật và khó đạt hiệu năng tốt",
      "tag": "Câu 74 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-075",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Hai biến thể phổ biến của RNN giúp khắc phục mất gradient và cải thiện ghi nhớ dài hạn là gì?",
      "options": [
        "CNN và ANN",
        "K-Means và PCA",
        "LSTM và GRU",
        "Scikit-learn và NumPy"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: LSTM và GRU",
      "tag": "Câu 75 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-076",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Quy trình hoạt động cơ bản của Computer Vision đúng là gì?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu",
        "Thu thập hình ảnh -> Tiền xử lý dữ liệu -> Trích xuất đặc trưng -> Học và suy luận -> Đưa ra kết quả"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Thu thập hình ảnh -> Tiền xử lý dữ liệu -> Trích xuất đặc trưng -> Học và suy luận -> Đưa ra kết quả",
      "tag": "Câu 76 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-077",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "TensorFlow thuộc nhóm nào trong hệ sinh thái AI?",
      "options": [
        "AI Framework",
        "AI Application",
        "AI Dataset",
        "AI Assistant"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: AI Framework",
      "tag": "Câu 77 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-078",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Khác biệt cốt lõi giữa Scikit-learn và Keras là gì?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Scikit-learn tập trung vào thuật toán học máy truyền thống, Keras là thư viện cấp cao để xây dựng nhanh mạng nơ-ron sâu",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Scikit-learn tập trung vào thuật toán học máy truyền thống, Keras là thư viện cấp cao để xây dựng nhanh mạng nơ-ron sâu",
      "tag": "Câu 78 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-079",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Điểm khác biệt chức năng giữa Tensor PyTorch và ndarray NumPy là gì?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Tensor hỗ trợ tính toán song song trên GPU và tự động tính đạo hàm, ndarray NumPy chủ yếu tính toán trên CPU",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Tensor hỗ trợ tính toán song song trên GPU và tự động tính đạo hàm, ndarray NumPy chủ yếu tính toán trên CPU",
      "tag": "Câu 79 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-080",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Vì sao PyTorch thường dễ tiếp cận với người mới hơn TensorFlow trong một số ngữ cảnh?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu",
        "PyTorch dùng phong cách viết mã gần gũi Python, còn TensorFlow đòi hỏi hiểu sâu hơn về đồ thị tính toán"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: PyTorch dùng phong cách viết mã gần gũi Python, còn TensorFlow đòi hỏi hiểu sâu hơn về đồ thị tính toán",
      "tag": "Câu 80 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-081",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Vì sao PyTorch thường được ưu tiên trong nghiên cứu học thuật?",
      "options": [
        "PyTorch có đồ thị tính toán động, giúp tùy biến và thay đổi cấu trúc mạng khi đang chạy",
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: PyTorch có đồ thị tính toán động, giúp tùy biến và thay đổi cấu trúc mạng khi đang chạy",
      "tag": "Câu 81 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-082",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Khác biệt về gỡ lỗi giữa TensorFlow truyền thống và PyTorch là gì?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "TensorFlow dùng đồ thị tĩnh nên khó theo dõi luồng dữ liệu hơn, PyTorch dùng đồ thị động nên gỡ lỗi trực tiếp như mã Python",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: TensorFlow dùng đồ thị tĩnh nên khó theo dõi luồng dữ liệu hơn, PyTorch dùng đồ thị động nên gỡ lỗi trực tiếp như mã Python",
      "tag": "Câu 82 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-083",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Vì sao TensorFlow thường được đánh giá cao cho triển khai doanh nghiệp?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "TensorFlow có hệ sinh thái công cụ mạnh và tối ưu tốt cho đưa mô hình lên máy chủ đám mây hoặc thiết bị nhúng",
        "Không có tham số và không học từ dữ liệu"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: TensorFlow có hệ sinh thái công cụ mạnh và tối ưu tốt cho đưa mô hình lên máy chủ đám mây hoặc thiết bị nhúng",
      "tag": "Câu 83 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-084",
      "topic": "ai-neural-vision",
      "level": "Cơ bản",
      "prompt": "Hai đơn vị đứng sau TensorFlow và PyTorch lần lượt là gì?",
      "options": [
        "Lớp suy diễn luật, lớp quyết định và lớp đầu ra",
        "Chỉ dùng để lưu trữ dữ liệu dạng bảng",
        "Không có tham số và không học từ dữ liệu",
        "TensorFlow do Google phát triển, PyTorch do Meta xây dựng và hỗ trợ mạnh"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: TensorFlow do Google phát triển, PyTorch do Meta xây dựng và hỗ trợ mạnh",
      "tag": "Câu 84 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-085",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Khi nói “AI là bộ não, Robot là cơ thể, Tool là giao diện”, phát biểu nào đúng nhất?",
      "options": [
        "Công cụ AI là lớp cho phép người dùng tương tác với AI",
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Công cụ AI là lớp cho phép người dùng tương tác với AI",
      "tag": "Câu 85 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-086",
      "topic": "ai-prompt-tools",
      "level": "Vận dụng",
      "prompt": "Một sinh viên nhập prompt “Viết code Java”, kết quả AI trả về quá chung chung. Nguyên nhân hợp lý nhất là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Prompt chưa cung cấp đủ mục tiêu và ngữ cảnh",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Prompt chưa cung cấp đủ mục tiêu và ngữ cảnh",
      "tag": "Câu 86 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-087",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Nếu lập trình viên dùng GitHub Copilot sinh mã nhưng không kiểm tra lại logic, rủi ro lớn nhất là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "Chương trình có thể chứa lỗi logic hoặc lỗ hổng bảo mật",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Chương trình có thể chứa lỗi logic hoặc lỗ hổng bảo mật",
      "tag": "Câu 87 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-088",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Điểm khác biệt cốt lõi giữa công cụ AI và framework AI là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ",
        "Công cụ AI thiên về sử dụng, framework AI thiên về phát triển"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Công cụ AI thiên về sử dụng, framework AI thiên về phát triển",
      "tag": "Câu 88 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-089",
      "topic": "ai-prompt-tools",
      "level": "Vận dụng",
      "prompt": "Sinh viên dùng ChatGPT giải thích Quick Sort nhưng không tự đọc lại tài liệu gốc. Sai lầm chính là gì?",
      "options": [
        "Dùng AI thay thế hoàn toàn quá trình tư duy học tập",
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Dùng AI thay thế hoàn toàn quá trình tư duy học tập",
      "tag": "Câu 89 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-090",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Công cụ nào thuộc nhóm AI xử lý ngôn ngữ tự nhiên (NLP)?",
      "options": [
        "Suno AI",
        "ChatGPT",
        "Leonardo AI",
        "Gamma"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: ChatGPT",
      "tag": "Câu 90 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-091",
      "topic": "ai-prompt-tools",
      "level": "Vận dụng",
      "prompt": "Doanh nghiệp cần AI xử lý tài liệu nội bộ nhưng không muốn đưa dữ liệu lên cloud. Giải pháp phù hợp nhất là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "Sử dụng model mã nguồn mở chạy trên server nội bộ",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Sử dụng model mã nguồn mở chạy trên server nội bộ",
      "tag": "Câu 91 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-092",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Vì sao Prompt ảnh hưởng lớn đến chất lượng phản hồi của AI?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ",
        "Prompt cung cấp mục tiêu và ngữ cảnh cho mô hình"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Prompt cung cấp mục tiêu và ngữ cảnh cho mô hình",
      "tag": "Câu 92 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-093",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Phát biểu nào mô tả đúng nhất về Generative AI?",
      "options": [
        "Có khả năng tạo ra nội dung mới từ dữ liệu đã học",
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Có khả năng tạo ra nội dung mới từ dữ liệu đã học",
      "tag": "Câu 93 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-094",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Vì sao Prompt được gọi là “linh hồn của ChatGPT”?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Vì Prompt giúp AI hiểu mục tiêu và tạo phản hồi phù hợp",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Vì Prompt giúp AI hiểu mục tiêu và tạo phản hồi phù hợp",
      "tag": "Câu 94 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-095",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Trong cấu trúc Prompt hiệu quả, yếu tố nào giúp ChatGPT hiểu đang làm cho ai và trong tình huống nào?",
      "options": [
        "Dữ liệu",
        "Kết quả đầu ra",
        "Bối cảnh",
        "Ví dụ mẫu"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Bối cảnh",
      "tag": "Câu 95 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-096",
      "topic": "ai-prompt-tools",
      "level": "Vận dụng",
      "prompt": "Prompt “Viết bài giới thiệu về AI.” thường cho kết quả chung chung vì sao?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ",
        "Prompt chưa xác định rõ nhiệm vụ và yêu cầu đầu ra"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Prompt chưa xác định rõ nhiệm vụ và yêu cầu đầu ra",
      "tag": "Câu 96 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-097",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Trong 6 yếu tố của Prompt, thành phần nào giúp định hình phong cách và giọng điệu phản hồi?",
      "options": [
        "Gán vai trò",
        "Dữ liệu xử lý",
        "Bối cảnh thực hiện",
        "Kết quả đầu ra"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Gán vai trò",
      "tag": "Câu 97 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-098",
      "topic": "ai-prompt-tools",
      "level": "Vận dụng",
      "prompt": "Yêu cầu “Hãy đóng vai là giảng viên AI có 15 năm kinh nghiệm” nhằm mục tiêu chính gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Tăng khả năng định hình chuyên môn và phong cách trả lời",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Tăng khả năng định hình chuyên môn và phong cách trả lời",
      "tag": "Câu 98 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-099",
      "topic": "ai-prompt-tools",
      "level": "Vận dụng",
      "prompt": "Nếu Prompt chỉ có nhiệm vụ mà không có dữ liệu, hạn chế dễ xảy ra nhất là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI thiếu thông tin để xử lý yêu cầu chuyên sâu",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: AI thiếu thông tin để xử lý yêu cầu chuyên sâu",
      "tag": "Câu 99 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-100",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Trong ví dụ soạn bài thuyết trình bằng ChatGPT và Gamma, vai trò chính của Gamma là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ",
        "Chuyển nội dung thành bài trình chiếu trực quan"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Chuyển nội dung thành bài trình chiếu trực quan",
      "tag": "Câu 100 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-101",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Tại sao Prompt phức tạp thường cần nhiều dòng và nhiều thành phần hơn Prompt đơn giản?",
      "options": [
        "Vì nhiệm vụ phức tạp cần nhiều ngữ cảnh và ràng buộc hơn",
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Vì nhiệm vụ phức tạp cần nhiều ngữ cảnh và ràng buộc hơn",
      "tag": "Câu 101 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-102",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Prompt “Viết caption vui cho ảnh mèo ngủ.” thuộc loại nào?",
      "options": [
        "Prompt mục tiêu phức tạp nhiều bước",
        "Prompt đơn giản với yêu cầu ngắn gọn",
        "Prompt yêu cầu dữ liệu đa phương thức",
        "Prompt phân tích chiến lược chuyên sâu"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Prompt đơn giản với yêu cầu ngắn gọn",
      "tag": "Câu 102 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-103",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Trong quy trình tạo bài thuyết trình bằng AI, bước nào nên thực hiện trước tiên?",
      "options": [
        "Chọn theme trong Gamma",
        "Xuất file PowerPoint",
        "Xác định chủ đề và mục tiêu",
        "Huấn luyện mô hình AI tạo slide"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Xác định chủ đề và mục tiêu",
      "tag": "Câu 103 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-104",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "GitHub Copilot chủ yếu được dùng để làm gì trong phát triển phần mềm?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ",
        "Hỗ trợ lập trình bằng cách gợi ý mã nguồn dựa trên ngữ cảnh"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Hỗ trợ lập trình bằng cách gợi ý mã nguồn dựa trên ngữ cảnh",
      "tag": "Câu 104 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-105",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Vai trò cốt lõi của Prompt Engineering khi dùng công cụ AI lập trình là gì?",
      "options": [
        "Thiết kế câu lệnh rõ ràng để AI sinh mã nguồn chính xác hơn",
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Thiết kế câu lệnh rõ ràng để AI sinh mã nguồn chính xác hơn",
      "tag": "Câu 105 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-106",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Trong TDD với Copilot, bước đầu tiên lập trình viên cần thực hiện là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Viết hoặc nhờ AI sinh các ca kiểm thử trước tiên",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Viết hoặc nhờ AI sinh các ca kiểm thử trước tiên",
      "tag": "Câu 106 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-107",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Phụ thuộc hoàn toàn vào mã nguồn do Copilot sinh ra tiềm ẩn rủi ro gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI có thể sinh mã đúng cú pháp nhưng sai logic hoặc kém bảo mật",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: AI có thể sinh mã đúng cú pháp nhưng sai logic hoặc kém bảo mật",
      "tag": "Câu 107 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-108",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Trong Copilot Chat, lệnh /explain có chức năng chính là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ",
        "Phân tích và giải thích cơ chế hoạt động của đoạn mã được chọn"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Phân tích và giải thích cơ chế hoạt động của đoạn mã được chọn",
      "tag": "Câu 108 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-109",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Refactoring bằng Copilot mang lại lợi ích gì mà không làm đổi chức năng?",
      "options": [
        "Giúp mã nguồn dễ đọc, tối ưu hơn và thuận tiện cho bảo trì",
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Giúp mã nguồn dễ đọc, tối ưu hơn và thuận tiện cho bảo trì",
      "tag": "Câu 109 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-110",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Khi làm việc với legacy code, Copilot hỗ trợ tốt nhất việc gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Sinh chú thích, giải thích logic phức tạp và tạo tài liệu dự án",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Sinh chú thích, giải thích logic phức tạp và tạo tài liệu dự án",
      "tag": "Câu 110 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-111",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Hành động nào giúp Copilot hiểu rõ ngữ cảnh hơn khi gợi ý mã nguồn?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "Mở sẵn các tệp liên quan và viết bình luận mô tả chi tiết",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Mở sẵn các tệp liên quan và viết bình luận mô tả chi tiết",
      "tag": "Câu 111 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-112",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Trong chu trình Red-Green-Refactor, giai đoạn Green nghĩa là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ",
        "Viết đoạn mã tối giản đủ để vượt qua ca kiểm thử đã viết"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Viết đoạn mã tối giản đủ để vượt qua ca kiểm thử đã viết",
      "tag": "Câu 112 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-113",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Khi dùng lệnh /tests trong Copilot Chat, hệ thống thường làm gì?",
      "options": [
        "Tự động phân tích logic hiện tại và sinh ra mã kiểm thử phù hợp",
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Tự động phân tích logic hiện tại và sinh ra mã kiểm thử phù hợp",
      "tag": "Câu 113 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-114",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Điều kiện bắt buộc để dùng GitHub Copilot trong Visual Studio Code là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Cần cài extension và đăng nhập bằng tài khoản GitHub hợp lệ",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Cần cài extension và đăng nhập bằng tài khoản GitHub hợp lệ",
      "tag": "Câu 114 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-115",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Nguyên tắc cốt lõi để viết prompt hiệu quả cho Copilot là gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "Mô tả rõ ràng, cụ thể bài toán và cung cấp ngữ cảnh tham chiếu đầy đủ",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Mô tả rõ ràng, cụ thể bài toán và cung cấp ngữ cảnh tham chiếu đầy đủ",
      "tag": "Câu 115 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-116",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Copilot hiển thị inline suggestions trong trình soạn thảo như thế nào?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ",
        "Dưới dạng chữ màu xám nhạt, người dùng nhấn Tab để chấp nhận"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Dưới dạng chữ màu xám nhạt, người dùng nhấn Tab để chấp nhận",
      "tag": "Câu 116 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-117",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Một rủi ro bảo mật phổ biến khi dùng công cụ AI sinh mã là gì?",
      "options": [
        "Vô tình để lộ API keys hoặc thông tin hệ thống nhạy cảm",
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Vô tình để lộ API keys hoặc thông tin hệ thống nhạy cảm",
      "tag": "Câu 117 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-118",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Suno AI tạo bài hát từ mô tả ngắn thuộc mô hình làm việc nào?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Công cụ all-in-one tạo nhạc tự động",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Công cụ all-in-one tạo nhạc tự động",
      "tag": "Câu 118 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-119",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Trong quy trình tạo video AI chuyên nghiệp, ElevenLabs thường đảm nhận nhiệm vụ gì?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "Chuyển văn bản thành giọng đọc nhân vật",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Chuyển văn bản thành giọng đọc nhân vật",
      "tag": "Câu 119 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-120",
      "topic": "ai-prompt-tools",
      "level": "Vận dụng",
      "prompt": "Prompt “Viết bài luận về AI” yếu hơn prompt có độ dài, cấu trúc và văn phong vì sao?",
      "options": [
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ",
        "Thiếu yêu cầu cụ thể về đầu ra mong muốn"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Thiếu yêu cầu cụ thể về đầu ra mong muốn",
      "tag": "Câu 120 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-121",
      "topic": "ai-prompt-tools",
      "level": "Cơ bản",
      "prompt": "Khi dùng AI tạo sinh trong học tập, hành động nào thể hiện tư duy hiệu quả nhất?",
      "options": [
        "Dùng AI hỗ trợ ý tưởng rồi tự kiểm chứng và chỉnh sửa",
        "Prompt quyết định trực tiếp tốc độ xử lý GPU",
        "Chỉ cần viết càng ngắn càng tốt",
        "AI luôn hiểu đúng nếu chỉ nêu tên công cụ"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Dùng AI hỗ trợ ý tưởng rồi tự kiểm chứng và chỉnh sửa",
      "tag": "Câu 121 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-122",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "AI xét duyệt vay vốn từ chối nhiều hồ sơ ở khu vực thu nhập thấp. Nhận định hợp lý nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Nếu dữ liệu quá khứ có thiên lệch, AI có thể tái tạo bất công ở quy mô lớn hơn",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Nếu dữ liệu quá khứ có thiên lệch, AI có thể tái tạo bất công ở quy mô lớn hơn",
      "tag": "Câu 122 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-123",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Chatbot tư vấn sức khỏe tâm lý trả lời rất tự tin dù không đủ chuyên môn. Vì sao nguy hiểm hơn website thông thường?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng thường có xu hướng tin phản hồi mang tính hội thoại và cá nhân hóa",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Người dùng thường có xu hướng tin phản hồi mang tính hội thoại và cá nhân hóa",
      "tag": "Câu 123 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-124",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Đại học dùng AI phát hiện sinh viên có nguy cơ bỏ học. Vấn đề đáng lo nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký",
        "AI có thể tạo nhãn tiêu cực làm ảnh hưởng cơ hội học tập của sinh viên"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: AI có thể tạo nhãn tiêu cực làm ảnh hưởng cơ hội học tập của sinh viên",
      "tag": "Câu 124 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-125",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Công ty dùng AI đánh giá hiệu suất qua thời gian online, email và họp. Rủi ro chính là gì?",
      "options": [
        "AI đang tối ưu sai chỉ số đo lường thay vì giá trị thực tế của công việc",
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: AI đang tối ưu sai chỉ số đo lường thay vì giá trị thực tế của công việc",
      "tag": "Câu 125 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-126",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "AI tuyển dụng loại nhiều ứng viên nữ hơn nam vì học từ dữ liệu tuyển dụng thành công quá khứ. Vấn đề cốt lõi là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Dữ liệu lịch sử có thể phản ánh định kiến xã hội trước đó",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Dữ liệu lịch sử có thể phản ánh định kiến xã hội trước đó",
      "tag": "Câu 126 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-127",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Nhận định “miễn luật chưa cấm thì công ty có quyền triển khai AI” thiếu ở điểm nào?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Có những hành vi hợp pháp nhưng vẫn gây hại đạo đức và xã hội",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Có những hành vi hợp pháp nhưng vẫn gây hại đạo đức và xã hội",
      "tag": "Câu 127 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-128",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "AI chấm điểm tín dụng từ chối khách hàng nhưng công ty không giải thích vì bí mật thuật toán. Xung đột chính là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký",
        "Xung đột giữa quyền giải thích và quyền bảo mật công nghệ"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Xung đột giữa quyền giải thích và quyền bảo mật công nghệ",
      "tag": "Câu 128 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-129",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "AI nhận diện khuôn mặt chính xác với người trưởng thành nhưng sai nhiều với trẻ em và người da màu. Điều đáng lo nhất là gì?",
      "options": [
        "Sai lệch kỹ thuật có thể dẫn đến hậu quả xã hội không công bằng",
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Sai lệch kỹ thuật có thể dẫn đến hậu quả xã hội không công bằng",
      "tag": "Câu 129 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-130",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Kỹ sư phát hiện AI có khả năng dự đoán sai nhưng quản lý vẫn yêu cầu triển khai. Trách nhiệm phù hợp nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Kỹ sư nên báo cáo rủi ro thay vì im lặng triển khai",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Kỹ sư nên báo cáo rủi ro thay vì im lặng triển khai",
      "tag": "Câu 130 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-131",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Tại sao lập luận “AI quyết định chứ không phải con người” nguy hiểm?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Vì AI không có tư cách pháp lý và trách nhiệm đạo đức độc lập",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Vì AI không có tư cách pháp lý và trách nhiệm đạo đức độc lập",
      "tag": "Câu 131 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-132",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Trong bối cảnh AI hiện đại, yếu tố quan trọng giúp Deep Learning hiệu quả là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký",
        "Dữ liệu lớn và năng lực tính toán GPU"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Dữ liệu lớn và năng lực tính toán GPU",
      "tag": "Câu 132 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-133",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Công ty dùng deepfake trong quảng cáo nhưng ghi rất nhỏ “hình ảnh chỉ minh họa”. Tranh luận hợp lý nhất là gì?",
      "options": [
        "Minh bạch hình thức chưa chắc đồng nghĩa minh bạch thực chất",
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Minh bạch hình thức chưa chắc đồng nghĩa minh bạch thực chất",
      "tag": "Câu 133 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-134",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Trường học triển khai AI giám sát thi online bằng webcam, ánh mắt và âm thanh. Tranh luận phản đối mạnh nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "AI có thể xâm phạm quyền riêng tư vượt quá mục tiêu kiểm tra",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: AI có thể xâm phạm quyền riêng tư vượt quá mục tiêu kiểm tra",
      "tag": "Câu 134 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-135",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Kỹ sư được yêu cầu thu thập “càng nhiều dữ liệu càng tốt” để phòng khi cần. Vấn đề lớn nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Thu thập vượt quá mục đích cần thiết làm tăng rủi ro lạm dụng",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Thu thập vượt quá mục đích cần thiết làm tăng rủi ro lạm dụng",
      "tag": "Câu 135 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-136",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Công ty nói người dùng đồng ý điều khoản thì được phép dùng dữ liệu theo mọi cách. Nhận định hợp lý nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký",
        "Sự đồng ý hình thức chưa chắc phản ánh hiểu biết thực sự của người dùng"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Sự đồng ý hình thức chưa chắc phản ánh hiểu biết thực sự của người dùng",
      "tag": "Câu 136 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-137",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Trong một vụ AI gây thiệt hại, vì sao xác định trách nhiệm thường khó?",
      "options": [
        "Quy trình phát triển AI liên quan nhiều bên và dữ liệu phức tạp",
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Quy trình phát triển AI liên quan nhiều bên và dữ liệu phức tạp",
      "tag": "Câu 137 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-138",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Doanh nghiệp dùng AI dự đoán nhân viên có khả năng nghỉ việc. Rủi ro đạo đức lớn nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "AI có thể trở thành công cụ giám sát tâm lý và hành vi quá mức",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: AI có thể trở thành công cụ giám sát tâm lý và hành vi quá mức",
      "tag": "Câu 138 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-139",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "AI phân tích dữ liệu cá nhân để tối ưu quảng cáo mà người dùng không biết. Nguyên tắc nào bị ảnh hưởng mạnh nhất?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Quyền riêng tư và minh bạch",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Quyền riêng tư và minh bạch",
      "tag": "Câu 139 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-140",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Mối quan hệ đúng nhất giữa đạo đức AI và pháp luật AI là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký",
        "Pháp luật là mức tối thiểu, đạo đức thường yêu cầu cao hơn"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Pháp luật là mức tối thiểu, đạo đức thường yêu cầu cao hơn",
      "tag": "Câu 140 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-141",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "AI đánh giá nguy cơ phạm tội dựa trên khu vực sinh sống nguy hiểm nhất ở điểm nào?",
      "options": [
        "AI có thể củng cố định kiến xã hội thành quyết định tự động",
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: AI có thể củng cố định kiến xã hội thành quyết định tự động",
      "tag": "Câu 141 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-142",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Công ty lưu log chatbot chứa số điện thoại, email và nội dung hội thoại vô thời hạn. Rủi ro đáng lo nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Dữ liệu cá nhân có thể bị lạm dụng hoặc rò rỉ về sau",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Dữ liệu cá nhân có thể bị lạm dụng hoặc rò rỉ về sau",
      "tag": "Câu 142 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-143",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Rò rỉ dữ liệu sinh trắc học nghiêm trọng hơn rò rỉ mật khẩu thông thường vì sao?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Dữ liệu sinh trắc học khó thay đổi hoặc thu hồi",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Dữ liệu sinh trắc học khó thay đổi hoặc thu hồi",
      "tag": "Câu 143 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-144",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Vì sao minimize data là nguyên tắc quan trọng?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký",
        "Chỉ thu thập dữ liệu cần thiết sẽ giảm rủi ro đạo đức và bảo mật"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Chỉ thu thập dữ liệu cần thiết sẽ giảm rủi ro đạo đức và bảo mật",
      "tag": "Câu 144 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-145",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Một kỹ sư AI giỏi trong tương lai khác lập trình viên truyền thống ở điểm nào quan trọng nhất?",
      "options": [
        "Hiểu tác động xã hội của hệ thống mình xây dựng",
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Hiểu tác động xã hội của hệ thống mình xây dựng",
      "tag": "Câu 145 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-146",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Doanh nghiệp triển khai AI để giảm nhân sự chăm sóc khách hàng cần cân nhắc gì ngoài chi phí?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Khả năng thay đổi trải nghiệm và niềm tin của khách hàng",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Khả năng thay đổi trải nghiệm và niềm tin của khách hàng",
      "tag": "Câu 146 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-147",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Hệ thống AI có độ chính xác 98% nhưng sai ở trường hợp hiếm nghiêm trọng. Điều phù hợp nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Cần đánh giá cả hậu quả của sai sót chứ không chỉ tỷ lệ đúng",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Cần đánh giá cả hậu quả của sai sót chứ không chỉ tỷ lệ đúng",
      "tag": "Câu 147 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-148",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Điều nào phản ánh đúng AI bền vững?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký",
        "AI phải cân bằng lợi ích công nghệ với tác động xã hội và môi trường"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: AI phải cân bằng lợi ích công nghệ với tác động xã hội và môi trường",
      "tag": "Câu 148 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-149",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Sinh viên dùng AI trong học tập, trường hợp nào có nguy cơ đạo đức cao nhất?",
      "options": [
        "Dùng AI làm toàn bộ bài tập nhưng trình bày như sản phẩm cá nhân",
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Dùng AI làm toàn bộ bài tập nhưng trình bày như sản phẩm cá nhân",
      "tag": "Câu 149 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-150",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Điều nào nghe hợp lý nhưng nguy hiểm khi triển khai AI?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Cứ thu thập dữ liệu trước rồi tính sau",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Cứ thu thập dữ liệu trước rồi tính sau",
      "tag": "Câu 150 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-151",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "AI giúp tăng lợi nhuận nhưng làm người dùng phụ thuộc tâm lý vào nền tảng. Điều khó đánh giá nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Ranh giới giữa tối ưu trải nghiệm và thao túng hành vi",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Ranh giới giữa tối ưu trải nghiệm và thao túng hành vi",
      "tag": "Câu 151 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-152",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Data poisoning nguy hiểm vì lý do nào?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký",
        "Làm AI học sai ngay từ dữ liệu huấn luyện"
      ],
      "answer": 3,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án D: Làm AI học sai ngay từ dữ liệu huấn luyện",
      "tag": "Câu 152 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-153",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Khi dùng AI trong công việc văn phòng, nguyên tắc bảo mật quan trọng nhất là gì?",
      "options": [
        "Không nhập dữ liệu nội bộ hoặc thông tin nhạy cảm vào AI",
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 0,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án A: Không nhập dữ liệu nội bộ hoặc thông tin nhạy cảm vào AI",
      "tag": "Câu 153 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-154",
      "topic": "ai-ethics-security",
      "level": "Vận dụng",
      "prompt": "Nhân viên dùng AI viết báo cáo nhưng không kiểm tra lại trước khi gửi. Rủi ro lớn nhất là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Báo cáo có thể sai lệch hoặc không phù hợp thực tế",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 1,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án B: Báo cáo có thể sai lệch hoặc không phù hợp thực tế",
      "tag": "Câu 154 · Trí tuệ nhân tạo"
    },
    {
      "id": "tin2-q-155",
      "topic": "ai-ethics-security",
      "level": "Cơ bản",
      "prompt": "Cách sử dụng AI hiệu quả nhất đối với sinh viên là gì?",
      "options": [
        "AI khách quan tuyệt đối nên không cần kiểm soát",
        "Chỉ cần luật chưa cấm là có thể triển khai",
        "Kết hợp AI với phản biện và kỹ năng cá nhân",
        "Người dùng phải tự chịu mọi hậu quả sau khi đăng ký"
      ],
      "answer": 2,
      "answerSource": "Tin2CN Full.exe · đã chuyển font TCVN3 sang Unicode",
      "explanation": "Đáp án C: Kết hợp AI với phản biện và kỹ năng cá nhân",
      "tag": "Câu 155 · Trí tuệ nhân tạo"
    }
  ],
  "meta": {
    "source": "Tin2CN Full.exe",
    "extractedAt": "2026-06-17",
    "questionCount": 155,
    "answerPolicy": "Đáp án được khôi phục/chuẩn hóa từ nội dung EXE và kiến thức đúng theo câu hỏi ôn tập AI; font .VnTime/TCVN3 đã chuyển sang Unicode."
  }
};
