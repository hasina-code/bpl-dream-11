import React, { use, useState } from 'react';
import AvailablePlayers from './AvailablePlayers/AvailablePlayers';
import SelectedPlayers from './SelectedPlayers/SelectedPlayers';

const Players = ({ playersPromise, setCoin,coin, }) => {
 // console.log(playersPromise);
 const players = use(playersPromise);
 //console.log(players);




const [selectedType, setSelectedType] = useState("available");
console.log(selectedType, "selectedType");

const [selectedPlayers, setSelectedPlayers] = useState([]);



  return (
    <div className='container mx-auto my-[60px]'>
 {/* Players:{players.length} */}



{/*toggle */}

<div className='flex flex-col md:flex-row justify-between gap-4 items-center mb-[20px]'>
  {selectedType === "available" ? <h2 className='font-bold text-3xl '>Available Players</h2> : <h2 className='font-bold text-3xl'>Selected Player ({selectedPlayers.length}/{players.length})</h2> }
  <div>
       {/* Available Button */}
  <button
  onClick={() => setSelectedType("available")}
   className={`btn ${selectedType === "available" ? "bg-[#E7FE29]" : ""} rounded-r-none rounded-l-xl`}>Available</button>
        {/* Selected Button */}
  <button
   onClick={() => setSelectedType("selected")}
   className={`btn ${selectedType === "selected" ? "bg-[#E7FE29]" : ""} rounded-l-none rounded-r-xl`}>Selected ({selectedPlayers.length})
   </button> 
  </div>
</div>





   {selectedType === "available" ? (
    <AvailablePlayers 
    players={players}
    setCoin={setCoin}
     coin={coin}
     setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers}
    ></AvailablePlayers>
   ) : (
    <SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} setCoin={setCoin}
     coin={coin} handleActiveState={setSelectedType}  ></SelectedPlayers>
   )}
    </div>
  );
};

export default Players;