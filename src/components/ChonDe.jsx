import { deThi1, deThi2, deThi3 } from '../data/deThi';

export default function ChonDe({ onChonDe }) {
  const danhSachDe = [
    {
      id: 1,
      deThi: deThi1,
      moTa: "Đề số 1 - 45 phút",
      mauSac: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      deThi: deThi2,
      moTa: "Đề số 2 - 45 phút",
      mauSac: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      deThi: deThi3,
      moTa: "Đề số 3 - 60 phút",
      mauSac: "from-green-500 to-teal-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            🧪 Đề Kiểm Tra Hóa Học 8
          </h1>
          <p className="text-xl text-white/90 drop-shadow-md">
            Chọn một trong các đề thi dưới đây để bắt đầu
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {danhSachDe.map((de) => (
            <div
              key={de.id}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all hover:scale-105 hover:shadow-3xl cursor-pointer"
              onClick={() => onChonDe(de.deThi)}
            >
              <div className={`bg-gradient-to-r ${de.mauSac} p-6 text-white`}>
                <div className="text-4xl mb-2">📝</div>
                <h2 className="text-2xl font-bold mb-2">Đề Số {de.id}</h2>
                <p className="text-white/90">{de.moTa}</p>
              </div>
              
              <div className="p-6">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">⏱️</span>
                    <div>
                      <p className="font-semibold text-gray-700">Thời gian làm bài</p>
                      <p className="text-gray-600">{de.deThi.thoiGian} phút</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📝</span>
                    <div>
                      <p className="font-semibold text-gray-700">Phần I: Trắc nghiệm</p>
                      <p className="text-gray-600">
                        {de.deThi.phanI.cauHoi.length} câu - {de.deThi.phanI.tongDiem} điểm
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">✍️</span>
                    <div>
                      <p className="font-semibold text-gray-700">Phần II: Tự luận</p>
                      <p className="text-gray-600">
                        {de.deThi.phanII.cauHoi.length} câu - {de.deThi.phanII.tongDiem} điểm
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📊</span>
                    <div>
                      <p className="font-semibold text-gray-700">Tổng điểm</p>
                      <p className="text-gray-600">
                        {de.deThi.phanI.tongDiem + de.deThi.phanII.tongDiem} điểm
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  className={`w-full bg-gradient-to-r ${de.mauSac} hover:opacity-90 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all transform hover:scale-105`}
                >
                  🚀 Bắt Đầu Làm Bài
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white/20 backdrop-blur-sm rounded-lg p-6 text-center">
          <p className="text-white text-sm">
            <strong>Lưu ý:</strong> Hệ thống sẽ tự động chấm điểm phần trắc nghiệm. 
            Phần tự luận sẽ được giáo viên chấm điểm sau.
          </p>
        </div>
      </div>
    </div>
  );
}

