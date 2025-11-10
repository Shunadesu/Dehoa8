import { useState } from 'react';
import DeThi from './components/DeThi';
import ChonDe from './components/ChonDe';

function App() {
  const [deThiDuocChon, setDeThiDuocChon] = useState(null);

  const handleChonDe = (deThi) => {
    setDeThiDuocChon(deThi);
  };

  const handleQuayLai = () => {
    setDeThiDuocChon(null);
  };

  if (!deThiDuocChon) {
    return <ChonDe onChonDe={handleChonDe} />;
  }

  return <DeThi deThi={deThiDuocChon} onQuayLai={handleQuayLai} />;
}

export default App;

