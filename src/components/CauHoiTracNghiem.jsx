export default function CauHoiTracNghiem({ cauHoi, cauTraLoi, onTraLoi, hienDapAn }) {
  const handleChange = (dapAn) => {
    onTraLoi(cauHoi.id, dapAn);
  };

  const getDapAnClass = (dapAn) => {
    if (!hienDapAn) return '';
    if (dapAn === cauHoi.dapAnDung) {
      return 'bg-green-100 border-green-500 text-green-800';
    }
    if (dapAn === cauTraLoi && cauTraLoi !== cauHoi.dapAnDung) {
      return 'bg-red-100 border-red-500 text-red-800';
    }
    return '';
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-4 border-l-4 border-blue-500">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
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

      <div className="space-y-3">
        {cauHoi.dapAn.map((dapAn, index) => {
          const kyTu = String.fromCharCode(65 + index); // A, B, C, D
          const isSelected = cauTraLoi === kyTu;
          
          return (
            <label
              key={index}
              className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                isSelected
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              } ${getDapAnClass(kyTu)}`}
            >
              <input
                type="radio"
                name={`cau-${cauHoi.id}`}
                value={kyTu}
                checked={isSelected}
                onChange={() => handleChange(kyTu)}
                className="mr-3 w-5 h-5 text-blue-600"
                disabled={hienDapAn}
              />
              <span className="font-semibold text-gray-700 mr-2">{kyTu}.</span>
              <span className="flex-1 text-gray-700">{dapAn}</span>
              {hienDapAn && kyTu === cauHoi.dapAnDung && (
                <span className="ml-2 text-green-600 font-bold">✓ Đúng</span>
              )}
              {hienDapAn && kyTu === cauTraLoi && kyTu !== cauHoi.dapAnDung && (
                <span className="ml-2 text-red-600 font-bold">✗ Sai</span>
              )}
            </label>
          );
        })}
      </div>
    </div>
  );
}

