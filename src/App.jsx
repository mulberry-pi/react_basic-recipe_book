import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import SearchForm from './components/SearchForm';
import RecipeList from './components/RecipeList';
import Modal from './components/Modal';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <div className="main-layout">
        <Sidebar />
        <div className="content-area">
          <SearchForm />
          <RecipeList />
        </div>
      </div>
      
      <Modal 
        title="Test Recipe Modal" 
        text="This is a test to make sure the modal props work!" 
      />
    </div>
  );
}

export default App;