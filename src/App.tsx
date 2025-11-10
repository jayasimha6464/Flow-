import { mockReels } from './data/mockReels';
import ReelFeed from './components/ReelFeed';
import './styles/App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Reels</h1>
      </header>
      <main className="app-main">
        <ReelFeed reels={mockReels} />
      </main>
    </div>
  );
}

export default App;
