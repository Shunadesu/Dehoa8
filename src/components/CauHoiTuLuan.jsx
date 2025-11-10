export default function CauHoiTuLuan({ cauHoi, cauTraLoi, onTraLoi, hienDapAn }) {
  const handleChange = (e) => {
    onTraLoi(cauHoi.id, e.target.value);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-4 border-l-4 border-purple-500">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Câu {cauHoi.id}
            </span>
            <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">
              {cauHoi.mucDo}
            </span>
            <span className="text-xs text-gray-500">
              ({cauHoi.diem} điểm)
            </span>
          </div>
          <p className="text-gray-800 font-medium mb-4 whitespace-pre-line">
            {cauHoi.noiDung}
          </p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Câu trả lời của bạn:
        </label>
        <textarea
          value={cauTraLoi || ''}
          onChange={handleChange}
          placeholder="Nhập câu trả lời của bạn vào đây..."
          className="w-full p-4 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none resize-none"
          rows="6"
          disabled={hienDapAn}
        />
        {hienDapAn && (
          <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
            <p className="text-sm font-semibold text-blue-800 mb-2">
              📝 Hướng dẫn chấm điểm:
            </p>
            <p className="text-sm text-gray-700">
              Câu tự luận sẽ được giáo viên chấm điểm dựa trên nội dung và cách trình bày của học sinh.
              Điểm tối đa: {cauHoi.diem} điểm.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

