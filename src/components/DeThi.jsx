import { useState } from 'react';
import CauHoiTracNghiem from './CauHoiTracNghiem';
import CauHoiTuLuan from './CauHoiTuLuan';
import Timer from './Timer';
import KetQua from './KetQua';

export default function DeThi({ deThi, onQuayLai }) {
  const [dapAn, setDapAn] = useState({});
  const [hienDapAn, setHienDapAn] = useState(false);
  const [daNopBai, setDaNopBai] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const handleTraLoi = (cauHoiId, dapAnChon) => {
    setDapAn((prev) => ({
      ...prev,
      [cauHoiId]: dapAnChon,
    }));
  };

  const handleNopBai = () => {
    if (window.confirm('Bạn có chắc chắn muốn nộp bài không?')) {
      setHienDapAn(true);
      setDaNopBai(true);
      setIsPaused(true);
    }
  };

  const handleTimeUp = () => {
    setHienDapAn(true);
    setDaNopBai(true);
    setIsPaused(true);
    alert('Hết thời gian làm bài! Hệ thống sẽ tự động nộp bài.');
  };

  const handleLamLai = () => {
    setDapAn({});
    setHienDapAn(false);
    setDaNopBai(false);
    setIsPaused(false);
  };

  if (daNopBai) {
    return <KetQua deThi={deThi} dapAn={dapAn} onLamLai={handleLamLai} onQuayLai={onQuayLai} />;
  }

  const soCauDaTraLoi = Object.keys(dapAn).length;
  const tongSoCau = deThi.phanI.cauHoi.length + deThi.phanII.cauHoi.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-gray-800">Đề Số {deThi.id} - {deThi.tenDe}</h1>
            {onQuayLai && (
              <button
                onClick={onQuayLai}
                className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-all"
              >
                ← Quay lại
              </button>
            )}
          </div>
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div>
              <span className="font-semibold">Thời gian:</span> {deThi.thoiGian} phút
            </div>
            <div>
              <span className="font-semibold">Đã trả lời:</span> {soCauDaTraLoi} / {tongSoCau} câu
            </div>
          </div>
        </div>

        {/* Timer */}
        <Timer
          thoiGian={deThi.thoiGian}
          onTimeUp={handleTimeUp}
          isPaused={isPaused}
        />

        {/* Phần I: Trắc nghiệm */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-500 pb-2">
            {deThi.phanI.ten} ({deThi.phanI.tongDiem} điểm)
          </h2>
          <div className="space-y-4">
            {deThi.phanI.cauHoi.map((cauHoi) => (
              <CauHoiTracNghiem
                key={cauHoi.id}
                cauHoi={cauHoi}
                cauTraLoi={dapAn[cauHoi.id]}
                onTraLoi={handleTraLoi}
                hienDapAn={hienDapAn}
              />
            ))}
          </div>
        </div>

        {/* Phần II: Tự luận */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-purple-500 pb-2">
            {deThi.phanII.ten} ({deThi.phanII.tongDiem} điểm)
          </h2>
          <div className="space-y-4">
            {deThi.phanII.cauHoi.map((cauHoi) => (
              <CauHoiTuLuan
                key={cauHoi.id}
                cauHoi={cauHoi}
                cauTraLoi={dapAn[cauHoi.id]}
                onTraLoi={handleTraLoi}
                hienDapAn={hienDapAn}
              />
            ))}
          </div>
        </div>

        {/* Nút nộp bài */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="text-gray-600">
              <p className="font-semibold">Tiến độ: {soCauDaTraLoi} / {tongSoCau} câu đã trả lời</p>
              <div className="w-64 bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all"
                  style={{ width: `${(soCauDaTraLoi / tongSoCau) * 100}%` }}
                />
              </div>
            </div>
            <button
              onClick={handleNopBai}
              disabled={hienDapAn}
              className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-all transform hover:scale-105 disabled:cursor-not-allowed"
            >
              📤 Nộp Bài
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

