import React, { useState } from 'react';

import SelectedCard from '../../../Ui/SelectedCard';

const SelectedPlayers = ({ 
  selectedPlayers,
   setSelectedPlayers,
   setCoin,
   coin,
   handleActiveState
   }) => {
  console.log(selectedPlayers,"selectedPlayers");

  const handleDeleteSelectedPlayer = (player)=>{
   console.log(selectedPlayers, "selectedPlayers");
   const filteredPlayers = selectedPlayers.filter((selectedPlayer) => selectedPlayer.playerName !== player.playerName);
   console.log(filteredPlayers, "filteredPlayers");
   setSelectedPlayers(filteredPlayers);
   setCoin(coin + player.price);
  };
  return (
    <div>
      <div className='space-y-4'>
    {selectedPlayers.length === 0 ?(
    <div className="h-[400px] flex items-center justify-center flex-col gap-4 rounded-2xl">
      <h2 className="font-semibold text-xl">No players selected yet</h2>
      <p>Go to Available tab to select players</p>
    </div>
   ) : (
     selectedPlayers.map((player, ind)=>{
      return (
        <SelectedCard
         key={ind}
          player={player} handleDeleteSelectedPlayer={handleDeleteSelectedPlayer}/>
      );
    })
  )}

 </div>

      {/* "Add More Player" button */}
      <div className="mt-12 border border-black w-fit p-1 rounded-xl">
        <button 
          onClick={() => handleActiveState("available")}
          className="btn bg-[#E7FE29] hover:bg-[#d4e924] text-black font-bold px-6 border-none rounded-lg"
        >
          Add More Player
        </button>
      </div>
    </div>
  );
};

export default SelectedPlayers;