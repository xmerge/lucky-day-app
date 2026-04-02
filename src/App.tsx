import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [names, setNames] = useState<string[]>(() => {
    const saved = localStorage.getItem('dish-washers')
    return saved ? JSON.parse(saved) : ['张三', '李四', '王五']
  })
  const [newName, setNewName] = useState('')
  const [winner, setWinner] = useState<string | null>(null)
  const [isSpinning, setIsSpinning] = useState(false)

  useEffect(() => {
    localStorage.setItem('dish-washers', JSON.stringify(names))
  }, [names])

  const addName = () => {
    if (newName.trim() && !names.includes(newName.trim())) {
      setNames([...names, newName.trim()])
      setNewName('')
    }
  }

  const removeName = (index: number) => {
    setNames(names.filter((_, i) => i !== index))
  }

  const pickWinner = () => {
    if (names.length === 0) return
    setIsSpinning(true)
    setWinner(null)

    // 模拟抽奖动画效果
    let counter = 0
    const interval = setInterval(() => {
      setWinner(names[Math.floor(Math.random() * names.length)])
      counter++
      if (counter > 20) {
        clearInterval(interval)
        setIsSpinning(false)
        const finalWinner = names[Math.floor(Math.random() * names.length)]
        setWinner(finalWinner)
      }
    }, 100)
  }

  return (
    <div className="container">
      <header>
        <h1>🍽️ 今天谁洗碗？</h1>
        <p>添加成员，随机决定今天的“洗碗大将军”</p>
      </header>

      <main>
        <div className="input-group">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addName()}
            placeholder="输入姓名..."
          />
          <button onClick={addName} className="add-btn">添加</button>
        </div>

        <div className="names-list">
          {names.map((name, index) => (
            <div key={index} className="name-tag">
              <span>{name}</span>
              <button onClick={() => removeName(index)} className="delete-btn">×</button>
            </div>
          ))}
          {names.length === 0 && <p className="empty-msg">还没添加成员哦~</p>}
        </div>

        <div className="action-area">
          <button 
            onClick={pickWinner} 
            disabled={isSpinning || names.length === 0}
            className={`spin-btn ${isSpinning ? 'spinning' : ''}`}
          >
            {isSpinning ? '正在挑选...' : '看看是谁'}
          </button>
        </div>

        {winner && (
          <div className={`result-area ${!isSpinning ? 'show' : ''}`}>
            <h2>🎉 恭喜！今天洗碗的是：</h2>
            <div className="winner-name">{winner}</div>
            {!isSpinning && <p className="encouragement">别灰心，下次可能就不是你了！😉</p>}
          </div>
        )}
      </main>

      <footer>
        <p>© 2026 洗碗命运共同体</p>
      </footer>
    </div>
  )
}

export default App
