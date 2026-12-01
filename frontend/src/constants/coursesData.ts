export interface LessonSection {
  id: number;
  title: string;
  duration: string;
  summary: string;
  steps: string[];
  doItem: string;
  dontItem: string;
}

export interface CourseDetailItem {
  id: string;
  code: string;
  title: string;
  duration: string;
  description: string;
  type: "pdf" | "video";
  status: "completed" | "in_progress" | "not_started";
  progressPercent: number;
  imageUrl: string;
  instructor: string;
  level: string;
  standardBadge: string;
  standardDesc: string;
  objectives: string[];
  keyTerms: { term: string; meaning: string }[];
  sections: LessonSection[];
}

export const coursesData: CourseDetailItem[] = [
  {
    id: "1",
    code: "SOP-FNB-04",
    title: "Quy trình Khai mở, Chiết vang Decanter & Kiểm soát Nhiệt độ phục vụ",
    duration: "12 phút",
    description: "Quy chuẩn chiết vang Bordeaux & Burgundy Grand Cru, kiểm tra lỗi nút bần...",
    type: "pdf",
    status: "completed",
    progressPercent: 100,
    imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&auto=format&fit=crop&q=80",
    instructor: "Master Sommelier Jean-Luc Bernard",
    level: "Sommelier Level 2",
    standardBadge: "14.5°C • 70% RH",
    standardDesc: "Đối với vang niên vụ cổ trên 15 năm, dựng đứng chai tối thiểu 24 giờ trước giờ phục vụ để lắng cặn.",
    objectives: [
      "Nắm vững quy chuẩn nhiệt độ phục vụ từng dòng vang đỏ và vang trắng cao cấp.",
      "Thực hiện chuẩn xác kỹ thuật cắt capsule, kiểm tra lỗi nút bần (TCA) và soi nến lọc cặn.",
      "Tuân thủ thứ tự ưu tiên phục vụ tại bàn VIP theo chuẩn Forbes 5-Star.",
    ],
    keyTerms: [
      { term: "Decanting", meaning: "Kỹ thuật gạn rượu sang bình pha lê để tách cặn và giúp rượu thở." },
      { term: "Cork Taint (TCA)", meaning: "Lỗi nhiễm mùi ẩm mốc từ nút bần tự nhiên làm hỏng hương vị vang." },
      { term: "Guéridon", meaning: "Xe đẩy phục vụ chuyên dụng đặt cạnh bàn để thao tác trước mặt khách." },
    ],
    sections: [
      {
        id: 1,
        title: "Phần 1: Chuẩn bị dụng cụ & Kiểm tra bàn phục vụ",
        duration: "2 phút",
        summary: "Chuẩn bị khay Guéridon, bình Decanter pha lê, nhiệt kế hồng ngoại và khăn lót trắng.",
        steps: [
          "Kiểm tra độ trong suốt và không ám mùi của bình Decanter pha lê trước khi mang ra sảnh.",
          "Chuẩn bị đồ khui chuyên dụng (Sommelier knife hoặc The Durand cho vang cổ trên 15 năm).",
          "Đặt đĩa lót và nến soi cặn sẵn sàng trên xe đẩy Guéridon trong tầm mắt thực khách.",
        ],
        doItem: "Luôn lau sạch bình Decanter bằng hơi nước ấm và khăn linen không xơ.",
        dontItem: "Không sử dụng bình Decanter còn đọng giọt nước hoặc mùi chất tẩy rửa.",
      },
      {
        id: 2,
        title: "Phần 2: Quy chuẩn nhiệt độ & Điều kiện hầm rượu",
        duration: "3 phút",
        summary: "Kiểm soát nhiệt độ hầm rượu 14.5°C, độ ẩm 70% RH và nhiệt độ rót chuẩn.",
        steps: [
          "Duy trì hầm rượu The Landmark ở mức 14.5°C và độ ẩm ổn định 70% RH.",
          "Vang đỏ Burgundy Grand Cru phục vụ ở 15°C – 16°C; Bordeaux cấu trúc dày ở 16°C – 18°C.",
          "Nếu chai vang hơi ấm, sử dụng xô ướp chuyên dụng hạ nhiệt từ từ trong 3–5 phút.",
        ],
        doItem: "Đo nhiệt độ thân chai bằng nhiệt kế hồng ngoại không tiếp xúc trước khi mở.",
        dontItem: "Tuyệt đối không cho đá viên trực tiếp vào ly rượu vang của khách.",
      },
      {
        id: 3,
        title: "Phần 3: Kỹ thuật cắt vỏ bọc & Kiểm tra nút bần",
        duration: "3 phút",
        summary: "Cắt gọn dưới vành gờ cổ chai và kiểm tra mùi nút bần trước khi rót.",
        steps: [
          "Cắt vỏ bọc kim loại ngay dưới vành gờ thứ hai (lower lip) khoảng 0.5cm.",
          "Lau sạch miệng chai bằng khăn trắng trước và sau khi rút nút bần.",
          "Ngửi nhanh mặt dưới nút bần để kiểm tra lỗi TCA trước khi rót thử.",
        ],
        doItem: "Xoay cổ tay nhẹ nhàng khi cắt capsule, giữ nhãn chai luôn hướng về phía khách.",
        dontItem: "Không xoay cả chai rượu trên bàn trong lúc cắt vỏ bọc.",
      },
      {
        id: 4,
        title: "Phần 4: Thao tác soi nến lọc cặn (Decanting)",
        duration: "2 phút",
        summary: "Gạn rượu nhẹ nhàng qua ánh nến để tách hoàn toàn trầm tích tự nhiên.",
        steps: [
          "Đặt cổ chai phía trên ngọn nến khoảng 10–15cm với góc nghiêng đều tay.",
          "Quan sát dòng chảy trong suốt; dừng ngay khi thấy vệt cặn đầu tiên tiến sát vai chai.",
        ],
        doItem: "Rót chậm rãi, liên tục và giữ tay ổn định để không khuấy đục lớp cặn đáy.",
        dontItem: "Không dốc ngược chai hoặc lắc mạnh bình Decanter đối với vang cổ.",
      },
      {
        id: 5,
        title: "Phần 5: Thứ tự ưu tiên phục vụ tại bàn VIP",
        duration: "2 phút",
        summary: "Tuân thủ nghi thức thử vang của chủ tiệc và thứ tự rót kính trọng.",
        steps: [
          "Rót khoảng 30ml cho chủ tiệc (Host) thẩm định trước.",
          "Sau khi khách gật đầu xác nhận, rót theo thứ tự: khách nữ lớn tuổi, khách nữ, khách nam, và chủ tiệc cuối cùng.",
        ],
        doItem: "Xoay nhẹ cổ bình Decanter khi nhấc lên để không nhỏ giọt lên khăn trải bàn.",
        dontItem: "Không rót quá 1/3 dung tích bầu ly vang đỏ.",
      },
    ],
  },
  {
    id: "2",
    code: "SOP-FNB-01",
    title: "Nghi thức Đón tiếp & Phục vụ Khách VVIP Trễ hẹn 30 Phút",
    duration: "14 phút",
    description: "Nghệ thuật xoa dịu tâm lý khách hàng cao cấp, quy chuẩn giữ bàn và phục vụ...",
    type: "video",
    status: "in_progress",
    progressPercent: 60,
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80",
    instructor: "F&B Director Jean-Marc Vasseur",
    level: "Hostess & Captain",
    standardBadge: "Giữ bàn 15–30 phút",
    standardDesc: "Luôn gọi xác nhận lịch sự sau 15 phút và chuẩn bị phương án Lounge đón tiếp nếu bàn chính đã kín.",
    objectives: [
      "Giữ thái độ điềm tĩnh, hiếu khách và tuyệt đối không trách móc khách đến muộn.",
      "Điều phối nhịp nhàng giữa sảnh đón tiếp (Hostess), khu vực Lounge và Bếp trưởng.",
      "Đề xuất giải pháp chuyển tiếp tinh tế mà vẫn bảo toàn doanh thu bàn tiệc.",
    ],
    keyTerms: [
      { term: "Buffer Seating", meaning: "Khoảng thời gian đệm giữa hai lượt đặt bàn liên tiếp trong buổi tối." },
      { term: "Lounge Transition", meaning: "Mời khách dùng cocktail/champagne khai vị tại Lounge trong lúc chờ bàn." },
    ],
    sections: [
      {
        id: 1,
        title: "Phần 1: Quy trình liên hệ xác nhận sau 15 phút",
        duration: "3 phút",
        summary: "Gọi điện xác nhận nhẹ nhàng với giọng điệu quan tâm, hỗ trợ chỉ đường hoặc đỗ xe.",
        steps: [
          "Sau 15 phút kể từ giờ đặt bàn, Hostess chủ động liên hệ khách với lời chào kính trọng.",
          "Hỏi thăm lịch trình di chuyển và xác nhận giữ bàn thêm tối đa 15 phút nữa.",
        ],
        doItem: "Dùng ngôn từ hỗ trợ: 'Nhà hàng xin phép giữ bàn ưu tiên cho anh/chị đến 19:30 ạ'.",
        dontItem: "Không nói giọng hối thúc hoặc đe dọa hủy bàn ngay lập tức.",
      },
      {
        id: 2,
        title: "Phần 2: Đón tiếp tại sảnh & Xoa dịu tâm lý",
        duration: "4 phút",
        summary: "Chủ động mở cửa, gọi đúng tên khách và trấn an ngay khi khách bước vào.",
        steps: [
          "Chào đón bằng nụ cười chuẩn 5 sao và gọi đúng danh xưng của khách VVIP.",
          "Nếu bàn chính vẫn giữ được, dẫn khách vào bàn ngay và phục vụ nước chào mừng.",
        ],
        doItem: "Trấn an khách ngay lập tức để xóa bỏ cảm giác áy náy vì đến muộn.",
        dontItem: "Không nhắc lại số phút khách đã trễ trước mặt đối tác đi cùng.",
      },
      {
        id: 3,
        title: "Phần 3: Phương án chuyển sang khu vực Lounge",
        duration: "4 phút",
        summary: "Khi bàn chính phải nhường cho lượt kế tiếp, khéo léo mời khách thưởng thức khai vị tại Lounge.",
        steps: [
          "Mời khách dùng 1 ly Champagne hoặc Mocktail chào mừng miễn phí tại khu vực Lounge.",
          "Thông báo chính xác thời gian bàn mới sẵn sàng (không quá 15–20 phút).",
        ],
        doItem: "Mang sẵn thực đơn Tasting Menu ra khu vực Lounge để khách chọn món trước.",
        dontItem: "Không để khách đứng chờ tại cửa ra vào quá 2 phút.",
      },
      {
        id: 4,
        title: "Phần 4: Đồng bộ thời gian lên món với Bếp trưởng",
        duration: "3 phút",
        summary: "Rút ngắn thời gian chờ món đầu tiên để bù đắp trải nghiệm cho khách.",
        steps: [
          "Báo ngay cho Bếp trưởng (Pass) khi khách ổn định chỗ ngồi để ưu tiên món khai vị (Amuse-bouche).",
          "Đảm bảo tổng thời gian phục vụ vẫn trọn vẹn dù bắt đầu muộn.",
        ],
        doItem: "Phục vụ bánh mì nóng và bơ truffle ngay sau khi nhận order.",
        dontItem: "Không cắt bớt quy trình thuyết minh món ăn chỉ để chạy kịp giờ.",
      },
    ],
  },
  {
    id: "3",
    code: "SOP-FNB-06",
    title: "Tư vấn Kết hợp Vang Trắng & Hải sản Sống Omakase Thượng hạng",
    duration: "18 phút",
    description: "Nguyên lý cân bằng độ chua (acidity), độ khoáng chất của Chablis Grand Cru...",
    type: "pdf",
    status: "completed",
    progressPercent: 100,
    imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop&q=80",
    instructor: "Master Sommelier Jean-Luc Bernard",
    level: "Sommelier Level 2",
    standardBadge: "8°C – 10°C",
    standardDesc: "Vang trắng Chablis & Sancerre cần phục vụ mát ở 8°C – 10°C để giữ trọn độ khoáng chất và axit thanh mát.",
    objectives: [
      "Hiểu nguyên lý cân bằng giữa độ béo của hải sản (nhím biển, cá ngừ Otoro) và độ chua của vang trắng.",
      "Tư vấn chính xác 3 dòng vang trắng chủ lực: Chablis Grand Cru, Riesling và Sancerre.",
    ],
    keyTerms: [
      { term: "Minerality", meaning: "Hương vị khoáng chất đặc trưng giúp làm sạch vị giác sau khi ăn hải sản sống." },
      { term: "Acidity", meaning: "Độ chua thanh tự nhiên cân bằng chất béo của cá ngừ hoặc bơ." },
    ],
    sections: [
      {
        id: 1,
        title: "Phần 1: Nguyên lý cân bằng hương vị Hải sản & Vang Trắng",
        duration: "6 phút",
        summary: "Tránh tannin cao từ vang đỏ gây vị kim loại khi kết hợp với hải sản sống.",
        steps: [
          "Ưu tiên vang trắng có độ axit cao, không ủ gỗ sồi quá nặng để giữ sự tinh tế của sashimi.",
          "Kết hợp Chablis Grand Cru với hàu sống và sò điệp Hokkaido.",
        ],
        doItem: "Giải thích ngắn gọn lý do độ khoáng chất làm nổi bật vị ngọt tự nhiên của hải sản.",
        dontItem: "Không gợi ý vang đỏ đậm tannin (như Cabernet Sauvignon trẻ) ăn kèm sashimi.",
      },
      {
        id: 2,
        title: "Phần 2: Nhiệt độ phục vụ & Ly pha lê chuyên dụng",
        duration: "6 phút",
        summary: "Sử dụng ly bầu vừa, ướp lạnh ở 8°C – 10°C bằng xô đá tỷ lệ 50% đá 50% nước.",
        steps: [
          "Chuẩn bị xô ướp với 50% đá và 50% nước lạnh để truyền nhiệt nhanh và đều.",
          "Kiểm tra nhiệt độ rót chuẩn 8°C – 10°C.",
        ],
        doItem: "Lau khô thân chai bằng khăn phục vụ trước khi rót để không nhỏ nước.",
        dontItem: "Không ướp chai vang bằng đá khô hoặc ngăn đông tủ lạnh.",
      },
      {
        id: 3,
        title: "Phần 3: Kịch bản tư vấn nâng cấp (Pairing Storytelling)",
        duration: "6 phút",
        summary: "Kể câu chuyện về thổ nhưỡng Kimmeridgian tại Chablis một cách tự nhiên.",
        steps: [
          "Nêu bật nguồn gốc đá vôi vỏ sò cổ đại tạo nên vị khoáng độc đáo của Chablis.",
          "Đề xuất thử theo ly (By the glass) trước nếu khách còn phân vân.",
        ],
        doItem: "Lắng nghe khẩu vị riêng của khách trước khi đưa ra 2 lựa chọn tối ưu.",
        dontItem: "Không dùng quá nhiều thuật ngữ kỹ thuật gây bối rối cho khách mới.",
      },
    ],
  },
  {
    id: "4",
    code: "SOP-FNB-02",
    title: "Quy chuẩn Xử lý Bàn Khách Dị ứng Thực phẩm & Đổi món Đột xuất",
    duration: "10 phút",
    description: "Quy trình đối chiếu 3 bước giữa Sommelier, Quản lý sảnh và Bếp trưởng...",
    type: "pdf",
    status: "in_progress",
    progressPercent: 25,
    imageUrl: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=600&auto=format&fit=crop&q=80",
    instructor: "Executive Chef & F&B Manager",
    level: "Tất cả nhân sự sảnh",
    standardBadge: "Zero Tolerance",
    standardDesc: "An toàn dị ứng thực phẩm là quy chuẩn bắt buộc 100%, không chấp nhận bất kỳ sai sót nhiễm chéo nào.",
    objectives: [
      "Thực hiện quy trình đối chiếu 3 bước giữa Phục vụ – Quản lý sảnh – Bếp trưởng.",
      "Xử lý đổi món khẩn cấp dưới 7 phút và bảo vệ sức khỏe thực khách.",
    ],
    keyTerms: [
      { term: "Cross-Contamination", meaning: "Nhiễm chéo chất gây dị ứng (nấm, hải sản có vỏ, đậu phộng) qua dụng cụ nấu." },
      { term: "Allergy Ticket", meaning: "Phiếu order in đỏ riêng biệt cảnh báo dị ứng gửi trực tiếp tới Bếp trưởng." },
    ],
    sections: [
      {
        id: 1,
        title: "Phần 1: Tiếp nhận thông tin & Xin lỗi ngay lập tức",
        duration: "3 phút",
        summary: "Thu hồi ngay đĩa thức ăn có thành phần dị ứng và xin lỗi chân thành.",
        steps: [
          "Lập tức nhấc đĩa thức ăn ra khỏi bàn, tuyệt đối không để khách ăn thêm.",
          "Xin lỗi trực tiếp và xác nhận lại toàn bộ danh mục dị ứng của khách.",
        ],
        doItem: "Thể hiện sự quan tâm chân thành đến sức khỏe của khách hàng.",
        dontItem: "Không gạt bỏ phần sốt hay nấm trên cùng rồi mang lại đĩa cũ.",
      },
      {
        id: 2,
        title: "Phần 2: Báo cáo Bếp trưởng & Đổi món thay thế",
        duration: "4 phút",
        summary: "Yêu cầu bếp chế biến lại trên chảo và dụng cụ hoàn toàn mới.",
        steps: [
          "Gửi Allergy Ticket khẩn cấp tới Bếp trưởng và Quản lý ca.",
          "Đảm bảo bếp thay mới hoàn toàn dao, thớt, chảo để tránh nhiễm chéo.",
        ],
        doItem: "Đề xuất món thay thế tương đương giá trị hoặc nâng cấp miễn phí.",
        dontItem: "Không tự ý khẳng định thành phần món ăn nếu chưa hỏi lại Bếp trưởng.",
      },
      {
        id: 3,
        title: "Phần 3: Theo dõi & Bù đắp trải nghiệm",
        duration: "3 phút",
        summary: "Quản lý sảnh trực tiếp ra bàn kiểm tra sau khi món mới được phục vụ.",
        steps: [
          "Mời Quản lý ca ra bàn hỏi thăm và xác nhận khách hài lòng với món mới.",
          "Ghi chú hồ sơ CRM để tránh lặp lại ở các lần ghé thăm sau.",
        ],
        doItem: "Phục vụ thêm món tráng miệng hoặc trà thảo mộc thiện chí từ nhà hàng.",
        dontItem: "Không tính phí món ăn bị lỗi dị ứng vào hóa đơn cuối cùng.",
      },
    ],
  },
  {
    id: "5",
    code: "SOP-FNB-07",
    title: "Nghệ thuật Gợi ý Menu Nâng cấp & Vintage Wine Pairing Không phô trương",
    duration: "15 phút",
    description: "Kỹ thuật storytelling về niên vụ rượu, nguồn gốc thịt bò Wagyu A5 và cách...",
    type: "video",
    status: "not_started",
    progressPercent: 0,
    imageUrl: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600&auto=format&fit=crop&q=80",
    instructor: "F&B Director Jean-Marc Vasseur",
    level: "Senior Server & Sommelier",
    standardBadge: "+26.4% Doanh thu",
    standardDesc: "Gợi ý đúng nhu cầu giúp tăng trải nghiệm khách hàng đồng thời gia tăng doanh thu bán kèm bền vững.",
    objectives: [
      "Áp dụng kỹ thuật gợi ý lựa chọn (Option Framing) tinh tế, không gây cảm giác ép mua.",
      "Truyền tải giá trị của thịt bò Miyazaki Wagyu A5 và vang niên vụ 2015.",
    ],
    keyTerms: [
      { term: "Storytelling", meaning: "Kể câu chuyện nguồn gốc, quy trình ủ và hương vị thay vì chỉ đọc giá tiền." },
    ],
    sections: [
      {
        id: 1,
        title: "Phần 1: Đọc vị nhu cầu bàn tiệc (Dịp kỷ niệm vs Tiếp khách)",
        duration: "5 phút",
        summary: "Quan sát mục đích bữa tiệc để chọn cách gợi ý phù hợp.",
        steps: [
          "Đặt câu hỏi mở về sở thích hương vị (đậm đà hay thanh nhẹ).",
          "Xác định dịp đặc biệt (sinh nhật, ký kết hợp đồng) để đề xuất gói nâng cấp.",
        ],
        doItem: "Gợi ý tối đa 2 lựa chọn rõ ràng để khách dễ quyết định.",
        dontItem: "Không liệt kê quá nhiều món đắt tiền liên tục khiến khách khó chịu.",
      },
      {
        id: 2,
        title: "Phần 2: Kỹ thuật kể chuyện món ăn & niên vụ vang",
        duration: "5 phút",
        summary: "Mô tả bằng 3 giác quan: thị giác, khứu giác và hậu vị.",
        steps: [
          "Nêu bật vân mỡ cẩm thạch của Wagyu A5 và lý do vang niên vụ 2015 giúp cân bằng vị béo.",
        ],
        doItem: "Dùng từ ngữ gợi hình ảnh ẩm thực tinh tế.",
        dontItem: "Không nhấn mạnh quá mức vào giá thành sản phẩm.",
      },
      {
        id: 3,
        title: "Phần 3: Chốt đơn tự nhiên & Lịch thiệp",
        duration: "5 phút",
        summary: "Tôn trọng quyết định cuối cùng của khách dù khách chọn gói tiêu chuẩn.",
        steps: [
          "Xác nhận lại lựa chọn với thái độ trân trọng như nhau ở mọi phân khúc giá.",
        ],
        doItem: "Luôn mỉm cười và cảm ơn khi khách chốt thực đơn.",
        dontItem: "Không tỏ thái độ hụt hẫng nếu khách từ chối nâng cấp.",
      },
    ],
  },
  {
    id: "6",
    code: "SOP-FNB-05",
    title: "Xử lý Khách Say Rượu Gây Phiền Toái & Giữ vững Không gian Yên tĩnh",
    duration: "12 phút",
    description: "Phương pháp hạ giọng, tách khách lịch thiệp, bảo vệ danh tiếng nhà hàng mà...",
    type: "pdf",
    status: "not_started",
    progressPercent: 0,
    imageUrl: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&auto=format&fit=crop&q=80",
    instructor: "Security & F&B Manager",
    level: "Captain & Quản lý ca",
    standardBadge: "De-escalation",
    standardDesc: "Ưu tiên hạ nhiệt tình huống bằng sự điềm tĩnh, bảo vệ trải nghiệm các bàn xung quanh và an toàn của khách.",
    objectives: [
      "Nhận biết dấu hiệu khách quá chén và ngưng phục vụ rượu có cồn đúng quy chuẩn.",
      "Đề xuất Mocktail signature và hỗ trợ đặt xe đưa đón an toàn về nhà.",
    ],
    keyTerms: [
      { term: "Soft Cut-off", meaning: "Từ chối phục vụ thêm đồ uống có cồn một cách tế nhị, không làm khách mất mặt." },
    ],
    sections: [
      {
        id: 1,
        title: "Phần 1: Nhận diện sớm & Hạ tông giọng giao tiếp",
        duration: "4 phút",
        summary: "Tiếp cận riêng tư, hạ giọng để khách tự động điều chỉnh âm lượng theo.",
        steps: [
          "Báo ngay cho Quản lý ca phối hợp quan sát bàn tiệc.",
          "Tiếp cận nhẹ nhàng ở cự ly an toàn và nói với âm lượng trầm ấm.",
        ],
        doItem: "Trao đổi riêng với người tỉnh táo nhất trong nhóm khách nếu có thể.",
        dontItem: "Không lớn tiếng nhắc nhở khách trước mặt cả nhà hàng.",
      },
      {
        id: 2,
        title: "Phần 2: Kỹ thuật ngưng phục vụ đồ uống có cồn (Soft Cut-off)",
        duration: "4 phút",
        summary: "Phục vụ nước lọc ấm, trà gừng hoặc Mocktail thay thế.",
        steps: [
          "Đề xuất phục vụ nước khoáng có ga hoặc trà giải rượu miễn phí trước khi lên món tiếp theo.",
        ],
        doItem: "Thể hiện sự quan tâm đến sức khỏe và hành trình về nhà của khách.",
        dontItem: "Không dùng từ 'say xỉn' hay 'mất kiểm soát' khi giao tiếp với khách.",
      },
      {
        id: 3,
        title: "Phần 3: Hỗ trợ thanh toán & Đặt xe đưa đón an toàn",
        duration: "4 phút",
        summary: "Đưa khách ra khu vực sảnh chờ riêng tư và đặt xe đưa đón tận nơi.",
        steps: [
          "Hỗ trợ gọi xe công nghệ hoặc dịch vụ tài xế hộ tống nếu khách tự lái xe.",
          "Bàn giao hành lý cẩn thận và ghi nhận thông tin an toàn.",
        ],
        doItem: "Luôn có 2 nhân viên hỗ trợ khi tiễn khách ra xe.",
        dontItem: "Không để khách tự điều khiển phương tiện khi đã quá chén.",
      },
    ],
  },
];
