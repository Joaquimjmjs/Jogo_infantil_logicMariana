import { useState } from 'react';
import { 
  Puzzle, 
  Map, 
  Trophy, 
  User, 
  Star, 
  Zap,
  Play,
  BrainCircuit,
  Shapes,
  Calculator,
  Compass,
  ArrowLeft,
  Lock,
  Check,
  FlaskConical,
  Sparkles,
  Puzzle as PuzzleIcon,
  ChevronRight,
  Volume2,
  RefreshCcw,
  Lightbulb,
  Target
} from 'lucide-react';
import './App.css';
import Exercise from './Exercise.jsx';
import FlashcardMode from './FlashcardMode.jsx';
import { levels, gameTypes, exercises } from './gameData.js';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubgroup, setSelectedSubgroup] = useState(null);
  const [isPlayingLevel, setIsPlayingLevel] = useState(null);
  const [selectedGameType, setSelectedGameType] = useState(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isFlashcardMode, setIsFlashcardMode] = useState(false);
  const [flashcardSession, setFlashcardSession] = useState(null);

  const categories = [
    {
      id: 'logic',
      title: 'Lógica e Pensamento',
      colorClass: 'bg-purple',
      icon: <BrainCircuit size={32} />,
      progress: 35,
      completed: 12,
      total: 100,
      description: 'Desenvolva seu raciocínio lógico.'
    },
    {
      id: 'math',
      title: 'Matemática Divertida',
      colorClass: 'bg-blue',
      icon: <Calculator size={32} />,
      progress: 10,
      completed: 4,
      total: 80,
      description: 'Aprenda números e contas jogando.'
    },
    {
      id: 'space',
      title: 'Espaço e Figuras',
      colorClass: 'bg-pink',
      icon: <Shapes size={32} />,
      progress: 60,
      completed: 45,
      total: 75,
      description: 'Conheça formas geométricas.'
    },
    {
      id: 'world',
      title: 'Conhecendo o Mundo',
      colorClass: 'bg-yellow',
      icon: <Compass size={32} />,
      progress: 0,
      completed: 0,
      total: 50,
      description: 'Ciências reais para crianças.'
    },
    {
      id: 'puzzle',
      title: 'Quebra-cabeças',
      colorClass: 'bg-cyan',
      icon: <PuzzleIcon size={32} />,
      progress: 0,
      completed: 0,
      total: 100,
      description: 'Montar e resolver puzzles.'
    },
    {
      id: 'science',
      title: 'Ciências Naturais',
      colorClass: 'bg-green',
      icon: <FlaskConical size={32} />,
      progress: 0,
      completed: 0,
      total: 100,
      description: 'Aprenda sobre natureza e ciência!'
    },
    {
      id: 'magic',
      title: 'Mundo Mágico',
      colorClass: 'bg-violet',
      icon: <Sparkles size={32} />,
      progress: 0,
      completed: 0,
      total: 100,
      description: 'Descubra criaturas mágicas!'
    },
    {
      id: 'memory',
      title: 'Jogos de Memória',
      colorClass: 'bg-orange',
      icon: <BrainCircuit size={32} />,
      progress: 0,
      completed: 0,
      total: 100,
      description: 'Lembre-se e acerte!'
    }
  ];

  const gameTypeColors = {
    sequences: { bg: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6' },
    oddOne: { bg: 'rgba(236, 72, 153, 0.1)', color: '#ec4899' },
    trueFalse: { bg: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' },
    progressions: { bg: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' },
    logicProblems: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10b981' },
    math: { bg: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' },
    shapes: { bg: 'rgba(20, 184, 166, 0.1)', color: '#14b8a6' },
    spatial: { bg: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e' },
    algorithms: { bg: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6' },
    weights: { bg: 'rgba(234, 179, 8, 0.1)', color: '#eab308' },
    puzzles: { bg: 'rgba(6, 182, 212, 0.1)', color: '#06b6d4' },
    science: { bg: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' },
    magicCreatures: { bg: 'rgba(168, 85, 247, 0.1)', color: '#a855f7' },
    memory: { bg: 'rgba(249, 115, 22, 0.1)', color: '#f97316' }
  };

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    setSelectedSubgroup(null);
  };

  const handleSubgroupClick = (subgroupId) => {
    let foundGameType = null;
    for (const [type, info] of Object.entries(gameTypes)) {
      if (info.subgroups?.some(s => s.id === subgroupId)) {
        foundGameType = type;
        break;
      }
    }
    if (foundGameType) {
      setSelectedGameType(foundGameType);
    }
    setSelectedSubgroup(subgroupId);
  };

  const startLevel = (levelId, subgroupId = null) => {
    const level = levels.find(l => l.id === levelId);
    setSelectedGameType(level.type);
    setSelectedSubgroup(subgroupId || level.subgroup);
    setCurrentExerciseIndex(0);
    setIsPlayingLevel(levelId);
  };

  const handleExerciseComplete = (starsEarned) => {
    setIsPlayingLevel(null);
    setSelectedGameType(null);
    setSelectedSubgroup(null);
    setCurrentExerciseIndex(0);
    alert(`Parabéns! Você completou a fase e ganhou ${starsEarned} estrelas!`);
  };

  const handleExerciseExit = () => {
    setIsPlayingLevel(null);
  };

  const renderStars = (count, max = 3) => {
    return Array.from({ length: max }).map((_, i) => (
      <Star key={i} size={14} className={i < count ? 'filled' : ''} fill={i < count ? '#ffc60a' : 'transparent'} />
    ));
  };

  const isPlaying = isPlayingLevel !== null && isPlayingLevel !== undefined;
  
  if (isPlaying) {
    const exerciseData = typeof isPlayingLevel === 'object' ? isPlayingLevel : null;
    const gameType = exerciseData?.gameType || selectedGameType;
    
    if (gameType === 'flashcards') {
      return <FlashcardMode 
        onComplete={handleExerciseComplete} 
        onExit={handleExerciseExit} 
        levelType={gameType} 
        subgroup={exerciseData?.subgroup} 
        exercise={exerciseData?.exercise}
        startIndex={currentExerciseIndex}
      />;
    }
    
    return <Exercise 
      onComplete={handleExerciseComplete} 
      onExit={handleExerciseExit} 
      levelType={gameType} 
      subgroup={exerciseData?.subgroup} 
      exercise={exerciseData?.exercise}
      startIndex={currentExerciseIndex}
    />;
  }

  const currentCategoryData = categories.find(c => c.id === selectedCategory);
  const categoryLevels = levels.filter(l => l.category === selectedCategory);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-container">
          <div className="logo-icon">
            <Puzzle size={24} color="white" />
          </div>
          <span>LogicMariane</span>
        </div>

        <nav className="nav-menu">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => { setActiveTab('dashboard'); setSelectedCategory(null); }}
          >
            <Map size={20} />
            Meu Gabinete
          </button>
          <button 
            className={`nav-item ${activeTab === 'courses' ? 'active' : ''}`}
            onClick={() => { setActiveTab('courses'); setSelectedCategory(null); }}
          >
            <Puzzle size={20} />
            Cursos
          </button>
          <button 
            className={`nav-item ${activeTab === 'achievements' ? 'active' : ''}`}
            onClick={() => { setActiveTab('achievements'); setSelectedCategory(null); }}
          >
            <Trophy size={20} />
            Conquistas
          </button>
          <button 
            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => { setActiveTab('profile'); setSelectedCategory(null); }}
          >
            <User size={20} />
            Perfil
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-profile">
            <img 
              src="https://api.dicebear.com/7.x/adventurer/svg?seed=Mariana&backgroundColor=ffdebd" 
              alt="Avatar do usuário" 
              className="user-avatar"
            />
            <div className="user-info">
              <span className="user-name">Mariana Maria</span>
              <span className="user-level">Nível 5</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-header">
          <h1 className="header-title">
            {currentCategoryData ? currentCategoryData.title : 
             activeTab === 'dashboard' ? 'Meu Gabinete' :
             activeTab === 'courses' ? 'Trilha de Aprendizado' :
             activeTab === 'achievements' ? 'Suas Conquistas' : 'Seu Perfil'}
          </h1>
          
          <div className="header-stats">
            <div className="stat-pill stat-stars">
              <Star fill="#ffc60a" size={20} />
              <span>124</span>
            </div>
            <div className="stat-pill stat-energy">
              <Zap fill="#ec4899" size={20} />
              <span>5</span>
            </div>
          </div>
        </header>

        <div className="dashboard-area">
          {activeTab === 'dashboard' && (
            <div className="dashboard-view">
              <div className="dashboard-hero">
                <div className="dashboard-hero-content">
                  <div className="dashboard-welcome">
                    <h1>Olá, Mariana! 👋</h1>
                    <p>Pronto para continuar sua aventura de aprendizado?</p>
                  </div>
                  <div className="dashboard-stats-row">
                    <div className="stat-card">
                      <div className="stat-icon bg-purple-light">
                        <Star fill="#8b5cf6" color="#8b5cf6" size={24} />
                      </div>
                      <div className="stat-details">
                        <span className="stat-value">124</span>
                        <span className="stat-label">Estrelas</span>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon bg-pink-light">
                        <Zap fill="#ec4899" color="#ec4899" size={24} />
                      </div>
                      <div className="stat-details">
                        <span className="stat-value">5</span>
                        <span className="stat-label">Energia</span>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon bg-green-light">
                        <Trophy fill="#10b981" color="#10b981" size={24} />
                      </div>
                      <div className="stat-details">
                        <span className="stat-value">12</span>
                        <span className="stat-label">Conquistas</span>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon bg-blue-light">
                        <Check fill="#3b82f6" color="#3b82f6" size={24} />
                      </div>
                      <div className="stat-details">
                        <span className="stat-value">61</span>
                        <span className="stat-label">Tarefas</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="dashboard-sections">
                <div className="dashboard-main">
                  <div className="section-header">
                    <h2>Continue Aprendendo</h2>
                    <button className="see-all-btn">Ver todos</button>
                  </div>
                  <div className="continue-learning-grid">
                    {categories.slice(0, 3).map((cat) => (
                      <div key={cat.id} className="learning-card" onClick={() => { setActiveTab('courses'); handleCategoryClick(cat.id); }}>
                        <div className={`learning-card-icon ${cat.colorClass}`}>
                          {cat.icon}
                        </div>
                        <div className="learning-card-content">
                          <h3>{cat.title}</h3>
                          <div className="learning-progress">
                            <div className="progress-bar-bg">
                              <div className="progress-bar-fill" style={{ width: `${cat.progress}%` }}></div>
                            </div>
                            <span>{cat.progress}%</span>
                          </div>
                          <span className="learning-tasks">{cat.completed}/{cat.total} tarefas</span>
                        </div>
                        <Play size={20} className="play-icon" />
                      </div>
                    ))}
                  </div>

                  <div className="section-header">
                    <h2>Recomendados para Você</h2>
                    <button className="see-all-btn">Ver todos</button>
                  </div>
                  <div className="recommended-grid">
                    {categoryLevels.slice(0, 4).map((level) => {
                      const gameInfo = gameTypes[level.type] || { title: 'Desafio', color: '#ccc' };
                      return (
                        <div key={level.id} className="recommended-card" onClick={() => startLevel(level.id)}>
                          <div className="recommended-card-header" style={{ backgroundColor: gameInfo.color }}>
                            <BrainCircuit size={28} color="white" />
                          </div>
                          <div className="recommended-card-body">
                            <span className="game-type-tag" style={{ color: gameInfo.color }}>{gameInfo.title}</span>
                            <h4>{level.title}</h4>
                            <div className="stars-row">
                              {renderStars(level.stars)}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="dashboard-sidebar">
                  <div className="achievements-preview">
                    <div className="section-header">
                      <h2>Suas Medalhas</h2>
                    </div>
                    <div className="medals-grid">
                      <div className="medal-item">
                        <div className="medal-icon gold">🏆</div>
                        <span>Primeiro Lugar</span>
                      </div>
                      <div className="medal-item">
                        <div className="medal-icon silver">🥈</div>
                        <span>Estrela Brilhante</span>
                      </div>
                      <div className="medal-item">
                        <div className="medal-icon bronze">🥉</div>
                        <span>Campeão</span>
                      </div>
                      <div className="medal-item">
                        <div className="medal-icon">🎯</div>
                        <span>Mestre Lógico</span>
                      </div>
                    </div>
                    <button className="view-all-btn">Ver todas as conquistas</button>
                  </div>

                  <div className="activity-chart">
                    <div className="section-header">
                      <h2>Esta Semana</h2>
                    </div>
                    <div className="chart-bars">
                      <div className="chart-bar">
                        <div className="bar-fill" style={{ height: '60%' }}></div>
                        <span className="bar-label">S</span>
                      </div>
                      <div className="chart-bar">
                        <div className="bar-fill" style={{ height: '80%' }}></div>
                        <span className="bar-label">T</span>
                      </div>
                      <div className="chart-bar">
                        <div className="bar-fill" style={{ height: '40%' }}></div>
                        <span className="bar-label">Q</span>
                      </div>
                      <div className="chart-bar">
                        <div className="bar-fill" style={{ height: '90%' }}></div>
                        <span className="bar-label">Q</span>
                      </div>
                      <div className="chart-bar">
                        <div className="bar-fill" style={{ height: '70%' }}></div>
                        <span className="bar-label">S</span>
                      </div>
                      <div className="chart-bar">
                        <div className="bar-fill" style={{ height: '50%' }}></div>
                        <span className="bar-label">S</span>
                      </div>
                      <div className="chart-bar">
                        <div className="bar-fill" style={{ height: '30%' }}></div>
                        <span className="bar-label">D</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'courses' && selectedCategory === null && (
            <>
              {/* Welcome Banner */}
              <div className="welcome-banner">
                <div className="welcome-text">
                  <h1>Pronto para brincar, Mariana?</h1>
                  <p>Você tem novos desafios de lógica esperando por você!</p>
                  <button className="continue-btn pulse-anim" onClick={() => handleCategoryClick('logic')}>
                    <Play fill="white" size={20} />
                    Continuar Jogando
                  </button>
                </div>
                <img 
                  src="https://api.dicebear.com/7.x/bottts/svg?seed=Logic&colors=primary" 
                  alt="Mascote Logiclike" 
                  className="mascot-image float-anim"
                />
              </div>

              {/* Categories */}
              <div className="section-title">
                <h2>Categorias</h2>
              </div>
              
              <div className="categories-grid">
                {categories.map((cat) => (
                  <div key={cat.id} className="category-card" onClick={() => handleCategoryClick(cat.id)}>
                    <div className={`category-icon-wrapper ${cat.colorClass}`}>
                      {cat.icon}
                    </div>
                    <div className="category-info">
                      <h3>{cat.title}</h3>
                      <div className="progress-bar-bg">
                        <div 
                          className="progress-bar-fill" 
                          style={{ 
                            width: `${cat.progress}%`,
                            backgroundColor: cat.colorClass === 'bg-purple' ? '#8b5cf6' : 
                                            cat.colorClass === 'bg-blue' ? '#3b82f6' : 
                                            cat.colorClass === 'bg-yellow' ? '#f59e0b' : 
                                            cat.colorClass === 'bg-pink' ? '#ec4899' :
                                            cat.colorClass === 'bg-cyan' ? '#06b6d4' :
                                            cat.colorClass === 'bg-green' ? '#22c55e' :
                                            cat.colorClass === 'bg-violet' ? '#a855f7' :
                                            cat.colorClass === 'bg-orange' ? '#f97316' : '#8b5cf6'
                          }}
                        ></div>
                      </div>
                      <div className="category-meta">
                        <span>{cat.progress}% Concluído</span>
                        <span>{cat.completed}/{cat.total} tarefas</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'courses' && selectedCategory !== null && selectedSubgroup === null && (
            <div className="path-view">
              <button className="back-nav" onClick={() => setSelectedCategory(null)}>
                <ArrowLeft size={20} />
                Voltar aos cursos
              </button>

              <div className="path-container">
                <div className="path-header">
                  <h1>{currentCategoryData?.title}</h1>
                  <p>{currentCategoryData?.description}</p>
                </div>

                {gameTypes[categoryLevels[0]?.type]?.subgroups && (
                  <div className="subgroups-grid">
                      {gameTypes[categoryLevels[0]?.type]?.subgroups.map((subgroup) => {
                        const subgroupLevels = categoryLevels.filter(l => l.subgroup === subgroup.id);
                        const completedCount = subgroupLevels.filter(l => l.stars > 0).length;
                        const totalCount = subgroupLevels.length;
                        const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
                        
                        return (
                          <div 
                            key={subgroup.id} 
                            className="subgroup-card"
                            onClick={() => handleSubgroupClick(subgroup.id)}
                          >
                            <div className="subgroup-icon-container" style={{ backgroundColor: `${gameTypes[categoryLevels[0]?.type]?.color}15`, color: gameTypes[categoryLevels[0]?.type]?.color }}>
                              {subgroup.icon}
                            </div>
                            <div className="subgroup-main-info">
                              <div className="subgroup-title">{subgroup.title}</div>
                              <div className="ll-progress-container">
                                <div className="ll-progress-track">
                                  <div className="ll-progress-fill" style={{ width: `${progressPercent}%` }}></div>
                                </div>
                                <div className="ll-progress-labels">
                                  <span className="ll-progress-percent">{progressPercent}% Concluído</span>
                                  <span className="ll-progress-tasks">{completedCount}/{totalCount} tarefas</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}

                {categoryLevels.length > 0 && !gameTypes[categoryLevels[0]?.type]?.subgroups && (
                  <div className="level-nodes">
                    <div className="level-nodes-line"></div>
                    {categoryLevels.map((level) => {
                      const gameInfo = gameTypes[level.type] || { title: 'Desafio', color: '#ccc' };
                      const colors = gameTypeColors[level.type] || { bg: '#eee', color: '#ccc' };
                      return (
                        <div key={level.id} className="level-node-wrapper">
                          <button 
                            className={`node-btn ${level.stars > 0 ? 'completed' : ''}`}
                            onClick={() => startLevel(level.id, level.subgroup)}
                            style={level.stars === 0 ? { backgroundColor: 'white', color: colors.color, border: `2px solid ${colors.color}` } : { backgroundColor: colors.color, borderColor: colors.color }}
                          >
                            <Check size={36} color={level.stars > 0 ? 'white' : colors.color} />
                            <div className="node-stars">
                              {renderStars(level.stars)}
                            </div>
                          </button>

                          <div className="node-info-card" style={{ borderLeft: `4px solid ${colors.color}` }}>
                            <div className="game-type-label" style={{ color: colors.color }}>{gameInfo.title}</div>
                            <h4>{level.title}</h4>
                            <p>Desafios • {level.stars > 0 ? 'Concluído' : 'Disponível'}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'courses' && selectedCategory !== null && selectedSubgroup !== null && (
            <div className="path-view">
              <button className="back-nav" onClick={() => setSelectedSubgroup(null)}>
                <ArrowLeft size={20} />
                Voltar aos subgrupos
              </button>

              <div className="path-container">
                <div className="exercises-header">
                  <div className="exercises-title-section">
                    <h1>{gameTypes[selectedGameType]?.subgroups?.find(s => s.id === selectedSubgroup)?.title || 'Exercícios'}</h1>
                    <p>Pratique e aprenda!</p>
                  </div>
                  <div className="exercises-stats">
                    <div className="stat-badge">
                      <span className="stat-number">{exercises[selectedGameType]?.[selectedSubgroup]?.length || 0}</span>
                      <span className="stat-label">Desafios</span>
                    </div>
                  </div>
                </div>

                <div className="exercises-list">
                  {exercises[selectedGameType]?.[selectedSubgroup]?.length > 0 ? (
                    exercises[selectedGameType][selectedSubgroup].map((exercise, index) => (
                      <div 
                        key={exercise.id} 
                        className="exercise-card"
                        onClick={() => setIsPlayingLevel({ exercise, subgroup: selectedSubgroup, gameType: selectedGameType })}
                      >
                        <div className="exercise-number-medal">{index + 1}</div>
                        <div className="exercise-card-text">{exercise.question}</div>
                        <div className="exercise-card-play-btn">
                          <Play size={20} fill="currentColor" />
                        </div>
                      </div>
                    ))
                  ) : (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                      <p>Nenhum exercício disponível para esta categoria ainda.</p>
                      <p style={{ fontSize: '14px', marginTop: '10px' }}>GameType: {selectedGameType}, Subgroup: {selectedSubgroup}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="welcome-banner" style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)' }}>
              <div className="welcome-text">
                <h1>Galeria de Troféus</h1>
                <p>Complete mais níveis para ganhar medalhas incríveis!</p>
              </div>
              <Trophy size={100} color="white" className="float-anim" />
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="welcome-banner" style={{ background: 'linear-gradient(135deg, #10b981, #34d399)' }}>
              <div className="welcome-text">
                <h1>Perfil da Mariana</h1>
                <p>Aqui ficam as configurações e acompanhamento para os pais.</p>
              </div>
              <User size={100} color="white" className="float-anim" />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
