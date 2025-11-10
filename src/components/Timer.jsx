import { useState, useEffect } from 'react';

export default function Timer({ thoiGian, onTimeUp, isPaused }) {
  const [thoiGianConLai, setThoiGianConLai] = useState(thoiGian * 60); // chuyển phút sang giây

  useEffect(() => {
    if (isPaused || thoiGianConLai <= 0) return;

    const interval = setInterval(() => {
      setThoiGianConLai((prev) => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [thoiGianConLai, isPaused, onTimeUp]);

  const phut = Math.floor(thoiGianConLai / 60);
  const giay = thoiGianConLai % 60;
  const phanTram = (thoiGianConLai / (thoiGian * 60)) * 100;

  const formatTime = (time) => String(time).padStart(2, '0');

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-lg shadow-lg mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="text-2xl font-bold">
            ⏱️ {formatTime(phut)}:{formatTime(giay)}
          </div>
          <div className="text-sm opacity-90">
            Thời gian còn lại
          </div>
        </div>
        <div className="w-32 bg-white/20 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${
              phanTram > 30 ? 'bg-green-400' : phanTram > 10 ? 'bg-yellow-400' : 'bg-red-400'
            }`}
            style={{ width: `${phanTram}%` }}
          />
        </div>
      </div>
      {thoiGianConLai <= 0 && (
        <div className="mt-2 text-center font-semibold animate-pulse">
          ⏰ Hết thời gian làm bài!
        </div>
      )}
    </div>
  );
}

