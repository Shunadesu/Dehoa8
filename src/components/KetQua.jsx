export default function KetQua({ deThi, dapAn, onLamLai, onQuayLai }) {
  // Tính điểm trắc nghiệm
  const diemTracNghiem = deThi.phanI.cauHoi.reduce((tong, cauHoi) => {
    const traLoi = dapAn[cauHoi.id];
    if (traLoi === cauHoi.dapAnDung) {
      return tong + cauHoi.diem;
    }
    return tong;
  }, 0);

  const tongDiemTracNghiem = deThi.phanI.tongDiem;
  const soCauDung = deThi.phanI.cauHoi.filter(
    (cauHoi) => dapAn[cauHoi.id] === cauHoi.dapAnDung
  ).length;
  const tongSoCau = deThi.phanI.cauHoi.length;

  // Điểm tự luận (giả sử chưa chấm, hiển thị 0)
  const diemTuLuan = 0;
  const tongDiemTuLuan = deThi.phanII.tongDiem;

  const tongDiem = diemTracNghiem + diemTuLuan;
  const tongDiemToiDa = tongDiemTracNghiem + tongDiemTuLuan;

  const phanTram = (tongDiem / tongDiemToiDa) * 100;

  const getXepLoai = () => {
    if (phanTram >= 90) return { text: 'Xuất sắc', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    if (phanTram >= 80) return { text: 'Giỏi', color: 'text-green-600', bg: 'bg-green-100' };
    if (phanTram >= 70) return { text: 'Khá', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (phanTram >= 50) return { text: 'Trung bình', color: 'text-orange-600', bg: 'bg-orange-100' };
    return { text: 'Yếu', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const xepLoai = getXepLoai();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-8 rounded-lg shadow-xl mb-6">
        <h2 className="text-3xl font-bold mb-4 text-center">📊 KẾT QUẢ KIỂM TRA</h2>
        <div className="text-center">
          <div className="text-6xl font-bold mb-2">{tongDiem.toFixed(2)}</div>
          <div className="text-xl opacity-90">/ {tongDiemToiDa} điểm</div>
          <div className={`mt-4 inline-block px-6 py-2 rounded-full ${xepLoai.bg} ${xepLoai.color} font-semibold text-lg`}>
            {xepLoai.text}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4 text-gray-800">📝 Phần Trắc Nghiệm</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Số câu đúng:</span>
              <span className="font-semibold">{soCauDung} / {tongSoCau}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Điểm đạt được:</span>
              <span className="font-semibold text-green-600">{diemTracNghiem.toFixed(2)} / {tongDiemTracNghiem}</span>
            </div>
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all"
                  style={{ width: `${(diemTracNghiem / tongDiemTracNghiem) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4 text-gray-800">✍️ Phần Tự Luận</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Điểm đạt được:</span>
              <span className="font-semibold text-blue-600">{diemTuLuan.toFixed(2)} / {tongDiemTuLuan}</span>
            </div>
            <div className="text-sm text-gray-500 mt-2">
              * Phần tự luận sẽ được giáo viên chấm điểm
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h3 className="text-xl font-bold mb-4 text-gray-800">📋 Chi Tiết Câu Trả Lời</h3>
        <div className="space-y-4">
          {deThi.phanI.cauHoi.map((cauHoi) => {
            const traLoi = dapAn[cauHoi.id];
            const dung = traLoi === cauHoi.dapAnDung;
            
            return (
              <div
                key={cauHoi.id}
                className={`p-4 rounded-lg border-l-4 ${
                  dung ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">Câu {cauHoi.id}: {cauHoi.noiDung}</span>
                  {dung ? (
                    <span className="text-green-600 font-bold">✓ Đúng (+{cauHoi.diem} điểm)</span>
                  ) : (
                    <span className="text-red-600 font-bold">✗ Sai (0 điểm)</span>
                  )}
                </div>
                <div className="text-sm text-gray-600">
                  <div>Bạn chọn: <span className="font-semibold">{traLoi || 'Chưa trả lời'}</span></div>
                  <div>Đáp án đúng: <span className="font-semibold text-green-600">{cauHoi.dapAnDung}</span></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="text-center space-x-4">
        <button
          onClick={onLamLai}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-all transform hover:scale-105"
        >
          🔄 Làm Lại
        </button>
        {onQuayLai && (
          <button
            onClick={onQuayLai}
            className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-all transform hover:scale-105"
          >
            ← Chọn Đề Khác
          </button>
        )}
      </div>
    </div>
  );
}

