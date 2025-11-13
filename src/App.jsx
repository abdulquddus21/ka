import "./App.css";
import coin from "/public/coin.png";
import coin2 from "/public/coin2.png";
import bear from "/public/bear.png";
import thunder from "/public/thunder.png";
import { useState, useEffect } from "react";
function App() {
  const [tap, setTap] = useState(1);
  const [level, setLevel] = useState(1);
  const [profit, setProfit] = useState(15);
  const [allCoin, setAllCoin] = useState(5);
  const [booster, setBooster] = useState(2500);
  const [limit, setLimit] = useState(2500);
  const [modal , setModal] = useState(false)
  const [lvl , setLvl] = useState (2)

  

  return (

    <div className="wrapper-hamster">
    {modal && (
        <div class="upgrade-list">
          <span style={{textAlign:"end", cursor:"pointer"}} onClick={()=> setModal(false)}>X</span>
        <div class="upgrade-item">
          <div class="upgrade-left">
            <span class="upgrade-level">lvl 1</span>
            <div style={{display:'flex'}} class="upgrade-icon">🪙</div>
          </div>
          <div class="upgrade-right">
            <span class="upgrade-cost">-1000</span>
            <div class="upgrade-coin">🪙</div>
          </div>
        </div>
      
        <div class="upgrade-item">
          <div class="upgrade-left">
            <span class="upgrade-level">lvl 2</span>
            <div class="upgrade-icon">🪙</div>
          </div>
          <div class="upgrade-right">
            <span class="upgrade-cost">-2000</span>
            <div class="upgrade-coin">🪙</div>
          </div>
        </div>
      
        <div class="upgrade-item">
          <div class="upgrade-left">
            <span class="upgrade-level">lvl 3</span>
            <div class="upgrade-icon">🪙</div>
          </div>
          <div class="upgrade-right">
            <span class="upgrade-cost">-4000</span>
            <div class="upgrade-coin">🪙</div>
          </div>
        </div>
      
      </div>
    )}
      <h2 className="text-hamster">Hamster Kombat</h2>
      <div className="components-hamster">
        <div onClick={() => setModal(true)}>
          <p className="coin1">Earn per tap</p>
          <p>
            <img src={coin} alt="" />+{tap}
          </p>
        </div>
        <div>
          <p className="coin2">Coins to level up</p>
          <p>{level} M</p>
        </div>
        <div>
          <p className="coin3">Profit per minut</p>
          <p>
            <img src={coin} alt="" />+{profit}
          </p>
        </div>
      </div>
      <div className="all-coins">
        <img src={coin2} alt="" />
        <p>{allCoin}</p>
      </div>
      <div className="bear-coin-block">
        <button onClick={()=> (setAllCoin (allCoin + 1 , (setBooster (booster - 1))) )}  className="bear-coin">
          <img src={bear} alt="" />
        </button>
      </div>
      <div className="thunder-block">
        <div className="left">
          <img src={thunder} alt="" />
          <p>
            {limit}/{booster}
          </p>
        </div>
        <div className="right">
          <button>Boost</button>
        </div>
      </div>
    </div>
  );
}

export default App;
